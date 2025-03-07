import { env } from "@/data/env/server"; // Make sure path is correct

export default {
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  strict: true,
  verbose: true,
  dbCredentials: {
    url: env.POSTGRES_URL,  // Use `url` to pass the full connection string
    ssl: { rejectUnauthorized: false },  // Ensure SSL for Neon DB
  },
};

