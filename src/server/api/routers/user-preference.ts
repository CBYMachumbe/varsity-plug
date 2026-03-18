import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import userPreference from "@/server/db/schema/user-preference";
import { z } from "zod";

const preferencesSchema = z.object({
  interests: z.array(z.string()),
  career: z.string().nullable(),
  customCareer: z.string().nullable(),
  cities: z.array(z.string()),
});

export const userPreferenceRouter = createTRPCRouter({
  savePreferences: protectedProcedure
    .input(preferencesSchema)
    .mutation(async ({ ctx, input }) => {
      const { interests, career, customCareer, cities } = input;

      await ctx.db
        .insert(userPreference)
        .values({
          userId: ctx.session.user.id,
          interests,
          career,
          customCareer,
          cities,
        })
        .onDuplicateKeyUpdate({
          set: {
            interests,
            career,
            customCareer,
            cities,
          },
        });

      return { success: true };
    }),

  updatePreferences: protectedProcedure
    .input(preferencesSchema)
    .mutation(async ({ ctx, input }) => {
      const { interests, career, customCareer, cities } = input;

      const existing = await ctx.db.query.userPreference.findFirst({
        where: (userPreference, { eq }) =>
          eq(userPreference.userId, ctx.session.user.id),
      });

      if (!existing) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Preferences not found",
        });
      }

      await ctx.db
        .update(userPreference)
        .set({
          interests,
          career,
          customCareer,
          cities,
        })
        .where((userPreference, { eq }) =>
          eq(userPreference.userId, ctx.session.user.id),
        );

      return { success: true };
    }),

  getPreferences: protectedProcedure.query(async ({ ctx }) => {
    const preferences = await ctx.db.query.userPreference.findFirst({
      where: (userPreference, { eq }) =>
        eq(userPreference.userId, ctx.session.user.id),
    });

    return preferences;
  }),
});
