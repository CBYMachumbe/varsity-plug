import { relations, sql } from "drizzle-orm";
import { AnyMySqlColumn, int, timestamp, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import users from "./user";

const subscriptions = createTable("subscription", {
  subscriptionId: varchar("subscription_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: varchar("user_id", { length: 255 })
    .notNull()
    .references(() => users.id),
  paymentProvider: varchar("payment_provider", { length: 50 })
    .default("payfast")
    .notNull(),
  status: varchar("status", { length: 20 }).default("active").notNull(), // "active" | "expired" | "cancelled"
  paymentReference: varchar("payment_reference", { length: 255 }),
  amount: int("amount").notNull(), // in cents, e.g. 7900 = R79.00
  startDate: timestamp("start_date", { mode: "date" })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  renewedFrom: varchar("renewed_from", { length: 255 }).references(
    (): AnyMySqlColumn => subscriptions.subscriptionId,
  ),
  createdAt: timestamp("created_at", { mode: "date" })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const subscriptionRelations = relations(subscriptions, ({ one }) => ({
  user: one(users, {
    fields: [subscriptions.userId],
    references: [users.id],
  }),
}));

export default subscriptions;
