# Threat Model

## Assets

- Veltrith Console password session.
- Profile ingestion token.
- Captured LinkedIn/X profile details in Neon Postgres.

## Trust boundaries

- Public marketing site to Next.js: unauthenticated, indexable, and limited to static content plus SEO/AEO assets.
- Browser console at `/console` to Next.js API: authenticated with a session cookie; state-changing requests require a CSRF token.
- Chrome extension service worker to ingest API: authenticated with `x-ingest-token`; origin must exactly match `EXTENSION_ORIGIN`.
- Untrusted profile payloads: validated with schemas before storage; responses use explicit DTOs.

## Controls

- Deny by default: no configured ingest token means ingestion fails closed.
- Strict CORS allow-list; unknown origins are rejected.
- Rate limits on login, logout, ingest, CSRF, health, and readiness.
- Parameterized Drizzle queries, minimal DTOs, DB constraints, and committed migrations.
- Pooled app connection and direct migration connection keep traffic separated.
- Structured logs with request IDs and no secrets or profile fields.
- Security headers, CSP, HSTS in production.
- Paginated list endpoint capped at 100 rows.
- E2E smoke checks cover database readiness, unauthorized access, missing CSRF, missing token, malicious input, CORS rejection, pagination bounds, sanitized DTOs, and logout invalidation.

## Residual risks

- Rate-limit counters are in-memory and reset on restart; use a shared store for multi-instance deployments.
- Database credentials live in environment variables; leaking them grants access to the pinned Neon branch.
- Neon Free-plan quota exhaustion suspends the compute; monitor usage before public launch.
- Next.js requires inline script/style directives in the current CSP; tighten with nonce-based CSP before internet-facing deployment.
- The public site now shares the Next.js deployment; `/console` and `/api/` are disallowed in robots.txt and the console layout sets noindex.
- The console is intended for local or private-network use, not public hosting.
