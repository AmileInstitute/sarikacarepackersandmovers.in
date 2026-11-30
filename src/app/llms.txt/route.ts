import { buildLlmsTxt } from "@/content/llms";

/** /llms.txt: a short guide to the site for AI assistants (llmstxt.org). Prerendered at build. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
