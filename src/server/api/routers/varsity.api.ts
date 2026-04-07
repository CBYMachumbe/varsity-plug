import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { courses } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

export const varsityRouter = createTRPCRouter({
  getVarsityByAlias: publicProcedure
    .input(z.object({ alias: z.string() }))
    .query(async ({ ctx, input }) => {
      const varsity = await ctx.db.query.varsities.findFirst({
        where: (uni, { eq }) => eq(uni.alias, input.alias.toLocaleUpperCase()),
      });

      if (!varsity) return null;

      const varsityCourses = await ctx.db.query.courses.findMany({
        where: eq(courses.varsityId, varsity.varsityId),
        with: { faculty: true },
      });

      const uni = { ...varsity, courses: varsityCourses };
      console.log(uni);
      return uni;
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
