function envInt(name: string, fallback: number, min: number, max = Number.MAX_SAFE_INTEGER) {
  const parsed = Number.parseInt(String(process.env[name] ?? ""), 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function envBool(name: string, fallback = false) {
  const value = String(process.env[name] ?? "").trim().toLowerCase();
  if (!value) return fallback;
  return ["1", "true", "yes", "on"].includes(value);
}

function envList(name: string) {
  return String(process.env[name] || "")
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

const nodeEnv = process.env.NODE_ENV || "development";

export const extServerConfig = {
  nodeEnv,
  model: process.env.OPENROUTER_MODEL || "openai/gpt-oss-20b:free",
  aiTimeoutMs: envInt("AI_TIMEOUT_MS", 25000, 1000, 120000),
  aiMaxRetries: envInt("AI_MAX_RETRIES", 2, 0, 5),
  jsonMode: envBool("OPENROUTER_JSON_MODE", false),
  apiKey: process.env.OPENROUTER_API_KEY || "",
  relayApiKey: String(process.env.RELAY_API_KEY || "").trim(),
  requireRelayApiKey: envBool("REQUIRE_RELAY_API_KEY", nodeEnv === "production"),
  allowedExtensionIds: envList("ALLOWED_EXTENSION_IDS").map((id) => id.toLowerCase()),
  rateLimitWindowMs: envInt("RATE_LIMIT_WINDOW_MS", 60000, 1000, 3600000),
  rateLimitMax: envInt("RATE_LIMIT_MAX", 60, 1, 10000),
  expensiveRateLimitWindowMs: envInt("EXPENSIVE_RATE_LIMIT_WINDOW_MS", 60000, 1000, 3600000),
  expensiveRateLimitMax: envInt("EXPENSIVE_RATE_LIMIT_MAX", 20, 1, 10000),
  publicBaseUrl: String(process.env.PUBLIC_BASE_URL || process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, ""),
};

export type ExtServerConfig = typeof extServerConfig;
