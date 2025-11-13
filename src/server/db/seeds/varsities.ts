import { type db } from "@/server/db";
import varsityData from "./data/varsities.json";
import { varsities } from "../schema";

export default async function seed(db: db) {
  await db.insert(varsities).values(
    varsityData.map((varsity) => ({
      ...varsity,
      applicationStartDate: new Date(varsity.applicationStartDate),
      applicationEndDate: new Date(varsity.applicationEndDate),
    })),
  );
}
