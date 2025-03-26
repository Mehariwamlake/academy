import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"
export const env = createEnv({
    server: {
        CONVEX_DEPLOY_KEY: z.string(),
        POSTGRES_URL: z.string(),
        CLERK_SECRET_KEY: z.string().min(1),
        CLERK_WEBHOOK: z.string().min(1),
        TEST_IP_ADDRESS: z.string().min(1).optional(),
        CHAPA_SECRET_KEY: z.string().min(1),
        STRIPE_WEBHOOK_SECRET: z.string().min(1),
        STREAM_SECRET_KEY: z.string().min(1),
        CONVEX_DEPLOYMENT: z.string().min(1),
        DB_PASSWORD: z.string().min(1),
        DB_USER: z.string().min(1),
        DB_NAME: z.string().min(1),
        DB_HOST: z.string().min(1),
        DB_PORT: z.string().min(1),
        DB_CA_CERT_PATH: z.string().min(1),
        CLERK_WEBHOOK_SECRET: z.string().min(1),
        CLERK_ENCRYPTION_KEY: z.string(),
        UPSTASH_REDIS_TOKEN: z.string(),
      
        DISCORD_CLIENT_ID: z.string(),
        DISCORD_CLIENT_SECRET: z.string(),
        GITHUB_CLIENT_ID: z.string(),
        GITHUB_CLIENT_SECRET: z.string(),
        








    },
    experimental__runtimeEnv: process.env,
})