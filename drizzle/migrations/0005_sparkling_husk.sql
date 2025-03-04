ALTER TYPE "public"."intersted_program" RENAME TO "interstedprogram";--> statement-breakpoint
ALTER TABLE "scholarships" RENAME COLUMN "intersted_program" TO "interstedprogram";--> statement-breakpoint
ALTER TABLE "public"."scholarships" ALTER COLUMN "interstedprogram" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."interstedprogram";--> statement-breakpoint
CREATE TYPE "public"."interstedprogram" AS ENUM('Front-end Web Development', 'Data Structure and algorithem');--> statement-breakpoint
ALTER TABLE "public"."scholarships" ALTER COLUMN "interstedprogram" SET DATA TYPE "public"."interstedprogram" USING "interstedprogram"::"public"."interstedprogram";