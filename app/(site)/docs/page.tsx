import type { Metadata } from "next";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Setup guide",
  description:
    "Set OPENROUTER_API_KEY in the local helper, load the unpacked Chrome extension, configure the helper and dashboard URLs, and review settings, storage and reset behavior.",
  path: "/docs"
});

const requirements = [
  "Node.js for the local helper.",
  "An OpenRouter API key.",
  "Chrome with Developer mode available.",
  "A Chrome profile signed in to LinkedIn, X or Facebook.",
  "A dashboard URL and ingest token, only if you use a dashboard."
];

const helperSteps = [
  {
    title: "Install helper dependencies",
    body: "In the server folder, run npm install."
  },
  {
    title: "Set environment variables",
    body: "Copy .env.example to .env and set OPENROUTER_API_KEY. Optional settings include OPENROUTER_MODEL, OPENROUTER_JSON_MODE, AI_TIMEOUT_MS, AI_MAX_RETRIES, DECISION_CACHE_TTL_MS, DECISION_CACHE_MAX and LOG_MAX_BYTES."
  },
  {
    title: "Start the helper",
    body: "Run npm start. By default the helper listens on 127.0.0.1:3000."
  },
  {
    title: "Check the helper",
    body: "Open http://localhost:3000/health. The Test connections button in the extension popup also checks the helper."
  }
];

const installSteps = [
  {
    title: "Enable Developer mode",
    body: "Open chrome://extensions and turn on Developer mode."
  },
  {
    title: "Load the extension",
    body: "Choose Load unpacked and select the extension folder."
  },
  {
    title: "Open the popup",
    body: "The toolbar icon opens settings. It does not create a draft. Set the helper URL, and set a dashboard URL and token only if you use one."
  }
];

const settingsRows = [
  ["Action mode", "Review stages a reply in the editor. Auto can submit comments and likes when enabled."],
  ["Persona", "Style guidance sent to the helper with the post text."],
  ["Goal / topics", "Relevance guidance sent to the helper with the post text."],
  ["Max likes / run", "A whole number from 0 to 100."],
  ["Max comments / run", "A whole number from 0 to 50."],
  ["Relay URL", "Local helper base URL, usually http://localhost:3000."],
  ["Console URL", "Dashboard base URL, usually http://localhost:3001. Only needed for profile sync."],
  ["Console token", "Ingest token used when profile details are sent to the dashboard."],
  ["Test connections", "Checks the helper and the dashboard endpoint."],
  ["Save and Reset", "Save writes settings to chrome.storage.local. Reset restores the default settings."]
];

const faqs = [
  {
    question: "Where do I put the OpenRouter key?",
    answer:
      "Put OPENROUTER_API_KEY in server/.env for the local helper. Do not put it in the extension popup or on this static site."
  },
  {
    question: "Is a dashboard required?",
    answer:
      "No. The helper, reply generation and editor staging work without one. A dashboard URL and ingest token are only needed if you want LinkedIn and X profile details sent to that dashboard."
  },
  {
    question: "Does Reset clear drafts and history?",
    answer:
      "No. Reset restores the default settings in the popup. Generated drafts and feed history remain in local storage and IndexedDB."
  }
];

export default function DocsPage() {
  return (
    <>
      <PageHero
        title="Setup guide"
        description="Run the local helper, load the unpacked extension, and set the URLs and controls in the popup. This guide covers the settings, local storage and reset behavior."
      >
        <LinkButton href="/#install">Open install section</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="requirements-title">
        <h2 id="requirements-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Before you start
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {requirements.map((item) => (
            <li key={item} className="site-panel break-words text-sm leading-7 text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="helper-title">
        <h2 id="helper-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Run the local helper
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {helperSteps.map((step) => (
            <li key={step.title} className="site-panel">
              <h3 className="font-heading text-2xl">{step.title}</h3>
              <p className="mt-4 break-words text-sm leading-7 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
          The helper holds the OpenRouter key and calls the hosted model. The extension does not run a model
          on your device and this site does not ask for credentials.
        </p>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="install-title">
        <h2 id="install-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Load the extension
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {installSteps.map((step) => (
            <li key={step.title} className="site-panel">
              <h3 className="font-heading text-2xl">{step.title}</h3>
              <p className="mt-4 break-words text-sm leading-7 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="settings-title">
        <h2 id="settings-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Settings
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Extension settings and what they do</caption>
            <thead>
              <tr>
                <th scope="col">Setting</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              {settingsRows.map(([setting, detail]) => (
                <tr key={setting}>
                  <th scope="row" className="break-words font-normal text-foreground">
                    {setting}
                  </th>
                  <td className="break-words">{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="storage-title">
        <h2 id="storage-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Storage and reset
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
          Settings and the install ID are stored in chrome.storage.local. Generated drafts, feed history,
          claims and activity records are stored in IndexedDB. The history list is capped at 2000 records.
        </p>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
          On LinkedIn and X runs, profile details are stored locally and sent to the configured dashboard:
          platform, name, X handle where applicable, profile URL, install ID and extension version. Facebook
          profile details are not captured. Messages and DMs are never read.
        </p>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
          Reset in the popup restores default settings. It does not erase saved drafts or feed history. A
          run itself is ended with Stop in the control panel on the feed page.
        </p>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="docs-faq-title">
        <h2 id="docs-faq-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Setup questions
        </h2>
        <div className="mt-8">
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="site-shell pb-20" aria-labelledby="next-title">
        <div className="site-panel">
          <h2 id="next-title" className="font-heading text-2xl">
            Next step
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
            Read /contact before asking for help. It explains what this static site covers and what details
            to leave out of a question.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/contact">Contact guidance</LinkButton>
            <LinkButton href="/how-it-works" secondary>
              See the run flow
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
