import { relations } from "drizzle-orm";
import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";
import provinces from "./province";

const cities = createTable("city", {
  id: varchar("id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  provinceId: varchar("province_id", { length: 255 }).notNull(),
});

export const citiesRelations = relations(cities, ({ one }) => ({
  province: one(provinces, {
    fields: [cities.provinceId],
    references: [provinces.id],
  }),
}));

export default cities;
