import { type db } from "@/server/db";
import users from "./data/users.json";
import { user, learner } from "../schema";

// todo: user registrations needs to add a grade and learner profile to user

export default async function seed(db: db) {
  await db.insert(user).values(users);

  const learnerUser = await db.query.user.findFirst({
    where: (user, { eq }) => eq(user.email, "jt.sliqe+learner@gmail.com"),
  });

  if (!learnerUser) {
    throw new Error("Learner user not found");
  }

  const grade = await db.query.grade.findFirst({
    where: (grade, { eq }) => eq(grade.label, "No Grade"),
  });

  await db.insert(learner).values({
    userId: learnerUser.id,
    leanerId: "c88c0432-a6fe-491e-955f-78e08d578a80",
    gradeId: grade!.gradeId,
  });
}
