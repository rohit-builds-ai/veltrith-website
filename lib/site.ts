import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl)
  : new URL("http://localhost:3001");

export const siteConfig = {
  name: "Veltrith",
  consoleName: "Veltrith Console",
  tagline: "Presence with intent.",
  description:
    "Veltrith turns LinkedIn and X activity into a clear signal, then routes the right response through one calm console.",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Chrome extension with a local Node relay",
  palette: {
    ink: "#151515",
    paper: "#F7F4EE",
    ember: "#C66A2E",
    light: "#F2A66B"
  }
} as const;

export const primaryNav = [
  { label: "Product", href: "/product" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Trust", href: "/trust" },
  { label: "Docs", href: "/docs" },
  { label: "Contact", href: "/contact" }
] as const;

export const publicPaths = [
  "/",
  "/product",
  "/how-it-works",
  "/trust",
  "/docs",
  "/contact"
] as const;

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  applicationCategory: siteConfig.applicationCategory,
  operatingSystem: siteConfig.operatingSystem,
  description: siteConfig.description,
  url: siteUrl.toString(),
  featureList: [
    "Local-first decision relay",
    "LinkedIn and X profile capture",
    "Review and auto modes",
    "Atomic claim guard",
    "Local audit trail"
  ]
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl);
}

export function pageMetadata({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      url
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description
    }
  };
}
