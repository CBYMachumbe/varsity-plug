import { boolean, date, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import courses from "./course";
import { relations } from "drizzle-orm";

const varsities = createTable("varsities", {
  varsityId: varchar("varsity_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  alias: varchar("alias", { length: 10 }).notNull(),
  avatar: varchar("avatar", { length: 255 }).notNull(),
  banner: varchar("banner", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  hue: varchar("hue", { length: 7 }).notNull(),
  isPublic: boolean("is_public").notNull().default(true),
  description: varchar("description", { length: 1024 }).notNull(),
  website: varchar("website", { length: 255 }).notNull(),
  applicationStartDate: date("application_start_date").notNull(),
  applicationEndDate: date("application_end_date").notNull(),
  applicationUrl: varchar("application_url", { length: 255 }).notNull(),
});

export const varsityRelations = relations(varsities, ({ many }) => ({
  courses: many(courses),
}));

export default varsities;
