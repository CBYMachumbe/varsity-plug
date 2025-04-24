import { type db } from "@/server/db";
import users from "./data/users.json";
import { user } from "../schema";

export default async function seed(db: db) {
  await db.insert(user).values(users);
}
