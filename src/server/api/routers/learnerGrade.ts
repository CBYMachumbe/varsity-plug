import { calculateAPSScore } from "@/lib/helpers/aps-score";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { learner, learnerGrade, score } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

export const learnerGradeRouter = createTRPCRouter({
  createOrUpdateLearnerGrade: protectedProcedure
    .input(
      z.object({
        gradeId: z.string(),
        learnerId: z.string(),
        marks: z.array(
          z.object({
            subjectId: z.string(),
            category: z.string(),
            obtainedMarks: z.number(),
          }),
        ),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const existingEntries = await ctx.db.query.learnerGrade.findMany({
        where: eq(learnerGrade.leanerId, input.learnerId),
      });

      if (existingEntries.length > 0) {
        await ctx.db
          .delete(learnerGrade)
          .where(eq(learnerGrade.leanerId, input.learnerId));
      }

      // learner has no entries yet
      const learnerGradeEntries = input.marks.map((mark) => ({
        leanerId: input.learnerId,
        gradeId: input.gradeId,
        subjectId: mark.subjectId,
        mark: String(mark.obtainedMarks.toFixed(2)),
      }));

      await ctx.db.insert(learnerGrade).values(learnerGradeEntries);

      const dbLearner = await ctx.db.query.learner.findFirst({
        where: eq(learner.leanerId, input.learnerId),
      });

      return await ctx.db
        .update(score)
        .set({
          score: calculateAPSScore(
            input.marks.map((m) => ({
              category: m.category,
              mark: m.obtainedMarks,
            })),
          ),
        })
        .where(eq(score.scoreId, dbLearner!.scoreId));
    }),
  getLearnerGrades: protectedProcedure.query(async ({ ctx }) => {
    const dbLearner = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, ctx.session.user.id),
    });

    if (!dbLearner) {
      throw new Error("Learner not found");
    }

    return await ctx.db.query.learnerGrade.findMany({
      where: eq(learnerGrade.leanerId, dbLearner.leanerId),
      with: { grade: true, subject: true },
    });
  }),
});
