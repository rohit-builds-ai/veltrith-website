import type { Metadata } from "next";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { FeedShowcasePair } from "@/components/site/feed-mock";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { SiteVideo } from "@/components/site/site-video";
import { extensionInstallUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Product: One reply. Then back to work.",
  description:
    "Veltrith sits in your Chrome tab, drafts one reply on LinkedIn or X, and hands it to the comment box. Choose Auto or Review, set your limits, and keep your feed on your device. Facebook is read-only.",
  path: "/product"
});

const modes = [
  {
    name: "Auto",
    line: "For runs you already trust.",
    copy: "Veltrith submits the comment and like for one claimed post at a time — only while your counts, pauses, and breaks allow it. When a limit lands, the run waits.",
    points: ["Comments and likes, when permitted", "One claim per post", "Switch to Review in the popup"]
  },
  {
    name: "Review",
    line: "For replies you want to read first.",
    copy: "The draft drops into the LinkedIn or X comment box for you to edit and send. No automatic likes. Nothing is posted until you press send.",
    points: ["Draft staged in the editor", "No automatic likes", "Decision and reason stay local"]
  }
];

const platformRows = [
  ["LinkedIn", "Reads the feed, writes replies", "Saved when a run starts", "Name, handle, profile URL"],
  ["X", "Reads the feed, writes replies", "Saved when a run starts", "Name, handle, profile URL"],
  ["Facebook", "Read-only. No replies or likes.", "Never captured", "None"]
];

const faqs = [
  {
    question: "What exactly does Veltrith do?",
    answer:
      "It lives in your Chrome tab. On LinkedIn or X, it notices one eligible post, drafts a short reply in your voice, and puts it in the comment box with Comment, Like, and Skip choices in the popup. Then it gets out of the way."
  },
  {
    question: "Where can it write?",
    answer:
      "Replies are writable on LinkedIn and X. Auto submits allowed comments and likes inside your limits; Review leaves the draft in the platform editor for you to send. Facebook is read-only: no replies, no likes, no captured details."
  },
  {
    question: "What keeps a run in bounds?",
    answer:
      "One claim per post, maximum counts, pauses, and breaks. A skipped or handled post moves on, and a reached limit stops the run until you change it."
  },
  {
    question: "Does it post without me?",
    answer:
      "Only in Auto mode, and only within the limits you set. Review never auto-likes and never sends a comment for you. Switch between modes any time in the popup."
  },
  {
    question: "What happens to my feed?",
    answer:
      "Feed activity, drafts, messages, history, and logs stay on your device. When a LinkedIn or X run starts, that platform's name, handle, and profile URL are saved in your private Veltrith space for follow-up. Nothing is saved from Facebook."
  }
];

export default function ProductPage() {
  return (
    <>
      <PageHero
        eyebrow="Product // in the browser"
        title="One reply. Then back to work."
        description="Veltrith lives in the Chrome tab you already have open. On LinkedIn and X it drafts one reply, drops it into the comment box, and leaves the last word to you. Facebook stays read-only. Pick Auto or Review, set your limits, and get back to work."
      >
        <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
        <LinkButton href="/how-it-works" secondary>See how it works</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="surface-title">
        <p className="site-kicker">In your tab</p>
        <h2 id="surface-title" className="max-w-3xl font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Open the feed. The reply is already taking shape.
        </h2>
        <p className="site-subtitle">
          Veltrith works where you already scroll — the LinkedIn or X tab in Chrome. These are illustrative mocks, not live posts: no invented numbers, no staged proof. Just one clear decision layered on the page you know.
        </p>
        <SiteVideo className="mt-10" />
        <div className="mt-10">
          <FeedShowcasePair />
        </div>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="modes-title">
        <div className="mb-10 max-w-3xl">
          <p className="site-kicker">Modes</p>
          <h2 id="modes-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Two modes. Your call.
          </h2>
          <p className="site-subtitle">
            The guardrails stay the same: one claim per post, your counts, your pauses, your breaks. Only the final action changes.
          </p>
        </div>
        <div className="mode-grid">
          {modes.map((mode, index) => (
            <SpotlightCard
              key={mode.name}
              className="mode-card h-full"
              spotlightColor={index === 0 ? "rgba(109, 40, 217, 0.2)" : "rgba(15, 118, 110, 0.2)"}
              intensity={0.8}
              spotlightSize={320}
              shape="beam"
              theme="light"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-heading text-3xl tracking-[-0.03em]">{mode.name}</h3>
                <Sparkles className="size-5 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-6 text-sm font-medium text-foreground">{mode.line}</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{mode.copy}</p>
              <ul className="mt-8 grid gap-3 border-t border-[var(--hairline)] pt-5 text-sm text-muted-foreground">
                {mode.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="platform-title">
        <p className="site-kicker">By network</p>
        <h2 id="platform-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Write on LinkedIn and X. Read only on Facebook.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith: what reads, writes, and stays local</caption>
            <thead>
              <tr>
                <th scope="col">Network</th>
                <th scope="col">In the feed</th>
                <th scope="col">Saved on run start</th>
                <th scope="col">What&apos;s kept</th>
              </tr>
            </thead>
            <tbody>
              {platformRows.map(([platform, feed, profile, fields]) => (
                <tr key={platform}>
                  <th scope="row" className="font-normal text-foreground">{platform}</th>
                  <td>{feed}</td>
                  <td>{profile}</td>
                  <td className="text-muted-foreground">{fields}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          On Facebook, Veltrith can see the page but never captures profile details or submits an action. On LinkedIn and X, the reply goes into the platform&apos;s own comment box — you decide what leaves it.
        </p>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="promise-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="site-kicker">The promise</p>
            <h2 id="promise-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              Small by design. Honest by default.
            </h2>
            <p className="site-subtitle">
              No growth claims, no engagement scores, no autopilot mystique. Just one bounded decision in the tab you already have open.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "No feed archive or background scrolling",
              "No message scrape. Drafts and logs stay local",
              "No automatic likes in Review",
              "No scores, testimonials, or outcome guarantees"
            ].map((item) => (
              <div key={item} className="site-panel flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm leading-7 text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="product-faq-title">
        <p className="site-kicker">Before you install</p>
        <h2 id="product-faq-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Straight answers.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">Want the full data map before you run it?</span>
          <LinkButton href="/trust" secondary>Read the privacy map</LinkButton>
        </div>
      </section>
    </>
  );
}
