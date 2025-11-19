import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { courses } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

export const coursesRouter = createTRPCRouter({
  getCourseById: publicProcedure
    .input(
      z.object({
        courseId: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      return await ctx.db.query.courses.findFirst({
        where: eq(courses.courseId, input.courseId),
        with: {
          courseSubjects: {
            with: {
              subjects: true,
            },
          },
        },
      });
    }),

  getAllCourses: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.query.courses.findMany();
  }),
});
