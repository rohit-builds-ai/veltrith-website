import type { NextRequest } from "next/server";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { logEvent } from "@/lib/log";
import { checkRateLimit } from "@/lib/rate-limit";
import { applyExtCors, isAllowedExtOrigin } from "@/ext-server/cors";
import { requireRelayAuth } from "@/ext-server/auth";
import { extServerConfig } from "@/ext-server/config";
import { validateLogBody } from "@/ext-server/validation";

export const maxDuration = 10;

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get("origin") || "";
  if (origin && !isAllowedExtOrigin(origin)) {
    return apiError(getRequestId(request), 403, "ORIGIN_FORBIDDEN", "Origin not allowed");
  }
  return applyExtCors(apiSuccess(getRequestId(request), { ok: true }), request, "POST, OPTIONS");
}

export async function POST(request: NextRequest) {
  const requestId = getRequestId(request);
  const rate = checkRateLimit(`ext-log:${getClientIp(request)}`, extServerConfig.rateLimitMax, extServerConfig.rateLimitWindowMs);
  if (!rate.ok) {
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter),
    });
  }
  if (String(request.headers.get("content-type") || "").toLowerCase().indexOf("application/json") === -1) {
    return apiError(requestId, 415, "UNSUPPORTED_MEDIA_TYPE", "Content-Type must be application/json");
  }

  const origin = request.headers.get("origin") || "";
  if (origin && !isAllowedExtOrigin(origin)) {
    return apiError(requestId, 403, "ORIGIN_FORBIDDEN", "Origin not allowed");
  }

  const auth = requireRelayAuth(request);
  if (!auth.ok) return apiError(requestId, auth.status, auth.code, auth.message);

  const body: unknown = await request.json().catch(() => null);
  const parsed = validateLogBody(body);
  if (!parsed.ok) return apiError(requestId, 400, "INVALID_INPUT", parsed.error);

  logEvent("info", "ext_activity", requestId, {
    platform: parsed.value.platform,
    line: parsed.value.line.slice(0, 500),
  });

  return applyExtCors(apiSuccess(requestId, { ok: true, persisted: false }), request, "POST, OPTIONS");
}
