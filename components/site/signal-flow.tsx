"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Notice",
    signal: "Feed → Signal",
    body: "The extension reads the logged-in feed and surfaces one post worth a second look. Nothing is collected for later browsing."
  },
  {
    title: "Decide",
    signal: "Signal → Choice",
    body: "A private helper returns one bounded choice: comment, like, or skip. There is no open-ended generation loop."
  },
  {
    title: "Guard",
    signal: "Choice → Limits",
    body: "Counts, pauses, breaks, one-action claims, and topic skips are checked before anything can happen."
  },
  {
    title: "Act",
    signal: "Limits → Platform",
    body: "Auto mode submits allowed actions. Review mode leaves the comment in the editor so you make the final call."
  }
];

export function SignalFlow() {
  const [active, setActive] = useState(0);
  const nodes = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const target = visible[0]?.target as HTMLElement | undefined;
        const index = Number(target?.dataset.index);

        if (Number.isInteger(index) && index >= 0 && index < steps.length) {
          setActive(index);
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1]
      }
    );

    for (const node of nodes.current) {
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="site-flow-rail" aria-label="Decision flow progress">
        <p className="site-eyebrow">Flow // {String(active + 1).padStart(2, "0")}</p>
        <ol className="mt-6 grid gap-6">
          {steps.map((step, index) => {
            const state = index === active ? "active" : index < active ? "seen" : "idle";

            return (
              <li
                key={step.title}
                data-state={state}
                aria-current={index === active ? "step" : undefined}
                className={state === "active" ? "border-l-2 border-primary pl-4" : "border-l-2 border-[var(--hairline)] pl-4"}
              >
                <p className={state === "active" ? "site-eyebrow" : "font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground"}>
                  {String(index + 1).padStart(2, "0")} / {step.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{step.signal}</p>
              </li>
            );
          })}
        </ol>
        <div className="site-rule mt-8 pt-6">
          <p className="text-sm leading-6 text-muted-foreground">
            Feed content, drafts, messages, and logs stay on your device.
          </p>
        </div>
      </div>

      <ol className="grid gap-6">
        {steps.map((step, index) => (
          <li
            key={step.title}
            ref={(node) => {
              nodes.current[index] = node;
            }}
            data-index={index}
            data-state={index === active ? "active" : index < active ? "seen" : "idle"}
            className="site-flow-step"
          >
            <p className="site-eyebrow">{step.signal}</p>
            <h3 className="mt-3 font-heading text-xl tracking-[-0.03em]">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
