import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const careerRouter = createTRPCRouter({
  getAllCareers: publicProcedure.query(async ({ ctx }) => {
    const careers = await ctx.db.query.career.findMany();
    return {
      careers,
    };
  }),
});
