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

Veltrith Console is the private side of Veltrith. It stores profile records from LinkedIn and X runs.

The console stores profile records only. Feed post history, generated comments and action logs stay in the extension's local stores and in relay log files on disk; messages are never read or collected.

## What it does

| Capability | Experience |
| --- | --- |
| **Private sign-in** | Password access protected by CSRF checks, exact-origin CORS, and rate limits |
| **Profile signal review** | Paginated LinkedIn/X profile records with clear identity markers |
| **Theme control** | System, Light, and Dark; persisted locally and synchronized across tabs |
| **Security headers** | Consistent response headers and request IDs on every response |
| **Operational readiness** | Health and Neon Postgres readiness endpoints for deployment checks |

The public website lives at `/`. The private console lives at `/console`, with sign-in at `/console/login`.

<details>
<summary><strong>What the console intentionally does not do</strong></summary>

The console does not store posts, reactions, comments, messages or log lines. The local relay receives action log rows, which can include submitted comment text, and writes them to disk. Transactional data lives in Neon Postgres; DuckDB is not used.

</details>

## Data boundary

| Data | Console behavior |
| --- | --- |
| LinkedIn profile details | Platform, name, profile URL, install ID and extension version are stored when a run starts |
| X profile details | Platform, name, X handle, profile URL, install ID and extension version are stored when a run starts |
| Facebook profile details | Not captured and not sent |
| Posts and post text | Sent to ext-server API routes for model analysis, not to the console/profile DB |
| Generated drafts | Staged in the platform editor and saved locally as `generatedComment`, not sent to the console |
| Submitted comments | Can be included in ext-server activity log events (stdout/server logs), not stored in the profile table |
| Messages and DMs | Never read or collected |
| Activity and log lines | Kept in local stores and sent to ext-server, logged as structured events; not stored in the profile table |

<details>
<summary><strong>Full disclosure</strong></summary>

Veltrith has three parts: a Chrome extension, ext-server API routes in the Next.js app, and a console for captured profile details. Content scripts scan visible feed posts on LinkedIn, X and Facebook; the background worker sends extracted post text to `/api/ext-server/analyze-post`, and ext-server calls OpenRouter’s hosted chat completions API. Starting a LinkedIn or X run saves profile details in IndexedDB and sends them to the configured dashboard API and Neon Postgres profiles table. Facebook runs can auto-submit comments and likes, but no Facebook profile details are captured. Feed post details and generated comments are kept in chrome.storage.local and IndexedDB; chrome.storage.local keeps around 2,000 history records. Action log rows, which can include submitted comment text, are sent to `/api/ext-server/log` and emitted as structured server logs. Messages and DMs are never read or collected.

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

## Ext-server (consolidated relay)

The extension relay is now hosted inside this Next.js app under `ext-server/` and exposed as:

- `GET/POST /api/ext-server/health`
- `POST /api/ext-server/analyze-post`
- `POST /api/ext-server/generate-comment`
- `POST /api/ext-server/log`
- `GET /api/ext-server/metrics`

Set `OPENROUTER_API_KEY`, `RELAY_API_KEY`, `ALLOWED_EXTENSION_IDS`, and `PUBLIC_BASE_URL` in Vercel. The extension should point its relay URL to the deployed app base URL (for example `https://<app>.vercel.app`).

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
