import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

const subject = createTable("subject", {
  subjectId: varchar("subject_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  label: varchar("label", { length: 255 }).notNull(),
});

export default subject;
