import { type db } from "@/server/db";
import varsityCityData from "./data/varsity-cities.json";
import { varsityCities } from "../schema";

export default async function seed(db: db) {
  const cities = await db.query.cities.findMany();
  const varsities = await db.query.varsities.findMany();

  for (const vc of varsityCityData) {
    const city = cities.find((c) => c.name === vc.cityName);
    const varsity = varsities.find(
      (v) =>
        v.alias.toLocaleLowerCase() === vc.varsityAlias.toLocaleLowerCase(),
    );

    if (city && varsity) {
      await db.insert(varsityCities).values({
        varsityId: varsity.varsityId,
        cityId: city.id,
      });
    }
  }
}
