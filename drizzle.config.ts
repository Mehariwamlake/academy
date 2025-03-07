

export default {
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  strict: true,
  verbose: true,
  dbCredentials: {
    url: 'postgres://neondb_owner:npg_yGkfAoMN0dE9@ep-patient-resonance-a5xo7x9r-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require',  
    ssl: { rejectUnauthorized: false },  // Ensure SSL for Neon DB
  },
};

