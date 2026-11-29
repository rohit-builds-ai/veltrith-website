import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Check, FileText, KeyRound, LockKeyhole, Server, ShieldCheck } from "lucide-react";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Trust",
  description:
    "Veltrith data boundaries, local audit controls, authentication model, and residual deployment risks, stated plainly.",
  path: "/trust"
});

const boundaries = [
  ["LinkedIn profile details", "Yes, when a run starts", "Name, handle, profile URL", "Neon Postgres"],
  ["X profile details", "Yes, when a run starts", "Name, handle, profile URL", "Neon Postgres"],
  ["Facebook profile details", "No", "None", "Not captured or sent"],
  ["Feed activity", "No", "Posts, comments, messages", "Local agent and relay"],
  ["Audit records", "No", "Claims, history, structured logs", "IndexedDB and server/logs/*.md"]
];

const controls = [
  {
    icon: LockKeyhole,
    title: "Console authentication",
    copy: "Password session for the UI. State-changing requests require a CSRF token. No credentials are written to logs."
  },
  {
    icon: KeyRound,
    title: "Scoped ingest",
    copy: "Profile ingestion requires a configured ingest token and an allowed origin. Missing configuration fails closed."
  },
  {
    icon: Server,
    title: "Local relay boundary",
    copy: "The Node service binds to 127.0.0.1 by default. Post analysis does not pass through the Console."
  },
  {
    icon: FileText,
    title: "Explicit DTOs",
    copy: "The profiles API returns validated DTOs only. Raw database rows and install IDs are not returned to the UI."
  },
  {
    icon: ShieldCheck,
    title: "Bounded pagination",
    copy: "List endpoints are paginated with a capped page size, and database queries use parameterized statements."
  }
];

const risks = [
  "Rate-limit counters are in-memory and reset on restart; use a shared store for multi-instance deployments.",
  "Database credentials live in environment variables; leaking them grants access to the pinned Neon branch.",
  "Neon Free-plan quota exhaustion suspends the compute; monitor usage before public launch.",
  "The current CSP permits inline scripts and styles; tighten with a nonce-based CSP before internet-facing deployment.",
  "The Console is intended for local or private-network use, not public hosting."
];

const faqs = [
  {
    question: "Is this a hosted service?",
    answer:
      "No hosted service is claimed. The documented setup runs a local Node relay, a Chrome extension, and a Next.js Console connected to your own Neon Postgres branch."
  },
  {
    question: "Can an extension send arbitrary data to the Console?",
    answer:
      "The ingest API validates input with a schema, requires the configured token, checks the exact extension origin, and stores only the profile fields in the accepted contract. Rejected payloads are not persisted."
  },
  {
    question: "Where should I report a security concern?",
    answer:
      "Use the issue tracker or support channel provided by whoever deployed your Veltrith instance. This repository does not publish a public inbox or security contact."
  }
];

export default function TrustPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust // stated boundaries"
        title="A local-first system, described precisely."
        description="Trust here comes from narrow data contracts, local decisioning, and explicit limits. This page states what the system does and what it does not claim."
      >
        <LinkButton href="/docs">Review the endpoints</LinkButton>
        <LinkButton href="/how-it-works" secondary>See the operating flow</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="disclosure-title">
        <div className="site-panel border-primary">
          <p className="site-eyebrow">Data disclosure</p>
          <h2 id="disclosure-title" className="retro-title mt-3 text-2xl">
            What leaves the browser for the Console.
          </h2>
          <p className="mt-6 text-sm leading-8">
            Veltrith is a local-first system with three parts: a Chrome extension, a local relay, and a console for captured profile details. Starting a run on LinkedIn or X sends that platform&apos;s profile details to the configured Veltrith Console. Facebook does not capture or send a profile. Activity, posts, comments, messages, and log lines are not sent to the Console.
          </p>
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="map-title">
        <p className="site-kicker">Data map</p>
        <h2 id="map-title" className="retro-title text-3xl sm:text-4xl">
          Every class of data has one destination.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith data destinations</caption>
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">To Console</th>
                <th scope="col">Fields</th>
                <th scope="col">Stored in</th>
              </tr>
            </thead>
            <tbody>
              {boundaries.map(([name, sent, fields, storage]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal text-foreground">{name}</th>
                  <td>{sent}</td>
                  <td className="text-muted-foreground">{fields}</td>
                  <td className="text-muted-foreground">{storage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="controls-title">
        <p className="site-kicker">Controls</p>
        <h2 id="controls-title" className="retro-title text-3xl sm:text-4xl">
          Deny by default at each boundary.
        </h2>
        <div className="site-grid mt-10">
          {controls.map((control) => {
            const Icon = control.icon;
            return (
              <article key={control.title} className="site-card">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="retro-title mt-5 text-sm">{control.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{control.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="limits-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="site-kicker">Residual risk</p>
            <h2 id="limits-title" className="retro-title text-3xl sm:text-4xl">
              Limits we will not hide.
            </h2>
            <p className="site-subtitle">
              These risks remain in the documented local deployment. Treat them as deployment responsibilities, not solved problems.
            </p>
          </div>
          <ul className="grid gap-3">
            {risks.map((risk) => (
              <li key={risk} className="flex gap-3 border border-border bg-card p-4 text-sm leading-6">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {risk}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="trust-faq-title">
        <p className="site-kicker">Trust questions</p>
        <h2 id="trust-faq-title" className="retro-title text-3xl sm:text-4xl">
          Plain answers, no policy theater.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3 border border-border bg-muted/40 p-4 text-sm">
          <Check className="size-4 text-primary" aria-hidden="true" />
          E2E checks cover unauthorized access, missing CSRF, missing ingest token, malicious input, CORS rejection, pagination, DTO output, and logout.
          <Link href="/docs" className="text-primary underline-offset-4 hover:underline">See verification</Link>
        </div>
      </section>

      <section className="site-shell pb-20">
        <div className="site-panel">
          <h2 className="retro-title text-2xl">Need the deployment details?</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            The docs list exact environment variables, endpoints, routes, and compatibility identifiers.
          </p>
          <div className="mt-6">
            <LinkButton href="/docs">Open docs</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
