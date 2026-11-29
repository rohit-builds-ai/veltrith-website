import { randomUUID } from "node:crypto";
import { config } from "dotenv";
import { Client } from "pg";

config({ path: [".env.local", ".env"], quiet: true });

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!url) {
  throw new Error("DATABASE_URL_UNPOOLED is required");
}

const client = new Client({ connectionString: url });

try {
  await client.connect();
  await client.query(
    `insert into profiles (
      id, install_id, platform, profile_url, name, handle, extension_version
    ) values ($1, $2, $3, $4, $5, $6, $7)
    on conflict (install_id, platform) do update set
      profile_url = excluded.profile_url,
      name = excluded.name,
      handle = excluded.handle,
      extension_version = excluded.extension_version,
      updated_at = now()`,
    [
      randomUUID(),
      "seed-demo-0001",
      "linkedin",
      "https://www.linkedin.com/in/seed-user/",
      "Seed User",
      "",
      "seed"
    ]
  );
  console.log("Seed profile upserted");
} finally {
  await client.end();
}
