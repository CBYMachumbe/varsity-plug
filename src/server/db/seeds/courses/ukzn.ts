import { type db } from "@/server/db";
import ukznCourses from "../data/courses/ukzn.json";
import {
  courses as course,
  varsities,
  courseSubjects,
  courseCareers,
  courseInterests,
  career,
  interest,
} from "../../schema";
import { eq } from "drizzle-orm";
import { getLucideIcon } from "../helpers/icon-mapper";

export default async function seed(db: db) {
  // Get all faculties, subjects, careers, and interests from the DB
  const faculties = await db.query.faculty.findMany();
  const subjects = await db.query.subject.findMany();
  const careers = await db.query.career.findMany();
  const interests = await db.query.interest.findMany();

  // Find the varsity by alias
  const varsity = await db.query.varsities.findFirst({
    where: eq(varsities.alias, "ukzn".toLocaleUpperCase()),
  });

  // Loop through each course in the JSON
  for (const c of ukznCourses) {
    if (!varsity) continue;

    // Find the faculty by name
    const faculty = faculties.find((f) => f.name === c.faculty);
    if (!faculty) continue;

    // Insert the course
    const insertedCourseIdResult = await db
      .insert(course)
      .values({
        name: c.name,
        description: c.description,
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

    // Insert course careers if any
    if (c.courseCareers && c.courseCareers.length > 0) {
      for (const cc of c.courseCareers) {
        let careerItem = careers.find((cr) => cr.label === cc);
        if (!careerItem) {
          // Insert the missing career
          const icon = getLucideIcon(cc, "career");
          await db.insert(career).values({
            label: cc,
            icon,
            example: "Professional in this field",
          });
          // Fetch the inserted career
          careerItem = await db.query.career.findFirst({
            where: eq(career.label, cc),
          });
          if (careerItem) {
            careers.push(careerItem); // Add to the array to avoid re-inserting
          }
        }
        if (careerItem) {
          await db.insert(courseCareers).values({
            courseId: insertedCourseId.courseId,
            careerId: careerItem.careerId,
          });
        }
      }
    }

    // Insert course interests if any
    if (c.courseInterests && c.courseInterests.length > 0) {
      for (const ci of c.courseInterests) {
        let interestItem = interests.find((i) => i.label === ci);
        if (!interestItem) {
          // Insert the missing interest
          const icon = getLucideIcon(ci, "interest");
          await db.insert(interest).values({
            label: ci,
            icon,
          });
          // Fetch the inserted interest
          interestItem = await db.query.interest.findFirst({
            where: eq(interest.label, ci),
          });
          if (interestItem) {
            interests.push(interestItem); // Add to the array
          }
        }
        if (interestItem) {
          await db.insert(courseInterests).values({
            courseId: insertedCourseId.courseId,
            interestId: interestItem.interestId,
          });
        }
      }
    }
  }
}
