import { type db } from "@/server/db";
import { interest } from "../schema";
import interests from "./data/interests.json";

export default async function seed(db: db) {
  await db.insert(interest).values(interests);
}