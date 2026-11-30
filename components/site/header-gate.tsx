"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function HeaderGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname === "/" ? null : children;
}
