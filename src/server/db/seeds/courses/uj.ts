import { type db } from "@/server/db";
import ujCourses from "../data/courses/uj.json";
import { courses as course, varsities, courseSubjects } from "../../schema";
import { eq } from "drizzle-orm";

export default async function seed(db: db) {
  // Get all faculties and subjects from the DB
  const faculties = await db.query.faculty.findMany();
  const subjects = await db.query.subject.findMany();

  // Find the varsity by alias
  const varsity = await db.query.varsities.findFirst({
    where: eq(varsities.alias, "uj"),
  });

  // Loop through each course in the JSON
  for (const c of ujCourses) {
    if (!varsity) continue;

    // Find the faculty by name
    const faculty = faculties.find((f) => f.name === c.faculty);
    if (!faculty) continue;

    // Insert the course
    const insertedCourseIdResult = await db
      .insert(course)
      .values({
        name: c.name,
        minimumAPS: String(c.minimumAPS),
        programType: c.programType,
        nqfLevel: c.NQFLevel,
        qualificationType: c.qualificationType,
        yearsOfStudy: parseInt(c.yearOfStudy, 10) ?? 0,
        varsityId: varsity.varsityId,
        facultyId: faculty.facultyId,
      })
      .$returningId();

    const insertedCourseId = Array.isArray(insertedCourseIdResult)
      ? insertedCourseIdResult[0]
      : insertedCourseIdResult;
    if (!insertedCourseId) continue;

    // Insert course subjects if any
    if (c.courseSubjects && c.courseSubjects.length > 0) {
      for (const cs of c.courseSubjects) {
        const subject = subjects.find((s) => s.label === cs.subject);
        if (!subject) continue;
        await db.insert(courseSubjects).values({
          courseId: insertedCourseId.courseId,
          subjectId: subject.subjectId,
          minimumRequiredMark: cs.minimumRequiredMark,
          isRequired: cs.isRequired ?? true,
        });
      }
    }
  }
}
