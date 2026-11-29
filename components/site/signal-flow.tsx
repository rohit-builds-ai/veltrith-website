"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Observe",
    signal: "Feed → Agent",
    body: "The Chrome extension reads the logged-in feed on LinkedIn, X, or Facebook and builds a stable post identity from the platform ID plus normalized author and text."
  },
  {
    title: "Decide",
    signal: "Post → Relay",
    body: "A decision request goes to the local Node relay. The relay calls the configured model endpoint and returns one contract: COMMENT, LIKE with a reaction, or SKIP."
  },
  {
    title: "Guard",
    signal: "Decision → Policy",
    body: "Atomic claims, per-account history, counts, pauses, and breaks are checked before anything is submitted. Ads, repeated posts, low-score posts, and controversial topics are skipped."
  },
  {
    title: "Act",
    signal: "Policy → Platform",
    body: "Auto mode submits the allowed action. Review mode leaves the comment in the editor and skips likes, so the final post remains a human decision."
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
      <div className="site-flow-rail" aria-label="Signal flow progress">
        <p className="retro-muted mb-6">Flow // {String(active + 1).padStart(2, "0")}</p>
        <ol className="grid gap-6">
          {steps.map((step, index) => {
            const state = index === active ? "active" : index < active ? "seen" : "idle";

            return (
              <li
                key={step.title}
                data-state={state}
                aria-current={index === active ? "step" : undefined}
                className={state === "active" ? "border-l-2 border-primary pl-4" : "border-l-2 border-border pl-4"}
              >
                <p className={state === "active" ? "retro-title text-sm text-primary" : "retro-title text-sm text-muted-foreground"}>
                  {String(index + 1).padStart(2, "0")} / {step.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{step.signal}</p>
              </li>
            );
          })}
        </ol>
        <div className="site-rule mt-8 pt-6">
          <p className="text-sm leading-6 text-muted-foreground">
            The Console never receives feed content, generated comments, messages, or local logs.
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
            <h3 className="retro-title mt-3 text-xl">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
