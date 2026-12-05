import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton, PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "This is a static site with no public support desk. Use the setup guide, privacy map and install section for current information.",
  path: "/contact"
});

const destinations = [
  {
    href: "/docs",
    title: "Setup guide",
    body: "Helper setup, environment variables, extension settings, local storage and reset behavior."
  },
  {
    href: "/trust",
    title: "Privacy map",
    body: "What is stored locally, what is sent to the helper or a configured dashboard, and what is never read."
  },
  {
    href: "/#install",
    title: "Install section",
    body: "Where to find the install steps for loading the unpacked extension in Chrome."
  }
];

const details = [
  "The extension version and platform you were using.",
  "Whether the helper health check passed.",
  "The mode and the counts you had set.",
  "A short description of what happened."
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        description="This is a static site. There is no public support desk and no monitored inbox. Use the pages below for current setup, data handling and install information."
      >
        <LinkButton href="/docs">Read setup guide</LinkButton>
      </PageHero>

      <section className="site-shell site-section" aria-labelledby="destinations-title">
        <h2 id="destinations-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          Where to look
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {destinations.map((destination) => (
            <section key={destination.href} className="site-panel">
              <h3 className="font-heading text-2xl">
                <Link href={destination.href} className="underline underline-offset-4">
                  {destination.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{destination.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="site-shell site-section border-t border-[var(--hero-line)]" aria-labelledby="share-title">
        <h2 id="share-title" className="max-w-3xl font-heading text-3xl sm:text-4xl">
          What to leave out
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
          Do not post or send passwords, OpenRouter keys, dashboard tokens, full profile URLs or unredacted
          logs. If you describe a problem to someone you trust, include only the details below.
        </p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {details.map((detail) => (
            <li key={detail} className="site-panel break-words text-sm leading-7 text-muted-foreground">
              {detail}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell pb-20" aria-labelledby="contact-end-title">
        <div className="site-panel">
          <h2 id="contact-end-title" className="font-heading text-2xl">
            Start with the docs
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
            The setup guide and privacy map cover the current extension behavior. The home page install
            section covers loading it in Chrome.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/docs">Setup guide</LinkButton>
            <LinkButton href="/trust" secondary>
              Privacy map
            </LinkButton>
            <LinkButton href="/#install" secondary>
              Install section
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
