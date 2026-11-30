import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { isLive } from "@/content/pages";
import { RICH_RE } from "@/content/services/rich";

/**
 * Renders a content string with [anchor](/path) links and **bold**.
 * Links to pages that are not live yet render as plain text, so the site never
 * links to a 404; they switch to real links once the page is in `pages.ts`.
 */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(RICH_RE)) {
    const [whole, label, href, bold] = m;
    if (m.index > last) out.push(text.slice(last, m.index));
    if (bold) {
      out.push(
        <strong key={i++} className="font-medium text-heading">
          {bold}
        </strong>,
      );
    } else {
      const path = href.split("#")[0] || "/";
      out.push(
        isLive(path) ? (
          <Link
            key={i++}
            href={href}
            className="font-medium text-ink underline decoration-line decoration-[1.5px] underline-offset-[3px] transition-colors hover:text-accent hover:decoration-accent"
          >
            {label}
          </Link>
        ) : (
          <Fragment key={i++}>{label}</Fragment>
        ),
      );
    }
    last = m.index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
