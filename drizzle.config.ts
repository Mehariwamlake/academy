import { env } from "@/data/env/server";

export default {
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  strict: true,
  verbose: true,
  dbCredentials: {
    POSTGRES_URL: env.POSTGRES_URL,
    ssl: false,
    
  },
};
