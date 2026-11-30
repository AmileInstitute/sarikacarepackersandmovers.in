import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Search engines and AI assistants / answer engines, named so it's explicit
 * that each one is welcome to crawl, cite and summarise the site (SEO, AEO, GEO).
 * Everything not named is covered by the `*` group, which also allows all.
 */
const welcomedBots = [
  // Search engines
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "Slurp",
  "DuckDuckBot",
  "YandexBot",
  "Applebot",
  // Google & Apple AI (Gemini, AI Overviews, Apple Intelligence)
  "Google-Extended",
  "Applebot-Extended",
  // OpenAI (ChatGPT search, browsing, training)
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic (Claude)
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Microsoft Copilot, Meta AI, Amazon, Mistral, DuckDuckGo, Cohere, You.com
  "MicrosoftPreview",
  "meta-externalagent",
  "meta-externalfetcher",
  "FacebookBot",
  "Amazonbot",
  "MistralAI-User",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",
  // Open datasets many AI models learn from
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: welcomedBots, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
