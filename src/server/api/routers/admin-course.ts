import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { courses, courseSubjects, courseCareers, courseInterests } from "@/server/db/schema";
import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";

const subjectRequirementSchema = z.object({
  subjectId: z.string(),
  minimumRequiredMark: z.number().min(0).max(100),
  isRequired: z.boolean().default(true),
});

const courseInput = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  minimumAPS: z.number().min(0),
  programType: z.string().min(1),
  nqfLevel: z.string().max(3),
  qualificationType: z.string().min(1),
  yearsOfStudy: z.number().int().min(1),
  varsityId: z.string(),
  facultyId: z.string(),
  subjects: z.array(subjectRequirementSchema).default([]),
  careerIds: z.array(z.string()).default([]),
  interestIds: z.array(z.string()).default([]),
});

export const adminCourseRouter = createTRPCRouter({
  getByVarsityId: adminProcedure
    .input(z.object({ varsityId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.query.courses.findMany({
        where: and(
          eq(courses.varsityId, input.varsityId),
          isNull(courses.deletedAt),
        ),
        with: { faculty: true },
        orderBy: (c, { asc }) => [asc(c.name)],
      });
    }),

  getById: adminProcedure
    .input(z.object({ courseId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.query.courses.findFirst({
        where: and(
          eq(courses.courseId, input.courseId),
          isNull(courses.deletedAt),
        ),
        with: {
          faculty: true,
          courseSubjects: { with: { subjects: true } },
          careers: { with: { career: true } },
          interests: { with: { interest: true } },
        },
      });
    }),

  create: adminProcedure
    .input(courseInput)
    .mutation(async ({ ctx, input }) => {
      const { subjects, careerIds, interestIds, minimumAPS, ...rest } = input;
      const courseId = crypto.randomUUID();

      await ctx.db.insert(courses).values({
        courseId,
        ...rest,
        minimumAPS: minimumAPS.toString(),
      });

      if (subjects.length > 0) {
        await ctx.db.insert(courseSubjects).values(
          subjects.map((s) => ({
            courseId,
            subjectId: s.subjectId,
            minimumRequiredMark: s.minimumRequiredMark.toString(),
            isRequired: s.isRequired,
          })),
        );
      }

      if (careerIds.length > 0) {
        await ctx.db.insert(courseCareers).values(
          careerIds.map((careerId) => ({ courseId, careerId })),
        );
      }

      if (interestIds.length > 0) {
        await ctx.db.insert(courseInterests).values(
          interestIds.map((interestId) => ({ courseId, interestId })),
        );
      }

      return { courseId };
    }),

  update: adminProcedure
    .input(z.object({ courseId: z.string() }).merge(courseInput.partial()))
    .mutation(async ({ ctx, input }) => {
      const { courseId, subjects, careerIds, interestIds, minimumAPS, ...rest } = input;

      await ctx.db
        .update(courses)
        .set({
          ...rest,
          ...(minimumAPS !== undefined && { minimumAPS: minimumAPS.toString() }),
        })
        .where(eq(courses.courseId, courseId));

      if (subjects !== undefined) {
        await ctx.db.delete(courseSubjects).where(eq(courseSubjects.courseId, courseId));
        if (subjects.length > 0) {
          await ctx.db.insert(courseSubjects).values(
            subjects.map((s) => ({
              courseId,
              subjectId: s.subjectId,
              minimumRequiredMark: s.minimumRequiredMark.toString(),
              isRequired: s.isRequired,
            })),
          );
        }
      }

      if (careerIds !== undefined) {
        await ctx.db.delete(courseCareers).where(eq(courseCareers.courseId, courseId));
        if (careerIds.length > 0) {
          await ctx.db.insert(courseCareers).values(
            careerIds.map((careerId) => ({ courseId, careerId })),
          );
        }
      }

      if (interestIds !== undefined) {
        await ctx.db.delete(courseInterests).where(eq(courseInterests.courseId, courseId));
        if (interestIds.length > 0) {
          await ctx.db.insert(courseInterests).values(
            interestIds.map((interestId) => ({ courseId, interestId })),
          );
        }
      }
    }),

  softDelete: adminProcedure
    .input(z.object({ courseId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(courses)
        .set({ deletedAt: new Date() })
        .where(eq(courses.courseId, input.courseId));
    }),
});
