import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { courses, learner, learnerGrade } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export const computeRouter = createTRPCRouter({
  compute: protectedProcedure.query(async ({ ctx }) => {
    // pull all courses & filter them by with the subjects the learner and their grades
    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
      with: { score: true, grade: true },
    });

    const learnerGrades = await ctx.db.query.learnerGrade.findMany({
      where: eq(learnerGrade.leanerId, dbLearner!.leanerId),
    });

    const dbCourses = await ctx.db.query.courses.findMany({
      where: eq(courses.facultyId, dbLearner!.grade.facultyId),
      with: { courseSubjects: true },
    });

    // console.log("courses", courses);
    console.log("learnerGrades", dbLearner);

    const qualifiedCourses = courses.filter((course) => {
      const courseSubjectIds = course.courseSubjects.map((cs) => cs.subjectId);

      const hasAllSubjects = courseSubjectIds.every((subjectId) =>
        learnerGrades.some((lg) => lg.subjectId === subjectId),
      );

      return hasAllSubjects;
    });

    return qualifiedCourses;
  }),
});
