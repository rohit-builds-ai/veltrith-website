import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { primaryNav } from "@/lib/site";

export function SiteHeader() {
  return (
    <header
      data-site-header
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur"
    >
      <div className="site-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Veltrith home">
          <span data-site-logo className="relative block size-9 shrink-0">
            <Image
              src="/icon-light.svg"
              alt=""
              width={36}
              height={36}
              priority
              className="dark:hidden"
            />
            <Image
              src="/icon-dark.svg"
              alt=""
              width={36}
              height={36}
              priority
              className="hidden dark:block"
            />
          </span>
          <span>
            <span className="retro-title block text-sm">Veltrith</span>
            <span className="retro-muted block text-[0.6rem]">presence with intent</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Link
            href="/console/login"
            className="retro-button hidden items-center gap-2 px-3 py-2 text-xs sm:inline-flex"
          >
            Open console
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <details className="relative lg:hidden">
            <summary className="retro-button inline-flex cursor-pointer list-none px-3 py-2 text-xs [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Mobile"
              className="retro-panel absolute right-0 top-full mt-2 flex w-56 flex-col gap-1 p-3"
            >
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-2 py-2 text-xs uppercase tracking-widest hover:bg-muted focus-visible:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/console/login"
                className="mt-2 border-t border-border px-2 pt-3 text-xs uppercase tracking-widest text-primary"
              >
                Open console
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
