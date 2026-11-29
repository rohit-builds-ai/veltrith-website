import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Fingerprint, GitBranch, Layers3, LockKeyhole, Radio, ShieldCheck, Workflow } from "lucide-react";
import { FaqList, LinkButton } from "@/components/site/page-hero";
import { SignalFlow } from "@/components/site/signal-flow";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Presence with intent",
  description:
    "Veltrith turns LinkedIn and X activity into a clear signal, then routes the right response through one calm console.",
  path: "/"
});

const facts = [
  { value: "03", label: "Product parts" },
  { value: "02", label: "Capture networks" },
  { value: "02", label: "Operating modes" },
  { value: "01", label: "Claim guard" }
];

const parts = [
  {
    icon: Radio,
    name: "Veltrith Agent",
    role: "The Chrome extension",
    copy: "Runs on LinkedIn, X, and Facebook. Reads the logged-in feed, builds a stable post identity, and keeps a local audit trail."
  },
  {
    icon: Workflow,
    name: "Veltrith Relay",
    role: "The local decision service",
    copy: "Accepts a post, calls the configured model endpoint, sanitizes the result, and returns COMMENT, LIKE, or SKIP."
  },
  {
    icon: Layers3,
    name: "Veltrith Console",
    role: "The profile signal view",
    copy: "Shows captured LinkedIn and X profile details in a private, paginated, authenticated table backed by Neon Postgres."
  }
];

const boundaries = [
  ["LinkedIn / X profile details", "Yes, on a run", "Stored in Neon Postgres"],
  ["Facebook profile details", "No", "Never captured or sent"],
  ["Feed posts and activity", "No", "Stay local to the agent and relay path"],
  ["Generated comments and messages", "No", "Stay in local audit records"],
  ["Log lines and markdown logs", "No", "Stay on local disk"]
];

const faqs = [
  {
    question: "Does Veltrith post automatically?",
    answer:
      "Auto mode submits allowed comments and likes. Review mode leaves comments in the editor for you to post and does not auto-like. Mode is set in the extension popup."
  },
  {
    question: "What reaches the Console?",
    answer:
      "Starting a run on LinkedIn or X sends that platform's profile details to the configured Veltrith Console. Facebook does not capture or send a profile. Activity, posts, comments, messages, and log lines are not sent to the Console."
  },
  {
    question: "How are duplicate actions prevented?",
    answer:
      "Each post receives an atomic claim before action. Post identity uses both the platform post ID and a content signature made from author and normalized text, so a DOM change or ID format change does not create a second action."
  },
  {
    question: "Is there a hosted service or pricing?",
    answer:
      "This repository documents a local-first deployment: a Chrome extension, a local Node relay, and a Next.js Console. No hosted service, public inbox, or pricing is claimed here."
  }
];

export default function HomePage() {
  return (
    <>
      <section className="site-shell grid gap-12 pb-10 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-24">
        <div>
          <p className="site-kicker">Veltrith // presence layer</p>
          <h1 className="site-title">Presence with intent.</h1>
          <p className="site-subtitle">
            Veltrith turns LinkedIn and X activity into a clear signal, then routes the right response through one calm console.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="/product">Explore the system</LinkButton>
            <LinkButton href="/how-it-works" secondary>
              See how it works
            </LinkButton>
          </div>
          <div className="site-rule mt-10 grid grid-cols-2 gap-6 pt-6 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <p className="retro-title text-2xl text-primary">{fact.value}</p>
                <p className="retro-muted mt-1 text-[0.6rem]">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="site-panel relative overflow-hidden">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="site-eyebrow">Signal intake</p>
              <p className="retro-title mt-2 text-lg">Operate the feed, not the other way around</p>
            </div>
            <span className="site-marker">local-first</span>
          </div>
          <div className="site-graphic" aria-label="Signal V diagram">
            <span className="site-v" aria-hidden="true">
              V
            </span>
            <span className="site-pulse left-[24%] top-[28%]" aria-hidden="true" />
            <span className="site-pulse right-[24%] top-[28%]" aria-hidden="true" />
            <span className="site-marker absolute bottom-4 left-4">LinkedIn + X</span>
            <span className="site-marker absolute right-4 top-4">Review / Auto</span>
          </div>
          <div className="mt-6 grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <span className="text-muted-foreground">Input</span>
              <span className="text-right">Logged-in feed</span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <span className="text-muted-foreground">Decision</span>
              <span className="text-right">COMMENT / LIKE / SKIP</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Console payload</span>
              <span className="text-right text-primary">Profile details only</span>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="problem-title">
        <p className="site-kicker">The problem</p>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <h2 id="problem-title" className="retro-title text-3xl sm:text-4xl">
            Feeds are loud. Intent should not be.
          </h2>
          <div className="grid gap-6 text-sm leading-7 text-muted-foreground">
            <p>
              Social feeds reward constant motion, but useful presence is selective. Veltrith separates observation from action: the agent sees the feed, the relay makes one bounded decision, and policy checks decide whether anything happens at all.
            </p>
            <p>
              The result is not more activity. It is a smaller, explainable set of actions with a durable record of why a post was engaged, skipped, or left in review.
            </p>
          </div>
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="parts-title">
        <p className="site-kicker">Architecture</p>
        <h2 id="parts-title" className="retro-title text-3xl sm:text-4xl">
          Three parts, each with one job.
        </h2>
        <div className="site-grid mt-10">
          {parts.map((part, index) => {
            const Icon = part.icon;
            return (
              <article key={part.name} className="site-card">
                <div className="flex items-start justify-between gap-4">
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                  <span className="retro-muted text-[0.6rem]">0{index + 1}</span>
                </div>
                <h3 className="retro-title mt-8 text-lg">{part.name}</h3>
                <p className="retro-muted mt-2 text-[0.6rem]">{part.role}</p>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">{part.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="flow-title">
        <p className="site-kicker">Operating loop</p>
        <h2 id="flow-title" className="retro-title max-w-3xl text-3xl sm:text-4xl">
          One post, four deliberate steps.
        </h2>
        <p className="site-subtitle mb-12">
          The flow is designed around a bounded decision and an atomic claim, not a stream of unconditional actions.
        </p>
        <SignalFlow />
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="controls-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="site-kicker">Control</p>
            <h2 id="controls-title" className="retro-title text-3xl sm:text-4xl">
              Guardrails are part of the loop.
            </h2>
            <p className="site-subtitle">
              Counts, pauses, breaks, and per-account history limit activity. Ads, low-score posts, controversial topics, and repeated posts are skipped.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Fingerprint, title: "Atomic claims", copy: "One reservation per post prevents repeated actions." },
              { icon: GitBranch, title: "Stable identity", copy: "Post ID plus content signature survives DOM changes." },
              { icon: ShieldCheck, title: "Review mode", copy: "Draft comments stay in the editor; no automatic likes." },
              { icon: LockKeyhole, title: "Private console", copy: "Password session, CSRF checks, token-scoped ingest." }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="site-card">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="retro-title mt-5 text-sm">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="boundary-title">
        <p className="site-kicker">Data boundary</p>
        <h2 id="boundary-title" className="retro-title text-3xl sm:text-4xl">
          Know exactly what crosses the line.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith data boundaries</caption>
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">Sent to Console</th>
                <th scope="col">Where it stays</th>
              </tr>
            </thead>
            <tbody>
              {boundaries.map(([data, sent, location]) => (
                <tr key={data}>
                  <th scope="row" className="font-normal text-foreground">{data}</th>
                  <td>{sent}</td>
                  <td className="text-muted-foreground">{location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          Veltrith is a local-first system with three parts: a Chrome extension, a local relay, and a console for captured profile details. Starting a run on LinkedIn or X sends that platform&apos;s profile details to the configured Veltrith Console. Facebook does not capture or send a profile. Activity, posts, comments, messages, and log lines are not sent to the Console.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/trust" secondary>Read the trust model</LinkButton>
          <LinkButton href="/docs" secondary>Inspect setup and endpoints</LinkButton>
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="faq-title">
        <p className="site-kicker">Questions</p>
        <h2 id="faq-title" className="retro-title text-3xl sm:text-4xl">
          Straight answers.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="site-shell site-section">
        <div className="site-panel flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="site-eyebrow">Ready when you are</p>
            <h2 className="retro-title mt-3 text-2xl">Open the console. Keep the signal.</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Sign in to review captured profile signals, or read the docs before you deploy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/console/login" className="site-link">
              Open console <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <LinkButton href="/docs" secondary>Docs</LinkButton>
          </div>
        </div>
        <ul className="sr-only">
          {faqs.map((faq) => (
            <li key={faq.question}>
              <Check aria-hidden="true" /> {faq.question}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
