import { extServerConfig } from "./config";

const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);

function retryDelayMs(response: Response | null, attempt: number) {
  const retryAfter = response?.headers?.get?.("retry-after");
  let delay = 200 * 2 ** attempt + Math.floor(Math.random() * 100);
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds)) {
      delay = Math.max(0, seconds * 1000);
    } else {
      const date = Date.parse(retryAfter);
      if (Number.isFinite(date)) delay = Math.max(0, date - Date.now());
    }
  }
  return Math.min(delay, 30000);
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callOpenRouter(messages: Array<{ role: string; content: string }>) {
  if (!extServerConfig.apiKey) {
    throw new Error("Missing OPENROUTER_API_KEY");
  }

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= extServerConfig.aiMaxRetries; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), extServerConfig.aiTimeoutMs);
    const body: Record<string, unknown> = {
      model: extServerConfig.model,
      messages,
      reasoning: { effort: "none" },
      max_tokens: 400,
      temperature: 0.7,
    };
    if (extServerConfig.jsonMode) body.response_format = { type: "json_object" };

    let response: Response | null = null;
    try {
      response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${extServerConfig.apiKey}`,
          "HTTP-Referer": extServerConfig.publicBaseUrl || "https://veltrith-console.vercel.app",
          "X-Title": "Veltrith",
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    } finally {
      clearTimeout(timeout);
    }

    if (response?.ok) {
      try {
        return JSON.parse(await response.text());
      } catch {
        lastError = new Error("OpenRouter returned invalid JSON");
      }
    } else if (response) {
      lastError = new Error(`OpenRouter ${response.status}`);
    }

    const shouldRetry = response ? RETRYABLE_STATUS.has(response.status) : true;
    if (shouldRetry && attempt < extServerConfig.aiMaxRetries) {
      await sleep(retryDelayMs(response, attempt));
      continue;
    }
    break;
  }

  throw lastError || new Error("OpenRouter request failed");
}
