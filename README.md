<div align="center">
  <img src="../assets/veltrith-logo.svg" alt="Veltrith logo" width="560">
  <h2>Veltrith Console</h2>
  <p>The quiet control room for captured LinkedIn and X profile signals.</p>
  <p>
    <a href="#what-it-does">What it does</a> ·
    <a href="#data-boundary">Data boundary</a> ·
    <a href="#quick-start">Quick start</a> ·
    <a href="#operations">Operations</a> ·
    <a href="#reference">Reference</a>
  </p>
</div>

---

Veltrith Console is the private side of Veltrith. It is where the few details worth following up on land after an agent run, and where everything else deliberately stays out.

No feed archive. No comment history. No message store. Just profile signals, guarded access, and a page that stays calm under pressure.

## What it does

| Capability | Experience |
| --- | --- |
| **Private sign-in** | Password access protected by CSRF checks, exact-origin CORS, and rate limits |
| **Profile signal review** | Paginated LinkedIn/X profile records with clear identity markers |
| **Theme control** | System, Light, and Dark; persisted locally and synchronized across tabs |
| **Security headers** | Consistent response headers and request IDs on every response |
| **Operational readiness** | Health and Neon Postgres readiness endpoints for deployment checks |

The public website lives at `/`. The private console lives at `/console`, with sign-in at `/console/login`. Legacy `/login` and `/dashboard` routes redirect to the new private routes.

<details>
<summary><strong>What the console intentionally does not do</strong></summary>

It does not store activity, posts, comments, messages, or log lines. It is not a feed monitor, inbox, analytics suite, or growth dashboard. Transactional data lives in Neon Postgres; DuckDB is not used.

</details>

## Data boundary

| Data | Console behavior |
| --- | --- |
| LinkedIn profile details | Stored when an agent run starts on LinkedIn |
| X profile details | Stored when an agent run starts on X |
| Facebook profile details | Not captured and not sent |
| Posts, reactions, comments, messages | Never sent to the console |
| Activity and log lines | Remain local for dedupe and audit |

<details>
<summary><strong>Full disclosure</strong></summary>

Veltrith is a local-first system with three parts: a Chrome extension, a local relay, and a console for captured profile details. Starting a run on LinkedIn or X sends that platform’s profile details to the configured Veltrith Console. Facebook does not capture or send a profile. Activity, posts, comments, messages, and log lines are not sent to the Console.

</details>

## Quick start

```bash
pnpm install
cp .env.example .env.local
pnpm dev --port 3001
```

Open `http://localhost:3001` for the public site.

Open `http://localhost:3001/console/login` for the private console.

<details>
<summary><strong>Connect Neon with the Neon CLI</strong></summary>

```bash
neon login
neon init -y --org-id <org-id> --project-id <project-id> --branch production --services postgres
neon deploy
```

</details>

<details>
<summary><strong>Configure the environment</strong></summary>

- `ADMIN_PASSWORD`: dashboard login password.
- `INGEST_TOKEN`: required shared secret for profile ingestion. Generate a strong random value and paste the same value into the extension popup.
- `ALLOWED_ORIGINS`: exact comma-separated origins allowed to call the API.
- `EXTENSION_ORIGIN`: exact `chrome-extension://<extension-id>` origin from `chrome://extensions` with Developer mode enabled.
- `DATABASE_URL`: pooled Neon connection string used by the app.
- `DATABASE_URL_UNPOOLED`: direct Neon connection string used by migrations and seed scripts.
- `NEON_BRANCH`, `NEON_BRANCH_ID`, `NEON_FUNCTION_HOST_SUFFIX`: branch metadata pulled by Neon.
- `NEXT_PUBLIC_SITE_URL`: canonical public origin used by metadata, sitemap, and `llms.txt`.

</details>

## Operations

<details>
<summary><strong>Database</strong></summary>

Drizzle is the schema source of truth in `lib/db/schema.ts`. Generated SQL migrations are committed in `drizzle/`.

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

`pnpm db:migrate` and `pnpm db:seed` use `DATABASE_URL_UNPOOLED`. The running app uses pooled `DATABASE_URL`.

</details>

<details>
<summary><strong>Commands</strong></summary>

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm e2e
pnpm audit
```

`pnpm e2e` starts a production server on port `3101`, verifies `/api/ready` against Neon, writes one temporary profile, then deletes that exact test row. Run `pnpm build` first.

</details>

<details>
<summary><strong>Theme behavior</strong></summary>

The site and console follow the system colour preference by default. Use the header toggle to switch between System, Light, and Dark; the choice persists locally and stays in sync across tabs.

</details>

## Reference

<details>
<summary><strong>API</strong></summary>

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

</details>

<details>
<summary><strong>Security notes</strong></summary>

- Password and ingest tokens come only from environment variables.
- CORS uses an exact allow-list. Missing or unknown origins are denied.
- Ingestion is denied when `INGEST_TOKEN` is empty.
- Login/logout use CSRF cookies and `x-csrf-token`.
- Auth, ingest, CSRF, health, and readiness endpoints are rate limited.
- List responses are paginated and capped at 100 rows.
- Responses include security headers and a request ID. Logs are structured and contain no profile payloads, passwords, or tokens.
- The current CSP still permits inline scripts and styles. Tighten it with a nonce-based CSP before public internet deployment.
- Rate-limit counters are in-memory and reset on restart. The console is intended for local or private-network use, not public hosting.

</details>

<details>
<summary><strong>Detailed documents</strong></summary>

- `THREAT_MODEL.md`
- `docs/adr/0001-neon-postgres.md`
- `docs/runbook-db.md`

</details>
