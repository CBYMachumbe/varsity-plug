import { and, count, desc, eq, gte, isNotNull, isNull, lte, or, sql } from "drizzle-orm";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";

// Returns the Monday (00:00 UTC) of the week containing `date`.
function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getUTCDay(); // 0=Sun … 6=Sat
  const diff = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diff);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

// Formats a week as "Apr 14–20" (or "Mar 31–Apr 6" when it spans two months).
function weekLabel(monday: Date): string {
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] as const;
  const sunday = new Date(monday.getTime() + 6 * 24 * 60 * 60 * 1000);
  const mStart = `${MONTHS[monday.getUTCMonth()]} ${monday.getUTCDate()}`;
  if (monday.getUTCMonth() === sunday.getUTCMonth()) {
    return `${mStart}–${sunday.getUTCDate()}`;
  }
  return `${mStart}–${MONTHS[sunday.getUTCMonth()]} ${sunday.getUTCDate()}`;
}

import {
  subscriptions,
  user,
  learner,
  learnerGrade,
  learnerComputedCourses,
  userPreference,
  interest,
  career,
  cities,
  score,
} from "@/server/db/schema";

export const analyticsRouter = createTRPCRouter({
  revenueMetrics: adminProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Anchor to Monday of the current week so the 4 bars are always full
    // calendar weeks (Mon–Sun), with the rightmost bar being the current
    // (possibly partial) week.
    const thisWeekMonday = getMonday(now);
    // Fetch 8 weeks of raw dates — last 4 for the chart, prior 4 for the trend.
    const eightWeeksAgo = new Date(
      thisWeekMonday.getTime() - 7 * 7 * 24 * 60 * 60 * 1000,
    );

    const [activeResult, usersResult, churnResult, rawSubDates] =
      await Promise.all([
        ctx.db
          .select({ count: count() })
          .from(subscriptions)
          .where(eq(subscriptions.status, "active")),

        ctx.db
          .select({
            total: count(),
            premium: sql<number>`SUM(CASE WHEN ${user.plan} = 'premium' THEN 1 ELSE 0 END)`,
          })
          .from(user)
          .where(isNull(user.deletedAt)),

        ctx.db
          .select({ count: count() })
          .from(subscriptions)
          .where(
            and(
              or(
                eq(subscriptions.status, "expired"),
                eq(subscriptions.status, "cancelled"),
              ),
              gte(subscriptions.expiresAt, thirtyDaysAgo),
            ),
          ),

        // Raw start dates — bucketed in JS so empty weeks still get a bar.
        ctx.db
          .select({ startDate: subscriptions.startDate })
          .from(subscriptions)
          .where(gte(subscriptions.startDate, eightWeeksAgo)),
      ]);

    const activeCount = activeResult[0]?.count ?? 0;
    const totalUsers = usersResult[0]?.total ?? 0;
    const premiumUsers = Number(usersResult[0]?.premium ?? 0);
    const churned = churnResult[0]?.count ?? 0;

    const churnRate =
      activeCount + churned > 0
        ? Math.round((churned / (activeCount + churned)) * 100)
        : 0;

    const conversionRate =
      totalUsers > 0 ? Math.round((premiumUsers / totalUsers) * 100) : 0;

    // Build exactly 4 Monday-anchored week buckets.
    // bucket[0] = oldest (3 weeks before this week), bucket[3] = current week.
    const buckets = Array.from({ length: 4 }, (_, i) => {
      const monday = new Date(
        thisWeekMonday.getTime() - (3 - i) * 7 * 24 * 60 * 60 * 1000,
      );
      return { monday, count: 0 };
    });

    // Bucket for the previous 4 weeks (for trend comparison).
    const prevBuckets = Array.from({ length: 4 }, (_, i) => {
      const monday = new Date(
        thisWeekMonday.getTime() - (7 - i) * 7 * 24 * 60 * 60 * 1000,
      );
      return { monday, count: 0 };
    });

    for (const { startDate } of rawSubDates) {
      for (const b of [...buckets, ...prevBuckets]) {
        const end = new Date(b.monday.getTime() + 7 * 24 * 60 * 60 * 1000);
        if (startDate >= b.monday && startDate < end) {
          b.count++;
          break;
        }
      }
    }

    const newSubscriptionsByWeek = buckets.map((b) => ({
      label: weekLabel(b.monday),
      count: b.count,
    }));

    const periodTotal = buckets.reduce((s, b) => s + b.count, 0);
    const prevPeriodTotal = prevBuckets.reduce((s, b) => s + b.count, 0);

    return {
      activeSubscriptions: activeCount,
      mrr: Math.round((activeCount * 79) / 12),
      arr: activeCount * 79,
      newSubscriptionsByWeek,
      periodTotal,
      prevPeriodTotal,
      churnedLast30Days: churned,
      churnRate,
      totalUsers,
      premiumUsers,
      conversionRate,
    };
  }),

  userGrowthMetrics: adminProcedure.query(async ({ ctx }) => {
    const eightWeeksAgo = new Date(Date.now() - 8 * 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [weeklySignups, profileCompletionResult, deletedResult] =
      await Promise.all([
        ctx.db
          .select({
            week: sql<string>`DATE_FORMAT(${user.createdAt}, '%Y-%u')`,
            weekNum: sql<number>`WEEK(${user.createdAt})`,
            count: count(),
          })
          .from(user)
          .where(gte(user.createdAt, eightWeeksAgo))
          .groupBy(
            sql`DATE_FORMAT(${user.createdAt}, '%Y-%u')`,
            sql`WEEK(${user.createdAt})`,
          )
          .orderBy(sql`DATE_FORMAT(${user.createdAt}, '%Y-%u')`),

        // Users who completed both grades AND preferences (userPreference is hard-deleted on account deletion)
        ctx.db
          .select({ count: sql<number>`COUNT(DISTINCT ${learner.userId})` })
          .from(learner)
          .innerJoin(learnerGrade, eq(learner.leanerId, learnerGrade.leanerId))
          .innerJoin(userPreference, eq(learner.userId, userPreference.userId)),

        ctx.db
          .select({
            total: count(),
            recent: sql<number>`SUM(CASE WHEN ${user.deletedAt} >= ${thirtyDaysAgo} THEN 1 ELSE 0 END)`,
          })
          .from(user)
          .where(isNotNull(user.deletedAt)),
      ]);

    return {
      weeklySignups: weeklySignups.map((w) => ({
        ...w,
        label: `Wk ${w.weekNum}`,
      })),
      profileCompletionCount: Number(profileCompletionResult[0]?.count ?? 0),
      deletedAccountsTotal: deletedResult[0]?.total ?? 0,
      deletedAccountsLast30Days: Number(deletedResult[0]?.recent ?? 0),
    };
  }),

  funnelMetrics: adminProcedure.query(async ({ ctx }) => {
    const [
      totalResult,
      withGradesResult,
      withPrefsResult,
      withComputationsResult,
      premiumResult,
    ] = await Promise.all([
      ctx.db
        .select({ count: count() })
        .from(user)
        .where(isNull(user.deletedAt)),

      ctx.db
        .select({ count: sql<number>`COUNT(DISTINCT ${learner.userId})` })
        .from(learner)
        .innerJoin(learnerGrade, eq(learner.leanerId, learnerGrade.leanerId))
        .innerJoin(user, eq(learner.userId, user.id))
        .where(isNull(user.deletedAt)),

      // userPreference is hard-deleted on account deletion — no filter needed
      ctx.db.select({ count: count() }).from(userPreference),

      // learnerComputedCourses is hard-deleted on account deletion — no filter needed
      ctx.db
        .select({ count: sql<number>`COUNT(DISTINCT ${learner.userId})` })
        .from(learnerComputedCourses)
        .innerJoin(
          learner,
          eq(learnerComputedCourses.learnerId, learner.leanerId),
        ),

      ctx.db
        .select({ count: count() })
        .from(user)
        .where(and(eq(user.plan, "premium"), isNull(user.deletedAt))),
    ]);

    return {
      steps: [
        { label: "Registered", count: totalResult[0]?.count ?? 0 },
        {
          label: "Entered grades",
          count: Number(withGradesResult[0]?.count ?? 0),
        },
        {
          label: "Set preferences",
          count: withPrefsResult[0]?.count ?? 0,
        },
        {
          label: "Ran computation",
          count: Number(withComputationsResult[0]?.count ?? 0),
        },
        {
          label: "Upgraded to premium",
          count: premiumResult[0]?.count ?? 0,
        },
      ],
    };
  }),

  subscriptionHealthMetrics: adminProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const thirtyDaysFromNow = new Date(
      now.getTime() + 30 * 24 * 60 * 60 * 1000,
    );

    // Subquery: subscription IDs that have been renewed (appear in renewedFrom)
    const renewedSq = ctx.db
      .selectDistinct({ id: subscriptions.renewedFrom })
      .from(subscriptions)
      .where(isNotNull(subscriptions.renewedFrom))
      .as("renewed_sq");

    const [expiringSoon, expiredNotRenewed] = await Promise.all([
      ctx.db
        .select({ count: count() })
        .from(subscriptions)
        .where(
          and(
            eq(subscriptions.status, "active"),
            gte(subscriptions.expiresAt, now),
            lte(subscriptions.expiresAt, thirtyDaysFromNow),
          ),
        ),

      ctx.db
        .select({ count: count() })
        .from(subscriptions)
        .leftJoin(renewedSq, eq(subscriptions.subscriptionId, renewedSq.id))
        .where(
          and(eq(subscriptions.status, "expired"), isNull(renewedSq.id)),
        ),
    ]);

    const expiringSoonCount = expiringSoon[0]?.count ?? 0;

    return {
      expiringSoonCount,
      revenueAtRisk: expiringSoonCount * 79,
      expiredNotRenewedCount: expiredNotRenewed[0]?.count ?? 0,
    };
  }),

  productUsageMetrics: adminProcedure.query(async ({ ctx }) => {
    const [
      computationsResult,
      topCareersResult,
      apsRaw,
      allPreferences,
      allInterests,
      allCities,
    ] = await Promise.all([
      ctx.db
        .select({
          total: count(),
          stale: sql<number>`SUM(CASE WHEN ${learnerComputedCourses.stale} = 1 THEN 1 ELSE 0 END)`,
        })
        .from(learnerComputedCourses),

      ctx.db
        .select({ label: career.label, count: count() })
        .from(userPreference)
        .innerJoin(career, eq(userPreference.career, career.careerId))
        .where(isNotNull(userPreference.career))
        .groupBy(career.careerId, career.label)
        .orderBy(desc(count()))
        .limit(5),

      ctx.db
        .select({ value: score.score })
        .from(learner)
        .innerJoin(score, eq(learner.scoreId, score.scoreId)),

      ctx.db
        .select({
          interests: userPreference.interests,
          cities: userPreference.cities,
        })
        .from(userPreference),

      ctx.db
        .select({ id: interest.interestId, label: interest.label })
        .from(interest),

      ctx.db.select({ id: cities.id, name: cities.name }).from(cities),
    ]);

    // APS score distribution bucketed
    const buckets: Record<string, number> = {
      "<20": 0,
      "20-29": 0,
      "30-39": 0,
      "40-49": 0,
      "50+": 0,
    };
    for (const { value } of apsRaw) {
      if (value < 20) buckets["<20"]!++;
      else if (value < 30) buckets["20-29"]!++;
      else if (value < 40) buckets["30-39"]!++;
      else if (value < 50) buckets["40-49"]!++;
      else buckets["50+"]!++;
    }
    const apsDistribution = Object.entries(buckets).map(([label, c]) => ({
      label,
      count: c,
    }));

    // Top 5 interests by frequency across all user preferences
    const interestMap = Object.fromEntries(
      allInterests.map((i) => [i.id, i.label]),
    );
    const interestCount: Record<string, number> = {};
    for (const pref of allPreferences) {
      for (const id of pref.interests ?? []) {
        interestCount[id] = (interestCount[id] ?? 0) + 1;
      }
    }
    const topInterests = Object.entries(interestCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([id, c]) => ({ label: interestMap[id] ?? id, count: c }));

    // Top 5 cities by frequency
    const cityMap = Object.fromEntries(allCities.map((c) => [c.id, c.name]));
    const cityCount: Record<string, number> = {};
    for (const pref of allPreferences) {
      for (const id of pref.cities ?? []) {
        cityCount[id] = (cityCount[id] ?? 0) + 1;
      }
    }
    const topCities = Object.entries(cityCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([id, c]) => ({ label: cityMap[id] ?? id, count: c }));

    const total = computationsResult[0]?.total ?? 0;
    const stale = Number(computationsResult[0]?.stale ?? 0);

    return {
      totalComputations: total,
      staleCount: stale,
      staleRate: total > 0 ? Math.round((stale / total) * 100) : 0,
      topCareers: topCareersResult,
      topInterests,
      topCities,
      apsDistribution,
    };
  }),
});
