import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { env } from "@/data/env/server";
import * as schema from "./schema";

// Ensure DATABASE_URL is defined
if (!env.POSTGRES_URL) {
  throw new Error("DATABASE_URL is missing in environment variables");
}

// Create a Neon database connection
const sql = neon(env.POSTGRES_URL);

// Initialize Drizzle
export const db = drizzle(sql, { schema });
