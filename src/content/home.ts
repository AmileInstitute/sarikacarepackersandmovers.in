/**
 * Home page content.
 *
 * Copy is written fresh in the Sarika Care voice. Structure follows the benchmark
 * home page (see MEMORY.md, row #1); wording will be refined in the content pass.
 * TODO(before launch): stats and price bands are PLACEHOLDERS — confirm with Sarika Care.
 */

import { site } from "./site";

/** Unsplash placeholder photo (free licence) until real photos are available. */
export const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: photo("1651928977880-ffb2d963b6b4", 2600),
  cta: photo("1791216514244-be97cefe9fa9", 2400),
  quote: photo("1698917414969-feade59e3343", 2000),
  areas: photo("1569758267239-d08deb78bb1a", 1600),
};

/* ───────────────────────── Hero ───────────────────────── */

export const hero = {
  word: "SARIKA",
  tag: "care",
  /**
   * H1 = primary keyword ("packers and movers in mumbai", MEMORY.md row #1) plus the
   * two biggest secondary areas. Two parts so it sets as two balanced lines.
   */
  h1: ["Packers and Movers in Mumbai,", "Navi Mumbai & Thane"],
  intro:
    `For ${site.experienceYears} years, Sarika Care has handled home shifting, office relocation, and car and bike transport from our office in Roadpali, Kalamboli. One careful crew packs, loads, moves and delivers to your door, and you can reach us 24 hours a day.`,
  promises: [
    `${site.experienceYears} years of moving experience`,
    "Available 24 hours, 7 days",
    "Written quote before you book",
    "Packing material included",
  ],
};

/* ───────────────────────── Why us ───────────────────────── */

export const why = {
  eyebrow: "Why Sarika Care",
  title: "Why Families Across Mumbai Trust Sarika Care With Their Move",
  intro:
    "From a 1 RK in Dombivli to a 3 BHK in Kharghar, we handle every home as if it were our own: careful packing, an honest written quote, and a crew that stays with your goods until the last box is inside.",
  features: [
    {
      icon: "package",
      title: "Care-First Packing",
      image: photo("1758351507026-71ad3645cb43", 480),
      alt: "A packed carton sealed with red fragile tape",
      text: "Bubble wrap for glassware, blankets for furniture, and labelled cartons packed room by room.",
    },
    {
      icon: "truck",
      title: "One Crew, Door to Door",
      image: photo("1769477145932-edd5a9d7567c", 480),
      alt: "A mover unloading cartons from a truck onto a trolley",
      text: "The team that packs your home also loads, drives and unloads it. Nothing changes hands on the way.",
    },
    {
      icon: "headset",
      title: "Here 24 Hours a Day",
      image: photo("1766066014237-00645c74e9c6", 480),
      alt: "A support team member on a headset answering a call",
      text: "Call or WhatsApp at any hour, day or night, for a quote, a date change or an update while your goods are on the road.",
    },
  ],
  stats: [
    { icon: "calendar", value: site.experienceYears, suffix: " yrs", label: "Of moving experience" },
    { icon: "map", value: 25, suffix: "+", label: "Localities across Mumbai, Navi Mumbai & Thane" },
    { icon: "headset", value: 24, suffix: "/7", label: "On call, day or night" },
  ],
};

/* ───────────────────────── Routes ───────────────────────── */

export type RouteCard = {
  city: string;
  slug: string;
  state: string;
  via: string;
  km: string;
  transit: string;
  image: string;
};

export const routes: RouteCard[] = [
  { city: "Pune", slug: "/packers-and-movers-mumbai-to-pune", state: "Maharashtra", via: "Expressway", km: "≈150 km", transit: "1 day", image: photo("1705955463252-e3f670e4041b", 900) },
  { city: "Nashik", slug: "/packers-and-movers-mumbai-to-nashik", state: "Maharashtra", via: "Kasara Ghat", km: "≈170 km", transit: "1 day", image: photo("1665888002987-eb5a29ee775c", 900) },
  { city: "Alibaug", slug: "/packers-and-movers-mumbai-to-alibaug", state: "Raigad, Maharashtra", via: "via Pen", km: "≈95 km", transit: "Same day", image: photo("1610535791915-4d14316afc43", 900) },
  { city: "Goa", slug: "/packers-and-movers-mumbai-to-goa", state: "Goa", via: "Konkan NH66", km: "≈590 km", transit: "2–3 days", image: photo("1512343879784-a960bf40e7f2", 900) },
  { city: "Hyderabad", slug: "/packers-and-movers-mumbai-to-hyderabad", state: "Telangana", via: "via Solapur", km: "≈710 km", transit: "2–3 days", image: photo("1696941515998-d83f24967aca", 900) },
  { city: "Bangalore", slug: "/packers-and-movers-mumbai-to-bangalore", state: "Karnataka", via: "NH48", km: "≈985 km", transit: "3–4 days", image: photo("1596176530529-78163a4f7af2", 900) },
  { city: "Chennai", slug: "/packers-and-movers-mumbai-to-chennai", state: "Tamil Nadu", via: "via Bangalore", km: "≈1,335 km", transit: "4–5 days", image: photo("1582510003544-4d00b7f74220", 900) },
  { city: "Lucknow", slug: "/packers-and-movers-mumbai-to-lucknow", state: "Uttar Pradesh", via: "via Indore", km: "≈1,400 km", transit: "4–6 days", image: photo("1688287580970-70fe8e0f4bef", 900) },
];

/* ───────────────────────── Services ───────────────────────── */

export type Service = {
  title: string;
  slug: string;
  icon: string;
  text: string;
  image?: string;
  /** One of the four services the client lists as "Our best service" (WhatsApp brief, 2026-11-30). */
  best?: boolean;
};

/**
 * Order matters: the home bento shows the first two image services as the tall
 * cards, the next four as the photo row, and the rest as compact rows. The client's
 * four "best" services come first, titled exactly as the client wrote them.
 */
export const services: Service[] = [
  { title: "Domestic Relocation", slug: "/home-shifting-services", icon: "house", best: true, text: "Home shifting for 1 RK to 3 BHK, within Mumbai or to another city: packed, loaded, moved and delivered to your door by one team.", image: photo("1714647211902-bb711d643a17", 1000) },
  { title: "International Relocation", slug: "/international-relocation-services", icon: "globe", best: true, text: "Moving abroad? Your household goods packed to export standard and the shipment arranged from your door.", image: photo("1578575437130-527eed3abbec", 1000) },
  { title: "Car Transport", slug: "/car-transport-services", icon: "car", best: true, text: "Open carrier or closed container, with condition checks at pickup and delivery.", image: photo("1761917904658-2a9ecb84a169", 900) },
  { title: "Bike Transport", slug: "/bike-transport-services", icon: "bike", best: true, text: "Bikes and scooters wrapped, stood upright and strapped down on their own.", image: photo("1650206748193-a7a970c833da", 900) },
  { title: "Office Relocation", slug: "/office-relocation-services", icon: "building", text: "Offices and shops moved around your working hours, with desk-labelled cartons.", image: photo("1577412647305-991150c7d163", 900) },
  { title: "Packing & Unpacking", slug: "/packing-and-unpacking-services", icon: "packageOpen", text: "The right material for every item, and unpacking at the new place if you want it.", image: photo("1617909517054-64d4958be1c9", 900) },
  { title: "Warehouse & Storage", slug: "/warehouse-and-storage", icon: "warehouse", text: "Safe storage for household goods while the new home gets ready.", image: photo("1587293852726-70cdb56c2866", 900) },
  { title: "Tempo & Truck Hire", slug: "/tempo-service-in-mumbai", icon: "truck", text: "Mini tempo to 32 ft container, with a driver, by the trip." },
  { title: "Part Load Transport", slug: "/part-load-transport", icon: "boxes", text: "Share a truck for a few items and pay only for your space." },
  { title: "Full Truck Load", slug: "/full-truck-load-transport", icon: "container", text: "A whole truck for your goods, straight to the destination." },
];

/* ───────────────────────── Steps ───────────────────────── */

export const steps = [
  { icon: "clipboard", title: "Share What You're Moving", text: "Send your item list or room photos, or walk us through the home on a video call." },
  { icon: "fileCheck", title: "Get a Written Quote", text: "A clear price in writing, with packing, labour, transport and every extra named." },
  { icon: "house", title: "We Pack, Move & Settle You In", text: "Our crew packs room by room, moves your goods and unloads them in the right rooms." },
];

/* ───────────────────────── Areas ───────────────────────── */

export const areaZones = [
  {
    id: "mumbai",
    label: "Mumbai",
    text: "Western, Central and Harbour suburbs and South Mumbai, with every move planned around society shifting hours and truck entry timings.",
    areas: [
      ["Andheri", "/packers-and-movers-in-andheri"],
      ["Bandra", "/packers-and-movers-in-bandra"],
      ["Khar Road", "/packers-and-movers-in-khar-road"],
      ["Santacruz", "/packers-and-movers-in-santacruz"],
      ["Vile Parle", "/packers-and-movers-in-vile-parle"],
      ["Jogeshwari", "/packers-and-movers-in-jogeshwari"],
      ["Goregaon", "/packers-and-movers-in-goregaon"],
      ["Malad", "/packers-and-movers-in-malad"],
      ["Kandivali", "/packers-and-movers-in-kandivali"],
      ["Borivali", "/packers-and-movers-in-borivali"],
      ["Kurla", "/packers-and-movers-in-kurla"],
      ["Vidyavihar", "/packers-and-movers-in-vidyavihar"],
      ["Ghatkopar", "/packers-and-movers-in-ghatkopar"],
      ["Vikhroli", "/packers-and-movers-in-vikhroli"],
      ["Kanjurmarg", "/packers-and-movers-in-kanjurmarg"],
      ["Bhandup", "/packers-and-movers-in-bhandup"],
      ["Nahur", "/packers-and-movers-in-nahur"],
      ["Mulund", "/packers-and-movers-in-mulund"],
      ["Sion", "/packers-and-movers-in-sion"],
      ["GTB Nagar", "/packers-and-movers-in-gtb-nagar"],
      ["Kings Circle", "/packers-and-movers-in-kings-circle"],
      ["Cotton Green", "/packers-and-movers-in-cotton-green"],
      ["Currey Road", "/packers-and-movers-in-currey-road"],
      ["Chembur", "/packers-and-movers-in-chembur"],
      ["Govandi", "/packers-and-movers-in-govandi"],
      ["Mankhurd", "/packers-and-movers-in-mankhurd"],
      ["Wadala", "/packers-and-movers-in-wadala"],
      ["Byculla", "/packers-and-movers-in-byculla"],
      ["Chinchpokli", "/packers-and-movers-in-chinchpokli"],
      ["Sandhurst Road", "/packers-and-movers-in-sandhurst-road"],
      ["Masjid Bunder", "/packers-and-movers-in-masjid-bunder"],
      ["CSMT", "/packers-and-movers-in-csmt"],
      ["Churchgate", "/packers-and-movers-in-churchgate"],
      ["Marine Lines", "/packers-and-movers-in-marine-lines"],
      ["Charni Road", "/packers-and-movers-in-charni-road"],
      ["Grant Road", "/packers-and-movers-in-grant-road"],
      ["Mumbai Central", "/packers-and-movers-in-mumbai-central"],
      ["Lower Parel", "/packers-and-movers-in-lower-parel"],
      ["Prabhadevi", "/packers-and-movers-in-prabhadevi"],
      ["Dadar", "/packers-and-movers-in-dadar"],
      ["Matunga", "/packers-and-movers-in-matunga"],
      ["Mahim", "/packers-and-movers-in-mahim"],
    ],
  },
  {
    id: "navi-mumbai",
    label: "Navi Mumbai",
    text: "Our home zone: the office is in Roadpali, Kalamboli. From Airoli down to Panvel and Ulwe, wider sector roads and goods lifts in newer towers usually make loading quicker here.",
    areas: [
      ["Kalamboli", "/packers-and-movers-in-kalamboli"],
      ["Airoli", "/packers-and-movers-in-airoli"],
      ["Ghansoli", "/packers-and-movers-in-ghansoli"],
      ["Kopar Khairane", "/packers-and-movers-in-kopar-khairane"],
      ["Vashi", "/packers-and-movers-in-vashi"],
      ["Jui Nagar", "/packers-and-movers-in-juinagar"],
      ["Nerul", "/packers-and-movers-in-nerul"],
      ["Seawoods", "/packers-and-movers-in-seawoods"],
      ["CBD Belapur", "/packers-and-movers-in-belapur"],
      ["Kharghar", "/packers-and-movers-in-kharghar"],
      ["Mansarovar", "/packers-and-movers-in-mansarovar"],
      ["Kamothe", "/packers-and-movers-in-kamothe"],
      ["Khandeshwar", "/packers-and-movers-in-khandeshwar"],
      ["Panvel", "/packers-and-movers-in-panvel"],
      ["Ulwe", "/packers-and-movers-in-ulwe"],
    ],
  },
  {
    id: "thane-kalyan",
    label: "Thane & Kalyan",
    text: "Thane, Kalyan, Dombivli and Badlapur, where short drives make last-minute bookings easier to fit in.",
    areas: [
      ["Thane", "/packers-and-movers-in-thane"],
      ["Kalyan", "/packers-and-movers-in-kalyan"],
      ["Kalyan West", "/packers-and-movers-in-kalyan-west"],
      ["Kalyan East", "/packers-and-movers-in-kalyan-east"],
      ["Dombivli", "/packers-and-movers-in-dombivli"],
      ["Badlapur", "/packers-and-movers-in-badlapur"],
      ["Karjat", "/packers-and-movers-in-karjat"],
      ["Khopoli", "/packers-and-movers-in-khopoli"],
    ],
  },
] as const;

/* ───────────────────────── Pricing (PLACEHOLDER bands) ───────────────────────── */

export const pricing = {
  homes: {
    label: "Home shifting",
    caption: "Indicative home shifting charges (2026)",
    columns: ["Home size", "Local, same area", "Across Mumbai region", "To Pune / Nashik"],
    rows: [
      ["1 RK", "₹4,000 – ₹7,000", "₹6,000 – ₹10,000", "₹10,000 – ₹16,000"],
      ["1 BHK", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000", "₹14,000 – ₹22,000"],
      ["2 BHK", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000", "₹18,000 – ₹30,000"],
      ["3 BHK", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000", "₹25,000 – ₹40,000"],
    ],
    note: "Includes packing material, labour and transport. GST, society charges, tolls and optional transit insurance are extra.",
  },
  vehicles: {
    label: "Vehicle hire",
    caption: "Indicative vehicle hire per trip (2026)",
    columns: ["Vehicle", "Within Mumbai", "Thane / Kalyan ↔ Mumbai", "To Pune / Nashik"],
    rows: [
      ["Mini tempo", "₹1,200 – ₹2,500", "₹2,000 – ₹3,500", "₹5,000 – ₹7,500"],
      ["Pickup", "₹1,800 – ₹3,000", "₹2,800 – ₹4,500", "₹6,500 – ₹9,000"],
      ["14 ft truck", "₹3,500 – ₹6,000", "₹5,000 – ₹8,000", "₹10,000 – ₹14,000"],
      ["19–20 ft truck", "₹6,000 – ₹9,000", "₹8,000 – ₹12,000", "₹14,000 – ₹19,000"],
      ["32 ft container", "₹10,000 – ₹15,000", "₹12,000 – ₹18,000", "₹20,000 – ₹28,000"],
    ],
    note: "Covers the vehicle, driver and fuel. Tolls, labour, GST and optional transit insurance are extra.",
  },
  factors: [
    "How much you're moving, and the vehicle it needs",
    "Distance between the two addresses, and tolls",
    "Floors, lifts and how close the truck can park",
    "Your moving date, and extras like crating or storage",
  ],
};

/* ───────────────────────── FAQ ───────────────────────── */

export const faqs = [
  {
    q: "Can I call Sarika Care at night or on a Sunday?",
    a: `Yes. We're available 24 hours a day, 7 days a week. Call or WhatsApp ${site.phones[0].short} at any hour for a quote, a booking or an update on goods already on the road.`,
  },
  {
    q: "How long has Sarika Care been moving homes?",
    a: `${site.experienceYears} years. In that time our crews have packed and moved homes, offices, cars and bikes across Navi Mumbai, Mumbai and Thane, and driven household goods to cities across India.`,
  },
  {
    q: "How much do packers and movers charge in Mumbai?",
    a: "A local move in the same area usually costs ₹4,000–₹7,000 for a 1 RK, ₹6,000–₹10,000 for a 1 BHK, ₹9,000–₹15,000 for a 2 BHK and ₹14,000–₹22,000 for a 3 BHK. Moves across the region cost a little more. These ranges include packing material, labour and transport, and we confirm your exact price in writing before you book.",
  },
  {
    q: "Do you shift homes in Navi Mumbai and Thane too?",
    a: "Yes. Navi Mumbai is our home zone, since our office is in Roadpali, Kalamboli. We work across Kalamboli, Airoli, Ghansoli, Kopar Khairane, Nerul, CBD Belapur, Kharghar, Kamothe, Panvel and Ulwe, as well as Thane, Kalyan, Dombivli and Badlapur, both for moves inside the region and moves to other cities.",
  },
  {
    q: "Where is the Sarika Care office?",
    a: `Our office is at ${site.address.full}. You can walk in to talk through your move, or call us on ${site.phones[0].short} or ${site.phones[1].short}.`,
  },
  {
    q: "Is packing material included in the price?",
    a: "Yes. Our crew brings cartons, bubble wrap, stretch film and blankets, packs room by room and labels every carton. Fragile items are packed on their own. Wooden crating is quoted separately if you need it.",
  },
  {
    q: "How do I get a quote?",
    a: "Send your item list or photos of each room on WhatsApp, or show us the home on a video call. Share both addresses, the floors and whether there's a lift. You'll get a written quote before you book anything.",
  },
  {
    q: "How early should I book my move?",
    a: "Three or four days ahead is comfortable for most house moves, and about a week ahead at month end. We also take short-notice moves when a crew and vehicle are free.",
  },
  {
    q: "Will you dismantle and refit beds and wardrobes?",
    a: "Yes, for standard beds and wardrobes. Mention it when you book and it goes into the quote. Electrical and plumbing work, like the AC, geyser or gas connection, needs your own technician.",
  },
  {
    q: "Are my goods insured during the move?",
    a: "Goods-in-transit insurance is available on request. A lorry receipt and an item list travel with every move. Please keep cash, jewellery, documents and medicines with you.",
  },
  {
    q: "Can you move my car or bike with the household?",
    a: "Yes. Cars travel on a car carrier or in a closed container, and bikes are loaded upright and strapped down. Keep a copy of the RC, insurance and an ID proof ready for the paperwork.",
  },
];

/* ───────────────────────── Moving guide ───────────────────────── */

export const guide = {
  title: "How to Choose Packers and Movers in Mumbai",
  intro:
    "Quotes for the same home can be miles apart. These three checklists help you compare movers fairly and get your home ready for the big day.",
  cards: [
    {
      title: "What a good quote shows",
      items: [
        "The item list the price is based on",
        "Whether packing and labour are included",
        "Vehicle size, floors and lifts at both ends",
        "Every extra by name: GST, tolls, society fees",
        "The moving date and loading time",
      ],
    },
    {
      title: "How to check a mover",
      items: [
        "An office address you can visit, not just a number",
        "The quote in writing before you pay anything",
        "Caution with very low quotes or big advances",
        "A lorry receipt and item list before the truck leaves",
        "Transit insurance for high-value items",
      ],
    },
    {
      title: "Getting ready for moving day",
      items: [
        "Keep cash, jewellery and documents with you",
        "Empty the fridge and washing machine the night before",
        "Book your own technician for AC and gas",
        "Tell your society and book the goods lift",
        "Flag heavy or fragile items when you book",
      ],
    },
  ],
};
