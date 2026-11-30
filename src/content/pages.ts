/**
 * Registry of LIVE pages. This one list feeds `/sitemap.xml`, `/llms.txt`
 * and `/llms-full.txt`, so only pages that are actually built belong here.
 *
 * Rules (also in MEMORY.md → section 9):
 * - Build a new page → add its entry here with today's date in `updated`.
 * - Change a page's content in a way a reader would notice → bump `updated`.
 *   Don't bump it for styling, refactors or typo fixes: search engines stop
 *   trusting `<lastmod>` when it changes without real content changes.
 * - Dates are plain `YYYY-MM-DD` (IST calendar date of the change).
 */
import { areaPages } from "./areas";
import { about, contact } from "./company";
import { gallery, galleryPhotos } from "./gallery";
import { lastUpdated, legalDocs } from "./legal";
import { servicePages } from "./services";
import { richToPlain } from "./services/rich";
import { site } from "./site";

export type PageSection = "core" | "service" | "area" | "route" | "blog" | "legal";

export type LivePage = {
  /** Path as used in links and canonicals: "/" or "/about-us" (no trailing slash). */
  path: string;
  /** Short human title for llms.txt. */
  title: string;
  /** One sentence on what the page answers. */
  summary: string;
  section: PageSection;
  /** Last real content change, YYYY-MM-DD. */
  updated: string;
  /** Optional absolute image URLs for the image sitemap (use real Sarika photos only). */
  images?: string[];
};

const legal = (doc: (typeof legalDocs)[keyof typeof legalDocs]): LivePage => ({
  path: doc.slug,
  title: doc.title,
  summary: doc.description,
  section: "legal",
  // Legal pages show this same date on the page, so the two can't drift apart.
  updated: lastUpdated.iso,
});

export const livePages: LivePage[] = [
  {
    path: "/",
    title: "Home: packers and movers in Mumbai, Navi Mumbai & Thane",
    summary: `Services, areas, intercity routes, indicative charges and FAQs for ${site.name}, based in Roadpali, Kalamboli, Navi Mumbai.`,
    section: "core",
    updated: "2026-11-30",
  },
  {
    path: "/about-us",
    title: about.h1,
    summary: about.description,
    section: "core",
    updated: "2026-11-30",
  },
  {
    path: "/contact-us",
    title: contact.h1,
    summary: contact.description,
    section: "core",
    updated: "2026-11-30",
  },
  {
    path: gallery.slug,
    title: gallery.h1,
    summary: "Real photos from Sarika Care jobs, starting with motorcycles packed in foam, corrugated sheet and stretch film for transport.",
    section: "core",
    updated: gallery.updated,
    images: galleryPhotos.map((p) => `${site.url}${p.image.src}`),
  },
  // Services hub + one page per service (content in src/content/services/).
  ...servicePages.map(
    (p): LivePage => ({
      path: p.slug,
      title: p.metaTitle.replace(/\s*\|\s*Sarika Care$/, ""),
      // First sentence of the page's "In short" answer.
      summary: richToPlain(p.summary).split(/(?<=\.)\s/)[0],
      section: "service",
      updated: p.updated,
    }),
  ),
  // Locality pages (content in src/content/areas/).
  ...areaPages.map(
    (p): LivePage => ({
      path: p.slug,
      title: p.metaTitle.replace(/\s*\|\s*Sarika Care$/, ""),
      summary: richToPlain(p.summary).split(/(?<=\.)\s/)[0],
      section: "area",
      updated: p.updated,
    }),
  ),
  legal(legalDocs.privacy),
  legal(legalDocs.terms),
  legal(legalDocs.cancellation),
  legal(legalDocs.disclaimer),
];

/** Absolute URL for a site path, matching the canonical tags. */
export const absoluteUrl = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

const livePaths = new Set(livePages.map((p) => p.path));
export const isLive = (path: string) => livePaths.has(path);

/** Most recent content change across the site (for llms.txt headers). */
export const siteUpdated = livePages.map((p) => p.updated).sort().at(-1)!;
