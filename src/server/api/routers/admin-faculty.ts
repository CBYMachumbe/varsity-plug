import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { faculty } from "@/server/db/schema";
import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";

export const adminFacultyRouter = createTRPCRouter({
  getByVarsityId: adminProcedure
    .input(z.object({ varsityId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.query.faculty.findMany({
        where: and(
          eq(faculty.varsityId, input.varsityId),
          isNull(faculty.deletedAt),
        ),
      });
    }),

  create: adminProcedure
    .input(z.object({ name: z.string().min(1), varsityId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const facultyId = crypto.randomUUID();
      await ctx.db.insert(faculty).values({ facultyId, ...input });
      return { facultyId };
    }),

  update: adminProcedure
    .input(z.object({ facultyId: z.string(), name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(faculty)
        .set({ name: input.name })
        .where(eq(faculty.facultyId, input.facultyId));
    }),

  softDelete: adminProcedure
    .input(z.object({ facultyId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(faculty)
        .set({ deletedAt: new Date() })
        .where(eq(faculty.facultyId, input.facultyId));
    }),
});
