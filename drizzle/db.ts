import { env } from "@/data/env/server"
import { drizzle } from "drizzle-orm/node-postgres"
import * as schema from "./schema"
import path from "path"
import fs from "fs";

export const db = drizzle({
  schema,
  connection: {
    user: env.DB_USER, // Use environment variables
    password: env.DB_PASSWORD,
    host: env.DB_HOST,
    port: parseInt(env.DB_PORT || "5432", 10), // Ensure the port is provided in the environment
    database: env.DB_NAME,
    ssl: {
      rejectUnauthorized: false, // Allow self-signed certificates
      ca: fs.readFileSync(
        path.resolve(process.env.DB_CA_CERT_PATH || './ca.pem'), // Path to the CA certificate
      ).toString(),
    },
}})



