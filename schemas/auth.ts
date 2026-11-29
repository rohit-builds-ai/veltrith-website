import { isRecord, readString } from "@/schemas/common";
import { safeEqual } from "@/lib/crypto";

export function parsePassword(value: unknown): string {
  if (!isRecord(value)) return "";
  return readString(value, "password", 200);
}

export function passwordMatches(value: unknown) {
  const configured = process.env.ADMIN_PASSWORD || "admin";
  return safeEqual(parsePassword(value), configured);
}
