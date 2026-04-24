import { and, count, eq, gte, or, sql } from "drizzle-orm";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { subscriptions, user } from "@/server/db/schema";

export const analyticsRouter = createTRPCRouter({
  revenueMetrics: adminProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const twentyEightDaysAgo = new Date(
      now.getTime() - 28 * 24 * 60 * 60 * 1000,
    );

    const [activeResult, usersResult, churnResult, newSubsByWeek] =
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
          .from(user),

        // Subscriptions that churned (expired/cancelled) within the last 30 days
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

        // New subscriptions grouped by ISO week for the last 4 weeks
        ctx.db
          .select({
            week: sql<string>`DATE_FORMAT(${subscriptions.startDate}, '%Y-%u')`,
            weekNum: sql<number>`WEEK(${subscriptions.startDate})`,
            count: count(),
          })
          .from(subscriptions)
          .where(gte(subscriptions.startDate, twentyEightDaysAgo))
          .groupBy(
            sql`DATE_FORMAT(${subscriptions.startDate}, '%Y-%u')`,
            sql`WEEK(${subscriptions.startDate})`,
          ),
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

    // Add label to subscription data
    const newSubsByWeekWithLabel = newSubsByWeek.map((row) => ({
      ...row,
      label: `Wk ${row.weekNum}`,
    }));

    return {
      activeSubscriptions: activeCount,
      mrr: Math.round((activeCount * 79) / 12),
      arr: activeCount * 79,
      newSubscriptionsByWeek: newSubsByWeekWithLabel,
      churnedLast30Days: churned,
      churnRate,
      totalUsers,
      premiumUsers,
      conversionRate,
    };
  }),
});
