import { type Table, getTableName, sql } from "drizzle-orm";
import { env } from "@/env";
import db, { type db as iDB, connection } from "@/server/db";
import * as schema from "@/server/db/schema";
import * as seeds from "./seeds";

if (!env.DB_SEEDING) {
  throw new Error('You must set DB_SEEDING to "true" when running seeds');
}

async function resetTable(db: iDB, table: Table) {
  return db.execute(sql.raw(`TRUNCATE TABLE ${getTableName(table)} `));
}

await db.execute(sql.raw(`SET FOREIGN_KEY_CHECKS = 0`));

for (const table of [
  schema.user,
  schema.learnerGrade,
  schema.learner,
  schema.userPreference,
  schema.varsityCities,
  schema.account,
  schema.grade,
  schema.subject,
  schema.varsities,
  schema.faculty,
  schema.courses,
  schema.interest,
  schema.career,
  schema.provinces,
  schema.cities,
  schema.learnerComputedCourses,
  schema.courseInterests,
  schema.courseCareers,
]) {
  await resetTable(db, table);
}

await seeds.provinces(db);
await seeds.cities(db);
await seeds.grade(db);
await seeds.user(db);
await seeds.subject(db);
await seeds.varsities(db);
await seeds.varsityCities(db);
await seeds.faculties(db);
await seeds.courses(db);
await seeds.interest(db);
await seeds.career(db);

await db.execute(sql.raw(`SET FOREIGN_KEY_CHECKS = 1`));
await connection.end();
