import type { Metadata } from "next";
import { Check, CircleAlert, Clock3, Puzzle, ShieldCheck } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { extensionInstallUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Setup",
  description:
    "Add Veltrith to Chrome, connect your private helper, set your limits, and get one reply done on LinkedIn or X before you get back to work.",
  path: "/docs"
});

const essentials = [
  "Chrome with your LinkedIn or X tab open.",
  "The Veltrith extension in that Chrome profile.",
  "Your private helper running on this computer.",
  "A comfortable cap on likes and comments."
];

const steps = [
  {
    icon: Puzzle,
    title: "Add the extension",
    body: "Install Veltrith in the same Chrome profile you use for LinkedIn or X. The popup is where every run starts."
  },
  {
    icon: ShieldCheck,
    title: "Pair your helper",
    body: "Connect the popup to the helper on your computer. The model connection stays on your device."
  },
  {
    icon: Clock3,
    title: "Set your limits",
    body: "Cap likes and comments, add pauses and breaks, then choose Auto or Review. Both modes obey the same limits."
  },
  {
    icon: Check,
    title: "Send one reply",
    body: "Open LinkedIn or X and start a short run. Read the one suggestion, comment or skip it, then get back to work."
  }
];

const modes = [
  {
    name: "Auto",
    copy: "Comments and likes go out one at a time, only while your caps, pauses, and breaks allow it. Everything else is skipped."
  },
  {
    name: "Review",
    copy: "The suggested reply lands in the LinkedIn or X editor for you to send. No automatic likes. You keep the final word."
  }
];

const faqs = [
  {
    question: "Do I manage the model connection myself?",
    answer:
      "Yes. The helper on your computer holds your model connection. This site never asks for credentials."
  },
  {
    question: "Can I change limits mid-run?",
    answer:
      "Yes. Adjust counts, pauses, breaks, or mode in the popup. Changes take effect on the next action."
  },
  {
    question: "How do I stop?",
    answer:
      "Pause the run in the popup or switch to Review. Nothing is submitted outside the limits you set."
  }
];

export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Setup // get started"
        title="Install it. Then get back to work."
        description="Veltrith is a Chrome extension with a private helper on your computer. Set your limits, open LinkedIn or X, and handle one post at a time."
      >
        <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
        <LinkButton href="/trust" secondary>Privacy map</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="before-title">
        <p className="site-kicker">Before the first reply</p>
        <h2 id="before-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Four things to line up.
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {essentials.map((item) => (
            <li key={item} className="flex gap-3 border border-[var(--hairline)] bg-[var(--surface)] p-4 text-sm leading-6">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="steps-title">
        <p className="site-kicker">Install to first reply</p>
        <h2 id="steps-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          From install to one reply.
        </h2>
        <div className="site-grid mt-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const spotlightColors = [
              "rgba(109, 40, 217, 0.2)",
              "rgba(37, 99, 235, 0.2)",
              "rgba(15, 118, 110, 0.2)",
              "rgba(180, 83, 9, 0.2)"
            ];
            return (
              <SpotlightCard
                key={step.title}
                className="site-card"
                spotlightColor={spotlightColors[index]}
                intensity={0.8}
                spotlightSize={280}
                theme="light"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="site-eyebrow">{String(index + 1).padStart(2, "0")}</p>
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-heading text-2xl tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.body}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="mode-title">
        <p className="site-kicker">Choose a mode</p>
        <h2 id="mode-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Pick how much Veltrith does.
        </h2>
        <div className="mode-grid mt-10">
          {modes.map((mode, index) => (
            <SpotlightCard
              key={mode.name}
              className="mode-card h-full"
              spotlightColor={index === 0 ? "rgba(37, 99, 235, 0.2)" : "rgba(219, 39, 119, 0.2)"}
              intensity={0.8}
              spotlightSize={320}
              shape="beam"
              theme="light"
            >
              <h3 className="font-heading text-3xl tracking-[-0.03em]">{mode.name}</h3>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">{mode.copy}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="expect-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="site-kicker">What to expect</p>
            <h2 id="expect-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              One post. One decision. Then done.
            </h2>
            <p className="site-subtitle">
              No feed to work through. One eligible post comes forward, one reply is offered, and your limits decide when to stop.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "One post claimed at a time",
              "No auto-likes in Review",
              "Profile details saved only on LinkedIn or X runs",
              "Feed activity, drafts, and logs stay local"
            ].map((item) => (
              <li key={item} className="site-panel flex items-start gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm leading-7 text-muted-foreground">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="setup-faq-title">
        <p className="site-kicker">First-run questions</p>
        <h2 id="setup-faq-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Answers for the first run.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex items-start gap-3 border border-[var(--hairline)] bg-[var(--surface)] p-4 text-sm leading-6">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>When you ask for setup help, never include passwords, tokens, full profile links, or unredacted logs. Redact first.</p>
        </div>
      </section>

      <section className="site-shell pb-20">
        <div className="site-panel">
          <h2 className="font-heading text-3xl tracking-[-0.03em]">Ready for one reply?</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Add the extension to Chrome, open a LinkedIn or X tab, and start a short run from the popup. Keep the first run small, then get back to work.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
            <LinkButton href="/how-it-works" secondary>See the flow</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
