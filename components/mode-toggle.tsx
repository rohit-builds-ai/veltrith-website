"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

let hydrated = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  const frame = requestAnimationFrame(() => {
    hydrated = true;
    listeners.forEach((item) => item());
  });
  return () => {
    cancelAnimationFrame(frame);
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return hydrated;
}

function getServerSnapshot() {
  return false;
}

export function ModeToggle() {
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const Icon = mounted && isDark ? Sun : Moon;

  useEffect(() => {
    if (!mounted) return;

    const syncThemeColor = () => {
      const color = getComputedStyle(document.documentElement)
        .getPropertyValue("--site-bg")
        .trim();
      if (!color) return;

      document
        .querySelectorAll('meta[name="theme-color"][media]')
        .forEach((meta) => meta.remove());

      let meta = document.querySelector('meta[name="theme-color"]:not([media])');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", color);
    };

    let innerFrame = 0;
    const frame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(syncThemeColor);
    });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(innerFrame);
    };
  }, [mounted, resolvedTheme]);

  return (
    <button
      type="button"
      className="site-theme-toggle"
      aria-label="Switch between light and dark theme"
      title="Switch between light and dark theme"
      data-theme-choice={mounted ? (isDark ? "dark" : "light") : undefined}
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}
