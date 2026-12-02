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
 *
 * To add a video:
 * 1. Compress it to H.264 MP4 with the moov atom at the front (ffmpeg:
 *    -c:v libx264 -crf 27 -preset slow -c:a aac -b:a 96k -movflags +faststart)
 *    and save it in public/videos/ with a descriptive file name.
 * 2. Save one good frame from it in this folder as video-<name>.webp (the
 *    poster; same size as the video), import it below and add an entry to
 *    `galleryVideos` (newest first). Bump `gallery.updated`.
 */
import type { StaticImageData } from "next/image";
import bikeWrapped from "./bike-wrapped-in-stretch-film.webp";
import closedTruckLoaded from "./closed-container-truck-loaded-household-goods.webp";
import cruiserPacked from "./cruiser-bike-packed-for-transport.webp";
import furnitureStaged from "./furniture-packed-corrugated-sheet-staged-for-loading.webp";
import fridgeWrapped from "./refrigerator-wrapped-blue-blanket-stretch-film.webp";
import royalEnfieldWrapped from "./royal-enfield-wrapped-corrugated-sheet-film.webp";
import posterFlatPacked from "./video-flat-packed-ready-to-load.webp";
import posterHoist from "./video-furniture-hoisted-by-rope.webp";
import posterLobby from "./video-packed-furniture-numbered-in-lobby.webp";
import woodenFurnitureIndoors from "./wooden-furniture-packed-corrugated-wrap-indoors.webp";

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

export type GalleryVideo = {
  id: string;
  /** Public path of the MP4 in public/videos/. */
  src: string;
  /** A frame from the video, same size as the video (gives the card its shape). */
  poster: StaticImageData;
  /** Length in whole seconds. */
  duration: number;
  /** Describes what the video shows, for search engines (VideoObject description). */
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  service?: { label: string; href: string };
  /** Date the video went up on the site, YYYY-MM-DD. */
  uploaded: string;
};

export const gallery = {
  slug: "/gallery",
  metaTitle: "Gallery: Packing & Moving Photos and Videos | Sarika Care",
  description:
    "Real photos and videos from Sarika Care jobs: loaded container trucks, packed furniture, appliances, a rope hoist and bikes wrapped to move. Call 80803 45301.",
  eyebrow: "Photos and videos from our jobs",
  h1: "Our Packing and Moving Gallery",
  intro:
    "Every photo and video here was shot on a Sarika Care job, at the customer's home, in the building lobby or at the loading point. No stock pictures, no staging. This is how your things leave with us.",
  /** Last real content change (new photos, new videos, new copy). */
  updated: "2026-12-02",
  videos: {
    eyebrow: "On video",
    title: "Filmed on the Job by Our Crew",
    intro: "Short clips our crew shot on the day of the move. Tap one to play it here, with sound.",
  },
  layers: {
    eyebrow: "What you are looking at",
    title: "Four Layers on Every Bike We Move",
    intro:
      "Every bike on this wall is packed the same way. Each layer has its own job, and the tyres stay bare so the bike can be wheeled up the ramp and strapped upright.",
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
    id: "closed-container-truck-loaded-household-goods",
    image: closedTruckLoaded,
    alt: "Inside a closed container truck packed for shifting: mattresses and wardrobe boards wrapped on the left, taped cartons and stacked chairs in the centre, and a wrapped scooter secured on the right",
    title: "Closed container truck loaded and braced",
    caption:
      "Wrapped bed boards and mattresses stand upright along the left wall, taped cartons and chairs sit low in the centre, and the blue quilted cover and wrapped scooter are strapped on the right before the doors lock.",
    category: "Loading",
    service: { label: "Home shifting", href: "/home-shifting-services" },
  },
  {
    id: "refrigerator-wrapped-blue-blanket-stretch-film",
    image: fridgeWrapped,
    alt: "Tall refrigerator inside a flat wrapped from top to bottom in a thick blue quilted moving blanket and sealed in clear stretch film",
    title: "Fridge in quilted blanket and stretch film",
    caption:
      "Appliances with painted doors get a thick blue quilted cover held tight with stretch film, protecting corners and door seals through stairways, lifts and truck loading.",
    category: "Packing",
    service: { label: "Packing service", href: "/packing-and-unpacking-services" },
  },
  {
    id: "royal-enfield-wrapped-corrugated-sheet-film",
    image: royalEnfieldWrapped,
    alt: "Cruiser motorcycle with spoked wheels packed in a building parking bay, tank, seat and headlamp wrapped in corrugated sheet, stretch film and yellow tape",
    title: "Bullet wrapped in corrugated sheet and film",
    caption:
      "Fuel tank, side boxes, mudguard and headlamp padded in corrugated cardboard and wrapped tight with stretch film and yellow tape. Tyres stay clear so the bike rolls cleanly onto the carrier.",
    category: "Bike transport",
    service: { label: "Bike transport", href: "/bike-transport-services" },
  },
  {
    id: "furniture-packed-corrugated-sheet-staged-for-loading",
    image: furnitureStaged,
    alt: "Tall wardrobe panels, tufted headboard, chairs and household furniture wrapped in corrugated cardboard sheet, red strapping cord and stretch film staged outside a building for loading",
    title: "Household furniture staged outside for loading",
    caption:
      "Cupboard panels, bed frames and chairs wrapped indoors in corrugated sheet, bound with strapping cord and clear film, then lined up outside the building ready to go onto the truck.",
    category: "Home shifting",
    service: { label: "Home shifting", href: "/home-shifting-services" },
  },
  {
    id: "wooden-furniture-packed-corrugated-wrap-indoors",
    image: woodenFurnitureIndoors,
    alt: "Living room furniture, tables, cabinets and long wooden panels wrapped tightly in corrugated cardboard sheets and clear stretch film inside a flat before loading",
    title: "Furniture wrapped indoors before carrying down",
    caption:
      "Every table, cabinet and flat panel is wrapped room by room in thick corrugated sheet and stretch film before it leaves the flat, so corners do not chip against doorframes or lift walls.",
    category: "Packing",
    service: { label: "Packing service", href: "/packing-and-unpacking-services" },
  },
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

export const galleryVideos: GalleryVideo[] = [
  {
    id: "packed-furniture-numbered-in-lobby",
    src: "/videos/packed-furniture-numbered-in-lobby.mp4",
    poster: posterLobby,
    duration: 24,
    alt: "Crew member walks past furniture wrapped in white foam sheet and stretch film in a residential building lobby, each piece labelled by hand with its name and number",
    title: "Packed furniture lined up in the lobby",
    caption:
      "A household brought down to the building lobby before loading. Every piece is in foam sheet and stretch film, and the label on the wrap says what it is (sofa, mandir), the job code and its own number, so each piece can be counted on and off the truck.",
    category: "Home shifting",
    service: { label: "Home shifting", href: "/home-shifting-services" },
    uploaded: "2026-12-01",
  },
  {
    id: "flat-packed-ready-to-load",
    src: "/videos/flat-packed-ready-to-load.mp4",
    poster: posterFlatPacked,
    duration: 93,
    alt: "Inside a flat, furniture wrapped in red and blue sheet and stretch film, soft items in blue quilted covers, bags and taped cartons stacked by the wall",
    title: "A whole flat, packed and waiting for the truck",
    caption:
      "A walk through a flat just before loading. Wardrobe panels and appliances in coloured sheet and stretch film, soft items in quilted covers, cartons taped and stacked against the wall.",
    category: "Packing",
    service: { label: "Packing service", href: "/packing-and-unpacking-services" },
    uploaded: "2026-12-01",
  },
  {
    id: "furniture-hoisted-by-rope",
    src: "/videos/furniture-hoisted-by-rope.mp4",
    poster: posterHoist,
    duration: 30,
    alt: "A large padded piece of furniture tied with rope being pulled up the outside of a five-storey building, with crew on the roof and balconies guiding it",
    title: "Hoisted by rope to an upper floor",
    caption:
      "When a piece will not go up the stairs or fit in the lift, it goes up the outside. It is padded and tied, pulled from the roof, and guided past each balcony by crew on the floors below. We only do this with the building's permission.",
    category: "Loading",
    service: { label: "Home shifting", href: "/home-shifting-services" },
    uploaded: "2026-12-01",
  },
];

/** "1:33" */
export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** "PT1M33S" (schema.org / ISO 8601) */
export const isoDuration = (s: number) => `PT${s >= 60 ? `${Math.floor(s / 60)}M` : ""}${s % 60}S`;

/** Categories that actually have photos, in the order they first appear. */
export const galleryCategories = [...new Set(galleryPhotos.map((p) => p.category))];
