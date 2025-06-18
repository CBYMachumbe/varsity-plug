import { varchar, decimal, primaryKey } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { createTable } from "@/lib/drizzle-helpers";
import learners from "./learner";
import grades from "./grade";
import subject from "./subjects";

const learnerGrades = createTable(
  "learner-grade",
  {
    leanerId: varchar("learner_id", { length: 255 })
      .notNull()
      .references(() => learners.leanerId),
    gradeId: varchar("grade_id", { length: 255 })
      .notNull()
      .references(() => grades.gradeId),
    subjectId: varchar("subject_id", { length: 255 })
      .notNull()
      .references(() => subject.subjectId),
    mark: decimal("mark").$defaultFn(() => "0.00"),
  },
  (learnerGrade) => ({
    compoundKey: primaryKey({
      columns: [
        learnerGrade.leanerId,
        learnerGrade.gradeId,
        learnerGrade.subjectId,
      ],
    }),
  }),
);

export const leanerGradeRelations = relations(learnerGrades, ({ one }) => ({
  leaner: one(learners, {
    fields: [learnerGrades.leanerId],
    references: [learners.leanerId],
  }),
  grade: one(grades, {
    fields: [learnerGrades.gradeId],
    references: [grades.gradeId],
  }),
  subject: one(subject, {
    fields: [learnerGrades.subjectId],
    references: [subject.subjectId],
  }),
}));

export default learnerGrades;
