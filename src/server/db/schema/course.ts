import { decimal, boolean, varchar, int, text, timestamp } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import varsities from "./varsities";
import faculty from "./faculty";
import career from "./career";
import interest from "./interest";
import subject from "./subjects";
import { relations } from "drizzle-orm";

const courses = createTable("course", {
  courseId: varchar("course_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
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
  deletedAt: timestamp("deleted_at", { mode: "date" }),
});

export const courseSubjects = createTable("courseSubject", {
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

export const courseCareers = createTable("course_career", {
  id: varchar("id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  courseId: varchar("course_id", { length: 255 })
    .notNull()
    .references(() => courses.courseId, { onDelete: "cascade" }),
  careerId: varchar("career_id", { length: 255 })
    .notNull()
    .references(() => career.careerId, { onDelete: "cascade" }),
});

export const courseInterests = createTable("course_interest", {
  id: varchar("id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  courseId: varchar("course_id", { length: 255 })
    .notNull()
    .references(() => courses.courseId, { onDelete: "cascade" }),
  interestId: varchar("interest_id", { length: 255 })
    .notNull()
    .references(() => interest.interestId, { onDelete: "cascade" }),
});

export const courseSubjectRelations = relations(courseSubjects, ({ one }) => ({
  course: one(courses, {
    fields: [courseSubjects.courseId],
    references: [courses.courseId],
  }),
  subjects: one(subject, {
    fields: [courseSubjects.subjectId],
    references: [subject.subjectId],
  }),
}));

export const courseCareersRelations = relations(courseCareers, ({ one }) => ({
  course: one(courses, {
    fields: [courseCareers.courseId],
    references: [courses.courseId],
  }),
  career: one(career, {
    fields: [courseCareers.careerId],
    references: [career.careerId],
  }),
}));

export const courseInterestsRelations = relations(
  courseInterests,
  ({ one }) => ({
    course: one(courses, {
      fields: [courseInterests.courseId],
      references: [courses.courseId],
    }),
    interest: one(interest, {
      fields: [courseInterests.interestId],
      references: [interest.interestId],
    }),
  }),
);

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
  careers: many(courseCareers),
  interests: many(courseInterests),
}));

export default courses;
