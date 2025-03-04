import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"
export const env = createEnv({
    server: {
        DB_USER: z.string(),
        DB_PASSWORD: z.string(),
        DB_HOST: z.string(),
        DB_NAME: z.string(),
        CLERK_WEBHOOK: z.string().min(1),
        CLERK_SECRET_KEY: z.string().min(1),
        TEST_IP_ADDRESS: z.string().min(1).optional(),
        STRIPE_PPP_50_COUPON_ID: z.string().min(1),
        STRIPE_PPP_40_COUPON_ID: z.string().min(1),
        STRIPE_PPP_30_COUPON_ID: z.string().min(1),
        STRIPE_PPP_20_COUPON_ID: z.string().min(1),
        CHAPA_SECRET_KEY: z.string().min(1),
        STRIPE_WEBHOOK_SECRET: z.string().min(1),
        STREAM_SECRET_KEY: z.string().min(1),
        CONVEX_DEPLOYMENT: z.string().min(1),
       
        
     
        
        
    },
    experimental__runtimeEnv: process.env,
})