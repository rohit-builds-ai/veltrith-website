import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Veltrith Console",
    template: "%s | Veltrith Console"
  },
  description: "Private profile signal console for Veltrith.",
  robots: {
    index: false,
    follow: false
  }
};

export default function ConsoleLayout({ children }: { children: ReactNode }) {
  return children;
}
