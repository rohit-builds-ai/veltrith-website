import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { primaryNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="site-shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative block size-9 shrink-0">
                <Image src="/icon-light.svg" alt="" width={36} height={36} className="dark:hidden" />
                <Image src="/icon-dark.svg" alt="" width={36} height={36} className="hidden dark:block" />
              </span>
              <div>
                <p className="retro-title text-sm">Veltrith</p>
                <p className="retro-muted text-[0.65rem]">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">
              A local-first presence layer for LinkedIn and X, with one console for the profile signals that matter.
            </p>
          </div>

          <div>
            <p className="retro-muted mb-4">Explore</p>
            <ul className="grid gap-2 text-sm">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-primary focus-visible:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="retro-muted mb-4">System</p>
            <ul className="grid gap-2 text-sm">
              <li>
                <Link href="/docs" className="inline-flex items-center gap-1.5 hover:text-primary focus-visible:text-primary">
                  Setup guide <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/trust" className="inline-flex items-center gap-1.5 hover:text-primary focus-visible:text-primary">
                  Data boundaries <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/console/login" className="inline-flex items-center gap-1.5 hover:text-primary focus-visible:text-primary">
                  Veltrith Console <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <CodeXml className="size-3.5" aria-hidden="true" />
                  Source in your deployment
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-rule mt-10 flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-muted-foreground">
          <p>Veltrith is local-first. Profile details from LinkedIn and X are the only data sent to Console.</p>
          <p>No invented metrics. No testimonials. No pricing claims.</p>
        </div>
      </div>
    </footer>
  );
}
