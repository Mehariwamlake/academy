import { env } from "@/data/env/server";
import fs from "fs";
import path from "path";

export default {
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  strict: true,
  verbose: true,
  dbCredentials: {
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
  },
};
