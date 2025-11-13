import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import varsities from "./varsities";
import faculty from "./faculty";
import { relations } from "drizzle-orm";

const courses = createTable("course", {
  courseId: varchar("course_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  varsityId: varchar("varsity_id", { length: 255 })
    .notNull()
    .references(() => varsities.varsityId),
  facultyId: varchar("faculty_id", { length: 255 })
    .notNull()
    .references(() => faculty.facultyId),
});

export const courseRelations = relations(courses, ({ one }) => ({
  varsity: one(varsities, {
    fields: [courses.varsityId],
    references: [varsities.varsityId],
  }),
  faculty: one(faculty, {
    fields: [courses.facultyId],
    references: [faculty.facultyId],
  }),
}));

export default courses;
