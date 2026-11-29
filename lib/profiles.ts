import "server-only";
import { sql } from "drizzle-orm";
import { count, desc, eq } from "drizzle-orm";
import { db } from "./db/client";
import { profiles } from "./db/schema";

export type ProfilePlatform = "linkedin" | "x";

export type ProfileInput = {
  installId: string;
  platform: ProfilePlatform;
  profileUrl: string;
  name: string;
  handle: string;
  extensionVersion: string;
};

export type ProfileDto = {
  id: string;
  platform: ProfilePlatform;
  profileUrl: string;
  name: string;
  handle: string;
  headline: string | null;
  location: string | null;
  followerCount: number | null;
  connectionsCount: number | null;
  extensionVersion: string;
  lastSeenAt: string;
};

export type ProfilePage = {
  items: ProfileDto[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type ProfileStats = {
  users: number;
  linkedin: number;
  x: number;
  both: number;
  total: number;
};

function toProfileDto(row: typeof profiles.$inferSelect): ProfileDto {
  return {
    id: row.id,
    platform: row.platform as ProfilePlatform,
    profileUrl: row.profileUrl,
    name: row.name,
    handle: row.handle,
    headline: row.headline,
    location: row.location,
    followerCount: row.followerCount,
    connectionsCount: row.connectionsCount,
    extensionVersion: row.extensionVersion,
    lastSeenAt: row.updatedAt.toISOString()
  };
}

export async function saveProfile(input: ProfileInput): Promise<ProfileDto> {
  const now = new Date();
  const id = crypto.randomUUID();
  const [row] = await db
    .insert(profiles)
    .values({
      id,
      installId: input.installId,
      platform: input.platform,
      profileUrl: input.profileUrl,
      name: input.name,
      handle: input.handle,
      extensionVersion: input.extensionVersion,
      createdAt: now,
      updatedAt: now
    })
    .onConflictDoUpdate({
      target: [profiles.installId, profiles.platform],
      set: {
        profileUrl: input.profileUrl,
        name: input.name,
        handle: input.handle,
        extensionVersion: input.extensionVersion,
        updatedAt: now
      }
    })
    .returning();

  if (!row) {
    throw new Error("Profile insert returned no row");
  }

  return toProfileDto(row);
}

export async function getProfileStats(): Promise<ProfileStats> {
  const [counts] = await db
    .select({
      users: sql<number>`count(distinct ${profiles.installId})::int`,
      linkedin: sql<number>`count(*) filter (where ${profiles.platform} = 'linkedin')::int`,
      x: sql<number>`count(*) filter (where ${profiles.platform} = 'x')::int`,
      total: sql<number>`count(*)::int`
    })
    .from(profiles);

  const [both] = await db
    .select({ value: sql<number>`count(*)::int` })
    .from(
      db
        .select({ installId: profiles.installId })
        .from(profiles)
        .groupBy(profiles.installId)
        .having(sql`count(distinct ${profiles.platform}) > 1`)
        .as("multi_platform_users")
    );

  return {
    users: Number(counts?.users ?? 0),
    linkedin: Number(counts?.linkedin ?? 0),
    x: Number(counts?.x ?? 0),
    both: Number(both?.value ?? 0),
    total: Number(counts?.total ?? 0)
  };
}

export async function listProfilesPage(page: number, pageSize: number): Promise<ProfilePage> {
  const [countRow] = await db.select({ value: count() }).from(profiles);
  const total = Number(countRow?.value ?? 0);
  const rows = await db
    .select()
    .from(profiles)
    .orderBy(desc(profiles.updatedAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  return {
    items: rows.map(toProfileDto),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize))
  };
}

export async function deleteProfilesByInstallId(installId: string) {
  await db.delete(profiles).where(eq(profiles.installId, installId));
}
