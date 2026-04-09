import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import {
  courses,
  courseCareers,
  courseInterests,
  learner,
  learnerComputedCourses,
  learnerGrade,
  userPreference,
  varsityCities,
  user,
} from "@/server/db/schema";
import { and, eq, inArray, or, type SQL } from "drizzle-orm";
import { z } from "zod";

const courseWith = {
  varsity: true,
  faculty: true,
  courseSubjects: { with: { subjects: true } },
  careers: { with: { career: true } },
  interests: { with: { interest: true } },
} as const;

export const computeRouter = createTRPCRouter({
  compute: protectedProcedure.query(async ({ ctx }) => {
    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
      with: { score: true, grade: true },
    });

    if (!dbLearner) return { eligible: [], ineligible: [] };

    // Return cached result if it is not stale
    const cached = await ctx.db.query.learnerComputedCourses.findFirst({
      where: and(
        eq(learnerComputedCourses.learnerId, dbLearner.leanerId),
        eq(learnerComputedCourses.stale, false),
      ),
    });

    if (cached) {
      const allIds = [
        ...cached.eligibleCourseIds,
        ...cached.ineligibleCourseIds,
      ];
      if (allIds.length === 0) return { eligible: [], ineligible: [] };

      const cachedCourses = await ctx.db.query.courses.findMany({
        where: inArray(courses.courseId, allIds),
        with: courseWith,
      });

      const eligibleSet = new Set(cached.eligibleCourseIds);
      return {
        eligible: cachedCourses.filter((c) => eligibleSet.has(c.courseId)),
        ineligible: cachedCourses.filter((c) => !eligibleSet.has(c.courseId)),
      };
    }

    // --- Full compute ---

    const [learnerGrades, preferences] = await Promise.all([
      ctx.db.query.learnerGrade.findMany({
        where: eq(learnerGrade.leanerId, dbLearner.leanerId),
      }),
      ctx.db.query.userPreference.findFirst({
        where: eq(userPreference.userId, ctx.session.user.id),
      }),
    ]);

    if (!preferences) return { eligible: [], ineligible: [] };

    const {
      cities: cityIds,
      interests: interestIds,
      career: careerId,
    } = preferences;

    if (cityIds.length === 0) return { eligible: [], ineligible: [] };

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

    const learnerMarkBySubject = new Map(
      learnerGrades.map((lg) => [lg.subjectId, Number(lg.mark ?? 0)]),
    );

    const isEligible = (course: (typeof filteredCourses)[number]) =>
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

    return { eligible, ineligible };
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
});
