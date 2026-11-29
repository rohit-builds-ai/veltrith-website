CREATE TABLE "profiles" (
	"id" text PRIMARY KEY NOT NULL,
	"install_id" text NOT NULL,
	"platform" text NOT NULL,
	"profile_url" text NOT NULL,
	"name" text NOT NULL,
	"handle" text DEFAULT '' NOT NULL,
	"headline" text,
	"location" text,
	"follower_count" integer,
	"connections_count" integer,
	"extension_version" text DEFAULT 'unknown' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "profiles_platform_check" CHECK ("profiles"."platform" in ('linkedin', 'x'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX "profiles_install_id_platform_unique" ON "profiles" USING btree ("install_id","platform");--> statement-breakpoint
CREATE INDEX "profiles_updated_at_idx" ON "profiles" USING btree ("updated_at");--> statement-breakpoint
CREATE INDEX "profiles_platform_idx" ON "profiles" USING btree ("platform");