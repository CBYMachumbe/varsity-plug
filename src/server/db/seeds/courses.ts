import { type db } from "@/server/db";
import ujCourses from "./courses/uj";
import nwuCourses from "./courses/nwu";
import sunCourses from "./courses/sun";
import uctCourses from "./courses/uct";
import ukznCourses from "./courses/ukzn";
import upCourses from "./courses/up";
import uwcCourses from "./courses/uwc";
import witsCourses from "./courses/wits";
import unisaCourses from "./courses/unisa";
import ufsCourses from "./courses/ufs";

export default async function seed(db: db) {
  await ujCourses(db);
  await nwuCourses(db);
  await sunCourses(db);
  await uctCourses(db);
  await ukznCourses(db);
  await upCourses(db);
  await uwcCourses(db);
  await witsCourses(db);
  await unisaCourses(db);
  await ufsCourses(db);
}
