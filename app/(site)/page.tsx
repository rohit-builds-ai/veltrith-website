import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/site/motion";
import { Logo } from "@/components/site/logo";
import { FeedShowcasePair } from "@/components/site/feed-mock";
import { MarketingHero } from "@/components/site/hero-laptop";
import { SiteVideo } from "@/components/site/site-video";
import { FaqList, LinkButton } from "@/components/site/page-hero";
import { extensionInstallUrl, pageMetadata, siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Veltrith: Draft replies in your voice.",
  description: siteConfig.description,
  path: "/"
});

const faqs = [
  {
    question: "What does Veltrith do?",
    answer:
      "While it runs, the extension scans visible posts on LinkedIn, X and Facebook. It sends the post text through a local helper to a hosted model, then stages a reply in the platform editor."
  },
  {
    question: "Does it post comments for me?",
    answer:
      "Review mode stages the comment so you can edit and send it. Auto mode can submit comments and likes without a separate click. You choose the mode in the extension settings."
  },
  {
    question: "Does the post text leave my browser?",
    answer:
      "Yes. The extension sends extracted post text to a local relay, which calls OpenRouter's hosted chat completions API. Messages and DMs are never read."
  },
  {
    question: "Are drafts and history saved?",
    answer:
      "Yes. Generated drafts are staged in the editor and saved in local history in chrome.storage.local and IndexedDB. Feed post details are also kept locally, with a history cap around 2,000 records."
  },
  {
    question: "Does it only look at one post?",
    answer:
      "No. Content scripts scan visible feed posts and can continue through the feed while the agent runs. Per-post limits and review mode control what happens next."
  },
  {
    question: "Where does it work?",
    answer:
      "On LinkedIn, X and Facebook in Chrome. Facebook profile details are not captured; LinkedIn and X profile details are stored locally and sent to the configured dashboard."
  },
  {
    question: "How do I get started?",
    answer:
      "Follow the setup guide to load the unpacked extension, configure the local helper and choose review or auto mode."
  }
];

export default function HomePage() {
  return (
    <>
      <MarketingHero />

      <section className="site-shell site-section" aria-labelledby="surface-title">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="surface-title"
              className="max-w-3xl font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              A reply is ready where you are already reading.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            The mock feeds below show how the draft appears beside the post on
            LinkedIn and X. No live feed data is shown.
          </p>
        </div>
        <FeedShowcasePair />
      </section>

      <section
        id="demo"
        className="site-shell site-section border-y border-[var(--hero-line)]"
        aria-labelledby="demo-title"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2
              id="demo-title"
              className="max-w-3xl font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              See how a visible post becomes a draft.
            </h2>
            <p className="site-subtitle">
              The short explainer walks through scanning, model analysis and the
              review controls in order.
            </p>
          </div>
          <SiteVideo />
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="control-title">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <h2
              id="control-title"
              className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              Choose how much control you keep.
            </h2>
            <p className="site-subtitle">
              The popup is the control surface. Pick a tone, read the draft and
              decide whether to review each reply or let auto mode submit.
            </p>
            <ul className="mt-8 grid gap-3 text-sm leading-7 text-muted-foreground">
              <li>Review mode stages a comment for you to send</li>
              <li>Auto mode can submit comments and likes</li>
              <li>Tone choices: Warm, Sharp and Short</li>
              <li>Local limits for comments and likes</li>
            </ul>
          </div>

          <Reveal>
            <div
              className="control-shell"
              role="img"
              aria-label="Veltrith popup with tone choices, review and auto modes, and a draft staged in the comment box"
            >
              <div className="control-head">
                <span className="control-mark">
                  <Logo variant="mark" fixed size={22} />
                </span>
                <span className="control-identity">
                  <strong>Veltrith</strong>
                  <small>Review mode</small>
                </span>
                <span className="control-status">Draft ready</span>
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
                  <strong>Editor and local history</strong>
                </div>
                <div className="control-row">
                  <span>Mode</span>
                  <strong>Review or auto</strong>
                </div>
                <div className="control-row">
                  <span>Local limits</span>
                  <strong>Comments and likes</strong>
                </div>
              </div>

              <div className="control-actions">
                <span className="control-action-secondary">Review</span>
                <span className="control-action-primary">Insert draft</span>
              </div>
              <p className="control-note">
                Post text is sent to a hosted model for drafting. Messages and
                DMs are never read.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="site-shell site-section border-y border-[var(--hero-line)]"
        aria-labelledby="privacy-title"
      >
        <div className="mb-12 max-w-3xl">
          <h2
            id="privacy-title"
            className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
          >
            What stays where.
          </h2>
          <p className="site-subtitle">
            This is the current flow, not a promise about a different version.
            The full table lives on the privacy page.
          </p>
        </div>

        <Reveal>
          <div className="site-card overflow-hidden">
            <table className="site-table">
              <caption className="sr-only">Veltrith data destinations</caption>
              <thead>
                <tr>
                  <th scope="col" className="font-medium">Data</th>
                  <th scope="col" className="font-medium">Destination</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="font-normal text-foreground">Visible post text</th>
                  <td>Local relay, then OpenRouter for drafting.</td>
                </tr>
                <tr>
                  <th scope="row" className="font-normal text-foreground">Generated draft</th>
                  <td>Platform editor and local history.</td>
                </tr>
                <tr>
                  <th scope="row" className="font-normal text-foreground">LinkedIn and X profile details</th>
                  <td>Local IndexedDB and the configured dashboard.</td>
                </tr>
                <tr>
                  <th scope="row" className="font-normal text-foreground">Messages and DMs</th>
                  <td>Not read, stored or sent.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/trust">Read the privacy details</LinkButton>
          <LinkButton href="/docs" secondary>See the setup guide</LinkButton>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h2
              id="faq-title"
              className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              Questions, plainly answered.
            </h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <section id="install" className="site-shell pb-24">
        <div className="site-panel p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2 className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                Ready to draft replies?
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                Load the extension in Chrome, connect your local helper and pick
                review or auto mode. The setup guide has each step.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
              <Link href="/docs" className="site-link-secondary inline-flex items-center gap-2">
                Read the setup
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
