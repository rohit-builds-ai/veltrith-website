export const EMOJI_REGEX =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\uFE0F\u200D]/gu;

export function sanitizeComment(text: string) {
  if (!text) return text;
  let cleaned = text;
  cleaned = cleaned.replace(/\s*[—–]\s*/g, ". ");
  cleaned = cleaned.replace(EMOJI_REGEX, "");
  cleaned = cleaned.replace(/([.,!?;:])(?=[A-Za-z])/g, "$1 ");
  cleaned = cleaned
    .replace(/\.\s*\./g, ".")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.,!?])/g, "$1")
    .trim();
  return cleaned;
}

export function commentLimits(platform?: string) {
  const value = String(platform || "").toLowerCase();
  if (value === "x" || value === "twitter") return { words: 28, chars: 260 };
  if (value === "facebook") return { words: 32, chars: Infinity };
  return { words: 40, chars: Infinity };
}

export function commentFits(text: string, platform?: string) {
  const limits = commentLimits(platform);
  const words = String(text).trim().split(/\s+/).filter(Boolean).length;
  return words <= limits.words && String(text).length <= limits.chars;
}

export function truncateComment(text: string, platform?: string) {
  const limits = commentLimits(platform);
  const words = String(text).trim().split(/\s+/).filter(Boolean).slice(0, limits.words).join(" ");
  return words.slice(0, limits.chars).replace(/[\s.,!?;:]+$/, "");
}

export function cleanJsonText(text: string) {
  if (!text) return "";
  return text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export function extractJsonObject(text: string) {
  if (!text) return null;
  const source = String(text);
  const start = source.indexOf("{");
  if (start === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  return null;
}

export function parseJsonObject(text: string) {
  const cleaned = cleanJsonText(text);
  try {
    return JSON.parse(cleaned);
  } catch {
    const extracted = extractJsonObject(cleaned);
    if (!extracted) return null;
    try {
      return JSON.parse(extracted);
    } catch {
      return null;
    }
  }
}

export type Decision = {
  relevant?: boolean;
  score: number;
  action: "LIKE" | "COMMENT" | "SKIP";
  reaction: "LIKE" | "CELEBRATE" | "SUPPORT" | "LOVE" | "INSIGHTFUL" | "FUNNY";
  reason?: string;
  comment?: string;
};

export function normalizeDecision(decision: Record<string, unknown>, platform?: string): Decision {
  const allowedActions = ["LIKE", "COMMENT", "SKIP"];
  if (!allowedActions.includes(String(decision.action))) decision.action = "SKIP";

  const allowedReactions = ["LIKE", "CELEBRATE", "SUPPORT", "LOVE", "INSIGHTFUL", "FUNNY"];
  if (!allowedReactions.includes(String(decision.reaction))) decision.reaction = "LIKE";

  decision.score = Math.max(0, Math.min(100, Math.round(Number(decision.score) || 0)));

  if (decision.action === "COMMENT") {
    decision.comment = sanitizeComment(String(decision.comment || ""));
    if (!decision.comment || !commentFits(String(decision.comment), platform)) {
      decision.action = "LIKE";
      decision.reaction = "LIKE";
    }
  }

  if (decision.action !== "COMMENT") {
    decision.comment = "";
  }

  return decision as Decision;
}
