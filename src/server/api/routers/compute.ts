import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { isPremium } from "@/lib/helpers/subscription/is-premium";
import { extractIp, logEvent } from "@/lib/analytics/log-event";
import {
  courses,
  courseCareers,
  courseInterests,
  learner,
  learnerComputedCourses,
  learnerGrade,
  userPreference,
  varsityCities,
  varsities,
  user,
} from "@/server/db/schema";
import { and, eq, inArray, or, type SQL } from "drizzle-orm";

const FREE_ELIGIBLE_LIMIT = 5;

const courseWith = {
  varsity: true,
  faculty: true,
  courseSubjects: { with: { subjects: true } },
  careers: { with: { career: true } },
  interests: { with: { interest: true } },
} as const;

interface CourseWithSubjects {
  courseId: string;
  courseSubjects: Array<{
    isRequired: boolean;
    subjectId: string;
    minimumRequiredMark: string | null;
  }>;
}

function calcFitScore(
  course: CourseWithSubjects,
  learnerMarkBySubject: Map<string, number>,
): number {
  const required = course.courseSubjects.filter((cs) => cs.isRequired);
  if (required.length === 0) return 100;
  const total = required.reduce((sum: number, cs) => {
    const learnerMark = learnerMarkBySubject.get(cs.subjectId) ?? 0;
    const minMark = Number(cs.minimumRequiredMark) || 1;
    return sum + Math.min(learnerMark / minMark, 1);
  }, 0);
  return Math.round((total / required.length) * 100);
}

function applyPlanGating<T extends CourseWithSubjects>(
  eligible: T[],
  ineligible: T[],
  learnerMarkBySubject: Map<string, number>,
  premium: boolean,
) {
  const scored = eligible
    .map((c) => ({ ...c, fitScore: calcFitScore(c, learnerMarkBySubject) }))
    .sort((a, b) => b.fitScore - a.fitScore);

  return {
    eligible: premium ? scored : scored.slice(0, FREE_ELIGIBLE_LIMIT),
    ineligible: premium ? ineligible : [],
    totalEligible: eligible.length,
    isPremium: premium,
  };
}

export const computeRouter = createTRPCRouter({
  compute: protectedProcedure.query(async ({ ctx }) => {
    const premium = isPremium(ctx.session.user);

    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
      with: { score: true, grade: true },
    });

    if (!dbLearner) return { eligible: [], ineligible: [], totalEligible: 0, isPremium: premium };

    const [cached, learnerGrades] = await Promise.all([
      ctx.db.query.learnerComputedCourses.findFirst({
        where: and(
          eq(learnerComputedCourses.learnerId, dbLearner.leanerId),
          eq(learnerComputedCourses.stale, false),
        ),
      }),
      ctx.db.query.learnerGrade.findMany({
        where: eq(learnerGrade.leanerId, dbLearner.leanerId),
      }),
    ]);

    const learnerMarkBySubject = new Map(
      learnerGrades.map((lg) => [lg.subjectId, Number(lg.mark ?? 0)]),
    );

    if (cached) {
      const allIds = [
        ...cached.eligibleCourseIds,
        ...cached.ineligibleCourseIds,
      ];
      if (allIds.length === 0) return { eligible: [], ineligible: [], totalEligible: 0, isPremium: premium };

      const cachedCourses = await ctx.db.query.courses.findMany({
        where: inArray(courses.courseId, allIds),
        with: courseWith,
      });

      const eligibleSet = new Set(cached.eligibleCourseIds);
      const eligible = cachedCourses.filter((c) => eligibleSet.has(c.courseId));
      const ineligible = cachedCourses.filter((c) => !eligibleSet.has(c.courseId));

      return applyPlanGating(eligible, ineligible, learnerMarkBySubject, premium);
    }

    // --- Full compute ---

    const preferences = await ctx.db.query.userPreference.findFirst({
      where: eq(userPreference.userId, ctx.session.user.id),
    });

    if (!preferences) return { eligible: [], ineligible: [], totalEligible: 0, isPremium: premium };

    const { cities: cityIds, interests: interestIds, career: careerId } = preferences;

    if (cityIds.length === 0) return { eligible: [], ineligible: [], totalEligible: 0, isPremium: premium };

    const varsityIdsByCities = ctx.db
      .select({ varsityId: varsityCities.varsityId })
      .from(varsityCities)
      .where(inArray(varsityCities.cityId, cityIds));

    const relevanceFilters: SQL[] = [];

    if (careerId) {
      const careerCourseIds = ctx.db
        .select({ courseId: courseCareers.courseId })
        .from(courseCareers)
        .where(eq(courseCareers.careerId, careerId));
      relevanceFilters.push(inArray(courses.courseId, careerCourseIds));
    }

    if (interestIds.length > 0) {
      const interestCourseIds = ctx.db
        .select({ courseId: courseInterests.courseId })
        .from(courseInterests)
        .where(inArray(courseInterests.interestId, interestIds));
      relevanceFilters.push(inArray(courses.courseId, interestCourseIds));
    }

    const filteredCourses = await ctx.db.query.courses.findMany({
      where: and(
        inArray(courses.varsityId, varsityIdsByCities),
        relevanceFilters.length > 0 ? or(...relevanceFilters) : undefined,
      ),
      with: courseWith,
    });

    const isEligible = (course: CourseWithSubjects) =>
      course.courseSubjects
        .filter((cs) => cs.isRequired)
        .every(
          (cs) =>
            (learnerMarkBySubject.get(cs.subjectId) ?? 0) >=
            Number(cs.minimumRequiredMark),
        );

    const eligible = filteredCourses.filter((c) => isEligible(c));
    const ineligible = filteredCourses.filter((c) => !isEligible(c));

    // Save / update cache
    await ctx.db
      .insert(learnerComputedCourses)
      .values({
        learnerId: dbLearner.leanerId,
        eligibleCourseIds: eligible.map((c) => c.courseId),
        ineligibleCourseIds: ineligible.map((c) => c.courseId),
        stale: false,
      })
      .onDuplicateKeyUpdate({
        set: {
          eligibleCourseIds: eligible.map((c) => c.courseId),
          ineligibleCourseIds: ineligible.map((c) => c.courseId),
          stale: false,
          computedAt: new Date(),
        },
      });

    await logEvent({
      userId: ctx.session.user.id,
      eventType: "courses_computed",
      metadata: { eligibleCount: eligible.length, ineligibleCount: ineligible.length },
      ip: extractIp(ctx.headers),
    });

    return applyPlanGating(eligible, ineligible, learnerMarkBySubject, premium);
  }),

  getComputedResult: protectedProcedure.query(async ({ ctx }) => {
    const dbUser = await ctx.db.query.user.findFirst({
      where: eq(user.id, ctx.session.user.id),
    });

    if (!dbUser) {
      throw new Error("User not found");
    }

    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, dbUser.id),
    });

    if (!dbLearner) {
      throw new Error("Learner profile not found");
    }

    const result = await ctx.db.query.learnerComputedCourses.findFirst({
      where: eq(learnerComputedCourses.learnerId, dbLearner.leanerId),
    });
    return result;
  }),

  deadlineReminders: protectedProcedure.query(async ({ ctx }) => {
    const premium = isPremium(ctx.session.user);

    if (!premium) {
      return { isPremium: false, deadlines: [] as Deadline[] };
    }

    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
    });

    if (!dbLearner) return { isPremium: true, deadlines: [] as Deadline[] };

    const cached = await ctx.db.query.learnerComputedCourses.findFirst({
      where: eq(learnerComputedCourses.learnerId, dbLearner.leanerId),
    });

    if (!cached || cached.eligibleCourseIds.length === 0) {
      return { isPremium: true, deadlines: [] as Deadline[] };
    }

    const eligibleCourses = await ctx.db.query.courses.findMany({
      where: inArray(courses.courseId, cached.eligibleCourseIds),
      columns: { varsityId: true },
    });

    const varsityIds = [...new Set(eligibleCourses.map((c) => c.varsityId))];

    const unis = await ctx.db.query.varsities.findMany({
      where: inArray(varsities.varsityId, varsityIds),
      columns: {
        varsityId: true,
        name: true,
        alias: true,
        applicationStartDate: true,
        applicationEndDate: true,
        applicationUrl: true,
      },
    });

    const now = new Date();

    const deadlines: Deadline[] = unis
      .map((uni) => {
        const end = new Date(uni.applicationEndDate);
        const daysRemaining = Math.ceil(
          (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
        );
        return {
          varsityId: uni.varsityId,
          name: uni.name,
          alias: uni.alias,
          applicationUrl: uni.applicationUrl,
          applicationEndDate: uni.applicationEndDate,
          daysRemaining,
          isOpen: daysRemaining > 0,
        };
      })
      .sort((a, b) => a.daysRemaining - b.daysRemaining);

    return { isPremium: true, deadlines };
  }),
});

type Deadline = {
  varsityId: string;
  name: string;
  alias: string;
  applicationUrl: string;
  applicationEndDate: Date;
  daysRemaining: number;
  isOpen: boolean;
};
