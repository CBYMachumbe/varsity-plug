import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { varsities, varsityCities, faculty, courses } from "@/server/db/schema";
import { and, count, eq, isNull } from "drizzle-orm";
import { z } from "zod";

const varsityInput = z.object({
  name: z.string().min(1),
  alias: z.string().min(1).max(10),
  avatar: z.string().default(""),
  banner: z.string().default(""),
  location: z.string().min(1),
  hue: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  isPublic: z.boolean(),
  description: z.string().max(1024),
  website: z.string().url(),
  applicationStartDate: z.string(),
  applicationEndDate: z.string(),
  applicationUrl: z.string().url(),
  cityIds: z.array(z.string()).default([]),
});

export const adminVarsityRouter = createTRPCRouter({
  getAll: adminProcedure.query(async ({ ctx }) => {
    const unis = await ctx.db.query.varsities.findMany({
      where: isNull(varsities.deletedAt),
      with: { cities: { with: { city: true } } },
    });

    const counts = await ctx.db
      .select({ varsityId: courses.varsityId, count: count() })
      .from(courses)
      .where(isNull(courses.deletedAt))
      .groupBy(courses.varsityId);

    const countMap = Object.fromEntries(counts.map((r) => [r.varsityId, r.count]));

    return unis.map((u) => ({
      ...u,
      courseCount: countMap[u.varsityId] ?? 0,
    }));
  }),

  getById: adminProcedure
    .input(z.object({ varsityId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.query.varsities.findFirst({
        where: and(
          eq(varsities.varsityId, input.varsityId),
          isNull(varsities.deletedAt),
        ),
        with: { cities: { with: { city: true } } },
      });
    }),

  create: adminProcedure
    .input(varsityInput)
    .mutation(async ({ ctx, input }) => {
      const { cityIds, applicationStartDate, applicationEndDate, ...rest } = input;
      const varsityId = crypto.randomUUID();

      await ctx.db.insert(varsities).values({
        varsityId,
        ...rest,
        applicationStartDate: new Date(applicationStartDate),
        applicationEndDate: new Date(applicationEndDate),
      });

      if (cityIds.length > 0) {
        await ctx.db.insert(varsityCities).values(
          cityIds.map((cityId) => ({ varsityId, cityId })),
        );
      }

      return { varsityId };
    }),

  update: adminProcedure
    .input(z.object({ varsityId: z.string() }).merge(varsityInput.partial()))
    .mutation(async ({ ctx, input }) => {
      const { varsityId, cityIds, applicationStartDate, applicationEndDate, ...rest } = input;

      await ctx.db
        .update(varsities)
        .set({
          ...rest,
          ...(applicationStartDate && { applicationStartDate: new Date(applicationStartDate) }),
          ...(applicationEndDate && { applicationEndDate: new Date(applicationEndDate) }),
        })
        .where(eq(varsities.varsityId, varsityId));

      if (cityIds !== undefined) {
        await ctx.db.delete(varsityCities).where(eq(varsityCities.varsityId, varsityId));
        if (cityIds.length > 0) {
          await ctx.db.insert(varsityCities).values(
            cityIds.map((cityId) => ({ varsityId, cityId })),
          );
        }
      }
    }),

  softDelete: adminProcedure
    .input(z.object({ varsityId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const now = new Date();
      await ctx.db
        .update(varsities)
        .set({ deletedAt: now })
        .where(eq(varsities.varsityId, input.varsityId));

      await ctx.db
        .update(courses)
        .set({ deletedAt: now })
        .where(eq(courses.varsityId, input.varsityId));

      await ctx.db
        .update(faculty)
        .set({ deletedAt: now })
        .where(eq(faculty.varsityId, input.varsityId));
    }),
});
