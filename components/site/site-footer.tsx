import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { extensionInstallUrl, primaryNav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer-shell">
      <div className="site-shell">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Link href="/" className="site-brand" aria-label="Veltrith home">
              <Logo size={26} />
            </Link>
            <p className="site-footer-body">
              Draft replies on LinkedIn, X and Facebook in Chrome.
            </p>
          </div>

          <div className="site-footer-col">
            <p className="site-footer-title">Explore</p>
            {primaryNav.slice(0, 3).map((item) => (
              <Link key={item.href} href={item.href} className="site-footer-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="site-footer-col">
            <p className="site-footer-title">Get set up</p>
            <Link href="/docs" className="site-footer-link">
              Setup guide
            </Link>
            <Link href="/contact" className="site-footer-link">
              Contact
            </Link>
            <Link href={extensionInstallUrl} className="site-footer-link inline-flex items-center gap-1.5">
              Add to Chrome <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
