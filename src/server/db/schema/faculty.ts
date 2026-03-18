import { varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

const faculty = createTable("faculty", {
  facultyId: varchar("faculty_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
});

export default faculty;
