import { buildLlmsFullTxt } from "@/content/llms";

/** /llms-full.txt: the full text of every live page in one file. Prerendered at build. */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
