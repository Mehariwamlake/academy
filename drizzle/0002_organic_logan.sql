CREATE TABLE "purchasespending" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"price" integer NOT NULL,
	"userId" uuid NOT NULL,
	"productId" uuid NOT NULL,
	"trx" text NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "purchasespending_trx_unique" UNIQUE("trx")
);
--> statement-breakpoint
ALTER TABLE "purchasespending" ADD CONSTRAINT "purchasespending_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchasespending" ADD CONSTRAINT "purchasespending_productId_products_id_fk" FOREIGN KEY ("productId") REFERENCES "public"."products"("id") ON DELETE restrict ON UPDATE no action;