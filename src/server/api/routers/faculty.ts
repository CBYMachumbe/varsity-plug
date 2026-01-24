import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const facultyRouter = createTRPCRouter({
  getFaculties: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.query.faculty.findMany();
  }),
});
