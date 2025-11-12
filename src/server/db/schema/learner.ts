import { relations } from "drizzle-orm";
import { index, primaryKey, varchar } from "drizzle-orm/mysql-core";
import users from "./user";
import scores from "./score";
import { createTable } from "@/lib/drizzle-helpers";
import grades from "./grade";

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
    gradeId: varchar("grade_id", { length: 255 })
      .notNull()
      .references(() => grades.gradeId),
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
  grade: one(grades, {
    fields: [learners.gradeId],
    references: [grades.gradeId],
  }),
}));

export default learners;
