import { drizzle } from "drizzle-orm/mysql2";
import { createPool, type Pool } from "mysql2/promise";

import { env } from "@/env";
import * as schema from "./schema";

/**
 * Cache the database connection in development. This avoids creating a new connection on every HMR
 * update.
 */
const globalForDb = globalThis as unknown as {
  conn: Pool | undefined;
};

export const connection =
  globalForDb.conn ??
  createPool({ uri: "mysql://root:default@localhost:3308/varsity-plug" });
if (env.NODE_ENV !== "production") globalForDb.conn = connection;

const db = drizzle(connection, { schema, mode: "default", logger: false });

export type db = typeof db;

export default db;
