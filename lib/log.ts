type LogFields = Record<string, string | number | boolean>;

export function logEvent(
  level: "info" | "warn" | "error",
  event: string,
  requestId: string,
  fields: LogFields = {}
) {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    event,
    requestId,
    ...fields
  });

  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}
