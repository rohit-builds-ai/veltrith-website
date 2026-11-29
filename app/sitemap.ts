import type { MetadataRoute } from "next";
import { absoluteUrl, publicPaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: absoluteUrl(path).toString(),
    lastModified: new Date("2026-11-30"),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7
  }));
}
