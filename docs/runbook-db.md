# Database runbook

## Normal operations

- App traffic uses `DATABASE_URL` (host contains `-pooler`).
- Migrations and seed scripts use `DATABASE_URL_UNPOOLED`.
- The pinned branch is recorded in `.neon` and exposed as `NEON_BRANCH`.

## Apply a schema change

```bash
pnpm db:generate
```

Review the generated SQL in `drizzle/`, then apply it:

```bash
pnpm db:migrate
```

Do not edit an applied migration. Add a new migration instead.

## Health checks

- `GET /api/health` checks process liveness.
- `GET /api/ready` runs `select 1` against Neon.

## Restore

Use Neon's instant restore or create a branch from a historical point in time in the Neon Console, then run `neon checkout <branch>` to pull that branch's env vars locally. Verify with `pnpm e2e`.

## Credential rotation

Rotate the Neon role password in the Neon Console, run `neon env pull`, and set `sslmode=verify-full` on both Neon URLs if the CLI writes `sslmode=require`. Restart the app. Never commit `.env.local`.
