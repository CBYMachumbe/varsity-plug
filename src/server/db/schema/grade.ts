import { int, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

const grades = createTable("grade", {
  gradeId: varchar("grade_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  label: varchar("label", { length: 255 }).notNull(),
  year: int("year").$defaultFn(() => new Date().getFullYear()),
});

export default grades;
