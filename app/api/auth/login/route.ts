import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, sessionCookieOptions, sessionToken } from "@/lib/auth";
import { validateCsrf } from "@/lib/csrf-guard";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { logEvent } from "@/lib/log";
import { checkRateLimit } from "@/lib/rate-limit";
import { isRecord } from "@/schemas/common";
import { passwordMatches } from "@/schemas/auth";

export async function POST(request: NextRequest) {
  const requestId = getRequestId(request);
  const rate = checkRateLimit(`login:${getClientIp(request)}`, 5, 15 * 60_000);

  if (!rate.ok) {
    logEvent("warn", "login_rate_limited", requestId, { ip: getClientIp(request) });
    return apiError(requestId, 429, "RATE_LIMITED", "Too many login attempts", {
      "retry-after": String(rate.retryAfter)
    });
  }

  if (!validateCsrf(request)) {
    logEvent("warn", "login_csrf_rejected", requestId, { ip: getClientIp(request) });
    return apiError(requestId, 403, "CSRF_INVALID", "Invalid security token");
  }

  const body: unknown = await request.json().catch(() => null);

  if (!isRecord(body) || !passwordMatches(body)) {
    logEvent("warn", "login_failed", requestId, { ip: getClientIp(request) });
    return apiError(requestId, 401, "INVALID_CREDENTIALS", "Invalid password");
  }

  const response = apiSuccess(requestId, { ok: true });
  response.cookies.set(ADMIN_COOKIE, sessionToken(), sessionCookieOptions());
  logEvent("info", "login_success", requestId, { ip: getClientIp(request) });
  return response;
}
