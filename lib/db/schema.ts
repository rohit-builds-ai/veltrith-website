import { sql } from "drizzle-orm";
import { check, index, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const profiles = pgTable(
  "profiles",
  {
    id: text("id").primaryKey(),
    installId: text("install_id").notNull(),
    platform: text("platform").notNull(),
    profileUrl: text("profile_url").notNull(),
    name: text("name").notNull(),
    handle: text("handle").notNull().default(""),
    headline: text("headline"),
    location: text("location"),
    followerCount: integer("follower_count"),
    connectionsCount: integer("connections_count"),
    extensionVersion: text("extension_version").notNull().default("unknown"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    check("profiles_platform_check", sql`${table.platform} in ('linkedin', 'x')`),
    uniqueIndex("profiles_install_id_platform_unique").on(table.installId, table.platform),
    index("profiles_updated_at_idx").on(table.updatedAt),
    index("profiles_platform_idx").on(table.platform)
  ]
);
