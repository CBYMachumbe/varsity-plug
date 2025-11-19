import { decimal, boolean, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import courses from "./course";
import subject from "./subjects";
import { relations } from "drizzle-orm";

const courseSubjects = createTable("courseSubject", {
  courseSubjectId: varchar("course_subject_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  minimumRequiredMark: decimal("minimum_required_mark").notNull(),
  isRequired: boolean("is_required").notNull().default(true),
  courseId: varchar("course_id", { length: 255 })
    .notNull()
    .references(() => courses.courseId),
  subjectId: varchar("subject_id", { length: 255 })
    .notNull()
    .references(() => subject.subjectId),
});

export const courseSubjectRelations = relations(courseSubjects, ({ one }) => ({
  courses: one(courses, {
    fields: [courseSubjects.courseId],
    references: [courses.courseId],
  }),
  subjects: one(subject, {
    fields: [courseSubjects.subjectId],
    references: [subject.subjectId],
  }),
}));

export default courseSubjects;
