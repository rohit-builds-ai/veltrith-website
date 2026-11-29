import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { get as httpGet } from "node:http";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import { Client } from "pg";

config({ path: [".env.local", ".env"], quiet: true });

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const port = 3101;
const baseUrl = `http://127.0.0.1:${port}`;
const ingestToken = "e2e-ingest-token";
const password = "e2e-password";
const allowedOrigin = baseUrl;
const installId = `e2e-install-${Date.now()}`;
const paginationInstallIds = Array.from({ length: 10 }, (_, index) => `${installId}-${index + 1}`);
const cookies = new Map();
let passed = 0;

const npmExecPath = process.env.npm_execpath || "";
const serverCommand = npmExecPath
  ? { command: process.execPath, args: [npmExecPath, "start"] }
  : { command: process.platform === "win32" ? "pnpm.cmd" : "pnpm", args: ["start"] };
const server = spawn(serverCommand.command, serverCommand.args, {
  cwd: root,
  env: {
    ...process.env,
    PORT: String(port),
    ADMIN_PASSWORD: password,
    INGEST_TOKEN: ingestToken,
    ALLOWED_ORIGINS: allowedOrigin,
    EXTENSION_ORIGIN: "chrome-extension://e2e"
  },
  stdio: ["ignore", "pipe", "pipe"]
});

let spawnError = "";
server.on("error", (error) => {
  spawnError = error.message;
});

let serverOutput = "";
server.stdout.on("data", (chunk) => {
  serverOutput += String(chunk);
});
server.stderr.on("data", (chunk) => {
  serverOutput += String(chunk);
});

const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));

function storeCookies(response) {
  for (const value of response.headers.getSetCookie()) {
    const pair = value.split(";")[0];
    const index = pair.indexOf("=");

    if (index > 0) cookies.set(pair.slice(0, index), pair.slice(index + 1));
  }
}

function cookieHeader() {
  return [...cookies].map(([name, value]) => `${name}=${value}`).join("; ");
}

async function request(path, init = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  const headers = new Headers(init.headers);

  if (!headers.has("cookie") && cookies.size > 0) {
    headers.set("cookie", cookieHeader());
  }

  try {
    const response = await fetch(`${baseUrl}${path}`, { ...init, headers, signal: controller.signal });
    storeCookies(response);
    const text = await response.text();
    let body = null;

    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        body = text;
      }
    }

    return { response, body };
  } finally {
    clearTimeout(timeout);
  }
}

function textFromHtml(html) {
  return html
    .replace(/<!--.*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function errorCode(body) {
  if (typeof body !== "object" || body === null || !("error" in body)) return "";
  const error = body.error;

  if (typeof error !== "object" || error === null || !("code" in error)) return "";
  return String(error.code);
}

function tokenFrom(body) {
  if (typeof body !== "object" || body === null || !("csrfToken" in body)) return "";
  return typeof body.csrfToken === "string" ? body.csrfToken : "";
}

async function getCsrfToken() {
  const { response, body } = await request("/api/csrf");
  assert.equal(response.status, 200);
  const token = tokenFrom(body);
  assert.ok(token);
  return token;
}

async function check(name, fn) {
  await fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

function rawRedirect(path) {
  return new Promise((resolveRedirect, rejectRedirect) => {
    const request = httpGet(`${baseUrl}${path}`, (response) => {
      response.resume();
      resolveRedirect({
        status: response.statusCode || 0,
        location: response.headers.location || ""
      });
    });
    request.setTimeout(10_000, () => request.destroy(new Error(`Timeout requesting ${path}`)));
    request.on("error", rejectRedirect);
  });
}

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (spawnError || server.exitCode !== null) {
      throw new Error(`Server exited early: ${spawnError}\n${serverOutput}`);
    }

    try {
      const { response } = await request("/api/health");
      if (response.ok) return;
    } catch {
      await sleep(250);
    }
  }

  throw new Error(`Server did not become ready:\n${serverOutput}`);
}

try {
  await waitForServer();

  await check("health response and security headers", async () => {
    const { response, body } = await request("/api/health");
    assert.equal(response.status, 200);
    assert.equal(body.ok, true);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.ok(response.headers.get("x-request-id"));
    const csp = response.headers.get("content-security-policy") || "";
    assert.match(csp, /default-src 'self'/);
    assert.doesNotMatch(csp, /unsafe-eval/);
  });

  await check("public site serves server-rendered marketing content", async () => {
    const { response, body } = await request("/");
    const html = String(body);
    const text = textFromHtml(html);
    assert.equal(response.status, 200);
    assert.match(html, /data-site-header/);
    assert.match(html, /data-site-logo/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /rel="canonical"/);
    assert.match(text, /Presence with intent\./);
    assert.match(text, /Veltrith turns LinkedIn and X activity into a clear signal/);
    assert.match(text, /Veltrith Agent/);
    assert.match(text, /Veltrith Relay/);
    assert.match(text, /Veltrith Console/);
    assert.match(text, /LinkedIn \/ X profile details/);
    assert.doesNotMatch(html, /data-brand-logo/);
  });

  await check("public routes render complete page copies", async () => {
    const pages = [
      ["/product", "Three clear jobs"],
      ["/how-it-works", "From feed signal to bounded action"],
      ["/trust", "A local-first system, described precisely"],
      ["/docs", "Run it locally"],
      ["/contact", "Request access with the right context"]
    ];

    for (const [path, heading] of pages) {
      const { response, body } = await request(path);
      assert.equal(response.status, 200);
      assert.match(textFromHtml(String(body)), new RegExp(heading));
    }
  });

  await check("SEO and AEO routes are available", async () => {
    const robots = await request("/robots.txt");
    assert.equal(robots.response.status, 200);
    assert.match(String(robots.body), /Disallow: \/console/);
    assert.match(String(robots.body), /Sitemap:/);

    const sitemap = await request("/sitemap.xml");
    assert.equal(sitemap.response.status, 200);
    assert.match(String(sitemap.body), /\/product/);
    assert.match(String(sitemap.body), /\/contact/);

    const llms = await request("/llms.txt");
    assert.equal(llms.response.status, 200);
    assert.match(String(llms.body), /# Veltrith/);
    assert.match(String(llms.body), /Activity, posts, comments, messages/);

    const home = await request("/");
    const html = String(home.body);
    const imageMatch = html.match(/<meta property="og:image" content="([^"]+)"/);
    assert.ok(imageMatch);
    const imageUrl = new URL(
      imageMatch[1].replaceAll("&amp;", "&"),
      baseUrl
    );
    const image = await request(`${imageUrl.pathname}${imageUrl.search}`);
    assert.equal(image.response.status, 200);
    assert.match(image.response.headers.get("content-type") || "", /image\/png/);
  });

  await check("legacy console routes redirect to the console", async () => {
    const login = await rawRedirect("/login");
    assert.equal(login.status, 308);
    assert.equal(new URL(login.location, baseUrl).pathname, "/console/login");

    const dashboard = await rawRedirect("/dashboard");
    assert.equal(dashboard.status, 308);
    assert.equal(new URL(dashboard.location, baseUrl).pathname, "/console");
  });

  await check("unauthenticated console redirects to console login", async () => {
    const { response, body } = await request("/console");
    const html = String(body);
    assert.equal(response.status, 200);
    assert.match(html, /NEXT_REDIRECT;replace;\/console\/login;307;/);
    assert.match(html, /__next-page-redirect/);
    assert.match(html, /content="1;url=\/console\/login"/);
  });

  await check("login page exposes theme toggle and brand identity", async () => {
    const { response, body } = await request("/console/login");
    assert.equal(response.status, 200);
    const text = textFromHtml(String(body));
    assert.match(String(body), /Theme (System|Light|Dark)\. Switch to (System|Light|Dark)\./);
    assert.match(String(body), /data-login-brand-logo/);
    assert.match(String(body), /data-login-brand-name/);
    assert.match(text, /Veltrith Console/);
    assert.match(text, /Secure console access/);
    assert.match(text, /Admin Access/);
    assert.match(text, /Admin password/);
    assert.match(text, /Sign in/);
  });

  await check("console icons and manifest target the console", async () => {
    const { response, body } = await request("/console/login");
    assert.equal(response.status, 200);
    assert.match(String(body), /site\.webmanifest/);
    assert.match(String(body), /icon-light\.svg/);
    assert.match(String(body), /icon-dark\.svg/);

    const manifest = await request("/site.webmanifest");
    assert.equal(manifest.response.status, 200);
    assert.equal(manifest.body.start_url, "/console");
  });

  await check("Neon Postgres readiness check", async () => {
    const { response, body } = await request("/api/ready");
    assert.equal(response.status, 200);
    assert.equal(body.ok, true);
    assert.equal(body.database, "up");
  });

  await check("disallowed CORS origin is rejected", async () => {
    const { response, body } = await request("/api/profiles", {
      method: "OPTIONS",
      headers: { origin: "https://evil.example" }
    });
    assert.equal(response.status, 403);
    assert.equal(errorCode(body), "ORIGIN_FORBIDDEN");
  });

  await check("allowed CORS preflight returns allow-list headers", async () => {
    const { response } = await request("/api/profiles", {
      method: "OPTIONS",
      headers: { origin: allowedOrigin }
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), allowedOrigin);
    assert.match(response.headers.get("access-control-allow-methods") || "", /POST/);
  });

  await check("profiles require dashboard session", async () => {
    const { response, body } = await request("/api/profiles");
    assert.equal(response.status, 401);
    assert.equal(errorCode(body), "UNAUTHORIZED");
  });

  await check("profile ingest rejects missing token", async () => {
    const { response, body } = await request("/api/profiles", {
      method: "POST",
      headers: { "content-type": "application/json", origin: allowedOrigin, "x-ingest-token": "" },
      body: JSON.stringify({})
    });
    assert.equal(response.status, 401);
    assert.equal(errorCode(body), "UNAUTHORIZED");
  });

  await check("profile ingest rejects malicious input", async () => {
    const { response, body } = await request("/api/profiles", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: allowedOrigin,
        "x-ingest-token": ingestToken
      },
      body: JSON.stringify({
        installId: "bad id!",
        platform: "linkedin",
        name: "Bad",
        profileUrl: "https://evil.example/in/bad"
      })
    });
    assert.equal(response.status, 400);
    assert.equal(errorCode(body), "INVALID_INPUT");
  });

  await check("login rejects missing CSRF token", async () => {
    const { response, body } = await request("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password })
    });
    assert.equal(response.status, 403);
    assert.equal(errorCode(body), "CSRF_INVALID");
  });

  const csrfToken = await getCsrfToken();

  await check("login rejects wrong password", async () => {
    const { response, body } = await request("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json", "x-csrf-token": csrfToken },
      body: JSON.stringify({ password: "wrong-password" })
    });
    assert.equal(response.status, 401);
    assert.equal(errorCode(body), "INVALID_CREDENTIALS");
  });

  await check("profile ingest stores a valid DTO", async () => {
    const { response, body } = await request("/api/profiles", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: allowedOrigin,
        "x-ingest-token": ingestToken
      },
      body: JSON.stringify({
        installId,
        platform: "linkedin",
        profileUrl: "https://www.linkedin.com/in/e2e-user/",
        name: "E2E User"
      })
    });
    assert.equal(response.status, 201);
    assert.equal(body.ok, true);
    assert.ok(body.id);
  });

  await check("login succeeds with valid CSRF token", async () => {
    const token = await getCsrfToken();
    const { response, body } = await request("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json", "x-csrf-token": token },
      body: JSON.stringify({ password })
    });
    assert.equal(response.status, 200);
    assert.equal(body.ok, true);
  });

  await check("dashboard shows original layout, brand colors, and pagination", async () => {
    const { response, body } = await request("/console", {
      headers: { cookie: cookieHeader() }
    });
    const html = String(body);
    const text = textFromHtml(html);
    assert.equal(response.status, 200);
    assert.match(html, /retro-shell/);
    assert.match(html, /data-brand-logo/);
    assert.match(text, /Veltrith Console/);
    assert.match(text, /\bOverview\b/);
    assert.match(html, /data-brand-icon="linkedin"/);
    assert.match(html, /fill="#0A66C2"/);
    assert.match(html, /data-brand-icon="x"/);
    assert.match(html, /fill="#000000"/);
    assert.match(html, /icon-light\.svg/);
    assert.match(html, /icon-dark\.svg/);
    assert.match(html, /aria-label="Logout"/);
    assert.match(html, /Theme (System|Light|Dark)\. Switch to (System|Light|Dark)\./);
    assert.match(text, /Page 1 of 1/);
  });

  await check("authenticated profiles response is paginated and sanitized", async () => {
    const { response, body } = await request("/api/profiles?page=1&pageSize=1", {
      headers: { cookie: cookieHeader() }
    });
    assert.equal(response.status, 200);
    assert.equal(body.page, 1);
    assert.equal(body.pageSize, 1);
    assert.equal(body.total, 1);
    assert.equal(body.items.length, 1);
    assert.equal(body.items[0].platform, "linkedin");
    assert.equal("installId" in body.items[0], false);
  });

  await check("pagination input is bounded", async () => {
    const { response, body } = await request("/api/profiles?page=1&pageSize=1000", {
      headers: { cookie: cookieHeader() }
    });
    assert.equal(response.status, 400);
    assert.equal(errorCode(body), "INVALID_INPUT");
  });

  await check("dashboard paginates profiles server-side", async () => {
    for (const [index, extraInstallId] of paginationInstallIds.entries()) {
      const { response } = await request("/api/profiles", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: allowedOrigin,
          "x-ingest-token": ingestToken
        },
        body: JSON.stringify({
          installId: extraInstallId,
          platform: "linkedin",
          profileUrl: `https://www.linkedin.com/in/e2e-page-${index + 1}/`,
          name: `Page User ${index + 1}`
        })
      });
      assert.equal(response.status, 201);
    }

    const first = await request("/console?page=1", {
      headers: { cookie: cookieHeader() }
    });
    assert.equal(first.response.status, 200);
    const firstHtml = String(first.body);
    assert.match(textFromHtml(firstHtml), /Showing 1–10 of 11/);
    assert.match(textFromHtml(firstHtml), /Page 1 of 2/);
    assert.match(firstHtml, /href="\/console\?page=2"/);

    const second = await request("/console?page=2", {
      headers: { cookie: cookieHeader() }
    });
    assert.equal(second.response.status, 200);
    const secondHtml = String(second.body);
    assert.match(textFromHtml(secondHtml), /Showing 11–11 of 11/);
    assert.match(textFromHtml(secondHtml), /Page 2 of 2/);
    assert.match(secondHtml, /href="\/console"/);

    const clamped = await request("/console?page=999", {
      headers: { cookie: cookieHeader() }
    });
    assert.equal(clamped.response.status, 200);
    assert.match(textFromHtml(String(clamped.body)), /Page 2 of 2/);
  });

  await check("logout requires CSRF and clears session", async () => {
    const missingCsrf = await request("/api/auth/logout", {
      method: "POST",
      headers: { cookie: cookieHeader() }
    });
    assert.equal(missingCsrf.response.status, 403);

    const token = await getCsrfToken();
    const logout = await request("/api/auth/logout", {
      method: "POST",
      headers: { cookie: cookieHeader(), "x-csrf-token": token }
    });
    assert.equal(logout.response.status, 200);

    const after = await request("/api/profiles", { headers: { cookie: cookieHeader() } });
    assert.equal(after.response.status, 401);
  });

  console.log(`E2E PASS ${passed} checks`);
} catch (error) {
  console.error(`E2E FAIL after ${passed} checks`);
  console.error(error instanceof Error ? error.message : String(error));
  console.error(serverOutput.slice(-4000));
  process.exitCode = 1;
} finally {
  if (server.exitCode === null && server.signalCode === null) {
    if (process.platform === "win32" && server.pid) {
      spawnSync("taskkill", ["/PID", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      server.kill("SIGTERM");

      try {
        await Promise.race([once(server, "exit"), sleep(3000)]);
      } catch {
        server.kill("SIGKILL");
      }
    }
  }

  const dbUrls = [
    ...new Set(
      [process.env.DATABASE_URL_UNPOOLED, process.env.DATABASE_URL].filter(Boolean)
    )
  ];

  if (dbUrls.length === 0) {
    console.error("E2E cleanup skipped: DATABASE_URL is missing");
    process.exitCode = 1;
  } else {
    let cleaned = false;

    for (const dbUrl of dbUrls) {
      const client = new Client({ connectionString: dbUrl });
      let connected = false;

      try {
        await client.connect();
        connected = true;
        await client.query("delete from profiles where install_id = any($1)", [
          [installId, ...paginationInstallIds]
        ]);
        cleaned = true;
        break;
      } catch (cleanupError) {
        console.error(
          "E2E cleanup failed for one connection:",
          cleanupError instanceof Error ? cleanupError.message : String(cleanupError)
        );
      } finally {
        if (connected) await client.end();
      }
    }

    if (!cleaned) process.exitCode = 1;
  }
}
