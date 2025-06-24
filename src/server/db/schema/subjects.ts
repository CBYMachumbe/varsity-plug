import { varchar, mysqlEnum } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

export const subjectCategories = [
  "Home Language",
  "First Additional Language",
  "Mathematics",
  "Life Orientation",
  "Other",
] as const;

const subjectCategoryEnum = mysqlEnum("category", subjectCategories);

const subject = createTable("subject", {
  subjectId: varchar("subject_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  category: subjectCategoryEnum.notNull(),
  label: varchar("label", { length: 255 }).notNull(),
});

export default subject;
