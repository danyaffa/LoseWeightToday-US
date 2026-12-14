import { getSiteUrl } from "@/lib/env";

// Search and AI crawlers named explicitly so the welcome is unambiguous.
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "meta-externalagent",
  "Amazonbot",
  "CCBot",
];

export default function robots() {
  const url = getSiteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${url}/sitemap.xml`,
    host: url,
  };
}
