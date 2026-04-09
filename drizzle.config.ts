import { type Config } from "drizzle-kit";

import { env } from "@/env";

export default {
  schema: "./src/server/db/schema/index.ts",
  dialect: "mysql",
  dbCredentials: {
    url: env.DATABASE_URL!,
  },
  migrations: {
    table: "plug_migrations", // `__drizzle_migrations` by default
  },
  out: "./src/server/db/migrations",
  tablesFilter: ["varsity-plug_*"],
} satisfies Config;
