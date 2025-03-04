CREATE TYPE "public"."interstedProgram" AS ENUM('Fron-end Web Development', 'Data Structure and algorithem');--> statement-breakpoint
ALTER TABLE "scholarships" ALTER COLUMN "interstedProgram" SET DATA TYPE interstedProgram;--> statement-breakpoint
DROP TYPE "public"."intersted_program";