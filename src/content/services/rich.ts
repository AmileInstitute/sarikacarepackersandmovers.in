/**
 * Helpers for the inline markup used in service content (see types.ts):
 * [anchor](/path) links and **bold**.
 */

export const RICH_RE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** Plain text, for JSON-LD, meta tags and word counts. */
export const richToPlain = (s: string) => s.replace(RICH_RE, (_m, label, _href, bold) => label ?? bold);

/** Markdown for llms-full.txt: live internal links become absolute links, others plain text. */
export const richToMarkdown = (s: string, isLive: (path: string) => boolean, absoluteUrl: (path: string) => string) =>
  s.replace(RICH_RE, (_m, label, href, bold) => {
    if (bold) return `**${bold}**`;
    const path = href.split("#")[0] || "/";
    return isLive(path) ? `[${label}](${absoluteUrl(href)})` : label;
  });
