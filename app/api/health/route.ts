import type { NextRequest } from "next/server";
import { applyCors, isAllowedOrigin } from "@/lib/cors";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { checkRateLimit } from "@/lib/rate-limit";

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get("origin") || "";

  if (origin && !isAllowedOrigin(origin)) {
    return apiError(getRequestId(request), 403, "ORIGIN_FORBIDDEN", "Origin not allowed");
  }

  return applyCors(apiSuccess(getRequestId(request), { ok: true }), request, "GET, OPTIONS");
}

export async function GET(request: NextRequest) {
  const requestId = getRequestId(request);
  const rate = checkRateLimit(`health:${getClientIp(request)}`, 120, 60_000);

  if (!rate.ok) {
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter)
    });
  }

  return applyCors(apiSuccess(requestId, { ok: true, service: "engage-admin" }), request, "GET, OPTIONS");
}
