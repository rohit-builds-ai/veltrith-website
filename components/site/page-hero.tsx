import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SplitText from "@/components/SplitText";

export function PageHero({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="marketing-page-hero">
      <div className="site-shell">
        <p className="marketing-page-kicker">{eyebrow}</p>
        <h1 className="marketing-page-title mt-6">
          <SplitText
            tag="span"
            text={title}
            splitType="words"
            effect="rise"
            trigger="load"
            duration={0.7}
            staggerFrom="start"
          />
        </h1>
        <p className="marketing-page-lede">{description}</p>
        {children ? <div className="marketing-page-actions">{children}</div> : null}
      </div>
    </section>
  );
}

export function LinkButton({
  href,
  children,
  secondary = false
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={secondary ? "site-link-secondary" : "site-link"}>
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

export function FaqList({
  items
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="text-primary group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
