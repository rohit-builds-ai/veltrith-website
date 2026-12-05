export function validateAnalyzeOrGenerateBody(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false as const, error: "Invalid JSON body" };
  }
  const obj = body as Record<string, unknown>;
  if (Object.keys(obj).length > 20) {
    return { ok: false as const, error: "Too many fields" };
  }
  const limits: Record<string, number> = { postText: 8000, author: 200, platform: 40, persona: 2000, goal: 2000 };
  for (const [field, max] of Object.entries(limits)) {
    const value = obj[field];
    if (value === undefined || value === null) continue;
    if (typeof value !== "string" || value.length > max) {
      return { ok: false as const, error: `${field} is invalid` };
    }
  }
  return { ok: true as const, value: obj as { postText?: string; author?: string; platform?: string; persona?: string; goal?: string } };
}

export function validateLogBody(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false as const, error: "platform and line are required" };
  }
  const obj = body as Record<string, unknown>;
  if (Object.keys(obj).length > 5) return { ok: false as const, error: "Too many fields" };
  const platform = obj.platform;
  const line = obj.line;
  if (
    typeof platform !== "string" || platform.trim().length === 0 || platform.length > 200 ||
    typeof line !== "string" || line.trim().length === 0 || line.length > 4000
  ) {
    return { ok: false as const, error: "platform and line are required" };
  }
  const cleanLine = line
    .replace(/[\r\n\u2028\u2029]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, 4000);
  return { ok: true as const, value: { platform: platform.slice(0, 40), line: cleanLine } };
}
