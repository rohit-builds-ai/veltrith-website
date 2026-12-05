import type { NextRequest, NextResponse } from "next/server";
import { extServerConfig } from "./config";

function configuredOrigins() {
  const raw = [
    process.env.ALLOWED_ORIGINS || "",
    process.env.EXTENSION_ORIGIN || "",
    process.env.NEXT_PUBLIC_SITE_URL || "",
  ].join(",");

  return raw
    .split(",")
    .map((value) => value.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

function normalizeOrigin(value: string) {
  try {
    return new URL(value).origin;
  } catch {
    return "";
  }
}

export function isAllowedExtOrigin(origin: string) {
  if (!origin) return true;
  const normalized = normalizeOrigin(origin);
  if (!normalized) return false;

  const ext = normalized.match(/^(chrome-extension|moz-extension):\/\/([^/]+)$/i);
  if (ext) {
    if (extServerConfig.allowedExtensionIds.length === 0) return extServerConfig.nodeEnv !== "production";
    return extServerConfig.allowedExtensionIds.includes(String(ext[2]).toLowerCase());
  }

  const allowed = new Set(configuredOrigins().map(normalizeOrigin).filter(Boolean));
  if (extServerConfig.publicBaseUrl) allowed.add(normalizeOrigin(extServerConfig.publicBaseUrl));
  return allowed.has(normalized);
}

export function applyExtCors(response: NextResponse, request: NextRequest, methods: string) {
  const origin = request.headers.get("origin") || "";
  if (origin && isAllowedExtOrigin(origin)) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Methods", methods);
    response.headers.set(
      "Access-Control-Allow-Headers",
      "content-type, authorization, x-relay-key, x-request-id"
    );
    response.headers.set("Access-Control-Expose-Headers", "x-request-id");
    response.headers.set("Access-Control-Max-Age", "86400");
    response.headers.set("Vary", "Origin");
  }
  return response;
}
