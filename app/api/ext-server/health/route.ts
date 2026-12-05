import type { NextRequest } from "next/server";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { checkRateLimit } from "@/lib/rate-limit";
import { applyExtCors, isAllowedExtOrigin } from "@/ext-server/cors";
import { extServerConfig } from "@/ext-server/config";

export const maxDuration = 10;

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get("origin") || "";
  if (origin && !isAllowedExtOrigin(origin)) {
    return apiError(getRequestId(request), 403, "ORIGIN_FORBIDDEN", "Origin not allowed");
  }
  return applyExtCors(apiSuccess(getRequestId(request), { ok: true }), request, "GET, OPTIONS");
}

export async function GET(request: NextRequest) {
  const requestId = getRequestId(request);
  const rate = checkRateLimit(`ext-health:${getClientIp(request)}`, 120, 60_000);
  if (!rate.ok) {
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter),
    });
  }
  return applyExtCors(
    apiSuccess(requestId, {
      ok: true,
      service: "veltrith-ext-server",
      model: extServerConfig.model,
      timestamp: new Date().toISOString(),
    }),
    request,
    "GET, OPTIONS"
  );
}
