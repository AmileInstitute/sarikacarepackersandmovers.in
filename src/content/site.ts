/**
 * Brand + contact details used across the site. Every page, the header, the
 * footer and the JSON-LD read from here, so change a detail once in this file.
 *
 * Source: Sarika Care letterhead + Google Maps pin (shared 2026-11-29), and the
 * client's WhatsApp brief (2026-11-30): available 24 hours, 15 years' experience.
 * Still to confirm with Sarika Care: email, social profiles
 * (see MEMORY.md → "Open questions").
 */
const phones = [
  { label: "Office & WhatsApp", display: "+91 80803 45301", short: "80803 45301", href: "tel:+918080345301" },
  { label: "Alternate number", display: "+91 98333 04133", short: "98333 04133", href: "tel:+919833304133" },
] as const;

export const site = {
  name: "Sarika Care Packers & Movers",
  legalName: "Sarika Care Packers and Movers",
  shortName: "Sarika Care",
  url: "https://sarikacarepackersandmovers.in",
  tagline: "Packers and movers in Mumbai, Navi Mumbai & Thane",

  phones,
  /** Primary number (also the office telephone on the letterhead). */
  phone: phones[0].display,
  phoneHref: phones[0].href,
  /** Assumed to be the primary number until Sarika Care confirms otherwise. */
  whatsapp: "918080345301",

  address: {
    unit: "Shop No. 4, Ground Floor",
    building: "Atlaantis Aura",
    street: "Plot No. 11, Sector 17, Roadpali",
    locality: "Kalamboli",
    city: "Navi Mumbai",
    region: "Maharashtra",
    postalCode: "410218",
    country: "IN",
    /** One-line versions for tight spaces. */
    short: "Roadpali, Kalamboli, Navi Mumbai",
    /** Shown on Google Maps right beside the building. */
    landmark: "Near Navi Mumbai Police Headquarters, Roadpali",
    full: "Shop No. 4, Ground Floor, Atlaantis Aura, Plot No. 11, Sector 17, Roadpali, Kalamboli, Navi Mumbai, Maharashtra 410218",
    lines: [
      "Shop No. 4, Ground Floor, Atlaantis Aura",
      "Plot No. 11, Sector 17, Roadpali",
      "Kalamboli, Navi Mumbai, Maharashtra 410218",
    ],
  },
  map: {
    /** Pin shared by Sarika Care. */
    link: "https://maps.app.goo.gl/Yrz3KJGLoQ7WZfAR7",
    /** Keyless Google Maps embed, using the building name as Google lists it. */
    embed:
      "https://www.google.com/maps?q=Atlantis+Aura,+Plot+11,+Sector+17,+Kalamboli,+Panvel,+Maharashtra+410218&z=17&output=embed",
  },

  /** Confirmed by Sarika Care (2026-11-30): calls and WhatsApp answered round the clock. */
  hours: "Available 24 hours, 7 days a week",
  /** Confirmed by Sarika Care (2026-11-30). */
  experienceYears: 15,

  /**
   * Social profiles. Left empty until Sarika Care shares its real profile URLs
   * (MEMORY.md §7): an icon only shows for a profile that has a URL, so the site
   * never links to a bare instagram.com / facebook.com home page.
   */
  socials: {} as Partial<Record<"instagram" | "facebook" | "x" | "youtube", string>>,
} as const;

export const whatsappLink = (text = "Hi Sarika Care, I need a moving quote.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
};
