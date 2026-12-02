import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-gtb-nagar (MEMORY.md §5.3B row B21). Short-format
 * page (~700 main words). Angle: very short moves inside the same colony,
 * building or compound (redevelopment swaps, floor changes, next-door
 * buildings): crew by the hour with trolleys, no truck needed.
 */
export const gtbNagar: AreaPageContent = {
  slug: "/packers-and-movers-in-gtb-nagar",
  name: "Packers and Movers in GTB Nagar",
  metaTitle: "Packers and Movers in GTB Nagar, Same-Colony Moves | Sarika Care",
  description: `Packers and movers in GTB Nagar for moves within the same colony or building: packing crew and trolleys by the hour, no truck needed. Call ${site.phones[0].short}.`,
  eyebrow: "Harbour line · GTB Nagar · Sion Koliwada",
  h1: "Packers and Movers in GTB Nagar for Moves Across the Same Colony",
  intro:
    "In GTB Nagar, a move is often only a few hundred metres: from an old building into the new tower next door after redevelopment, from the third floor to the ninth, or across the colony road. Paying for a truck that drives two minutes makes little sense. Sarika Care sends a packing crew with trolleys and charges for the hours worked.",
  primaryKeyword: "packers and movers in gtb nagar",
  secondaryKeywords: [
    "packers and movers guru tegh bahadur nagar",
    "movers and packers sion koliwada",
    "shifting within same building mumbai",
    "local shifting gtb nagar",
    "house shifting in gtb nagar",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1769477145932-edd5a9d7567c", 1200),
    alt: "A mover wheeling cartons on a trolley for a short move",
  },
  glance: [
    { label: "Covers", value: "GTB Nagar, Sion Koliwada, Punjabi Colony, Antop Hill edge" },
    { label: "From our office", value: "≈ 24 km, 45 – 80 min" },
    { label: "Short moves", value: "Crew and trolleys, by the hour" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care handles short moves inside GTB Nagar, within the same building or compound, with a packing crew and trolleys instead of a truck. These are charged by crew hours and material, and a 2 BHK usually costs **₹5,000 to ₹9,000**. Moves to another area use a truck at normal rates.",
  place: {
    name: "GTB Nagar",
    alternateNames: ["Guru Tegh Bahadur Nagar", "GTB Nagar Station", "Sion Koliwada"],
    localities: ["Sion Koliwada", "Punjabi Colony", "Antop Hill edge", "Pratiksha Nagar edge", "Sardar Nagar"],
    postalCodes: ["400037"],
    geo: { lat: 19.0381, lng: 72.8645 },
  },

  sections: [
    {
      id: "no-truck",
      title: "When You Do Not Need a Truck",
      toc: "No truck",
      tone: "panel",
      body: [
        "If the new home is inside the same compound, or a short walk away on a road with no traffic crossing, a crew with trolleys is quicker and cheaper. Loading and unloading a truck takes time that a trolley does not. The crew still packs everything properly, because a carton can fall off a trolley as easily as a truck.",
      ],
      table: {
        caption: "Short moves compared (indicative, 2026)",
        columns: ["Move", "How", "1 BHK", "2 BHK"],
        rows: [
          ["Same building, another floor", "Crew, trolleys and lift", "₹3,500 – ₹6,000", "₹5,000 – ₹8,000"],
          ["Next building in the compound", "Crew and trolleys", "₹4,000 – ₹6,500", "₹5,500 – ₹9,000"],
          ["Across GTB Nagar or to Sion", "Tempo", "₹5,000 – ₹8,500", "₹8,000 – ₹13,000"],
        ],
        note: "Includes packing and material. GST and any building charges are separate.",
      },
      after: [
        "A trolley move works best when the path is smooth and covered. If it has rained, or the route crosses a busy road or a long stretch of broken paving, a tempo is safer even for a short distance. We walk the route during the survey and tell you which one fits, so you do not pay for a truck you do not need.",
      ],
    },
    {
      id: "redevelopment",
      title: "Moving Back Into a Redeveloped Building",
      toc: "Redevelopment",
      body: [
        "Many GTB Nagar buildings are being rebuilt, and families who lived in transit flats nearby are now moving back into the new towers. The new tower usually has a service lift, but the society gives each family a fixed slot on handover week, when dozens of families move in at once. Book your slot with the society first, then call us, and we fit the crew to it.",
      ],
    },
    {
      id: "nearby",
      title: "GTB Nagar, Sion Koliwada and Nearby",
      toc: "Nearby",
      body: [
        "The colony roads are wide, but the old buildings have narrow stairs and few lifts. Neighbours can read about [Sion shifting arranged at short notice](/packers-and-movers-in-sion) and [Kings Circle moves for homes with a small business](/packers-and-movers-in-kings-circle).",
      ],
    },
  ],

  faqTitle: "GTB Nagar Shifting Questions, Answered",
  faqs: [
    {
      q: "Do I need a truck to move within the same building?",
      a: "No. For a move to another floor or the next building in the compound, a crew with trolleys and the lift is enough. It is quicker because there is no truck loading, and cheaper because you pay for crew hours and material, not a vehicle.",
    },
    {
      q: "How much does a short move in GTB Nagar cost?",
      a: "Within the same building, a 1 BHK usually costs ₹3,500 to ₹6,000 and a 2 BHK ₹5,000 to ₹8,000, packing included. To the next building in the compound, a little more. A move across the area to Sion uses a tempo and costs more.",
    },
    {
      q: "Do you still pack everything for a short move?",
      a: "Yes. Fragile items are packed in cartons with bubble wrap even for a move of fifty metres, because things break on trolleys and in lifts too. Clothes and linen can go in your own bags to save cartons and time.",
    },
    {
      q: "Can you move us back into a redeveloped tower?",
      a: "Yes. Book your move-in slot with the society first, as many families move in during the same handover week. We send a crew sized to finish within your slot, protect the new lift, and set up the furniture in the new flat.",
    },
    {
      q: "How long does a move within the compound take?",
      a: "A 1 BHK within the same compound usually takes four to five hours, packing included. A 2 BHK takes five to seven hours. If the new flat is on a high floor and the lift is shared, it can take a little longer.",
    },
    {
      q: "Do you cover Sion Koliwada and Punjabi Colony?",
      a: "Yes, along with Antop Hill, Sardar Nagar and the roads towards Pratiksha Nagar. For moves out of GTB Nagar, to Chembur, Thane or Navi Mumbai, we use a truck or tempo at our normal rates.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-sion", anchor: "Sion movers for emergency and last-minute moves", text: "Urgent moves." },
    { slug: "/packers-and-movers-in-kings-circle", anchor: "Gandhi Market area moves for home businesses", text: "Home businesses." },
    { slug: "/packers-and-movers-in-kurla", anchor: "Kurla West house shifting with a checked crew", text: "Safe, checked moves." },
    { slug: "/packers-and-movers-in-vidyavihar", anchor: "Vidyavihar West gated-township shifting", text: "Shared flats and society rules." },
    { slug: "/packers-and-movers-in-cotton-green", anchor: "Kalachowki quarters shifting before handover", text: "Staff quarters." },
    { slug: "/packers-and-movers-in-matunga", anchor: "Matunga moves to a smaller flat", text: "Downsizing." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Dadar shifting for students and single rooms", text: "Small moves." },
    { slug: "/packers-and-movers-in-chinchpokli", anchor: "Chinchpokli moves after the monsoon", text: "Moving calendar." },
    { slug: "/packers-and-movers-in-currey-road", anchor: "Currey Road high-rise shifting with lift checks", text: "Will it fit?" },
    { slug: "/packers-and-movers-in-mahim", anchor: "Mahim house shifting with cats and dogs", text: "Pets and plants." },
    { slug: "/packers-and-movers-in-bandra", anchor: "Bandra moves with a carpenter on the crew", text: "Carpentry and hill lanes." },
    { slug: "/packers-and-movers-in-ghatkopar", anchor: "Ghatkopar Pant Nagar redevelopment tower move-ins", text: "East-west access and shuttles." },
    { slug: "/packers-and-movers-in-chembur", anchor: "Chembur Eastern Freeway and SCLR house moves", text: "Solid-wood homes and Freeway links." },
    { slug: "/packers-and-movers-in-govandi", anchor: "Govandi monsoon-wrapped ground-floor shifting", text: "Narrow lanes and budget tempo moves." },
    { slug: "/packers-and-movers-in-mankhurd", anchor: "Mankhurd Mandala and highway service-road moves", text: "Gateway to Navi Mumbai & Pune." },
    { slug: "/packers-and-movers-in-wadala", anchor: "Wadala Antop Hill quarters and New Cuffe Parade from GTB Nagar", text: "Harbour line south." },
  ],
  related: ["/tempo-service-in-mumbai", "/home-shifting-services", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
