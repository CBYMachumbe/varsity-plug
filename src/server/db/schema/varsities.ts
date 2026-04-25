import { boolean, date, timestamp, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import cities from "./city";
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
  deletedAt: timestamp("deleted_at", { mode: "date" }),
});

export const varsityCities = createTable("varsity_city", {
  id: varchar("id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  varsityId: varchar("varsity_id", { length: 255 })
    .notNull()
    .references(() => varsities.varsityId, { onDelete: "cascade" }),
  cityId: varchar("city_id", { length: 255 })
    .notNull()
    .references(() => cities.id, { onDelete: "cascade" }),
});

export const varsityCityRelations = relations(varsityCities, ({ one }) => ({
  varsity: one(varsities, {
    fields: [varsityCities.varsityId],
    references: [varsities.varsityId],
  }),
  city: one(cities, {
    fields: [varsityCities.cityId],
    references: [cities.id],
  }),
}));

export const varsityRelations = relations(varsities, ({ many }) => ({
  cities: many(varsityCities),
}));

export default varsities;
