import { relations } from "drizzle-orm";
import { index, int, primaryKey, varchar } from "drizzle-orm/mysql-core";
import users from "./user";
import scores from "./score";
import { createTable } from "@/lib/drizzle-helpers";

const learners = createTable(
  "learner",
  {
    leanerId: varchar("learner_id", { length: 255 })
      .notNull()
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: varchar("user_id", { length: 255 })
      .notNull()
      .references(() => users.id),
    scoreId: varchar("score_id", { length: 255 })
      .notNull()
      .references(() => scores.scoreId),
    grade: int("grade"),
  },
  (learner) => ({
    compoundKey: primaryKey({
      columns: [learner.leanerId, learner.userId],
    }),
    userIdIdx: index("learner_user_id_idx").on(learner.userId),
  }),
);

export const learnerRelations = relations(learners, ({ one }) => ({
  user: one(users, { fields: [learners.userId], references: [users.id] }),
  score: one(scores, {
    fields: [learners.scoreId],
    references: [scores.scoreId],
  }),
}));

export default learners;
