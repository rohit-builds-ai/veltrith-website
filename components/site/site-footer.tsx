import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/site/brand-mark";
import { extensionInstallUrl, primaryNav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer-shell">
      <div className="site-shell">
        <div className="site-footer-top">
          <div>
            <Link href="/" className="site-brand" aria-label="Veltrith home">
              <span className="site-logo-mark site-logo-mark-lg shrink-0">
                <BrandMark title="Veltrith" />
              </span>
            </Link>
            <p className="site-footer-wordmark mt-6">Veltrith.</p>
            <p className="site-footer-intro">
              One reply on LinkedIn or X. You edit it, you press send.
            </p>
          </div>

          <div className="site-footer-col">
            <p className="site-eyebrow">Explore</p>
            {primaryNav.map((item) => (
              <Link key={item.href} href={item.href} className="site-footer-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="site-footer-col">
            <p className="site-eyebrow">Start here</p>
            <Link href="/product" className="site-footer-link inline-flex items-center gap-1.5">
              What it does <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link href="/how-it-works" className="site-footer-link inline-flex items-center gap-1.5">
              See the flow <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link href="/trust" className="site-footer-link inline-flex items-center gap-1.5">
              Privacy promise <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link href="/docs" className="site-footer-link inline-flex items-center gap-1.5">
              Setup guide <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="site-footer-col">
            <p className="site-eyebrow">Install</p>
            <Link href={extensionInstallUrl} className="site-footer-link inline-flex items-center gap-1.5">
              Add to Chrome <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <p className="mt-6 font-mono text-[0.62rem] uppercase leading-6 tracking-[0.14em] text-muted-foreground">
              LinkedIn and X
              <br />
              Facebook read-only
              <br />
              No feed archive
            </p>
          </div>
        </div>

        <div className="site-footer-call mb-12">
          <div>
            <p className="site-eyebrow">Install</p>
            <p className="site-footer-call-title">One reply. Then back to work.</p>
          </div>
          <Link href={extensionInstallUrl} className="site-link">
            Add to Chrome
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="site-rule flex flex-wrap items-center justify-between gap-3 py-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
          <p>Illustrative product mockups. No live feed data shown.</p>
          <p>No invented metrics. No testimonials. No pricing claims.</p>
        </div>
      </div>
    </footer>
  );
}
