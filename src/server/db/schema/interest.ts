import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

const interest = createTable("interest", {
  interestId: varchar("interest_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  label: varchar("label", { length: 255 }).notNull(),
  icon: varchar("icon", { length: 255 }).notNull(),
});

export default interest;
