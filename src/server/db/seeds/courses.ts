import { type db } from "@/server/db";
import courses from "./data/courses.json";
import { courses as course, varsities } from "../schema";
import { eq } from "drizzle-orm";

export default async function seed(db: db) {
  const faculties = await db.query.faculty.findMany();

  for (const c of courses) {
    const varsity = await db.query.varsities.findFirst({
      where: eq(varsities.alias, c.varsity),
    });

    if (!varsities) continue;

    await db.insert(course).values(
      c.courses.map((cc) => {
        const faculty = faculties.find((f) => f.name === cc.faculty);
        return {
          name: cc.name,
          varsityId: varsity?.varsityId ?? "",
          facultyId: faculty?.facultyId ?? "",
        };
      }),
    );
  }
}
