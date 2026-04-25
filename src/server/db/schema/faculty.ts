import { timestamp, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import { relations } from "drizzle-orm";
import varsities from "./varsities";

const faculty = createTable("faculty", {
  facultyId: varchar("faculty_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  varsityId: varchar("varsity_id", { length: 255 })
    .notNull()
    .references(() => varsities.varsityId, { onDelete: "cascade" }),
  deletedAt: timestamp("deleted_at", { mode: "date" }),
});

export const facultyRelations = relations(faculty, ({ one }) => ({
  varsity: one(varsities, {
    fields: [faculty.varsityId],
    references: [varsities.varsityId],
  }),
}));

export default faculty;
