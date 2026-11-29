import { randomBytes, timingSafeEqual } from "node:crypto";

export function randomToken(bytes = 24) {
  return randomBytes(bytes).toString("hex");
}

export function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}
