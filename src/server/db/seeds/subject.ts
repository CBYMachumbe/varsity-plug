import { type db } from "@/server/db";
import { subject } from "../schema";
import { subjectCategories } from "../schema/subjects";
import subjects from "./data/subjects.json";

export default async function seed(db: db) {
  const typedSubjects = subjects.map((s) => ({
    ...s,
    category: (subjectCategories as readonly string[]).includes(s.category)
      ? (s.category as (typeof subjectCategories)[number])
      : "Other",
  }));

  await db.insert(subject).values(typedSubjects);
}
