# 0001 — Neon Postgres for transactional data

Status: accepted

## Context

The Veltrith Console needs durable profile records, uniqueness constraints, pagination, and readiness checks. The earlier JSON file was single-instance and had no database-level constraints. The app runs on Next.js 16 with a long-lived Node.js process, and Neon provides a pooled Postgres endpoint plus direct endpoint for migrations.

## Decision

Use Neon Postgres as the only transactional datastore. Use Drizzle ORM with `pg` and the pooled `DATABASE_URL` for app traffic. Use the direct `DATABASE_URL_UNPOOLED` for Drizzle migrations and seed scripts. Keep DuckDB out of transactional paths.

## Consequences

- Schema changes go through `lib/db/schema.ts`, `pnpm db:generate`, review, and `pnpm db:migrate`.
- The app must run on the Node.js runtime.
- Database access is isolated to the DAL in `lib/profiles.ts` and the readiness route.
- Neon branch credentials must be supplied through environment variables and never committed.
- Neon compute scale-to-zero can add cold-start latency on the first query after idle.
