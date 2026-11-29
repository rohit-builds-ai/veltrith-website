import type { NextRequest } from "next/server";
import { applyCors } from "@/lib/cors";
import { csrfCookieOptions, issueCsrfToken } from "@/lib/csrf";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { logEvent } from "@/lib/log";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
  const requestId = getRequestId(request);
  const rate = checkRateLimit(`csrf:${getClientIp(request)}`, 60, 60_000);

  if (!rate.ok) {
    logEvent("warn", "csrf_rate_limited", requestId, { path: "/api/csrf" });
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter)
    });
  }

  const token = issueCsrfToken();
  const response = apiSuccess(requestId, { ok: true, csrfToken: token });
  response.cookies.set("engage_csrf", token, csrfCookieOptions());
  logEvent("info", "csrf_issued", requestId, { path: "/api/csrf" });
  return applyCors(response, request, "GET, OPTIONS");
}
