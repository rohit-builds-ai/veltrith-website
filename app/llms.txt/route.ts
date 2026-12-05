import { siteConfig, siteUrl } from "@/lib/site";

const text = `# ${siteConfig.name}

## Privacy and data flow

The shipped ${siteConfig.name} extension has no click-an-icon-to-draft flow. Content scripts automatically scan visible feed posts on LinkedIn, X and Facebook. The background worker sends extracted post text to the configured local relay endpoint /analyze-post. The relay embeds the text in a prompt and calls the hosted model router at https://openrouter.ai/api/v1/chat/completions.

Generated comments are staged in the platform editor and saved in local history records as generatedComment in chrome.storage.local and IndexedDB. Feed post details (text, URL, author, handle or profile URL, timestamp, ID and capture time) are saved in local history; chrome.storage.local keeps around 2,000 records. Submitted comment text can be included in action log rows sent to the relay and written to disk.

Profile details captured for LinkedIn and X are platform, name, X handle, profile URL, install ID and extension version. They are stored in IndexedDB and sent to the configured dashboard API and Neon Postgres profiles table. Facebook profile details are not captured. Messages and DMs are never read or collected.

Facebook is supported and can auto-submit comments and likes; it is not read-only. In Review mode, comments are staged in the platform editor and likes are not submitted.

## Product

- Chrome extension that scans visible feed posts on LinkedIn, X and Facebook.
- Extracted post text goes through a local relay to OpenRouter's hosted chat completions API.
- Generated comments are staged in the platform editor and saved locally.
- Auto mode can submit comments and likes; Review mode stages comments and skips likes.

## Documentation

- Product: ${siteUrl}/product
- How it works: ${siteUrl}/how-it-works
- Privacy and data flow: ${siteUrl}/trust
- Technical docs: ${siteUrl}/docs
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
