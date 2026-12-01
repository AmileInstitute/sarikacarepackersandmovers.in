import type { MetadataRoute } from "next";
import { absoluteUrl, livePages } from "@/content/pages";

/**
 * /sitemap.xml: only pages listed in `src/content/pages.ts`, each with the
 * date its content last changed. No changefreq/priority: Google ignores both,
 * and an honest <lastmod> is the signal that actually gets used.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return livePages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: p.updated,
    ...(p.images?.length ? { images: p.images } : {}),
    ...(p.videos?.length ? { videos: p.videos } : {}),
  }));
}
