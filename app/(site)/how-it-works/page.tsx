import type { Metadata } from "next";
import Link from "next/link";
import { Check, TerminalSquare } from "lucide-react";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { SignalFlow } from "@/components/site/signal-flow";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "How it works",
  description:
    "Set up the local Node relay, load the Chrome extension, and connect profile signals to the Veltrith Console.",
  path: "/how-it-works"
});

const setup = [
  {
    number: "01",
    title: "Run the local relay",
    body: "Install server dependencies, copy the example environment file, set your real model API key, and start the Node service on 127.0.0.1:3000.",
    code: "cd server\nnpm install\ncp .env.example .env\nnpm start"
  },
  {
    number: "02",
    title: "Start the Console",
    body: "Install admin dependencies, configure the password, ingest token, allowed origins, extension origin, and Neon connection, then start the Next.js app on port 3001.",
    code: "cd admin\npnpm install\ncp .env.example .env.local\npnpm dev --port 3001"
  },
  {
    number: "03",
    title: "Load the extension",
    body: "In Chrome, open chrome://extensions, enable Developer mode, choose Load unpacked, and select the extension folder.",
    code: "chrome://extensions → Developer mode → Load unpacked"
  },
  {
    number: "04",
    title: "Set your operating limits",
    body: "In the popup, set persona and goal, choose auto or review, set max likes and max comments, and confirm the service URLs and token under Advanced.",
    code: "mode: auto | review\nmax likes: your limit\nmax comments: your limit"
  }
];

const records = [
  ["claims", "One atomic reservation per post; repeated actions are blocked."],
  ["history", "Per-account audit records mirrored from chrome.storage.local."],
  ["logs", "Structured audit rows mirrored to server/logs/*.md."]
];

const faqs = [
  {
    question: "What does review mode actually change?",
    answer:
      "Comments are left in the platform editor for you to post. Likes are skipped. The local audit still records the decision and reason, but the final comment action stays in your hands."
  },
  {
    question: "Why is the relay local?",
    answer:
      "The extension talks to a Node service you control. That service calls the configured model endpoint, sanitizes decisions, and returns a bounded result. The Console is not part of post analysis."
  },
  {
    question: "Which ports are used by default?",
    answer:
      "The relay binds to 127.0.0.1:3000 and the Console development server runs on port 3001. Both defaults can be changed in their respective environment and popup settings."
  }
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works // operating guide"
        title="From feed signal to bounded action."
        description="Veltrith uses a local relay for decisions and a private Console for profile signals. The two paths are deliberately separate."
      >
        <LinkButton href="/docs">Read the docs</LinkButton>
        <LinkButton href="/product" secondary>See the product</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="setup-title">
        <p className="site-kicker">Setup</p>
        <h2 id="setup-title" className="retro-title text-3xl sm:text-4xl">
          Four steps to a working loop.
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {setup.map((step) => (
            <article key={step.number} className="site-card">
              <div className="flex items-start justify-between gap-4">
                <p className="retro-title text-sm text-primary">{step.number}</p>
                <Check className="size-4 text-muted-foreground" aria-hidden="true" />
              </div>
              <h3 className="retro-title mt-5 text-lg">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.body}</p>
              <pre className="site-code mt-5"><code>{step.code}</code></pre>
            </article>
          ))}
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="loop-title">
        <p className="site-kicker">Runtime</p>
        <h2 id="loop-title" className="retro-title text-3xl sm:text-4xl">
          Watch one decision move through the system.
        </h2>
        <p className="site-subtitle mb-12">
          The sticky panel follows the post from observation to local record. Each step has a single responsibility.
        </p>
        <SignalFlow />
      </section>

      <section className="site-shell site-section" aria-labelledby="audit-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="site-kicker">Audit trail</p>
            <h2 id="audit-title" className="retro-title text-3xl sm:text-4xl">
              Evidence stays local.
            </h2>
            <p className="site-subtitle">
              The extension keeps a durable record in IndexedDB and markdown logs under server/logs. None of those records are sent to the Console.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="site-table">
              <caption className="sr-only">Local audit stores</caption>
              <thead>
                <tr>
                  <th scope="col">Store</th>
                  <th scope="col">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {records.map(([name, purpose]) => (
                  <tr key={name}>
                    <th scope="row" className="font-normal text-primary">{name}</th>
                    <td className="text-muted-foreground">{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="site-shell site-section border-y border-border" aria-labelledby="verify-title">
        <p className="site-kicker">Verify</p>
        <h2 id="verify-title" className="retro-title text-3xl sm:text-4xl">
          Commands that check the real system.
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {[
            { title: "Console", code: "pnpm typecheck\npnpm lint\npnpm test\npnpm build\npnpm e2e\npnpm audit" },
            { title: "Server", code: "npm test\nnpm audit" },
            { title: "Extension", code: "node --test" }
          ].map((item) => (
            <div key={item.title} className="site-card">
              <TerminalSquare className="size-5 text-primary" aria-hidden="true" />
              <h3 className="retro-title mt-5 text-sm">{item.title}</h3>
              <pre className="site-code mt-4"><code>{item.code}</code></pre>
            </div>
          ))}
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="how-faq-title">
        <p className="site-kicker">Setup questions</p>
        <h2 id="how-faq-title" className="retro-title text-3xl sm:text-4xl">
          Before you start a run.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/trust">Trust boundaries</LinkButton>
          <LinkButton href="/console/login" secondary>Open Console</LinkButton>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Need the exact environment variables and endpoints? <Link href="/docs" className="text-primary underline-offset-4 hover:underline">Go to docs</Link>.
        </p>
      </section>
    </>
  );
}
