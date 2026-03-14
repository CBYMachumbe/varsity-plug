import { relations } from "drizzle-orm";
import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import cities from "./city";

const provinces = createTable("province", {
  id: varchar("id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
});

export const provincesRelations = relations(provinces, ({ many }) => ({
  cities: many(cities),
}));

export default provinces;
