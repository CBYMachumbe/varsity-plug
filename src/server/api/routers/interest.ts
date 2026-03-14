import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const interestRouter = createTRPCRouter({
  getAllInterests: publicProcedure.query(async ({ ctx }) => {
    const interests = await ctx.db.query.interest.findMany();
    return {
      interests,
    };
  }),
});