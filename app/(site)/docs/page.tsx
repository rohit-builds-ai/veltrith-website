import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleAlert, TerminalSquare } from "lucide-react";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Docs",
  description:
    "Veltrith setup, environment variables, API contracts, console routes, operating modes, and verification commands.",
  path: "/docs"
});

const envRows = [
  ["ADMIN_PASSWORD", "Console sign-in password", "Required"],
  ["INGEST_TOKEN", "Profile ingestion token", "Required; fail closed when empty"],
  ["ALLOWED_ORIGINS", "Comma-separated browser origins allowed to call ingest", "Exact match"],
  ["EXTENSION_ORIGIN", "Exact chrome-extension:// origin", "Required"],
  ["DATABASE_URL", "Pooled Neon connection", "Runtime reads and writes"],
  ["DATABASE_URL_UNPOOLED", "Direct Neon connection", "Migrations and seed"],
  ["NEXT_PUBLIC_SITE_URL", "Canonical public base URL for metadata and sitemap", "Optional; defaults to local"]
];

const endpoints = [
  ["GET", "/api/health", "Liveness probe", "Public"],
  ["GET", "/api/ready", "Neon readiness probe", "Public"],
  ["GET", "/api/csrf", "Issues CSRF cookie and token", "Public"],
  ["POST", "/api/auth/login", "Password login with x-csrf-token", "Public"],
  ["POST", "/api/auth/logout", "Clears session; auth and CSRF required", "Session"],
  ["POST", "/api/profiles", "Ingest profile details; ingest token and allowed origin required", "Token"],
  ["GET", "/api/profiles?page=1&pageSize=50", "Paginated DTO list", "Session"]
];

const routes = [
  ["/", "Public product site", "Indexed"],
  ["/product", "Product architecture", "Indexed"],
  ["/how-it-works", "Setup and runtime guide", "Indexed"],
  ["/trust", "Data boundaries and risks", "Indexed"],
  ["/docs", "This page", "Indexed"],
  ["/contact", "Access checklist", "Indexed"],
  ["/console", "Private dashboard", "Noindex"],
  ["/console/login", "Private sign-in", "Noindex"]
];

const identifiers = [
  "IndexedDB: social-agent-db",
  "HISTORY_KEY: socialAgentHistory*",
  "LOG_KEY: socialAgentMarkdownLog*",
  "Panel: auto-social-agent-panel*",
  "Global API: window.__AUTO_SOCIAL_AGENT*"
];

const faqs = [
  {
    question: "What is the canonical site URL?",
    answer:
      "Set NEXT_PUBLIC_SITE_URL to your public deployment origin. Metadata, canonical links, Open Graph URLs, robots sitemap, sitemap entries, and llms.txt all use that value. The local default is http://localhost:3001."
  },
  {
    question: "What happens if ingestion is misconfigured?",
    answer:
      "Ingestion fails closed. A missing ingest token returns UNAUTHORIZED, invalid payloads return INVALID_INPUT, and unknown origins receive ORIGIN_FORBIDDEN."
  },
  {
    question: "Why are pagination limits enforced?",
    answer:
      "Every list endpoint is bounded. The Console uses 10 rows per page; the API caps pageSize at 100. Invalid page and pageSize values return a 400 DTO instead of querying the database."
  }
];

export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Docs // reference"
        title="Run it locally. Verify everything."
        description="Configuration, contracts, routes, and compatibility identifiers for the Veltrith Agent, Relay, and Console."
      >
        <LinkButton href="/how-it-works">Setup walkthrough</LinkButton>
        <LinkButton href="/trust" secondary>Trust boundaries</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="quickstart-title">
        <p className="site-kicker">Quickstart</p>
        <h2 id="quickstart-title" className="retro-title text-3xl sm:text-4xl">
          Three local pieces.
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            { title: "Relay", code: "cd server\nnpm install\ncp .env.example .env\nnpm start" },
            { title: "Console", code: "cd admin\npnpm install\ncp .env.example .env.local\npnpm dev --port 3001" },
            { title: "Extension", code: "chrome://extensions\nDeveloper mode\nLoad unpacked" }
          ].map((item) => (
            <div key={item.title} className="site-card">
              <TerminalSquare className="size-5 text-primary" aria-hidden="true" />
              <h3 className="retro-title mt-5 text-sm">{item.title}</h3>
              <pre className="site-code mt-4"><code>{item.code}</code></pre>
            </div>
          ))}
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="env-title">
        <p className="site-kicker">Console configuration</p>
        <h2 id="env-title" className="retro-title text-3xl sm:text-4xl">
          Environment variables.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith Console environment variables</caption>
            <thead>
              <tr>
                <th scope="col">Variable</th>
                <th scope="col">Purpose</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {envRows.map(([name, purpose, notes]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal text-primary">{name}</th>
                  <td>{purpose}</td>
                  <td className="text-muted-foreground">{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          Never place real credentials, passwords, or tokens in this public documentation. Use <code className="text-primary">.env.local</code> and keep it out of version control.
        </p>
      </section>

      <section className="site-shell site-section" aria-labelledby="api-title">
        <p className="site-kicker">API</p>
        <h2 id="api-title" className="retro-title text-3xl sm:text-4xl">
          One error shape. Explicit access rules.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith Console API endpoints</caption>
            <thead>
              <tr>
                <th scope="col">Method</th>
                <th scope="col">Path</th>
                <th scope="col">Purpose</th>
                <th scope="col">Access</th>
              </tr>
            </thead>
            <tbody>
              {endpoints.map(([method, path, purpose, access]) => (
                <tr key={`${method}-${path}`}>
                  <th scope="row" className="font-normal text-primary">{method}</th>
                  <td>{path}</td>
                  <td className="text-muted-foreground">{purpose}</td>
                  <td className="text-muted-foreground">{access}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="site-code mt-6">
          <code>{`{
  "error": {
    "code": "INVALID_INPUT",
    "message": "Request validation failed"
  }
}`}</code>
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="routes-title">
        <p className="site-kicker">Routes</p>
        <h2 id="routes-title" className="retro-title text-3xl sm:text-4xl">
          Public site and private console.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith application routes</caption>
            <thead>
              <tr>
                <th scope="col">Path</th>
                <th scope="col">Purpose</th>
                <th scope="col">Indexing</th>
              </tr>
            </thead>
            <tbody>
              {routes.map(([path, purpose, indexing]) => (
                <tr key={path}>
                  <th scope="row" className="font-normal text-primary">{path}</th>
                  <td>{purpose}</td>
                  <td className="text-muted-foreground">{indexing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2 border border-border bg-card p-4">
            <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            <span><strong className="text-primary">/login</strong> redirects permanently to <strong>/console/login</strong></span>
          </div>
          <div className="flex items-center gap-2 border border-border bg-card p-4">
            <ArrowRight className="size-4 text-primary" aria-hidden="true" />
            <span><strong className="text-primary">/dashboard</strong> redirects permanently to <strong>/console</strong></span>
          </div>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="compat-title">
        <p className="site-kicker">Compatibility</p>
        <h2 id="compat-title" className="retro-title text-3xl sm:text-4xl">
          Identifiers that must not drift.
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {identifiers.map((identifier) => (
            <li key={identifier} className="flex items-start gap-3 border border-border bg-card p-4 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <code>{identifier}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="verification-title">
        <p className="site-kicker">Verification</p>
        <h2 id="verification-title" className="retro-title text-3xl sm:text-4xl">
          Known-good commands.
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            { title: "Console", code: "pnpm typecheck\npnpm lint\npnpm test\npnpm build\npnpm e2e\npnpm audit" },
            { title: "Server", code: "npm test\nnpm audit" },
            { title: "Extension", code: "node --test" }
          ].map((item) => (
            <div key={item.title} className="site-card">
              <TerminalSquare className="size-5 text-primary" aria-hidden="true" />
              <h3 className="retro-title mt-5 text-sm">{item.title}</h3>
              <pre className="site-code mt-4"><code>{item.code}</code></pre>
            </div>
          ))}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="docs-faq-title">
        <p className="site-kicker">Docs questions</p>
        <h2 id="docs-faq-title" className="retro-title text-3xl sm:text-4xl">
          Operational details.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex items-start gap-3 border border-border bg-muted/40 p-4 text-sm leading-6">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            The E2E suite starts a production server, checks Neon readiness, writes one temporary profile, then deletes that exact test row. Run <code>pnpm build</code> first.
          </p>
        </div>
      </section>

      <section className="site-shell pb-20">
        <div className="site-panel">
          <h2 className="retro-title text-2xl">Need an access checklist?</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            The contact page lists what to prepare and what never to share.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/contact">Contact</LinkButton>
            <Link href="/console/login" className="site-link-secondary">
              Console <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
