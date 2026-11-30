import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { BrandMark } from "@/components/site/brand-mark";
import { ModeToggle } from "@/components/mode-toggle";
import { extensionInstallUrl, primaryNav } from "@/lib/site";

export function SiteHeader() {
  return (
    <header data-site-header className="site-header-shell">
      <div className="site-header-inner">
        <Link href="/" className="site-brand" aria-label="Veltrith home">
          <span data-site-logo className="site-logo-mark shrink-0">
            <BrandMark title="Veltrith" />
          </span>
          <span className="site-brand-wordmark">
            <span className="block font-heading text-lg tracking-[-0.04em]">Veltrith</span>
            <span className="mt-1 block font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
              one reply at a time
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="site-nav-center">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-flex">
            <ModeToggle />
          </span>
          <Link href={extensionInstallUrl} className="site-access-link">
            Add to Chrome
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <details className="relative lg:hidden">
            <summary className="site-menu-summary">
              <Menu className="size-4" aria-hidden="true" />
              <span className="ml-2">Menu</span>
            </summary>
            <nav aria-label="Mobile" className="site-menu-panel">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-[var(--surface-strong)] hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={extensionInstallUrl}
                className="mt-2 block rounded-xl bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Add to Chrome
              </Link>
              <div className="mt-2 border-t border-[var(--hairline)] px-3 pt-3">
                <ModeToggle />
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
