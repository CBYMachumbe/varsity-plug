import { relations, sql } from "drizzle-orm";
import { json, timestamp, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import users from "./user";

// Event types representing meaningful product actions in the user funnel
export type UserEventType =
  | "user_registered"
  | "aps_calculated"
  | "courses_computed"
  | "preferences_updated"
  | "report_exported"
  | "upgrade_initiated"
  | "subscription_created";

const userEvents = createTable("user_event", {
  eventId: varchar("event_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: varchar("user_id", { length: 255 })
    .notNull()
    .references(() => users.id),
  eventType: varchar("event_type", { length: 50 })
    .notNull()
    .$type<UserEventType>(),
  metadata: json("metadata").$type<Record<string, unknown>>(),
  // IP and derived geo — nullable since server-to-server events (e.g. PayFast webhook) have no client IP
  ipAddress: varchar("ip_address", { length: 45 }), // 45 chars covers IPv6
  country: varchar("country", { length: 2 }),        // ISO 3166-1 alpha-2, e.g. "ZA"
  region: varchar("region", { length: 100 }),        // province / state
  city: varchar("city", { length: 100 }),
  createdAt: timestamp("created_at", { mode: "date" })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const userEventRelations = relations(userEvents, ({ one }) => ({
  user: one(users, {
    fields: [userEvents.userId],
    references: [users.id],
  }),
}));

export default userEvents;
