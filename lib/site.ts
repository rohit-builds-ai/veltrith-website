import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const configuredInstallUrl = process.env.NEXT_PUBLIC_EXTENSION_URL?.trim();

export const siteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl)
  : new URL("http://localhost:3001");

export const extensionInstallUrl = configuredInstallUrl || "/#install";

export const siteConfig = {
  name: "Veltrith",
  tagline: "One reply. Then back to work.",
  description:
    "Open the LinkedIn or X feed you already use. Veltrith reads one post, drafts a reply in your voice, and drops it into the comment box. You edit it and press send.",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Chrome extension",
  palette: {
    ink: "#17151A",
    paper: "#F4F1EC",
    light: "#F4F1EC",
    violet: "#6D5EFC",
    cyan: "#12A4B6",
    mint: "#2DD4BF",
    ember: "#F2A65A"
  }
} as const;

export const primaryNav = [
  { label: "Product", href: "/product" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Privacy", href: "/trust" },
  { label: "Setup", href: "/docs" }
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
    "Reads the visible LinkedIn or X post in front of you",
    "Drafts one reply in your voice and inserts it into the comment box",
    "You edit the reply and press send yourself",
    "Review mode and personal limits keep each run bounded",
    "No feed archive, message scrape, or stored comment drafts"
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
