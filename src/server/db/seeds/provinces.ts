import { type db } from "@/server/db";
import provinceData from "./data/provinces.json";
import { provinces } from "../schema";

export default async function seed(db: db) {
  await db.insert(provinces).values(provinceData);
}
