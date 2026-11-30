import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";
import { MagneticLink, Reveal, VelocityMarquee } from "@/components/site/motion";
import { AmbientAurora } from "@/components/site/ambient-aurora";
import { BrandMark } from "@/components/site/brand-mark";
import { FeedShowcasePair } from "@/components/site/feed-mock";
import { MarketingHero } from "@/components/site/hero-laptop";
import { SiteVideo } from "@/components/site/site-video";
import { FaqList, LinkButton } from "@/components/site/page-hero";
import { extensionInstallUrl, pageMetadata } from "@/lib/site";
import SpotlightCard from "@/components/SpotlightCard";

export const metadata: Metadata = pageMetadata({
  title: "Veltrith: One reply. Then back to work.",
  description:
    "One reply. Then back to work. Veltrith reads the LinkedIn or X post in front of you, drafts a reply in your voice, and drops it into the comment box. You edit it and press send.",
  path: "/",
});

const steps = [
  {
    number: "01",
    eyebrow: "Open",
    title: "Open the post you're already reading.",
    copy: "On LinkedIn or X, find the post you want to reply to and click the Veltrith icon in your browser bar.",
    color: "rgba(109, 40, 217, 0.22)",
  },
  {
    number: "02",
    eyebrow: "Read",
    title: "Veltrith reads that post.",
    copy: "It pays attention to what's actually there — the subject, the tone, the way the person writes — so the reply belongs in that conversation.",
    color: "rgba(37, 99, 235, 0.22)",
  },
  {
    number: "03",
    eyebrow: "Draft",
    title: "A reply in your voice appears.",
    copy: "The popup shows a short, specific draft. Pick Warm, Sharp, or Short, then click Insert reply to drop it into the comment box.",
    color: "rgba(15, 118, 110, 0.22)",
  },
  {
    number: "04",
    eyebrow: "Send",
    title: "You edit it. You send it.",
    copy: "The words are in the comment box, not in the feed. Make them yours, press send, and get back to what you were doing.",
    color: "rgba(180, 83, 9, 0.22)",
  },
];

const faqs = [
  {
    question: "What does Veltrith actually do?",
    answer:
      "You open a LinkedIn or X post and click the extension icon. Veltrith reads that post, drafts a reply in your voice, and puts the words in the comment box. You edit them and press send.",
  },
  {
    question: "Will it post anything for me?",
    answer:
      "No. Veltrith writes and inserts the draft. The send button stays with you — nothing reaches the feed until you press it.",
  },
  {
    question: "Where does it work?",
    answer:
      "On LinkedIn and X, in the browser tab you already have open. Facebook is read-only, so no replies are posted there.",
  },
  {
    question: "How does it sound like me?",
    answer:
      "It writes from the post in front of you: the subject, the tone, and how the person phrased it. Choose Warm, Sharp, or Short in the popup, then change any word before you send.",
  },
  {
    question: "Does it wander the feed looking for posts?",
    answer:
      "No. You point it at a post. It drafts one reply for that post and stops there — you stay in control of what gets a comment.",
  },
  {
    question: "What stays on my device?",
    answer:
      "Feed posts, generated replies, drafts, messages, local history, and logs stay on your device. When you start on LinkedIn or X, that platform's profile details are saved in your private Veltrith space. Facebook profile details are never captured.",
  },
  {
    question: "How do I get started?",
    answer:
      "Add the extension to Chrome, open a LinkedIn or X post, and click the Veltrith icon in your browser bar. The draft appears in a small popup, ready for you to insert.",
  },
];

export default function HomePage() {
  return (
    <>
      <MarketingHero />

      <VelocityMarquee text="One reply. Then back to work.  ·  Your voice, your send button  ·  " />

      <section className="site-shell site-section" aria-labelledby="surface-title">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="site-kicker">The surface</p>
            <h2
              id="surface-title"
              className="max-w-3xl font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              It shows up where you already write.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            The reply is waiting in the comment box on LinkedIn or X — in your
            voice, ready for your edits. These are illustrative mocks, not
            screenshots of a live feed.
          </p>
        </div>
        <FeedShowcasePair />
      </section>

      <section
        id="demo"
        className="site-shell site-section border-y border-[var(--hairline)]"
        aria-labelledby="demo-title"
      >
        <div className="mb-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="site-kicker">See it in motion</p>
            <h2
              id="demo-title"
              className="max-w-3xl font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              From a post you care about to a reply you send.
            </h2>
          </div>
          <SiteVideo />
        </div>
        <div className="site-spotlight-grid">
          {steps.map((step) => (
            <Reveal key={step.number}>
              <SpotlightCard
                className="flex h-full flex-col rounded-2xl p-6"
                spotlightColor={step.color}
                intensity={0.7}
                spotlightSize={260}
                theme="light"
              >
                <p className="site-eyebrow">
                  {step.number} / {step.eyebrow}
                </p>
                <h3 className="mt-6 font-heading text-2xl leading-tight tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {step.copy}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="control-title">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="site-kicker">Control</p>
            <h2
              id="control-title"
              className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              Your voice. Your send button.
            </h2>
            <p className="site-subtitle">
              The popup is the control surface. Pick a tone, read the draft, and
              decide what reaches the comment box.
            </p>
            <ul className="mt-8 grid gap-3 text-sm leading-7 text-muted-foreground">
              <li>One post at a time</li>
              <li>Three tones: Warm, Sharp, Short</li>
              <li>Insert or keep the draft in Preview</li>
              <li>No post leaves the page until you press send</li>
            </ul>
          </div>

          <Reveal>
            <div
              className="control-shell"
              role="img"
              aria-label="Veltrith popup with tone choices, one reply per post, and a draft staged in the comment box for the user to send"
            >
              <div className="control-head">
                <span className="control-mark">
                  <BrandMark />
                </span>
                <span className="control-identity">
                  <strong>Veltrith</strong>
                  <small>one reply for this post</small>
                </span>
                <span className="control-status">Ready</span>
              </div>

              <p className="control-context">Priya Nair · team growth post</p>
              <p className="control-label">Tone</p>
              <div className="control-tones">
                <span data-active="true">Warm</span>
                <span>Sharp</span>
                <span>Short</span>
              </div>

              <p className="control-draft">
                Congrats on the growth, Priya! Hiring for how people learn is a
                smart lens. How do you test for it in interviews?
              </p>

              <div className="control-rows">
                <div className="control-row">
                  <span>Where the draft goes</span>
                  <strong>Comment box, not the feed</strong>
                </div>
                <div className="control-row">
                  <span>Send button</span>
                  <strong>You press it</strong>
                </div>
                <div className="control-row">
                  <span>Per-post limit</span>
                  <strong>One reply</strong>
                </div>
              </div>

              <div className="control-actions">
                <span className="control-action-secondary">Preview</span>
                <span className="control-action-primary">Insert reply</span>
              </div>
              <p className="control-note">
                You can edit every word before anything is posted.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="site-shell site-section border-y border-[var(--hairline)]"
        aria-labelledby="privacy-title"
      >
        <div className="mb-12 max-w-3xl">
          <p className="site-kicker">Privacy</p>
          <h2
            id="privacy-title"
            className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
          >
            Your feed stays yours.
          </h2>
          <p className="site-subtitle">
            One post becomes one draft. Here is exactly where each kind of
            signal goes — and what Veltrith never reads.
          </p>
        </div>

        <Reveal>
          <div className="boundary-grid">
            <div className="boundary-card">
              <div className="boundary-card-head">
                <p className="site-eyebrow">Stays local</p>
                <span className="boundary-count">01</span>
              </div>
              <h3>On your device</h3>
              <ul className="boundary-list">
                <li>The post you point to</li>
                <li>The draft Veltrith writes</li>
                <li>Messages, local history, and logs</li>
              </ul>
              <p className="boundary-status">No feed archive</p>
            </div>

            <div className="boundary-card">
              <div className="boundary-card-head">
                <p className="site-eyebrow">Stored on start</p>
                <span className="boundary-count">02</span>
              </div>
              <h3>Only when you run it</h3>
              <ul className="boundary-list">
                <li>LinkedIn platform, name, handle, profile URL</li>
                <li>X platform, name, handle, profile URL</li>
                <li>Saved in your private Veltrith space</li>
              </ul>
              <p className="boundary-status">One run, one record</p>
            </div>

            <div className="boundary-card">
              <div className="boundary-card-head">
                <p className="site-eyebrow">Never touched</p>
                <span className="boundary-count">03</span>
              </div>
              <h3>Outside the product</h3>
              <ul className="boundary-list">
                <li>Facebook profile details</li>
                <li>Messages and private content</li>
                <li>Auto-posting and saved feed history</li>
              </ul>
              <p className="boundary-status">Facebook is read-only</p>
            </div>
          </div>

          <div className="boundary-foot">
            <p className="boundary-foot-copy">
              <LockKeyhole className="mr-2 inline size-4 align-[-2px] text-primary" aria-hidden="true" />
              No hosted account. No request-access list. No archive to browse.
            </p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/trust" secondary>
                Read the privacy map
              </LinkButton>
              <LinkButton href="/docs" secondary>
                See the setup
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="site-shell site-section" aria-labelledby="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="site-kicker">Questions</p>
            <h2
              id="faq-title"
              className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              Good questions, plainly answered.
            </h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <section id="install" className="site-shell pb-24">
        <div className="site-aurora-shell isolate px-6 py-14 sm:px-12 sm:py-20">
          <AmbientAurora className="site-aurora-layer" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="site-eyebrow">Install</p>
              <h2 className="mt-4 font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                One reply. Then back to work.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                Add the extension to Chrome. Open a LinkedIn or X post. Veltrith
                writes the reply in your voice and puts it in the comment box —
                you edit it, press send, and get on with your day.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <MagneticLink href={extensionInstallUrl} className="site-link">
                Add to Chrome
                <ArrowRight className="size-4" aria-hidden="true" />
              </MagneticLink>
              <Link href="/docs" className="site-link-secondary">
                Read the setup
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
