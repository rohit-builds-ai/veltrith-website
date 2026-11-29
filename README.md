# Veltrith Console

Next.js + shadcn UI console for the Veltrith Agent extension. It stores only LinkedIn/X profile details captured when the agent is used. It does not store activity, posts, comments, messages, or log lines.

Transactional data lives in Neon Postgres. DuckDB is not used.

## Setup

```bash
pnpm install
cp .env.example .env.local
```

Use Neon CLI to link the project and pull the branch env vars:

```bash
neon login
neon init -y --org-id <org-id> --project-id <project-id> --branch production --services postgres
neon deploy
```

Configure `.env.local`:

- `ADMIN_PASSWORD`: dashboard login password.
- `INGEST_TOKEN`: required shared secret for profile ingestion. Generate a strong random value and paste the same value into the extension popup.
- `ALLOWED_ORIGINS`: exact comma-separated origins allowed to call the API.
- `EXTENSION_ORIGIN`: exact `chrome-extension://<extension-id>` origin from `chrome://extensions` with Developer mode enabled.
- `DATABASE_URL`: pooled Neon connection string used by the app.
- `DATABASE_URL_UNPOOLED`: direct Neon connection string used by migrations and seed scripts.
- `NEON_BRANCH`, `NEON_BRANCH_ID`, `NEON_FUNCTION_HOST_SUFFIX`: branch metadata pulled by Neon.

Run locally:

```bash
pnpm dev --port 3001
```

Open `http://localhost:3001` for the public site, or `http://localhost:3001/console/login` for the private console. Legacy `/login` and `/dashboard` routes redirect to `/console/login` and `/console`. Set `NEXT_PUBLIC_SITE_URL` to the canonical public origin before deploying so metadata, sitemap, and `llms.txt` use the correct base URL.

## Theme

The site and console follow the system colour preference by default. Use the header toggle to switch between System, Light, and Dark; the choice persists locally and stays in sync across tabs.

## Database

Drizzle is the schema source of truth in `lib/db/schema.ts`. Generated SQL migrations are committed in `drizzle/`.

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

`db:migrate` and `db:seed` use `DATABASE_URL_UNPOOLED`. The running app uses the pooled `DATABASE_URL`.

## Commands

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm e2e
```

`pnpm e2e` starts a production server on port `3101`, verifies `/api/ready` against Neon, writes one temporary profile, then deletes that exact test row. Run `pnpm build` first.

## API

- `GET /api/health`: liveness probe.
- `GET /api/ready`: Neon Postgres readiness probe.
- `GET /api/csrf`: issues the CSRF cookie and token for login/logout.
- `POST /api/auth/login`: password login; requires `x-csrf-token`.
- `POST /api/auth/logout`: clears the session; requires auth and `x-csrf-token`.
- `POST /api/profiles`: ingests profile details; requires `x-ingest-token` and an allowed origin.
- `GET /api/profiles?page=1&pageSize=50`: authenticated, paginated DTO list.

Errors use one shape:

```json
{
  "ok": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Invalid profile details",
    "requestId": "..."
  }
}
```

## Security notes

- Password and ingest tokens come only from environment variables.
- CORS uses an exact allow-list. Missing or unknown origins are denied.
- Ingestion is denied when `INGEST_TOKEN` is empty.
- Login/logout use CSRF cookies and `x-csrf-token`.
- Auth, ingest, CSRF, health, and readiness endpoints are rate limited.
- List responses are paginated and capped at 100 rows.
- Responses include security headers and a request ID. Logs are structured and contain no profile payloads, passwords, or tokens.

See `THREAT_MODEL.md`, `docs/adr/0001-neon-postgres.md`, and `docs/runbook-db.md`.
