import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { courses, faculty } from "@/server/db/schema";
import { and, count, eq, inArray, like } from "drizzle-orm";
import { z } from "zod";

export const varsityRouter = createTRPCRouter({
  getVarsityByAlias: publicProcedure
    .input(z.object({ alias: z.string() }))
    .query(async ({ ctx, input }) => {
      const varsity = await ctx.db.query.varsities.findFirst({
        where: (uni, { eq }) => eq(uni.alias, input.alias.toLocaleUpperCase()),
      });

      if (!varsity) return null;

      const isPremium = ctx.session?.user?.plan === "premium";

      const countResult = await ctx.db
        .select({ value: count() })
        .from(courses)
        .where(eq(courses.varsityId, varsity.varsityId));
      const totalCourses = countResult[0]?.value ?? 0;

      // Fetch the distinct faculties that have courses at this varsity (for filter buttons)
      const courseFacultyIds = await ctx.db
        .selectDistinct({ facultyId: courses.facultyId })
        .from(courses)
        .where(eq(courses.varsityId, varsity.varsityId));

      const facultyIds = courseFacultyIds.map((r) => r.facultyId);
      const faculties =
        facultyIds.length > 0
          ? await ctx.db.query.faculty.findMany({
              where: inArray(faculty.facultyId, facultyIds),
            })
          : [];

      return {
        ...varsity,
        coursesLocked: !isPremium,
        totalCourses,
        faculties,
      };
    }),

  getVarsityCourses: publicProcedure
    .input(
      z.object({
        varsityId: z.string(),
        search: z.string().default(""),
        facultyId: z.string().optional(),
        page: z.number().int().min(0).default(0),
        pageSize: z.number().int().min(1).max(50).default(12),
      }),
    )
    .query(async ({ ctx, input }) => {
      const isPremium = ctx.session?.user?.plan === "premium";
      if (!isPremium) {
        return { courses: [], totalCourses: 0, totalPages: 0 };
      }

      const { varsityId, search, facultyId, page, pageSize } = input;

      const conditions = [eq(courses.varsityId, varsityId)];
      if (search.trim()) conditions.push(like(courses.name, `%${search.trim()}%`));
      if (facultyId) conditions.push(eq(courses.facultyId, facultyId));

      const where = and(...conditions);

      const countResult = await ctx.db
        .select({ value: count() })
        .from(courses)
        .where(where);
      const totalCourses = countResult[0]?.value ?? 0;
      const totalPages = Math.max(1, Math.ceil(totalCourses / pageSize));

      const result = await ctx.db.query.courses.findMany({
        where,
        with: { faculty: true },
        limit: pageSize,
        offset: page * pageSize,
        orderBy: (c, { asc }) => [asc(c.name)],
      });

      return { courses: result, totalCourses, totalPages };
    }),

  getAllVarsities: publicProcedure.query(async ({ ctx }) => {
    const universities = await ctx.db.query.varsities.findMany();
    return universities.map((uni) => ({
      ...uni,
      alias: uni.alias.toLowerCase(),
      type: uni.isPublic ? "Public" : "Private",
    }));
  }),
});
