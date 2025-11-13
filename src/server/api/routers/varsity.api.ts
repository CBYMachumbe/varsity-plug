import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { z } from "zod";

export const varsityRouter = createTRPCRouter({
  getVarsityByAlias: publicProcedure
    .input(z.object({ alias: z.string() }))
    .query(async ({ ctx, input }) => {
      const university = await ctx.db.query.varsities.findFirst({
        where: (uni, { eq }) => eq(uni.alias, input.alias.toLocaleUpperCase()),
        with: {
          courses: {
            with: { faculty: true },
          },
        },
      });
      return university;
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
