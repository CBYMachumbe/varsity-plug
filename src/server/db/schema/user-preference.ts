import { json, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import { relations } from "drizzle-orm";
import users from "./user";

const userPreference = createTable("user_preference", {
  userId: varchar("user_id", { length: 255 })
    .notNull()
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  interests: json("interests").$type<string[]>().notNull(),
  career: varchar("career", { length: 255 }),
  customCareer: varchar("custom_career", { length: 255 }),
  cities: json("cities").$type<string[]>().notNull(),
});

export const userPreferenceRelations = relations(userPreference, ({ one }) => ({
  user: one(users, {
    fields: [userPreference.userId],
    references: [users.id],
  }),
}));

export default userPreference;