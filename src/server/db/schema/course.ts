import { decimal, varchar, int } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import varsities from "./varsities";
import faculty from "./faculty";
import career from "./career";
import interest from "./interest";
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

export const courseInterestsRelations = relations(courseInterests, ({ one }) => ({
  course: one(courses, {
    fields: [courseInterests.courseId],
    references: [courses.courseId],
  }),
  interest: one(interest, {
    fields: [courseInterests.interestId],
    references: [interest.interestId],
  }),
}));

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
