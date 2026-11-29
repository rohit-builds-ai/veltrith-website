import assert from "node:assert/strict";
import test from "node:test";
import { safeEqual } from "../lib/crypto.ts";
import { checkRateLimit, resetRateLimiter } from "../lib/rate-limit.ts";

test("rate limiter allows requests under the limit", () => {
  const key = "unit-allow";
  resetRateLimiter(key);

  assert.equal(checkRateLimit(key, 2, 60_000).ok, true);
  assert.equal(checkRateLimit(key, 2, 60_000).ok, true);
});

test("rate limiter blocks requests over the limit with retry seconds", () => {
  const key = "unit-block";
  resetRateLimiter(key);

  checkRateLimit(key, 1, 60_000);
  const blocked = checkRateLimit(key, 1, 60_000);

  assert.equal(blocked.ok, false);
  assert.ok(blocked.retryAfter > 0);
  assert.ok(blocked.retryAfter <= 60);
});

test("safeEqual compares values without leaking length", () => {
  assert.equal(safeEqual("alpha", "alpha"), true);
  assert.equal(safeEqual("alpha", "beta"), false);
  assert.equal(safeEqual("alpha", "alphabet"), false);
});
