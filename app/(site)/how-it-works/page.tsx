import type { Metadata } from "next";
import { Check, Clock3, Puzzle, ShieldCheck } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { XLaptop } from "@/components/site/feed-mock";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { SignalFlow } from "@/components/site/signal-flow";
import { SiteVideo } from "@/components/site/site-video";
import { extensionInstallUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "How it works: One reply. Then back to work.",
  description:
    "Open your LinkedIn or X feed. Veltrith reads the post, drafts a reply in your voice, and drops it into the comment box. You edit it and press send.",
  path: "/how-it-works"
});

const setup = [
  {
    number: "01",
    icon: Puzzle,
    title: "Install in Chrome",
    body: "Add Veltrith, then open the LinkedIn or X tab you already use. Facebook stays read-only."
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Pair your helper",
    body: "Connect the popup to the helper on your computer. The model connection stays with you, not with a shared account."
  },
  {
    number: "03",
    icon: Clock3,
    title: "Set the limits",
    body: "Set maximum likes and comments, add pauses and breaks, and choose which repeats or sensitive topics to skip."
  },
  {
    number: "04",
    icon: Check,
    title: "Start one run",
    body: "Start from the popup. One visible post is claimed at a time. Review stages the reply in the editor; Auto submits within your limits."
  }
];

const guardrails = [
  {
    title: "One claim per post",
    copy: "A post is claimed before any action, so the same post cannot be acted on twice."
  },
  {
    title: "Limits on every run",
    copy: "Maximum likes and comments, pauses, and breaks sit between a decision and the platform."
  },
  {
    title: "Known skips",
    copy: "Ads, repeats, and sensitive topics are passed over before a decision appears."
  },
  {
    title: "A local record",
    copy: "Decisions and reasons stay in history and logs on your device."
  }
];

const faqs = [
  {
    question: "Does Veltrith send replies without me?",
    answer:
      "In Review mode, the reply is dropped into the LinkedIn or X comment box for you to edit and send; likes are not submitted. In Auto mode, allowed comments and likes are submitted one at a time within your limits. You choose the mode in the popup."
  },
  {
    question: "Can I stop a run?",
    answer:
      "Yes. Pause or break the run from the popup, lower your limits, or switch to Review mode at any time."
  },
  {
    question: "What does the extension read?",
    answer:
      "During a run, it evaluates posts visible in your logged-in LinkedIn or X feed. Feed activity, drafts, messages, and logs stay on your device. Profile details are saved only when a run starts; Facebook stays read-only."
  }
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works // one reply at a time"
        title="One reply. Then back to work."
        description="Open your LinkedIn or X feed. Veltrith reads one post, drafts a reply in your voice, and drops it into the comment box. Edit it, press send, and move on."
      >
        <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
        <LinkButton href="/product" secondary>Compare modes</LinkButton>
      </PageHero>

      <section className="site-shell pt-2" aria-label="Veltrith on X">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="site-kicker">On the feed</p>
            <h2 className="mt-5 font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              One post comes forward. The rest keeps scrolling.
            </h2>
            <p className="site-lead mt-6">
              Veltrith checks the posts visible in your tab, claims one eligible
              post, and drafts a reply grounded in what that post says. Ads,
              repeats, and sensitive topics are passed over.
            </p>
          </div>
          <XLaptop />
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="setup-title">
        <p className="site-kicker">Setup</p>
        <h2 id="setup-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Four steps from install to first reply.
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {setup.map((step, index) => {
            const Icon = step.icon;
            const spotlightColors = [
              "rgba(109, 40, 217, 0.2)",
              "rgba(37, 99, 235, 0.2)",
              "rgba(15, 118, 110, 0.2)",
              "rgba(180, 83, 9, 0.2)"
            ];
            return (
              <SpotlightCard
                key={step.number}
                className="site-card"
                spotlightColor={spotlightColors[index]}
                intensity={0.8}
                spotlightSize={280}
                theme="light"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="site-eyebrow">{step.number}</p>
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-heading text-2xl tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.body}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="loop-title">
        <p className="site-kicker">One decision</p>
        <h2 id="loop-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Watch one reply land.
        </h2>
        <p className="site-subtitle mb-10">
          A short muted walkthrough: one post is noticed, a reply is drafted, and your limits decide whether it waits in the editor or gets submitted.
        </p>
        <SiteVideo />
      </section>

      <section className="site-shell site-section" aria-labelledby="flow-title">
        <p className="site-kicker">The flow</p>
        <h2 id="flow-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Notice, decide, guard, act.
        </h2>
        <p className="site-subtitle">
          Four steps with one job each. Nothing reaches the platform until the limits allow it.
        </p>
        <div className="mt-10">
          <SignalFlow />
        </div>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="guard-title">
        <div className="mb-10 max-w-3xl">
          <p className="site-kicker">Guardrails</p>
          <h2 id="guard-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Boundaries before every action.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guardrails.map((item) => (
            <div key={item.title} className="site-card h-full">
              <h3 className="font-heading text-xl tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="how-faq-title">
        <p className="site-kicker">Before you start</p>
        <h2 id="how-faq-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Questions before you start.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/trust">Read the privacy map</LinkButton>
          <LinkButton href="/docs" secondary>See the setup</LinkButton>
        </div>
      </section>
    </>
  );
}
