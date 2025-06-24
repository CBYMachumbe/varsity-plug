import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const subjectRouter = createTRPCRouter({
  getAllSubjects: publicProcedure.query(async ({ ctx }) => {
    const subjects = await ctx.db.query.subject.findMany();
    return {
      subjects: subjects.reduce(
        (groupSubjects, currentSubject) => {
          const category = currentSubject.category;
          (groupSubjects[category] ??= []).push(currentSubject);
          return groupSubjects;
        },
        {} as Record<
          (typeof subjects)[number]["category"],
          (typeof subjects)[number][]
        >,
      ),
    };
  }),
});
