import type { NextRequest } from "next/server";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { checkRateLimit } from "@/lib/rate-limit";
import { applyExtCors, isAllowedExtOrigin } from "@/ext-server/cors";
import { requireRelayAuth } from "@/ext-server/auth";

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
  const rate = checkRateLimit(`ext-metrics:${getClientIp(request)}`, 60, 60_000);
  if (!rate.ok) {
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter),
    });
  }
  const auth = requireRelayAuth(request);
  if (!auth.ok) return apiError(requestId, auth.status, auth.code, auth.message);

  return applyExtCors(
    apiSuccess(requestId, {
      ok: true,
      note: "Stateless deployment: in-memory counters are per-instance on Vercel.",
    }),
    request,
    "GET, OPTIONS"
  );
}
