import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const cityRouter = createTRPCRouter({
  getAllCities: publicProcedure.query(async ({ ctx }) => {
    const cities = await ctx.db.query.cities.findMany({
      with: {
        province: true,
      },
    });
    return cities;
  }),
});
