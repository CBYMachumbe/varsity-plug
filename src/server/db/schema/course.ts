import { decimal, varchar, int } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import varsities from "./varsities";
import faculty from "./faculty";
import { relations } from "drizzle-orm";
import courseSubjects from "./course-subject";

const courses = createTable("course", {
  courseId: varchar("course_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  minimumAPS: decimal("minimum_aps").notNull(),
  programType: varchar("program_type", { length: 255 }).notNull(),
  nqfLevel: varchar("nqf_level", { length: 3 }).notNull(),
  qualificationType: varchar("qualification_type", { length: 255 }).notNull(),
  yearsOfStudy: int("years_of_study").notNull(),
  varsityId: varchar("varsity_id", { length: 255 })
    .notNull()
    .references(() => varsities.varsityId),
  facultyId: varchar("faculty_id", { length: 255 })
    .notNull()
    .references(() => faculty.facultyId),
});

export const courseRelations = relations(courses, ({ one, many }) => ({
  varsity: one(varsities, {
    fields: [courses.varsityId],
    references: [varsities.varsityId],
  }),
  faculty: one(faculty, {
    fields: [courses.facultyId],
    references: [faculty.facultyId],
  }),
  courseSubjects: many(courseSubjects),
}));

export default courses;
