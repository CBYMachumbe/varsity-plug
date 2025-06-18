import { int, varchar } from "drizzle-orm/mysql-core";
import { createTable } from "@/lib/drizzle-helpers";

const scores = createTable("score", {
  scoreId: varchar("score_id", { length: 255 })
    .notNull()
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  score: int("score").notNull(),
});

export default scores;
