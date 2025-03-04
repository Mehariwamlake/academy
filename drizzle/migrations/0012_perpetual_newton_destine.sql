ALTER TYPE "public"."intersted_Program" RENAME TO "interstedprogram";--> statement-breakpoint
ALTER TABLE "public"."scholarships" ALTER COLUMN "interstedProgram" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."interstedprogram";--> statement-breakpoint
CREATE TYPE "public"."interstedprogram" AS ENUM('Front-end Web Development', 'Data Structure and Algorithm');--> statement-breakpoint
ALTER TABLE "public"."scholarships" ALTER COLUMN "interstedProgram" SET DATA TYPE "public"."interstedprogram" USING "interstedProgram"::"public"."interstedprogram";--> statement-breakpoint
ALTER TABLE "public"."scholarships" ALTER COLUMN "schedule" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."schedule";--> statement-breakpoint
CREATE TYPE "public"."schedule" AS ENUM('in-person', 'online');--> statement-breakpoint
ALTER TABLE "public"."scholarships" ALTER COLUMN "schedule" SET DATA TYPE "public"."schedule" USING "schedule"::"public"."schedule";