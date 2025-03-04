CREATE TYPE "public"."intersted_program" AS ENUM('Fron-end Web Development', 'Data Structure and algorithem');--> statement-breakpoint
CREATE TYPE "public"."schedule" AS ENUM('in-person', 'Online');--> statement-breakpoint
ALTER TABLE "scholarships" ALTER COLUMN "interstedProgram" SET DATA TYPE intersted_program;--> statement-breakpoint
ALTER TABLE "scholarships" ALTER COLUMN "schedule" SET DATA TYPE schedule;