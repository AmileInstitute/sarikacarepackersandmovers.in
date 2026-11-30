import { areaZones, routes, services } from "./home";
import type { NavItem } from "./site";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: s.slug, note: s.text })),
  },
  {
    label: "Areas",
    href: "/areas-we-serve",
    children: areaZones.map((z) => ({
      label: z.label,
      href: "/areas-we-serve",
      note: z.areas.map(([name]) => name).slice(0, 5).join(", ") + "…",
    })),
  },
  { label: "Routes", href: "/intercity-transport" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export type SearchItem = { label: string; href: string; group: "Service" | "Area" | "Route" | "Page" };

export const searchIndex: SearchItem[] = [
  ...services.map((s) => ({ label: s.title, href: s.slug, group: "Service" as const })),
  ...areaZones.flatMap((z) =>
    z.areas.map(([name, href]) => ({ label: `Packers and movers in ${name}`, href, group: "Area" as const })),
  ),
  ...routes.map((r) => ({ label: `Mumbai to ${r.city}`, href: r.slug, group: "Route" as const })),
  { label: "All services", href: "/services", group: "Page" },
  { label: "All intercity routes", href: "/intercity-transport", group: "Page" },
  { label: "Areas we serve", href: "/areas-we-serve", group: "Page" },
  { label: "FAQ", href: "/faq", group: "Page" },
  { label: "About us", href: "/about-us", group: "Page" },
  { label: "Contact us", href: "/contact-us", group: "Page" },
  { label: "Office address & phone numbers", href: "/contact-us", group: "Page" },
  { label: "Privacy policy", href: "/privacy-policy", group: "Page" },
  { label: "Terms and conditions", href: "/terms-and-conditions", group: "Page" },
  { label: "Cancellation and refund policy", href: "/cancellation-refund-policy", group: "Page" },
];

export const footerNav = {
  services: services.map((s) => ({ label: s.title, href: s.slug })),
  areas: areaZones.flatMap((z) => z.areas.map(([label, href]) => ({ label, href }))).slice(0, 10),
  routes: routes.map((r) => ({ label: `Mumbai to ${r.city}`, href: r.slug })),
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
    { label: "All Areas", href: "/areas-we-serve" },
    { label: "Sitemap", href: "/sitemap" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cancellation & Refund", href: "/cancellation-refund-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};
