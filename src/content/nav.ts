/**
 * Header menu, search index and footer links.
 *
 * Every link here must work. A target page that isn't built yet (not in
 * `livePages`, pages.ts) either falls back to the matching section of the home
 * page (`/#areas`, `/#routes`, `/#faq`) or is left out / shown as plain text.
 * As soon as a page is added to pages.ts, its real URL replaces the fallback
 * everywhere, with no change needed here.
 *
 * This file imports pages.ts (and through it all page content), so only server
 * components may import it. The layout passes `mainNav` and `searchIndex` to
 * the client Header as props.
 */
import { areaZones, routes, services } from "./home";
import { isLive } from "./pages";
import type { NavItem } from "./site";

const pathOf = (href: string) => href.split("#")[0] || "/";
const live = (href: string) => isLive(pathOf(href));

/** The page itself if it is live, otherwise a working fallback. */
const linkOr = (href: string, fallback: string) => (live(href) ? href : fallback);

/** Footer/search entry that may not have a page yet: `href` is undefined until it does. */
export type MaybeLink = { label: string; href?: string };
const maybe = (label: string, href: string): MaybeLink => ({ label, href: live(href) ? href : undefined });

const AREAS = linkOr("/areas-we-serve", "/#areas");
const ROUTES = linkOr("/intercity-transport", "/#routes");
const FAQ = linkOr("/faq", "/#faq");

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: s.slug, note: s.text })),
  },
  {
    label: "Areas",
    href: AREAS,
    children: areaZones.map((z) => ({
      label: z.label,
      href: AREAS,
      note: z.areas.map(([name]) => name).slice(0, 5).join(", ") + "…",
    })),
  },
  { label: "Routes", href: ROUTES },
  // The blog shows up in the menu once /blog is live.
  { label: "Gallery", href: "/gallery" },
  ...(live("/blog") ? [{ label: "Blog", href: "/blog" }] : []),
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export type SearchItem = { label: string; href: string; group: "Service" | "Area" | "Route" | "Page" };

export const searchIndex: SearchItem[] = [
  ...services.map((s) => ({ label: s.title, href: s.slug, group: "Service" as const })),
  ...areaZones.flatMap((z) =>
    z.areas.map(([name, href]) => ({ label: `Packers and movers in ${name}`, href: linkOr(href, AREAS), group: "Area" as const })),
  ),
  ...routes.map((r) => ({ label: `Mumbai to ${r.city}`, href: linkOr(r.slug, ROUTES), group: "Route" as const })),
  { label: "All services", href: "/services", group: "Page" as const },
  { label: "All intercity routes", href: ROUTES, group: "Page" as const },
  { label: "Areas we serve", href: AREAS, group: "Page" as const },
  { label: "FAQ", href: FAQ, group: "Page" as const },
  { label: "About us", href: "/about-us", group: "Page" as const },
  { label: "Gallery: photos of our work", href: "/gallery", group: "Page" as const },
  { label: "Contact us", href: "/contact-us", group: "Page" as const },
  { label: "Office address & phone numbers", href: "/contact-us", group: "Page" as const },
  { label: "Get a free quote", href: "/contact-us#quote", group: "Page" as const },
  { label: "Privacy policy", href: "/privacy-policy", group: "Page" as const },
  { label: "Terms and conditions", href: "/terms-and-conditions", group: "Page" as const },
  { label: "Cancellation and refund policy", href: "/cancellation-refund-policy", group: "Page" as const },
  { label: "Disclaimer", href: "/disclaimer", group: "Page" as const },
];

export const footerNav = {
  services: services.map((s) => ({ label: s.title, href: s.slug })),
  /** Area and route names link to their own page once it is live; until then they show as plain text. */
  areas: {
    more: { label: "All areas", href: AREAS },
    // Areas with a live page come first, so the footer always shows real links.
    links: areaZones
      .flatMap((z) => z.areas.map(([label, href]) => maybe(label, href)))
      .sort((a, b) => Number(Boolean(b.href)) - Number(Boolean(a.href)))
      .slice(0, 10),
  },
  routes: {
    more: { label: "All routes", href: ROUTES },
    links: routes.map((r) => maybe(`Mumbai to ${r.city}`, r.slug)),
  },
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Gallery", href: "/gallery" },
    { label: "All Services", href: "/services" },
    { label: "Get a Free Quote", href: "/contact-us#quote" },
    { label: "FAQ", href: FAQ },
    ...(live("/blog") ? [{ label: "Blog", href: "/blog" }] : []),
    ...(live("/sitemap") ? [{ label: "Sitemap", href: "/sitemap" }] : []),
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cancellation & Refund", href: "/cancellation-refund-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};
