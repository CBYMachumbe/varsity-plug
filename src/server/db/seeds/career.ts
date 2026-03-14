import { type db } from "@/server/db";
import { career } from "../schema";
import careers from "./data/careers.json";

export default async function seed(db: db) {
  await db.insert(career).values(careers);
}
