import { siteConfig, siteUrl } from "@/lib/site";

const text = `# ${siteConfig.name}

> ${siteConfig.tagline}

${siteConfig.description}

Veltrith is a local-first system with three parts: a Chrome extension, a local relay, and a console for captured profile details. Starting a run on LinkedIn or X sends that platform's profile details to the configured Veltrith Console. Facebook does not capture or send a profile. Activity, posts, comments, messages, and log lines are not sent to the Console.

## Product

- Chrome agent for LinkedIn, X, and Facebook.
- Decisions are COMMENT, LIKE with a reaction, or SKIP.
- Default mode is auto; review mode leaves comments in the editor and does not auto-like.
- Ads, low-score posts, controversial topics, and repeated posts are skipped.
- Atomic claims, per-account history, counts, pauses, and breaks limit activity.

## Documentation

- Product: ${siteUrl}/product
- How it works: ${siteUrl}/how-it-works
- Trust and data boundaries: ${siteUrl}/trust
- Technical docs: ${siteUrl}/docs
- Contact and access checklist: ${siteUrl}/contact
- Sitemap: ${siteUrl}/sitemap.xml
`;

export function GET() {
  return new Response(text, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600"
    }
  });
}
