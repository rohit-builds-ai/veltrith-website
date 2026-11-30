import type { Metadata } from "next";
import { Check, Eye, LockKeyhole, PauseCircle, ShieldCheck } from "lucide-react";
import { LinkedInLaptop } from "@/components/site/feed-mock";
import { FaqList, LinkButton, PageHero } from "@/components/site/page-hero";
import { SiteVideo } from "@/components/site/site-video";
import { extensionInstallUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy: One reply. Then back to work.",
  description:
    "Veltrith processes signals on your device, drafts replies on LinkedIn and X, and keeps Facebook read-only. Profile details are saved only when a run starts. No feed archive.",
  path: "/trust"
});

const dataMap = [
  ["Visible feed posts and activity", "Processed on your device during a run, never archived", "Your device"],
  ["Generated comments and drafts", "Written for one post, kept locally until you act or discard", "Your device"],
  ["Messages", "Never read or collected", "Not collected"],
  ["Local history and logs", "Decisions and reasons, kept for your review", "Your device"],
  ["LinkedIn profile details", "Saved only when a run starts", "Your private Veltrith space"],
  ["X profile details", "Saved only when a run starts", "Your private Veltrith space"],
  ["Facebook profile details", "Read-only run; never captured or sent", "Not collected"]
];

const controls = [
  {
    icon: LockKeyhole,
    title: "Device-local signal processing",
    copy: "The visible post is read and scored on your device. The decision and its reason stay local."
  },
  {
    icon: PauseCircle,
    title: "Limits hold the line",
    copy: "Counts, pauses, breaks, and Review mode sit between a draft and any action. Nothing runs past what you set."
  },
  {
    icon: Eye,
    title: "Draft before you post",
    copy: "On LinkedIn and X, the reply is staged in the platform editor for you to send. Review mode never auto-likes."
  },
  {
    icon: ShieldCheck,
    title: "One action per post",
    copy: "A post is claimed before a reply or like, so a later run cannot act on the same moment twice."
  }
];

const notClaimed = [
  "No feed archive, message scrape, or saved copy of your social life.",
  "No hosted account, admin console, or request-access flow.",
  "No engagement, growth, or outcome guarantee.",
  "No testimonials, invented metrics, or pricing claims.",
  "No public support desk or service-level promise."
];

const faqs = [
  {
    question: "What happens to a post during a run?",
    answer:
      "Signal processing happens on your device. Veltrith reads the visible LinkedIn or X post, drafts a short reply, and shows one decision in the popup. Messages are never read or collected, and the feed is not archived."
  },
  {
    question: "Which profile details are saved?",
    answer:
      "Only when a LinkedIn or X run starts: the platform, name, handle, and profile URL are saved in your private Veltrith space. Nothing is captured from a Facebook run."
  },
  {
    question: "Does Veltrith act on Facebook?",
    answer:
      "No. Facebook runs are read-only. No profile details are captured or sent, and no reply or like is submitted there."
  },
  {
    question: "Can I see what was decided?",
    answer:
      "Yes. Decisions and reasons stay in local history and logs on your device. Generated comments remain local until you post or discard them."
  },
  {
    question: "Is there an account, admin console, or request-access list?",
    answer:
      "No. There is no hosted account, no admin console, and no request-access flow. The extension and your private helper run on your own machine."
  }
];

export default function TrustPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy // one reply, then back to work"
        title="One reply. Then back to work."
        description="Veltrith keeps the signal small and local. Your feed stays on your device, profile details are saved only when a run starts, and Facebook stays read-only. No archive to browse, no account to manage."
      >
        <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
        <LinkButton href="/docs" secondary>Read the setup</LinkButton>
      </PageHero>

      <section className="site-shell pt-2" aria-label="Veltrith decision popup">
        <LinkedInLaptop />
      </section>

      <section className="site-shell site-section" aria-labelledby="short-title">
        <div className="site-panel border-primary">
          <p className="site-eyebrow">The short version</p>
          <h2 id="short-title" className="mt-3 font-heading text-3xl tracking-[-0.03em] sm:text-4xl">
            A signal, not a record.
          </h2>
          <p className="mt-6 text-sm leading-8 text-muted-foreground">
            Veltrith reads the visible feed on your device to draft one reply on LinkedIn or X. Profile details are saved only when a run starts; Facebook runs are read-only. Feed posts, drafts, messages, history, and logs stay on your device. There is no feed archive.
          </p>
        </div>
        <SiteVideo className="mt-6" />
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="map-title">
        <p className="site-kicker">Data map</p>
        <h2 id="map-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          One destination per signal.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="site-table">
            <caption className="sr-only">Veltrith data destinations</caption>
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">What happens</th>
                <th scope="col">Where it stays</th>
              </tr>
            </thead>
            <tbody>
              {dataMap.map(([data, action, destination]) => (
                <tr key={data}>
                  <th scope="row" className="font-normal text-foreground">{data}</th>
                  <td>{action}</td>
                  <td className="text-muted-foreground">{destination}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="controls-title">
        <div className="mb-10 max-w-3xl">
          <p className="site-kicker">Controls</p>
          <h2 id="controls-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Boundaries in the popup, not a dashboard.
          </h2>
          <p className="site-subtitle">
            Each control has one job. You can see it in the popup, and it stays
            between a draft and any action.
          </p>
        </div>

        <div className="control-audit">
          {controls.map((control, index) => {
            const Icon = control.icon;
            return (
              <div className="control-audit-row" key={control.title}>
                <span className="control-audit-index">0{index + 1}</span>
                <span className="control-audit-icon">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl tracking-[-0.02em]">{control.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{control.copy}</p>
                </div>
                <span className="control-audit-state">On by default</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="site-shell site-section border-y border-[var(--hairline)]" aria-labelledby="claims-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="site-kicker">What we do not claim</p>
            <h2 id="claims-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              No theater. Just boundaries.
            </h2>
            <p className="site-subtitle">
              Here is the line between what runs on your device, what is saved for a run, and what is not part of the product.
            </p>
          </div>
          <ul className="grid gap-3">
            {notClaimed.map((item) => (
              <li key={item} className="flex gap-3 border border-[var(--hairline)] bg-[var(--surface)] p-4 text-sm leading-6">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell site-section" aria-labelledby="trust-faq-title">
        <p className="site-kicker">Privacy questions</p>
        <h2 id="trust-faq-title" className="font-heading text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl">
          Before the first reply.
        </h2>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href={extensionInstallUrl}>Add to Chrome</LinkButton>
          <LinkButton href="/product" secondary>See what it does</LinkButton>
        </div>
      </section>
    </>
  );
}
