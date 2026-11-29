import { isRecord, readString } from "@/schemas/common";
import type { ProfileInput, ProfilePlatform } from "@/lib/profiles";

export type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function validProfileUrl(value: string, platform: ProfilePlatform) {
  try {
    const url = new URL(value);

    if (platform === "linkedin") {
      return /(^|\.)linkedin\.com$/.test(url.hostname);
    }

    return /(^|\.)x\.com$/.test(url.hostname) || /(^|\.)twitter\.com$/.test(url.hostname);
  } catch {
    return false;
  }
}

export function parseProfileInput(value: unknown): ParseResult<ProfileInput> {
  if (!isRecord(value)) {
    return { ok: false, error: "Request body must be an object" };
  }

  const installId = readString(value, "installId", 128);
  const platformValue = readString(value, "platform", 20);
  const name = readString(value, "name", 200);
  const handle = readString(value, "handle", 100);
  const profileUrl = readString(value, "profileUrl", 500);
  const extensionVersion = readString(value, "extensionVersion", 40) || "unknown";

  if (!installId || !/^[a-zA-Z0-9_-]{8,128}$/.test(installId)) {
    return { ok: false, error: "Invalid install ID" };
  }

  if (platformValue !== "linkedin" && platformValue !== "x") {
    return { ok: false, error: "Invalid platform" };
  }

  if (!name || !profileUrl || !validProfileUrl(profileUrl, platformValue)) {
    return { ok: false, error: "Invalid profile details" };
  }

  if (platformValue === "x" && !handle) {
    return { ok: false, error: "X handle is required" };
  }

  return {
    ok: true,
    value: { installId, platform: platformValue, name, handle, profileUrl, extensionVersion }
  };
}

export function parsePagination(params: URLSearchParams): ParseResult<{ page: number; pageSize: number }> {
  const page = Number(params.get("page") || "1");
  const pageSize = Number(params.get("pageSize") || "50");

  if (!Number.isInteger(page) || page < 1 || page > 10000) {
    return { ok: false, error: "Invalid page" };
  }

  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    return { ok: false, error: "Invalid page size" };
  }

  return { ok: true, value: { page, pageSize } };
}
