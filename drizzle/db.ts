import { env } from "@/data/env/server";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg"; // Import PostgreSQL Pool
import * as schema from "./schema";

// Check if running locally (Vercel sets NODE_ENV to "production" on deployment)
const isLocal = process.env.NODE_ENV !== "production";

// Create PostgreSQL client with correct SSL settings
const pool = new Pool({
  connectionString: env.POSTGRES_URL,
  ssl: isLocal ? false : { rejectUnauthorized: false }, // Disable SSL locally
});

// Initialize Drizzle
export const db = drizzle(pool, { schema });
