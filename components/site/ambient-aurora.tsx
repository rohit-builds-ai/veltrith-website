"use client";

import Aurora from "@/components/Aurora";
import { usePrefersReducedMotion } from "@/components/site/motion";

const colors = ["#6d5efc", "#12a4b6", "#f2a65a", "#d946ef"];

export function AmbientAurora({ className }: { className?: string }) {
  const reduce = usePrefersReducedMotion();

  return (
    <Aurora
      className={className}
      colorStops={colors}
      amplitude={1.1}
      blend={0.55}
      speed={0.45}
      layers={3}
      mouseInteraction={!reduce}
      paused={reduce}
      lightMode
      intro={!reduce}
      opacity={0.72}
      dpr={1.25}
    />
  );
}
