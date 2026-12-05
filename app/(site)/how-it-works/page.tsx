import type { Metadata } from "next";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "How it works",
  description:
    "Load the unpacked extension in Chrome, configure the local helper and optional dashboard, then open LinkedIn, X or Facebook. The extension scans visible posts, stages replies, and runs in Review or Auto mode.",
  path: "/how-it-works"
});

const setupSteps = [
  {
    title: "Load the unpacked extension",
    body: "In Chrome, open chrome://extensions, enable Developer mode, choose Load unpacked, and select the extension folder. This is an unpacked extension that you install from a local folder."
  },
  {
    title: "Configure the helper and dashboard",
    body: "The toolbar icon opens settings; it does not draft a reply. Set the helper URL, usually http://localhost:3000. Set a dashboard URL and ingest token only if you want profile details sent to a dashboard. The OpenRouter key belongs in the helper environment, not in the popup."
  },
  {
    title: "Set the controls",
    body: "Choose Review or Auto, write the persona and goal text, and set max likes and max comments. Save the settings before you start a run."
  },
  {
    title: "Open a supported feed",
    body: "Sign in to LinkedIn, X or Facebook in the same Chrome profile. Open the feed and use the on-page Start control to begin. Clicking the extension icon only opens settings."
  },
  {
    title: "Scan visible posts and stage a reply",
    body: "The extension reads posts visible in that tab and sends the post text through the local helper to OpenRouter. The returned reply is placed in the platform comment editor. Messages and DMs are not read."
  },
  {
    title: "Review or let Auto run",
    body: "Review leaves the reply in the editor for you to edit and post. Auto can submit comments and likes when enabled, within the counts you set. Use Stop on the feed page to end the run."
  }
];

const flowRows = [
  {
    title: "Read",
    body: "Posts visible in the open LinkedIn, X or Facebook feed. Messages and DMs are outside this flow."
  },
  {
    title: "Draft",
    body: "Post text is sent through the local helper to OpenRouter. The reply is staged in the platform editor."
  },
  {
    title: "Store",
    body: "Generated drafts, feed history and activity records stay local in chrome.storage.local and IndexedDB. History is capped at 2000 records."
  },
  {
    title: "Send",
    body: "Post text goes to the helper. On LinkedIn and X, profile details go to a configured dashboard. Facebook profile details are not captured."
  }
];

const faqs = [
  {
    question: "Does clicking the toolbar icon draft a reply?",
    answer:
      "No. The icon opens the settings popup. A run starts from the control panel on the LinkedIn, X or Facebook page after the feed has loaded."
  },
  {
    question: "Can the extension read DMs?",
    answer:
      "No. It reads posts visible in the open feed. It does not open or read messages or direct messages."
  },
  {
    question: "What does Facebook do in a run?",
    answer:
      "Facebook posts in the visible feed are read in Chrome. A reply can be staged in the editor, and Auto mode can submit comments and likes. Facebook profile details are not captured or sent."
  },
  {
    question: "Is the dashboard required?",
    answer:
      "No. The helper and the reply staging flow do not need a dashboard. A dashboard URL and ingest token are only used when you want LinkedIn and X profile details sent to that dashboard."
  }
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="How it works"
        description="Load the unpacked extension in Chrome, set the helper and dashboard URLs, and open a supported feed. The extension reads visible posts, stages a reply in the platform editor, then waits for you in Review mode or submits when Auto mode is enabled."
      >
        <LinkButton href="/docs">Open setup guide</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="setup-title">
        <h2 id="setup-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Setup and first run
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {setupSteps.map((step) => (
            <li key={step.title} className="site-panel">
              <h3 className="break-words font-heading text-2xl">{step.title}</h3>
              <p className="mt-4 break-words text-sm leading-7 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="flow-title">
        <h2 id="flow-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          What happens in the feed
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {flowRows.map((row) => (
            <section key={row.title} className="site-panel">
              <h3 className="font-heading text-2xl">{row.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{row.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
          LinkedIn and X remain the main platforms for profile capture. Facebook is handled in the same
          feed flow, but no Facebook profile details are stored or sent.
        </p>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="how-faq-title">
        <h2 id="how-faq-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Common questions
        </h2>
        <div className="mt-8">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/docs" secondary>
            Setup details
          </LinkButton>
          <LinkButton href="/trust" secondary>
            Privacy map
          </LinkButton>
        </div>
      </section>
    </>
  );
}
