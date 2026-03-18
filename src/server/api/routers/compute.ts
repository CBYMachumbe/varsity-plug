import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import {
  courses,
  learner,
  learnerGrade,
  userPreference,
  varsityCities,
  courseCareers,
  courseInterests,
} from "@/server/db/schema";
import { and, eq, inArray, or, type SQL } from "drizzle-orm";

export const computeRouter = createTRPCRouter({
  compute: protectedProcedure.query(async ({ ctx }) => {
    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
      with: { score: true, grade: true },
    });

    const learnerGrades = await ctx.db.query.learnerGrade.findMany({
      where: eq(learnerGrade.leanerId, dbLearner!.leanerId),
    });

    const preferences = await ctx.db.query.userPreference.findFirst({
      where: eq(userPreference.userId, ctx.session.user.id),
    });

    console.log("Learner Preferences:", preferences);

    if (!preferences) return [];

    const {
      cities: cityIds,
      interests: interestIds,
      career: careerId,
    } = preferences;

    if (cityIds.length === 0) return [];

    // Subquery: varsity IDs whose cities match the user's preferred cities
    const varsityIdsByCities = ctx.db
      .select({ varsityId: varsityCities.varsityId })
      .from(varsityCities)
      .where(inArray(varsityCities.cityId, cityIds));

    console.log("Varsity IDs by Cities:", varsityIdsByCities);

    // Relevance filters: career match OR interest match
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
      with: {
        varsity: true,
        faculty: true,
        courseSubjects: { with: { subjects: true } },
        careers: { with: { career: true } },
        interests: { with: { interest: true } },
      },
    });

    console.log("Filtered Courses:", filteredCourses);

    // Build a lookup of the learner's mark per subject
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

    return {
      eligible: filteredCourses.filter((c) => isEligible(c)),
      ineligible: filteredCourses.filter((c) => !isEligible(c)),
    };
  }),
});
