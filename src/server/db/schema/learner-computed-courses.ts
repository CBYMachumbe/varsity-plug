import { boolean, json, timestamp, varchar } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { createTable } from "@/lib/drizzle-helpers";
import learners from "./learner";

const learnerComputedCourses = createTable("learner_computed_courses", {
  learnerId: varchar("learner_id", { length: 255 })
    .notNull()
    .primaryKey()
    .references(() => learners.leanerId),
  eligibleCourseIds: json("eligible_course_ids").$type<string[]>().notNull(),
  ineligibleCourseIds: json("ineligible_course_ids").$type<string[]>().notNull(),
  stale: boolean("stale").notNull().default(false),
  computedAt: timestamp("computed_at", { mode: "date" }).notNull().defaultNow(),
});

export const learnerComputedCoursesRelations = relations(
  learnerComputedCourses,
  ({ one }) => ({
    learner: one(learners, {
      fields: [learnerComputedCourses.learnerId],
      references: [learners.leanerId],
    }),
  }),
);

export default learnerComputedCourses;
