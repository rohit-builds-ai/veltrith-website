"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

type ThemeChoice = "system" | "light" | "dark";

const labels: Record<ThemeChoice, string> = {
  system: "System",
  light: "Light",
  dark: "Dark"
};

const nextTheme: Record<ThemeChoice, ThemeChoice> = {
  system: "light",
  light: "dark",
  dark: "system"
};

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ModeToggle() {
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const { theme, setTheme } = useTheme();
  const selected: ThemeChoice =
    theme === "light" || theme === "dark" ? theme : "system";
  const current: ThemeChoice = mounted ? selected : "system";
  const upcoming = nextTheme[current];
  const Icon = current === "light" ? Sun : current === "dark" ? Moon : Monitor;

  return (
    <button
      type="button"
      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface)] px-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60"
      aria-label={`Theme ${labels[current]}. Switch to ${labels[upcoming]}.`}
      title={`Theme: ${labels[current]}`}
      data-theme-choice={current}
      disabled={!mounted}
      onClick={() => setTheme(upcoming)}
    >
      <Icon className="size-4" aria-hidden="true" />
      {labels[current]}
    </button>
  );
}
