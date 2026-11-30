import type { ReactNode } from "react";
import { HeaderGate } from "@/components/site/header-gate";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { structuredData } from "@/lib/site";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-root">
      <a
        href="#main"
        className="sr-only rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <HeaderGate>
        <SiteHeader />
      </HeaderGate>
      <main id="main" className="flex flex-1 flex-col">
        {children}
      </main>
      <SiteFooter />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </div>
  );
}
