import type { NextRequest } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db/client";
import { apiError, apiSuccess, getRequestId } from "@/lib/http";
import { logEvent } from "@/lib/log";

function errorMessage(value: unknown) {
  return value instanceof Error ? value.message : String(value);
}

export async function GET(request: NextRequest) {
  const requestId = getRequestId(request);

  try {
    await db.execute(sql`select 1`);
    return apiSuccess(requestId, { ok: true, database: "up" });
  } catch (error) {
    logEvent("error", "database_ready_failed", requestId, {
      message: errorMessage(error),
      cause: error instanceof Error ? errorMessage(error.cause) : ""
    });
    return apiError(requestId, 503, "DATABASE_UNAVAILABLE", "Database is unavailable");
  }
}
