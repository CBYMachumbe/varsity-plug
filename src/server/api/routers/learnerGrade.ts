import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { learner, learnerGrade } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export const learnerGradeRouter = createTRPCRouter({
  getLearnerGrade: protectedProcedure.query(async ({ ctx }) => {
    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
    });

    if (!dbLearner) {
      throw new Error("Learner not found");
    }

    return await ctx.db.query.learnerGrade.findFirst({
      where: eq(learnerGrade.leanerId, dbLearner.leanerId),
      with: { grade: true },
    });
  }),
});
