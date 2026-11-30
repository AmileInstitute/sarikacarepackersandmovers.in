/**
 * Gallery: real photos from Sarika Care jobs (never stock photos).
 *
 * To add a photo:
 * 1. Save it in this folder as .webp (or .jpg/.png) with a descriptive file name.
 * 2. Import it below and add an entry to `galleryPhotos` (newest first).
 * 3. Bump `gallery.updated` in this file. pages.ts, the sitemap (image entries)
 *    and llms-full.txt pick the new photo up from here.
 *
 * Width, height and the blur placeholder come from the static import, so the
 * wall lays out without any layout shift whatever the photo's shape.
 */
import type { StaticImageData } from "next/image";
import bikeWrapped from "./bike-wrapped-in-stretch-film.webp";
import cruiserPacked from "./cruiser-bike-packed-for-transport.webp";

export type GalleryCategory = "Bike transport" | "Car transport" | "Home shifting" | "Office relocation" | "Packing" | "Loading";

export type GalleryPhoto = {
  id: string;
  image: StaticImageData;
  /** Describes what is in the photo, for screen readers and image search. */
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  /** Service page this photo belongs to (linked from the lightbox). */
  service?: { label: string; href: string };
};

export const gallery = {
  slug: "/gallery",
  metaTitle: "Gallery: Real Packing & Moving Photos | Sarika Care",
  description:
    "Photos from real Sarika Care jobs: bikes wrapped in foam, corrugated sheet and stretch film, ready for transport. No stock images. Call 80803 45301.",
  eyebrow: "Photos from our jobs",
  h1: "Our Packing and Moving Gallery",
  intro:
    "Every photo here was taken on a Sarika Care job, at the customer's gate or the loading point. No stock pictures, no staging. This is how your things leave with us.",
  /** Last real content change (new photos, new copy). */
  updated: "2026-11-30",
  layers: {
    eyebrow: "What you are looking at",
    title: "Four Layers on Every Bike We Move",
    intro:
      "Both bikes on this wall were packed the same way. Each layer has its own job, and the tyres stay bare so the bike can be wheeled up the ramp and strapped upright.",
    steps: [
      {
        title: "Foam on the weak spots",
        text: "Headlamp, indicators, fork and meter console get white foam sheet first. These are the parts that crack, not the frame.",
      },
      {
        title: "Corrugated sheet on the body",
        text: "Brown corrugated sheet goes round the tank, seat and side panels, so a strap or the truck wall never meets the paint.",
      },
      {
        title: "Stretch film over all of it",
        text: "Several turns of clear film lock the padding in place and keep out dust and rain on the road.",
      },
      {
        title: "Handlebar ends capped",
        text: "Bar ends and levers are wrapped on their own, so they cannot scrape the bike parked beside it in the truck.",
      },
    ],
  },
} as const;

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "bike-wrapped-in-stretch-film",
    image: bikeWrapped,
    alt: "Motorcycle on a footpath, fully wrapped in corrugated sheet and clear stretch film with red printed tape, tyres left uncovered",
    title: "Bike wrapped head to tail",
    caption:
      "Tank, seat and side panels under corrugated sheet, the whole body sealed in stretch film and the handlebar ends capped. Ready to be wheeled onto the truck.",
    category: "Bike transport",
    service: { label: "Bike transport", href: "/bike-transport-services" },
  },
  {
    id: "cruiser-bike-packed-for-transport",
    image: cruiserPacked,
    alt: "Cruiser motorcycle wrapped in corrugated sheet and stretch film, with white foam padding on the front fork, headlamp and mudguard",
    title: "Cruiser packed at the pickup point",
    caption:
      "Body in corrugated sheet and film, white foam on the fork, headlamp and front mudguard. Wheels stay free so the bike rolls up the ramp without being lifted.",
    category: "Bike transport",
    service: { label: "Bike transport", href: "/bike-transport-services" },
  },
];

/** Categories that actually have photos, in the order they first appear. */
export const galleryCategories = [...new Set(galleryPhotos.map((p) => p.category))];
