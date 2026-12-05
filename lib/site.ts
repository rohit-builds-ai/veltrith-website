import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const configuredInstallUrl = process.env.NEXT_PUBLIC_EXTENSION_URL?.trim();

export const siteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl)
  : new URL("http://localhost:3001");

export const extensionInstallUrl = configuredInstallUrl || "/#install";

export const siteConfig = {
  name: "Veltrith",
  tagline: "Draft replies in your voice.",
  description:
    "Veltrith reads visible posts on LinkedIn, X and Facebook in Chrome, sends the post text to a hosted model through your local helper, and stages a reply for review or auto-posting when enabled.",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Chrome extension",
  palette: {
    ink: "#15110F",
    paper: "#F6F3EE",
    light: "#F6F3EE",
    dark: "#14110F",
    accent: "#B5472B",
    accentSoft: "#E07B5F"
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
    "Reads visible posts on LinkedIn, X and Facebook in Chrome",
    "Sends post text to a hosted model through a local helper",
    "Stages a reply in the platform editor for review",
    "Can auto-post comments and likes when enabled",
    "Stores profile details locally and in the configured dashboard",
    "Never reads messages or DMs"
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
