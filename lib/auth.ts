import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import { safeEqual } from "@/lib/crypto";

export const ADMIN_COOKIE = "engage_admin";

export function sessionToken() {
  return createHmac("sha256", process.env.ADMIN_PASSWORD || "admin")
    .update("engage-admin-session")
    .digest("hex");
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  };
}

export async function isAuthenticated() {
  const store = await cookies();
  return safeEqual(store.get(ADMIN_COOKIE)?.value || "", sessionToken());
}
