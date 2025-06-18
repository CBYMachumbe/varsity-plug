import { type db } from "@/server/db";
import grades from "./data/grades.json";
import { grade } from "../schema";

export default async function seed(db: db) {
  await db.insert(grade).values(grades);
}
