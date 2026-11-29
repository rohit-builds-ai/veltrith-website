import type { NextRequest } from "next/server";
import { CSRF_COOKIE } from "@/lib/csrf";
import { safeEqual } from "@/lib/crypto";

export function validateCsrf(request: NextRequest) {
  const cookie = request.cookies.get(CSRF_COOKIE)?.value || "";
  const header = request.headers.get("x-csrf-token") || "";
  return safeEqual(cookie, header);
}
