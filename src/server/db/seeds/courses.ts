import { type db } from "@/server/db";
import ujCourses from "./courses/uj";

export default async function seed(db: db) {
  await ujCourses(db);
}
