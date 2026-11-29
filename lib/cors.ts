import type { NextRequest, NextResponse } from "next/server";
import { safeEqual } from "@/lib/crypto";

function configuredOrigins() {
  const raw = [process.env.ALLOWED_ORIGINS || "", process.env.EXTENSION_ORIGIN || ""].join(",");

  return raw
    .split(",")
    .map((value) => value.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

export function isAllowedOrigin(origin: string) {
  if (!origin) return true;
  return configuredOrigins().includes(origin.trim().replace(/\/+$/, ""));
}

export function applyCors(response: NextResponse, request: NextRequest, methods: string) {
  const origin = request.headers.get("origin") || "";

  if (origin && isAllowedOrigin(origin)) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Methods", methods);
    response.headers.set("Access-Control-Allow-Headers", "content-type, x-ingest-token, x-request-id, x-csrf-token");
    response.headers.set("Access-Control-Expose-Headers", "x-request-id");
    response.headers.set("Access-Control-Max-Age", "600");
    response.headers.set("Vary", "Origin");
  }

  return response;
}

export function isTokenAuthorized(token: string) {
  if (!process.env.INGEST_TOKEN) return false;
  return safeEqual(token, process.env.INGEST_TOKEN);
}
