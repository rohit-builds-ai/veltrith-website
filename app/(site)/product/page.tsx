import type { Metadata } from "next";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Product: what Veltrith does",
  description:
    "Veltrith reads visible posts on LinkedIn, X and Facebook in Chrome, sends post text to OpenRouter through a local helper, stages replies in the platform editor, and saves drafts and feed history locally.",
  path: "/product"
});

const platformRows = [
  [
    "LinkedIn",
    "Visible feed posts are read in Chrome",
    "Yes",
    "Comments and likes",
    "Platform, name, profile URL, install ID, extension version"
  ],
  [
    "X",
    "Visible feed posts are read in Chrome",
    "Yes",
    "Comments and likes",
    "Platform, name, X handle, profile URL, install ID, extension version"
  ],
  [
    "Facebook",
    "Visible feed posts are read in Chrome",
    "Yes",
    "Comments and likes",
    "None. Facebook profile details are not captured."
  ]
];

const faqs = [
  {
    question: "Is the AI model running on my computer?",
    answer:
      "No. The extension sends post text to a local helper running on your machine. That helper calls a hosted model through OpenRouter and returns the reply. The OpenRouter key stays in the helper environment."
  },
  {
    question: "Does the extension post without me?",
    answer:
      "In Review mode, the reply is staged in the platform editor for you to edit and post. In Auto mode, the extension can submit comments and likes when those actions are enabled and the configured counts allow it."
  },
  {
    question: "Are drafts and feed history saved?",
    answer:
      "Yes. Generated drafts, feed history and activity records are kept locally in chrome.storage.local and IndexedDB. The history list is capped at 2000 records."
  },
  {
    question: "Does it read messages or DMs?",
    answer:
      "No. The extension reads posts visible in the open LinkedIn, X or Facebook feed. It does not read messages or direct messages."
  },
  {
    question: "What happens on Facebook?",
    answer:
      "Facebook posts in the visible feed are read in Chrome. A reply can be staged in the editor, and Auto mode can submit comments and likes. Facebook profile details are not captured or sent to the dashboard."
  }
];

export default function ProductPage() {
  return (
    <>
      <PageHero
        title="What Veltrith does"
        description="Veltrith is a Chrome extension for visible posts on LinkedIn, X and Facebook. It sends post text to a hosted AI model through a local helper, stages the reply in the platform editor, and saves drafts and feed history on your device. Auto mode can submit comments and likes when enabled."
      >
        <LinkButton href="/#install">See install steps</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="run-title">
        <h2 id="run-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          What happens during a run
        </h2>
        <p className="site-subtitle">
          When a run is active, the extension reads posts visible in your Chrome tab on LinkedIn, X and
          Facebook. It sends the post text to a local helper on your machine. The helper calls OpenRouter
          and returns a short proposed reply.
        </p>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
          Veltrith places that reply in the platform&apos;s own comment editor. In Review mode you edit and
          post it yourself. In Auto mode the extension can submit the comment and add a like when those
          actions are enabled. The extension never reads messages or DMs.
        </p>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="control-title">
        <h2 id="control-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          How control works
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="site-panel">
            <h3 className="font-heading text-2xl">Review</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              The reply is staged in the platform editor. You read it, edit it, and decide whether to post
              it. No like is added automatically in Review mode.
            </p>
          </section>
          <section className="site-panel">
            <h3 className="font-heading text-2xl">Auto</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              When enabled, the extension can send the staged comment and add likes. Maximum likes and
              comments are set in the popup. Use the Stop control on the feed page to end an active run.
            </p>
          </section>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
          Mode, persona, goal, max likes and max comments are changed in the extension popup. Settings apply
          to the next run.
        </p>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="data-title">
        <h2 id="data-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          What stays local and what is sent
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="site-panel">
            <h3 className="font-heading text-2xl">On your device</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Settings and the install ID are stored in chrome.storage.local. Generated drafts, feed
              history, claims and activity records are stored in IndexedDB. The history list is capped at
              2000 records. The helper can also write activity logs to its local disk.
            </p>
          </section>
          <section className="site-panel">
            <h3 className="font-heading text-2xl">To the local helper</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Post text, the platform name and your persona and goal settings are sent to the helper over
              localhost. The helper calls OpenRouter with the hosted model and returns the proposed reply.
            </p>
          </section>
          <section className="site-panel">
            <h3 className="font-heading text-2xl">To a configured dashboard</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              On LinkedIn and X runs, profile details are stored locally and sent to the dashboard URL you
              configure: platform, name, X handle where applicable, profile URL, install ID and extension
              version. Facebook profile details are not captured or sent.
            </p>
          </section>
          <section className="site-panel">
            <h3 className="font-heading text-2xl">Not read</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Messages and DMs are never read. The extension only looks at posts visible in the open feed.
            </p>
          </section>
        </div>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="platform-title">
        <h2 id="platform-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Where it works
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Platform support in the current extension</caption>
            <thead>
              <tr>
                <th scope="col">Platform</th>
                <th scope="col">Feed</th>
                <th scope="col">Reply staged</th>
                <th scope="col">Auto actions</th>
                <th scope="col">Profile details sent</th>
              </tr>
            </thead>
            <tbody>
              {platformRows.map(([platform, feed, staged, actions, profile]) => (
                <tr key={platform}>
                  <th scope="row" className="break-words font-normal text-foreground">
                    {platform}
                  </th>
                  <td className="break-words">{feed}</td>
                  <td className="break-words">{staged}</td>
                  <td className="break-words">{actions}</td>
                  <td className="break-words text-muted-foreground">{profile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
          LinkedIn and X send profile details when a dashboard URL is configured. Facebook supports the
          same visible-feed reading, staged replies and Auto actions, but no Facebook profile details are
          captured.
        </p>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="product-faq-title">
        <h2 id="product-faq-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Product questions
        </h2>
        <div className="mt-8">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/trust" secondary>
            Read the privacy map
          </LinkButton>
        </div>
      </section>
    </>
  );
}
