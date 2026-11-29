import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { logEvent } from "../log";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;

if (!url) {
  throw new Error("DATABASE_URL is required");
}

const globalForDb = globalThis as unknown as {
  __engagePool?: Pool;
  __engageDbHooks?: boolean;
};

export const pool =
  globalForDb.__engagePool ??
  new Pool({
    connectionString: url,
    max: 3,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000
  });

globalForDb.__engagePool = pool;

pool.on("error", (error) => {
  logEvent("error", "postgres_pool_error", "startup", { message: error.message });
});

if (!globalForDb.__engageDbHooks) {
  const close = () => {
    void pool.end();
  };
  process.once("SIGTERM", close);
  process.once("SIGINT", close);
  globalForDb.__engageDbHooks = true;
}

export const db = drizzle(pool, { schema });
