import { interstedPrograms, scheduleOptions } from '@/drizzle/schema'
import {z} from 'zod'

export const scholarSchema = z.object({
    name: z.string().min(1, "Required"),
    email: z.string().email("Invalid email"),
    PhoneNumber: z.string().min(1, "Required"),
    interstedProgram: z.enum(interstedPrograms),
    schedule: z.enum(scheduleOptions),
})