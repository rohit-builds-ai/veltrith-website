import type { NextRequest } from "next/server";
import { randomToken } from "@/lib/crypto";

export const CSRF_COOKIE = "engage_csrf";

export function issueCsrfToken() {
  return randomToken(24);
}

export function csrfCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "strict" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 10
  };
}

export function csrfTokenFromRequest(request: NextRequest) {
  return request.cookies.get(CSRF_COOKIE)?.value || "";
}
