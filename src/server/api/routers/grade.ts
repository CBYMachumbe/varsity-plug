import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { grade } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export const gradeRouter = createTRPCRouter({
  getGrades: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.query.grade.findMany({
      where: eq(grade.year, new Date().getFullYear()),
    });
  }),
});

// TODO: add a job that adds new grade entries for learners at the start of the year
