import { NextResponse } from "next/server";
import { randomToken } from "@/lib/crypto";

export type ApiErrorBody = {
  ok: false;
  error: {
    code: string;
    message: string;
    requestId: string;
  };
};

export function getRequestId(request: Request) {
  return String(request.headers.get("x-request-id") || "").slice(0, 100) || randomToken(12);
}

export function apiError(
  requestId: string,
  status: number,
  code: string,
  message: string,
  headers: Record<string, string> = {}
) {
  const body: ApiErrorBody = {
    ok: false,
    error: { code, message, requestId }
  };

  return NextResponse.json(body, {
    status,
    headers: { "x-request-id": requestId, ...headers }
  });
}

export function apiSuccess<T>(
  requestId: string,
  data: T,
  status = 200,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(data, {
    status,
    headers: { "x-request-id": requestId, ...headers }
  });
}

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 100) || "unknown";
  }

  return request.headers.get("x-real-ip")?.trim().slice(0, 100) || "local";
}
