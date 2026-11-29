import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, isAuthenticated } from "@/lib/auth";
import { validateCsrf } from "@/lib/csrf-guard";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { logEvent } from "@/lib/log";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const requestId = getRequestId(request);

  if (!(await isAuthenticated())) {
    return apiError(requestId, 401, "UNAUTHORIZED", "Authentication required");
  }

  const rate = checkRateLimit(`logout:${getClientIp(request)}`, 20, 60_000);

  if (!rate.ok) {
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter)
    });
  }

  if (!validateCsrf(request)) {
    return apiError(requestId, 403, "CSRF_INVALID", "Invalid security token");
  }

  const response = apiSuccess(requestId, { ok: true });
  response.cookies.delete(ADMIN_COOKIE);
  logEvent("info", "logout_success", requestId, { ip: getClientIp(request) });
  return response;
}
