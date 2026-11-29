import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleDot, Database, Puzzle, Server, ShieldCheck } from "lucide-react";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Product",
  description:
    "A Chrome agent, a local decision relay, and a private profile console. Explore the Veltrith system and its operating modes.",
  path: "/product"
});

const components = [
  {
    icon: Puzzle,
    title: "Veltrith Agent",
    summary: "Chrome extension",
    detail:
      "Runs on LinkedIn, X, and Facebook. It scans the logged-in feed, resolves post identity, enforces dedupe claims, and records local audit state.",
    points: ["COMMENT / LIKE / SKIP decisions", "Atomic claim per post", "IndexedDB history and logs"]
  },
  {
    icon: Server,
    title: "Veltrith Relay",
    summary: "Local Node service",
    detail:
      "Receives ANALYZE_POST and LOG_ENTRY messages, calls the configured model endpoint, sanitizes the response, and returns a bounded decision.",
    points: ["127.0.0.1 by default", "GET /health and GET /metrics", "POST /analyze-post and /log"]
  },
  {
    icon: Database,
    title: "Veltrith Console",
    summary: "Private Next.js dashboard",
    detail:
      "Displays captured LinkedIn and X profile details as paginated DTOs. Ingest is token-scoped and origin-checked; the UI uses password sessions and CSRF protection.",
    points: ["Neon Postgres persistence", "Page size capped at 100", "No raw database rows returned"]
  }
];

const contract = [
  ["COMMENT", "Submit a generated comment when policy allows it.", "Review mode leaves it in the editor."],
  ["LIKE", "Apply an allowed reaction type.", "Review mode does not auto-like."],
  ["SKIP", "Take no action on the post.", "Used for ads, low-score posts, controversial topics, and repeats."]
];

const platformRows = [
  ["LinkedIn", "Yes", "Yes", "Name, handle, profile URL"],
  ["X", "Yes", "Yes", "Name, handle, profile URL"],
  ["Facebook", "Yes", "No", "None; profile capture and send are disabled"]
];

const faqs = [
  {
    question: "Can I change the model endpoint?",
    answer:
      "Yes. The extension popup has an AI service URL setting under Advanced. The local relay is the component that calls the configured model endpoint; the Console is not involved in post decisions."
  },
  {
    question: "How does the Console stay separate from feed content?",
    answer:
      "The Console API accepts profile details only. Activity, posts, comments, messages, and log lines are not part of the ingest contract and remain in local agent and relay storage."
  },
  {
    question: "What limits repeated activity?",
    answer:
      "Claims, per-account history, counts, pauses, breaks, and content-signature dedupe all participate before an action is submitted. A claim is reserved before action, so the same post cannot be acted on twice."
  }
];

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product // system map"
        title="One system. Three clear jobs."
        description="Veltrith separates observation, decision, and signal storage so each part can be inspected on its own terms."
      >
        <LinkButton href="/how-it-works">How it works</LinkButton>
        <LinkButton href="/docs" secondary>Technical docs</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="components-title">
        <p className="site-kicker">Components</p>
        <h2 id="components-title" className="retro-title text-3xl sm:text-4xl">
          Built to be understandable end to end.
        </h2>
        <div className="site-grid mt-10">
          {components.map((component) => {
            const Icon = component.icon;
            return (
              <article key={component.title} className="site-card">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <p className="retro-muted mt-6 text-[0.6rem]">{component.summary}</p>
                <h3 className="retro-title mt-2 text-lg">{component.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{component.detail}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
                  {component.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="contract-title">
        <p className="site-kicker">Decision contract</p>
        <h2 id="contract-title" className="retro-title text-3xl sm:text-4xl">
          Three outcomes. No silent fourth path.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith decision outcomes</caption>
            <thead>
              <tr>
                <th scope="col">Decision</th>
                <th scope="col">Auto mode</th>
                <th scope="col">Review mode</th>
              </tr>
            </thead>
            <tbody>
              {contract.map(([decision, auto, review]) => (
                <tr key={decision}>
                  <th scope="row" className="font-normal text-primary">{decision}</th>
                  <td>{auto}</td>
                  <td className="text-muted-foreground">{review}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="platform-title">
        <p className="site-kicker">Platform scope</p>
        <h2 id="platform-title" className="retro-title text-3xl sm:text-4xl">
          Clear boundaries by network.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith platform support and profile capture</caption>
            <thead>
              <tr>
                <th scope="col">Platform</th>
                <th scope="col">Agent runs</th>
                <th scope="col">Profile to Console</th>
                <th scope="col">Captured details</th>
              </tr>
            </thead>
            <tbody>
              {platformRows.map(([platform, runs, capture, details]) => (
                <tr key={platform}>
                  <th scope="row" className="font-normal text-foreground">{platform}</th>
                  <td>{runs}</td>
                  <td>{capture}</td>
                  <td className="text-muted-foreground">{details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          A run on Facebook does not capture or send a profile. The agent can still use the local relay for post decisions and local audit records.
        </p>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="console-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="site-kicker">Console</p>
            <h2 id="console-title" className="retro-title text-3xl sm:text-4xl">
              A quiet table for profile signals.
            </h2>
            <p className="site-subtitle">
              The Console is not a feed monitor. It is an authenticated view of captured profile details, with bounded pagination and explicit DTOs.
            </p>
          </div>
          <div className="site-panel">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="retro-title text-sm">Profiles // page 1</p>
              <span className="site-marker">authenticated</span>
            </div>
            <div className="grid gap-3 text-sm">
              {[
                ["Platform", "linkedin / x"],
                ["Name", "captured on run"],
                ["Handle", "captured on run"],
                ["Profile", "source URL"],
                ["Pagination", "server-side, capped"]
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="product-faq-title">
        <p className="site-kicker">Product questions</p>
        <h2 id="product-faq-title" className="retro-title text-3xl sm:text-4xl">
          Details matter.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CircleDot className="size-4 text-primary" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">Still evaluating? Read the trust boundaries before setup.</span>
          <Link href="/trust" className="inline-flex items-center gap-1 text-sm text-primary underline-offset-4 hover:underline">
            Trust <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <ShieldCheck className="ml-2 size-4 text-muted-foreground" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
