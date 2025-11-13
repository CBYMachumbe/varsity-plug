import { type db } from "@/server/db";
import faculties from "./data/faculties.json";
import { faculty } from "../schema";

export default async function seed(db: db) {
  await db.insert(faculty).values(faculties);
}
