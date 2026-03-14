import { varchar, text } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

const career = createTable("career", {
  careerId: varchar("career_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  label: varchar("label", { length: 255 }).notNull(),
  icon: varchar("icon", { length: 255 }).notNull(),
  example: text("example").notNull(),
});

export default career;
