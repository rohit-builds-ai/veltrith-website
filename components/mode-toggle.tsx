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
      className="retro-button inline-flex items-center gap-2 px-3 py-2"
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
