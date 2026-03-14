import { type db } from "@/server/db";
import cityData from "./data/cities.json";
import { cities } from "../schema";

export default async function seed(db: db) {
  const province = await db.query.provinces.findMany();
  const seedCities = cityData.map((city) => {
    const provinceId = province.find((p) => p.name === city.provinceName)?.id;
    if (!provinceId) {
      throw new Error(`Province not found for city: ${city.name}`);
    }
    return {
      ...city,
      provinceId,
    };
  });
  await db.insert(cities).values(seedCities);
}
