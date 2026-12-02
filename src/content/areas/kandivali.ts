import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-kandivali (MEMORY.md §5.3B row B18). Short-format
 * page (~700 main words). Angle: packing material explained (5-ply cartons,
 * bubble wrap, foam, stretch film, corrugated sheet, wooden crates): what each
 * is for and how to spot cheap material on the quote.
 */
export const kandivali: AreaPageContent = {
  slug: "/packers-and-movers-in-kandivali",
  name: "Packers and Movers in Kandivali",
  metaTitle: "Packers and Movers in Kandivali, Packing Material Guide | Sarika Care",
  description: `Packers and movers in Kandivali East and West. What each packing material is for, from 5-ply cartons to foam and crates, and what we use in your home. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Kandivali East · Kandivali West",
  h1: "Packers and Movers in Kandivali, and the Material We Pack With",
  intro:
    "Two quotes can list the same home and the same truck, and still differ by thousands because of what goes around your things. Sarika Care tells Kandivali families exactly which material goes on which item, so you can see what you are paying for and compare quotes fairly.",
  primaryKeyword: "packers and movers in kandivali",
  secondaryKeywords: [
    "packers and movers in kandivali east",
    "packers and movers in kandivali west",
    "packing material for house shifting",
    "packers and movers thakur village",
    "house shifting in kandivali",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1758351507026-71ad3645cb43", 1200),
    alt: "A carton sealed with fragile tape next to rolls of packing material",
  },
  glance: [
    { label: "Covers", value: "Kandivali East and West, Thakur Village, Mahavir Nagar, Charkop" },
    { label: "From our office", value: "≈ 46 km, 80 – 120 min" },
    { label: "Cartons", value: "New 5-ply for fragile items" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care packs Kandivali homes with new 5-ply cartons for fragile items, bubble wrap for glass, foam for furniture edges and stretch film over everything that can scratch. Packing material is usually about a fifth of the bill. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Kandivali",
    alternateNames: ["Kandivali East", "Kandivali West", "Kandivli"],
    localities: ["Thakur Village", "Thakur Complex", "Mahavir Nagar", "Charkop", "Poisar", "Lokhandwala Township Kandivali"],
    postalCodes: ["400067", "400101"],
    geo: { lat: 19.2045, lng: 72.8517 },
  },

  sections: [
    {
      id: "materials",
      title: "What Each Packing Material Is For",
      toc: "Materials",
      tone: "panel",
      body: [
        "Every material has a job. Using the right one on each item is what keeps a move free of chips and scratches.",
      ],
      table: {
        caption: "Packing materials we use in Kandivali homes",
        columns: ["Material", "Used for", "Why"],
        rows: [
          ["5-ply cartons", "Crockery, glass, kitchen, books", "Thick walls do not crush when stacked"],
          ["3-ply cartons", "Clothes, linen, toys", "Light items, lower cost"],
          ["Bubble wrap", "Glass, frames, small electronics", "Cushions against knocks"],
          ["Foam sheet", "Furniture edges, tabletops, TVs", "Stops dents and scratches"],
          ["Stretch film", "Sofas, mattresses, wrapped furniture", "Keeps dust and rain out"],
          ["Corrugated sheet", "Wardrobes, fridges, bikes", "A hard outer layer over foam"],
          ["Wooden crate", "Marble, large glass, art", "Only when the item cannot flex"],
        ],
      },
      after: [
        "The layers matter as much as the material. A dining table, for example, gets foam on the corners, a full foam sheet over the top, stretch film to hold it in place, and a corrugated sheet on the top surface so nothing can press into it in the truck. Crockery is wrapped piece by piece, plates stand on their edge, and gaps in the carton are filled with paper so nothing moves. Every carton is then marked with the room, a number and This Side Up where it matters.",
      ],
    },
    {
      id: "cheap-material",
      title: "How to Spot Cheap Material on a Quote",
      toc: "Cheap material",
      body: [
        "A low quote often uses old cartons from a shop, newspaper in place of bubble wrap, and no foam on furniture. Ask each mover to name the carton type and say whether bubble wrap and foam are included. On our quote, material is its own line, and you can see the cartons before packing starts.",
        "To save money, you can pack clothes and linen in your own suitcases and bags. Leave fragile items to us in proper cartons.",
      ],
    },
    {
      id: "nearby",
      title: "Thakur Village, Mahavir Nagar and Nearby",
      toc: "Nearby",
      body: [
        "Kandivali East has large complexes like Thakur Village and Lokhandwala Township, with fixed move-in slots and service lifts. Kandivali West, around Mahavir Nagar and Charkop, has mid-rise societies and some buildings without lifts. Neighbours can read about [Borivali moves to Mira Road and beyond](/packers-and-movers-in-borivali) and [Malad family moves with children's rooms set up first](/packers-and-movers-in-malad).",
      ],
    },
  ],

  faqTitle: "Kandivali Shifting Questions, Answered",
  faqs: [
    {
      q: "What packing material do packers in Kandivali use?",
      a: "We use new 5-ply cartons for crockery and books, 3-ply for clothes, bubble wrap for glass and small electronics, foam on furniture edges, and stretch film over sofas and mattresses. Wardrobes and fridges get a corrugated sheet outer layer. Wooden crates are used for marble and large glass.",
    },
    {
      q: "Are 5-ply cartons really better than normal boxes?",
      a: "Yes, for anything heavy or fragile. A 5-ply carton has two layers of fluting, so it does not crush when other cartons are stacked on it in the truck. Thin 3-ply boxes are fine for clothes and linen, which is why we use both.",
    },
    {
      q: "How much of the moving bill is packing material?",
      a: "Usually about a fifth of the total for a home move within the city. A home with a lot of crockery, glass or art uses more. On our quote, material is a separate line, so you can see exactly what it costs and compare it with other quotes.",
    },
    {
      q: "How much do packers and movers in Kandivali charge?",
      a: "A 1 BHK move within Mumbai usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. GST, building charges and optional transit insurance are shown separately on the written quote.",
    },
    {
      q: "Can I use my own boxes and suitcases?",
      a: "Yes, for clothes, linen, toys and books. Suitcases and strong bags are ideal for clothes. We still pack crockery, glass, the TV and electronics in our own cartons and wrap, because those need proper material to travel safely.",
    },
    {
      q: "Do you take back the used cartons?",
      a: "Yes. If we unpack for you, we take the cartons and wrap away the same day. If you unpack yourself, we can collect the empty cartons within a week for a small charge. Good cartons are reused for clothes and linen on other moves.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-borivali", anchor: "Borivali packers for a move beyond Dahisar", text: "Mira Road, Vasai and Virar." },
    { slug: "/packers-and-movers-in-malad", anchor: "Orlem and Evershine Nagar family moves", text: "Moving with children." },
    { slug: "/packers-and-movers-in-goregaon", anchor: "Work-from-home desk shifting in Goregaon", text: "Home offices and electronics." },
    { slug: "/packers-and-movers-in-andheri", anchor: "Andheri moves split into a pack day and a move day", text: "Video surveys and two-day plans." },
    { slug: "/packers-and-movers-in-vile-parle", anchor: "Cheaper house shifting from Vile Parle", text: "Budget moves." },
    { slug: "/packers-and-movers-in-santacruz", anchor: "Santacruz car transport alongside the household", text: "Cars and bikes." },
    { slug: "/packers-and-movers-in-khar-road", anchor: "Khar unpacking crews for a ready home", text: "Same-day unpacking." },
    { slug: "/packers-and-movers-in-bandra", anchor: "Bandra packers who take apart built-in furniture", text: "Carpentry and hill lanes." },
    { slug: "/packers-and-movers-in-prabhadevi", anchor: "Marble and glass crating in Prabhadevi", text: "Delicate pieces." },
    { slug: "/packers-and-movers-in-mumbai-central", anchor: "Out-of-state shifting options from Mumbai Central", text: "Long-distance moves." },
    { slug: "/packers-and-movers-in-nahur", anchor: "Nahur GMLR tower and balcony planter moves", text: "Quiet lobbies and kitchens." },
    { slug: "/packers-and-movers-in-thane", anchor: "Thane to Kandivali moves via Ghodbunder Road", text: "Townships and Wagle offices." },
  ],
  related: ["/packing-and-unpacking-services", "/home-shifting-services", "/tempo-service-in-mumbai"],
  updated: "2026-12-01",
};
