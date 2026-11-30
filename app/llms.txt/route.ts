import { siteConfig, siteUrl } from "@/lib/site";

const text = `# ${siteConfig.name}

> ${siteConfig.tagline}

${siteConfig.description}

Veltrith is a local-first Chrome extension paired with a helper you run. It reads the LinkedIn or X post in front of you, drafts one reply in your voice, and inserts it into the comment box. You edit it and press send. Facebook is read-only: no profile capture, no activity, no auto-posting. Posts, comments, messages, and log lines stay on your device.

## Product

- Chrome extension for one reply at a time on LinkedIn and X; Facebook is read-only.
- Choose Warm, Sharp, or Short, then edit the inserted reply before sending.
- Review mode keeps the draft in the platform editor and never posts on its own.
- One reply per post, counts, pauses, quiet windows, and breaks keep each run bounded.
- No feed archive, message scrape, stored comment drafts, or feed-wide scoring.

## Documentation

- Product: ${siteUrl}/product
- How it works: ${siteUrl}/how-it-works
- Trust and data boundaries: ${siteUrl}/trust
- Technical docs: ${siteUrl}/docs
- Questions: ${siteUrl}/contact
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
