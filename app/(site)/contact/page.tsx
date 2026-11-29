import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleAlert, FileCheck2, LockKeyhole, MessageSquareWarning } from "lucide-react";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Veltrith access request checklist, supported deployment guidance, and clear disclosure of what not to share.",
  path: "/contact"
});

const prepare = [
  "The platform involved: LinkedIn, X, or Facebook.",
  "The mode in use: auto or review.",
  "A short description of the observed behavior and when it started.",
  "The relevant console page, API path, or popup section.",
  "Request IDs from console responses, if available."
];

const neverShare = [
  "Admin passwords or session cookies.",
  "Ingest tokens, API keys, or model credentials.",
  "Database connection strings.",
  "Full profile URLs, handles, or other personal profile details.",
  "Unredacted logs containing account information."
];

const paths = [
  {
    icon: FileCheck2,
    title: "Console access",
    copy: "The Console is private. Use the sign-in page provisioned by your deployment owner and authenticate with the configured admin password."
  },
  {
    icon: MessageSquareWarning,
    title: "Defect reports",
    copy: "Describe the smallest reproducible case: platform, mode, action, expected result, and actual result. Include request IDs, not secrets."
  },
  {
    icon: LockKeyhole,
    title: "Security concerns",
    copy: "Use the support channel provided by the operator of your Veltrith deployment. This repository does not publish a public inbox or security contact."
  }
];

const faqs = [
  {
    question: "Is there a hosted support desk?",
    answer:
      "No hosted support desk, public inbox, phone number, or SLA is claimed by this repository. Support is provided by the operator of your own deployment, if one has been configured."
  },
  {
    question: "Can I request a hosted account here?",
    answer:
      "No hosted account is offered in this documentation. The documented deployment is local-first: you run the relay, Console, and extension in your own environment."
  },
  {
    question: "What if I cannot sign in?",
    answer:
      "Confirm that ADMIN_PASSWORD is set in the Console environment, that you are using /console/login, and that your browser accepts the CSRF cookie. If the problem persists, contact the deployment owner with the visible error state and request ID."
  }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact // access checklist"
        title="Request access with the right context."
        description="Veltrith does not publish a public inbox or hosted account desk. This page explains how to prepare a request for the operator of your deployment."
      >
        <LinkButton href="/docs">Setup details</LinkButton>
        <LinkButton href="/console/login" secondary>Open Console</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="paths-title">
        <p className="site-kicker">Support paths</p>
        <h2 id="paths-title" className="retro-title text-3xl sm:text-4xl">
          Choose the right route.
        </h2>
        <div className="site-grid mt-10">
          {paths.map((path) => {
            const Icon = path.icon;
            return (
              <article key={path.title} className="site-card">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="retro-title mt-5 text-sm">{path.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{path.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="prepare-title">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="site-kicker">Prepare</p>
            <h2 id="prepare-title" className="retro-title text-3xl sm:text-4xl">
              Useful context for an operator.
            </h2>
            <p className="site-subtitle">
              Include enough detail to reproduce the issue without exposing credentials or personal data.
            </p>
          </div>
          <ul className="grid gap-3">
            {prepare.map((item) => (
              <li key={item} className="flex gap-3 border border-border bg-card p-4 text-sm leading-6">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="never-title">
        <div className="site-panel border-destructive/60">
          <div className="flex items-start gap-4">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
            <div>
              <p className="site-eyebrow">Never share</p>
              <h2 id="never-title" className="retro-title mt-3 text-2xl">
                Redact before you send anything.
              </h2>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {neverShare.map((item) => (
              <li key={item} className="flex gap-3 border border-border p-4 text-sm leading-6">
                <span aria-hidden="true" className="text-destructive">×</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="contact-faq-title">
        <p className="site-kicker">Contact questions</p>
        <h2 id="contact-faq-title" className="retro-title text-3xl sm:text-4xl">
          Before you reach out.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="site-shell site-section">
        <div className="site-panel flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="site-eyebrow">Self-service</p>
            <h2 className="retro-title mt-3 text-2xl">Most answers are already documented.</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Check setup, endpoints, data boundaries, and verification commands before contacting an operator.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/docs">Docs</LinkButton>
            <LinkButton href="/trust" secondary>Trust</LinkButton>
            <Link href="/how-it-works" className="inline-flex items-center gap-2 text-sm text-primary underline-offset-4 hover:underline">
              How it works <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
