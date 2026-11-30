import { site } from "./site";

/** Stable @id for the business node, so every page can point at the same entity. */
export const businessId = `${site.url}/#business`;
export const websiteId = `${site.url}/#website`;

export const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${site.address.unit}, ${site.address.building}, ${site.address.street}`,
  addressLocality: `${site.address.locality}, ${site.address.city}`,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
} as const;

/** The MovingCompany node, without page-specific extras like areaServed. */
export const businessNode = {
  "@type": "MovingCompany",
  "@id": businessId,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/logo.png`,
  image: `${site.url}/brand/logo.png`,
  telephone: site.phones.map((p) => p.display),
  address: postalAddress,
  hasMap: site.map.link,
  // Calls and WhatsApp answered round the clock (confirmed 2026-11-30).
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  contactPoint: site.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.display,
    contactType: "customer service",
    areaServed: "IN",
  })),
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": websiteId,
  url: site.url,
  name: site.name,
  publisher: { "@id": businessId },
};

/** BreadcrumbList for an inner page: Home → … → current. */
export const breadcrumbNode = (trail: { name: string; href: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", href: "/" }, ...trail].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${site.url}${c.href === "/" ? "" : c.href}`,
  })),
});

export const faqNode = (items: readonly { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
