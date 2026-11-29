import type { NextRequest } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { applyCors, isAllowedOrigin, isTokenAuthorized } from "@/lib/cors";
import { apiError, apiSuccess, getClientIp, getRequestId } from "@/lib/http";
import { logEvent } from "@/lib/log";
import { checkRateLimit } from "@/lib/rate-limit";
import { listProfilesPage, saveProfile } from "@/lib/profiles";
import { parsePagination, parseProfileInput } from "@/schemas/profile";

export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get("origin") || "";

  if (origin && !isAllowedOrigin(origin)) {
    return apiError(getRequestId(request), 403, "ORIGIN_FORBIDDEN", "Origin not allowed");
  }

  return applyCors(apiSuccess(getRequestId(request), { ok: true }), request, "GET, POST, OPTIONS");
}

export async function POST(request: NextRequest) {
  const requestId = getRequestId(request);
  const token = request.headers.get("x-ingest-token") || "";

  if (!isTokenAuthorized(token)) {
    logEvent("warn", "profile_ingest_unauthorized", requestId, { ip: getClientIp(request) });
    return apiError(requestId, 401, "UNAUTHORIZED", "Invalid ingest token");
  }

  const origin = request.headers.get("origin") || "";

  if (origin && !isAllowedOrigin(origin)) {
    logEvent("warn", "profile_ingest_origin_rejected", requestId, { ip: getClientIp(request) });
    return apiError(requestId, 403, "ORIGIN_FORBIDDEN", "Origin not allowed");
  }

  const rate = checkRateLimit(`profile:${getClientIp(request)}`, 60, 60_000);

  if (!rate.ok) {
    return apiError(requestId, 429, "RATE_LIMITED", "Too many requests", {
      "retry-after": String(rate.retryAfter)
    });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = parseProfileInput(body);

  if (!parsed.ok) {
    logEvent("warn", "profile_ingest_invalid", requestId, { ip: getClientIp(request) });
    return apiError(requestId, 400, "INVALID_INPUT", parsed.error);
  }

  try {
    const record = await saveProfile(parsed.value);
    logEvent("info", "profile_ingest_success", requestId, { platform: record.platform });
    return applyCors(apiSuccess(requestId, { ok: true, id: record.id }, 201), request, "GET, POST, OPTIONS");
  } catch (error) {
    logEvent("error", "profile_ingest_failed", requestId, {
      message: error instanceof Error ? error.message : "Unknown database error"
    });
    return apiError(requestId, 500, "DATABASE_ERROR", "Profile storage failed");
  }
}

export async function GET(request: NextRequest) {
  const requestId = getRequestId(request);

  if (!(await isAuthenticated())) {
    return apiError(requestId, 401, "UNAUTHORIZED", "Authentication required");
  }

  const parsed = parsePagination(new URL(request.url).searchParams);

  if (!parsed.ok) {
    return apiError(requestId, 400, "INVALID_INPUT", parsed.error);
  }

  try {
    const page = await listProfilesPage(parsed.value.page, parsed.value.pageSize);
    return applyCors(apiSuccess(requestId, { ok: true, ...page }), request, "GET, POST, OPTIONS");
  } catch (error) {
    logEvent("error", "profile_list_failed", requestId, {
      message: error instanceof Error ? error.message : "Unknown database error"
    });
    return apiError(requestId, 500, "DATABASE_ERROR", "Profile retrieval failed");
  }
}
