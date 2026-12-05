import type { Metadata } from "next";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy and data flow",
  description:
    "How Veltrith handles visible feed posts, analysis requests, drafts, local history, profile details and action logs.",
  path: "/trust"
});

const dataRows = [
  {
    data: "Visible feed posts and post text",
    happens:
      "Content scripts scan visible posts on LinkedIn, X and Facebook while the agent runs. Extracted post text is passed to the background worker and posted to /analyze-post. There is no click-an-icon-to-draft flow.",
    goes:
      "The configured local relay embeds the text in a prompt and calls the hosted model router at https://openrouter.ai/api/v1/chat/completions."
  },
  {
    data: "Feed post details in history",
    happens:
      "Text, URL, author, handle or profile URL, timestamp, post ID and capture time are saved in local history. chrome.storage.local keeps around 2,000 records.",
    goes: "chrome.storage.local and IndexedDB on the browser profile."
  },
  {
    data: "Generated comment drafts",
    happens:
      "A generated reply is staged in the platform editor and saved in history records as generatedComment.",
    goes: "The platform editor, chrome.storage.local and IndexedDB."
  },
  {
    data: "Submitted comments in action logs",
    happens:
      "Action log rows can include the submitted comment text along with the post ID, author, action and status.",
    goes: "Sent to the local relay and written to disk in relay log files."
  },
  {
    data: "LinkedIn and X profile details",
    happens:
      "Platform, name, X handle, profile URL, install ID and extension version are captured for those runs.",
    goes:
      "IndexedDB locally and the configured dashboard API, which stores them in the Neon Postgres profiles table."
  },
  {
    data: "Facebook profile details",
    happens: "Facebook profile details are not captured.",
    goes: "Nothing profile-related is sent to the dashboard from a Facebook run."
  },
  {
    data: "Messages and DMs",
    happens: "Messages and DMs are never read or collected.",
    goes: "Not stored or sent."
  }
];

const faqs = [
  {
    question: "Does the post text leave my browser?",
    answer:
      "Yes. The background worker sends extracted post text to the configured local relay at /analyze-post. The relay embeds it in a prompt and calls https://openrouter.ai/api/v1/chat/completions."
  },
  {
    question: "Are drafts saved?",
    answer:
      "Yes. Generated comments are staged in the platform editor and saved in local history records as generatedComment in chrome.storage.local and IndexedDB."
  },
  {
    question: "Are messages read?",
    answer: "No. Messages and DMs are never read or collected."
  },
  {
    question: "Is Facebook read-only?",
    answer:
      "No. Facebook is supported and can auto-submit comments and likes. Facebook profile details are not captured."
  },
  {
    question: "Can I review before anything is posted?",
    answer:
      "Yes. In Review mode, comments are staged in the platform editor for you to send and likes are not submitted. The default mode is auto, which can submit comments and likes without a separate click."
  }
];

export default function TrustPage() {
  return (
    <>
      <PageHero
        title="Privacy and data flow"
        description="Veltrith scans visible feed posts on LinkedIn, X and Facebook. Extracted post text goes to a local relay for model analysis, generated replies are staged in the platform editor, and history is kept in browser storage. Messages and DMs are never read or collected."
      >
        <LinkButton href="/docs">Read the setup</LinkButton>
        <LinkButton href="/product" secondary>
          See what it does
        </LinkButton>
      </PageHero>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="summary-title">
        <div className="site-card max-w-4xl">
          <h2 id="summary-title" className="font-heading text-2xl sm:text-3xl">
            The short version
          </h2>
          <div className="site-prose mt-4 space-y-4 text-sm leading-7">
            <p>
              The shipped extension has no click-an-icon-to-draft flow. Content scripts automatically scan visible feed posts on LinkedIn, X and Facebook. The background worker sends extracted post text to the local relay at /analyze-post; the relay embeds that text in a prompt and calls OpenRouter&apos;s hosted chat completions API.
            </p>
            <p>
              Generated comments are staged in the platform editor and saved in local history as generatedComment in chrome.storage.local and IndexedDB. Auto mode can submit comments and likes on all three platforms, including Facebook. Review mode stages comments in the editor and does not submit likes.
            </p>
            <p>
              Feed post details are saved locally and chrome.storage.local keeps around 2,000 history records. Submitted comment text can be included in action log rows sent to the relay and written to disk.
            </p>
          </div>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="data-title">
        <h2 id="data-title" className="font-heading text-3xl sm:text-4xl">
          Where the data goes
        </h2>
        <p className="site-subtitle">
          This table describes the current extension, relay and dashboard flow.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith data destinations</caption>
            <thead>
              <tr>
                {["Data", "What happens", "Where it goes"].map((heading) => (
                  <th scope="col" key={heading} className="font-medium">
                    <span className="font-sans normal-case tracking-normal">
                      {heading}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((row) => (
                <tr key={row.data}>
                  <th scope="row" className="font-normal text-foreground">
                    {row.data}
                  </th>
                  <td>{row.happens}</td>
                  <td className="text-muted-foreground">{row.goes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        className="site-shell site-section border-t border-[var(--hero-line)]"
        aria-labelledby="trust-faq-title"
      >
        <h2 id="trust-faq-title" className="font-heading text-3xl sm:text-4xl">
          Privacy questions
        </h2>
        <div className="mt-8">
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  );
}
