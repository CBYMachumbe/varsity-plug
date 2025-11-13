import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import { relations } from "drizzle-orm";
import courses from "./course";

const faculty = createTable("faculty", {
  facultyId: varchar("faculty_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
});

export const facultyRelations = relations(faculty, ({ many }) => ({
  courses: many(courses),
}));

export default faculty;
