import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { learner } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

export const learnerRouter = createTRPCRouter({
  getLearner: protectedProcedure.query(async ({ ctx }) => {
    return await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
      with: { score: true, grade: true },
    });
  }),
  createLearnerGrade: protectedProcedure
    .input(
      z.object({
        leanerId: z.string(),
        gradeId: z.string(),
        scoreId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(learner).values({
        gradeId: input.gradeId,
        leanerId: input.leanerId,
        userId: ctx.session.user.id,
        scoreId: input.scoreId,
      });
    }),
  updateLearnerGrade: protectedProcedure
    .input(z.object({ leanerId: z.string(), gradeId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(learner)
        .set({
          gradeId: input.gradeId,
        })
        .where(eq(learner.leanerId, input.leanerId));
    }),
});
