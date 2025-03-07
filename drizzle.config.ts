import { env } from "@/data/env/server";

export default {
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  strict: true,
  verbose: true,
  dbCredentials: {
    DATABASE_URL: env.DATABASE_URL,
    ssl: false,
    
  },
};
