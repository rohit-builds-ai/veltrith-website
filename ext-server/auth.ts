import type { NextRequest } from "next/server";
import { safeEqual } from "@/lib/crypto";
import { extServerConfig } from "./config";

export function requireRelayAuth(request: NextRequest) {
  if (!extServerConfig.relayApiKey && !extServerConfig.requireRelayApiKey) return { ok: true as const };
  if (!extServerConfig.relayApiKey) {
    return { ok: false as const, status: 503, code: "RELAY_NOT_CONFIGURED", message: "Relay auth not configured" };
  }

  const authorization = String(request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const provided = String(request.headers.get("x-relay-key") || authorization || "");
  if (!provided || !safeEqual(provided, extServerConfig.relayApiKey)) {
    return { ok: false as const, status: 401, code: "UNAUTHORIZED", message: "Unauthorized" };
  }
  return { ok: true as const };
}
