import type { ServicePageContent } from "../services/types";

/**
 * A locality page ("packers and movers in X"). It reuses the service page
 * model (hero, "In short" answer, numbered sections, FAQ, related services)
 * and adds the place itself plus links to neighbouring locality pages.
 *
 * Internal linking rule for locality pages: every link to another locality
 * uses a long-tail, descriptive anchor ("packers and movers in Byculla for
 * chawl-to-tower moves"), never "click here" or the bare area name.
 */
export type AreaPageContent = ServicePageContent & {
  place: {
    /** Name as people search it, e.g. "CSMT". */
    name: string;
    /** Other spellings and names people use. */
    alternateNames: string[];
    /** Neighbourhoods covered by the page. */
    localities: string[];
    postalCodes: string[];
    /** Approximate centre (station), for the Place node. */
    geo: { lat: number; lng: number };
  };
  /** Neighbouring locality pages, each with its own long-tail anchor text. */
  nearby: { slug: string; anchor: string; text: string }[];
};
