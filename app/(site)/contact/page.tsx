import type { Metadata } from "next";
import { CircleAlert, FileText, GitBranch, LockKeyhole } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { extensionInstallUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Questions",
  description:
    "Straight answers before you install: setup, the one-reply flow, and what stays on your device. Never share passwords or tokens.",
  path: "/contact"
});

const paths = [
  {
    icon: FileText,
    title: "Setup",
    copy: "Add the extension to Chrome, pair your helper, and set your limits before the first reply."
  },
  {
    icon: GitBranch,
    title: "Decision flow",
    copy: "See how one visible post becomes one suggestion, then Comment, Like, or Skip."
  },
  {
    icon: LockKeyhole,
    title: "Privacy map",
    copy: "See what stays on your device, what's saved when a run starts, and what's never captured."
  }
];

const neverShare = [
  "Passwords and sign-in cookies.",
  "Model keys, access tokens, or helper secrets.",
  "Full profile links, handles, or personal details.",
  "Raw logs with account details.",
  "Private messages or screenshots of other people."
];

const faqs = [
  {
    question: "Do I need an account or a plan?",
    answer:
      "No. Veltrith is a Chrome extension plus a helper on your computer. There is no hosted account or pricing plan here."
  },
  {
    question: "Can I start small?",
    answer:
      "Yes. One platform, one short run, low caps on likes and comments. Adjust in the popup once the flow is familiar."
  },
  {
    question: "Where do I look first?",
    answer:
      "Setup, the decision flow, and the privacy map. Redact passwords, tokens, profile links, and logs before you ask anything."
  }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Questions // before you install"
        title="Know what you're installing."
        description="Veltrith is local-first: a Chrome extension and a helper on your computer. Three pages cover setup, the one-reply flow, and what stays on your device."
      >
        <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
        <LinkButton href="/trust" secondary>Privacy map</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="paths-title">
        <p className="site-kicker">Three places to look</p>
        <h2 id="paths-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Find your answer in three pages.
        </h2>
        <div className="site-grid mt-10">
          {paths.map((path, index) => {
            const Icon = path.icon;
            const spotlightColors = [
              "rgba(109, 40, 217, 0.2)",
              "rgba(37, 99, 235, 0.2)",
              "rgba(15, 118, 110, 0.2)"
            ];
            return (
              <SpotlightCard
                key={path.title}
                className="site-card"
                spotlightColor={spotlightColors[index]}
                intensity={0.8}
                spotlightSize={280}
                theme="light"
              >
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-5 font-heading text-xl tracking-[-0.02em]">{path.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{path.copy}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="never-title">
        <div className="site-panel border-destructive/60">
          <div className="flex items-start gap-4">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
            <div>
              <p className="site-eyebrow">Never share</p>
              <h2 id="never-title" className="mt-3 font-heading text-3xl tracking-[-0.03em]">
                Redact first, then ask.
              </h2>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {neverShare.map((item) => (
              <li key={item} className="flex gap-3 border border-[var(--hairline)] p-4 text-sm leading-6">
                <span aria-hidden="true" className="text-destructive">×</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="contact-faq-title">
        <p className="site-kicker">Quick answers</p>
        <h2 id="contact-faq-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Before you install.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="site-shell pb-20">
        <div className="site-panel flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="site-eyebrow">Self-serve</p>
            <h2 className="mt-3 font-heading text-3xl tracking-[-0.03em]">The answer is on one of these pages.</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Setup, the one-reply flow, and the privacy map cover the basics. Start there before you install.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/docs">Setup</LinkButton>
            <LinkButton href="/how-it-works" secondary>How it works</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
