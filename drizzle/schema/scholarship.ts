
import { pgEnum, pgTable, text } from "drizzle-orm/pg-core"
import { createdAt, id, updatedAt } from "../schemaHelpers"

export const interstedPrograms = ["Front-end Web Development", "Data Structure and Algorithm"] as const;
export const scheduleOptions = ["in-person", "online"] as const;

export const interstedProgramEnum = pgEnum("interstedprogram", interstedPrograms);  // Make sure this is declared first
export const scheduleEnum = pgEnum("schedule", scheduleOptions);

export const ScholarTable = pgTable("scholarships", {
    id,
    name: text().notNull(),
    email: text().notNull(),
    PhoneNumber: text().notNull(),
    interstedProgram: interstedProgramEnum().notNull(),
    schedule: scheduleEnum().notNull(),
    createdAt,
    updatedAt,
  })
  
 