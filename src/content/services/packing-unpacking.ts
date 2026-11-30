import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /packing-and-unpacking-services (MEMORY.md row #9).
 * Price bands are indicative PLACEHOLDERS until confirmed by Sarika Care.
 */
export const packingUnpacking: ServicePageContent = {
  slug: "/packing-and-unpacking-services",
  name: "Packing & Unpacking",
  metaTitle: "Packing and Unpacking Services in Mumbai | Sarika Care",
  description: `Packing and unpacking services in Mumbai: fragile and heavy item packing, the right material per item, packing-only bookings and unpacking. Call ${site.phones[0].short}.`,
  eyebrow: "Professional packing",
  h1: "Packing and Unpacking Services in Mumbai, One Item at a Time",
  intro:
    "Most damage in a move happens inside the carton, long before the truck leaves. Sarika Care's packers bring the right material for every item in your home, wrap fragile pieces one by one, label every box by room, and unpack at the other end if you want us to.",
  primaryKeyword: "packing and unpacking services in mumbai",
  secondaryKeywords: [
    "packing services in mumbai",
    "packing only service",
    "unpacking service",
    "fragile item packing",
    "heavy item packing",
    "packing material for shifting",
    "moving damage prevention",
  ],
  serviceType: "Packing and unpacking of household goods",
  image: {
    src: photo("1617909517054-64d4958be1c9", 1200),
    alt: "Packed and taped moving cartons stacked and labelled for a house move",
  },
  glance: [
    { label: "Packing only, 2 BHK", value: "₹4,000 – ₹7,000" },
    { label: "Unpacking add-on", value: "₹1,500 – ₹4,000" },
    { label: "Material", value: "Included" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Our packing and unpacking services in Mumbai include all packing material, room-by-room packing with labelled cartons, special wrapping for fragile and heavy items, and unpacking at the new home on request. Packing only for a 2 BHK usually costs **₹4,000 to ₹7,000**, and unpacking adds ₹1,500 to ₹4,000. You can book packing with our full move or on its own.",

  sections: [
    {
      id: "ways-to-book",
      title: "Four Ways to Book Our Packing Services",
      toc: "Ways to book",
      body: [
        "People come to us for packing for different reasons. Some want everything handled; some have a company-arranged truck and only need careful hands; some are moving one precious cabinet of crockery. Pick what fits.",
      ],
      cards: [
        { icon: "house", meta: "Most booked", title: "Full packing and unpacking", text: "We pack the whole home, move it with our [home shifting services](/home-shifting-services), and unpack kitchen, wardrobes and essentials at the new place." },
        { icon: "package", title: "Packing only", text: "Our crew packs and labels everything, and your own vehicle or company mover takes it from there. Useful when an employer pays for transport separately." },
        { icon: "packageOpen", title: "Unpacking only", text: "Cartons already delivered? We unpack, place items on shelves, assemble beds and take away the packing waste." },
        { icon: "boxes", title: "Fragile items only", text: "Crockery, glassware, idols, artwork or a TV packed by our team while you pack the rest yourself." },
      ],
    },
    {
      id: "material",
      title: "Packing Material, Matched to Each Item",
      toc: "Material per item",
      body: [
        "Good packing is mostly about choosing the right material. A sofa needs protection from scuffs and dust; a glass tabletop needs rigid support so it cannot flex. Our crew brings everything to your door, so there is no need to collect cartons from the grocery shop, which are often too weak for a move. This is how we pack the things found in most Mumbai homes.",
      ],
      table: {
        caption: "Packing material we use for common household items",
        columns: ["Item", "Material", "How it is packed"],
        rows: [
          ["Crockery and glassware", "Paper, bubble wrap, 5-ply cartons", "Each piece wrapped, plates stood on edge, glasses with dividers"],
          ["TV and monitors", "Foam sheet, bubble wrap, TV carton", "Screen covered with foam, packed upright, marked This Side Up"],
          ["Sofa and upholstered chairs", "Stretch film, furniture blankets", "Wrapped against dust and scuffs; legs removed where possible"],
          ["Wardrobe and almirah", "Blankets, corner guards, stretch film", "Emptied, doors taped shut, corners padded"],
          ["Fridge and washing machine", "Blankets, stretch film", "Defrosted and dried, doors secured, drum locked if bolts are available"],
          ["Glass tops and mirrors", "Foam, cardboard frame, wooden crate", "Sandwiched between boards; crated for long journeys"],
          ["Books and files", "Small 5-ply cartons", "Small boxes so each stays light enough to carry safely"],
          ["Clothes", "Large cartons, wardrobe boxes", "Folded or hung in wardrobe cartons for formal wear"],
        ],
      },
    },
    {
      id: "fragile",
      title: "Fragile Item Packing for Glass, Electronics and Heirlooms",
      toc: "Fragile items",
      body: [
        "Fragile packing takes longer, and we budget the time for it instead of rushing at the end of the day. A full kitchen of crockery can take two packers two to three hours by itself. If something in your home has a story, such as a grandmother's dinner set or a wedding gift, tell the supervisor at the start. It gets packed by the most experienced person on the crew and goes into a carton marked with your name.",
      ],
      subsections: [
        {
          title: "Crockery, glassware and kitchen items",
          body: [
            "Every plate, cup and glass is wrapped on its own. Plates travel on their edge, which handles road bumps far better than a flat stack, and gaps in the carton are filled so nothing can slide. Cartons are marked Fragile and loaded on top of the stack.",
          ],
        },
        {
          title: "TVs, computers and appliances",
          body: [
            "If you still have the original boxes, we use them. If not, screens get a foam sheet, bubble wrap and a rigid carton, and travel standing. Remote controls, cables and wall-mount screws go in a bag taped to the item itself.",
          ],
        },
        {
          title: "Pooja items, idols, art and mirrors",
          body: [
            "Idols and pooja items are packed first, in a carton of their own, often with the family present. Frames and mirrors get corner guards and cardboard sleeves, and very large or valuable pieces can be crated for intercity moves, quoted separately.",
          ],
        },
      ],
    },
    {
      id: "heavy",
      title: "Heavy Item Packing: Fridges, Wardrobes and Washing Machines",
      toc: "Heavy items",
      body: [
        "Heavy items rarely break. They get scratched, dented or dropped on a staircase, and they damage walls, doors and lift cabins on the way out. Packing them well protects the building as much as the item, which matters in societies that charge for lift damage.",
      ],
      subsections: [
        {
          title: "Fridge, washing machine and other appliances",
          body: [
            "Ask us to plan the day around your appliances. A fridge should be switched off and defrosted the night before so the water drains, and a front-load washing machine travels best with its transit bolts fitted. We wrap both in blankets and stretch film, tape the doors shut and carry them upright with shoulder straps. After an intercity move, give the fridge a few hours standing before you switch it on.",
          ],
        },
        {
          title: "Wardrobes, almirahs and beds",
          body: [
            "Steel almirahs are emptied, locked or taped shut, and padded at every corner. Wooden wardrobes and beds are dismantled where the design allows, with each panel wrapped separately and the screws bagged and labelled. Older carpenter-built furniture that cannot come apart is wrapped whole and measured against the staircase before anyone lifts it, a common issue in walk-up buildings in Byculla, Dadar and [Kalyan West](/packers-and-movers-in-kalyan-west).",
          ],
        },
      ],
    },
    {
      id: "charges",
      title: "Packing Charges in Mumbai",
      toc: "Packing charges",
      tone: "panel",
      body: [
        "When packing is part of a full move, its cost is already in your moving quote. When you book packing or unpacking on its own, these are the usual ranges, material included.",
      ],
      table: {
        caption: "Indicative packing and unpacking charges, 2026",
        columns: ["Home size", "Cartons used", "Packing only", "Unpacking add-on"],
        rows: [
          ["1 RK", "15 – 25", "₹1,800 – ₹3,000", "₹1,500 – ₹2,000"],
          ["1 BHK", "25 – 40", "₹2,500 – ₹4,500", "₹1,500 – ₹2,500"],
          ["2 BHK", "40 – 65", "₹4,000 – ₹7,000", "₹2,000 – ₹3,000"],
          ["3 BHK", "65 – 100", "₹6,000 – ₹10,000", "₹3,000 – ₹4,000"],
        ],
        note: "Wooden crating, wardrobe cartons in bulk and GST are extra and shown separately on your quote.",
      },
      chart: {
        kind: "bars",
        title: "Packing hours by room in a typical 2 BHK (crew of four)",
        unit: " hrs",
        bars: [
          { label: "Kitchen", value: 2.5, display: "2 – 3 hrs", highlight: true },
          { label: "Living room", value: 1.5, display: "1 – 2 hrs" },
          { label: "Bedrooms (two)", value: 2, display: "about 2 hrs" },
          { label: "Pooja and fragile", value: 1, display: "about 1 hr" },
          { label: "Balcony and stores", value: 0.75, display: "under 1 hr" },
        ],
        note: "The kitchen takes longest because almost everything in it is wrapped piece by piece.",
      },
    },
    {
      id: "how-we-pack",
      title: "How Our Crew Packs a Home",
      toc: "How we pack",
      tone: "ink",
      body: [
        "After 15 years of packing homes across Navi Mumbai, Mumbai and Thane, our crews follow the same order in every house. It keeps fragile items safe and means the essentials are easy to find on the first night. You can read more about the people behind the crew on our [about Sarika Care](/about-us) page.",
      ],
      steps: [
        { title: "Walk-through and set-aside", text: "The supervisor goes room by room with you, marks what is not going, and sets aside your valuables and personal bag." },
        { title: "Essentials box first", text: "Toiletries, a few utensils, chargers and medicines go into one carton that is loaded last and opened first." },
        { title: "Fragile rooms next", text: "Kitchen, pooja area and showcase items are wrapped while the crew is fresh and unhurried." },
        { title: "Clothes, books and linen", text: "Packed in sizes one person can carry, with heavy books in small cartons only." },
        { title: "Furniture and appliances", text: "Dismantled, padded and wrapped, with screws bagged and taped to each piece." },
        { title: "Label and list", text: "Every carton is numbered with its room and contents, and the numbers go onto the item list you sign." },
      ],
    },
    {
      id: "unpacking",
      title: "Unpacking Service and Damage Prevention",
      toc: "Unpacking and care",
      body: [
        "Unpacking is the part most people underestimate. After a long moving day, sixty cartons in a new flat can sit untouched for weeks. With our unpacking service, the crew opens the kitchen and bedroom cartons, places items on shelves you choose, reassembles beds and removes the waste, so the home is livable the same night.",
        "Careful packing is also the best protection against damage claims. These are the habits we hold every crew to.",
      ],
      list: {
        style: "check",
        items: [
          "No carton heavier than one person can carry safely",
          "Fragile cartons marked on two sides and loaded on top",
          "Gaps filled so nothing moves inside a box",
          "Furniture corners padded before it goes through a doorway",
          "Monsoon moves get stretch film over cartons and sofas",
          "Item list checked with you at both ends",
        ],
      },
      after: [
        "Need somewhere to keep packed goods for a while? We can seal them for [household storage in Mumbai](/warehouse-and-storage) until your new home is ready. Packing for an office instead? See our [office relocation services](/office-relocation-services). For moves out of the city, ask about [part load transport](/part-load-transport) for smaller homes, or browse every option on our [packers and movers services](/services) page.",
      ],
    },
  ],

  faqs: [
    {
      q: "How much do packing and unpacking services cost in Mumbai?",
      a: "Packing only, with material, usually costs ₹2,500 to ₹4,500 for a 1 BHK, ₹4,000 to ₹7,000 for a 2 BHK and ₹6,000 to ₹10,000 for a 3 BHK. Unpacking adds ₹1,500 to ₹4,000 depending on the home size.",
    },
    {
      q: "Can I book packing only, without transport?",
      a: "Yes. Many people book our packing only service when their employer arranges the truck, or when they are moving a short distance with their own vehicle. We pack, label and list every carton, ready for loading.",
    },
    {
      q: "Is packing material included in the price?",
      a: "Yes. Cartons, bubble wrap, foam, paper, tape, stretch film and blankets are included. Wooden crates for marble, glass or very valuable items are quoted separately.",
    },
    {
      q: "How long does it take to pack a 2 BHK?",
      a: "A crew of four usually packs a 2 BHK in five to seven hours. Homes with large kitchens, many books or a lot of showcase items can take longer, in which case we pack the day before the move.",
    },
    {
      q: "How do you pack a TV without its original box?",
      a: "The screen is covered with a foam sheet and bubble wrap, then placed upright in a rigid TV carton with padding on all sides. It travels standing, never lying flat, and is marked Fragile and This Side Up.",
    },
    {
      q: "Do you unpack and arrange everything?",
      a: "We unpack the cartons you choose, usually the kitchen, wardrobes and bedrooms, place items on shelves, reassemble beds and take the packing waste away. You decide where things go; we do the lifting.",
    },
    {
      q: "Can you pack only my fragile items?",
      a: "Yes. A two-person team can pack just your crockery, glassware, idols, artwork and electronics while you pack the rest. Send photos on WhatsApp for a [free packing quote](/contact-us#quote).",
    },
  ],

  related: [
    "/home-shifting-services",
    "/office-relocation-services",
    "/warehouse-and-storage",
    "/international-relocation-services",
  ],
  updated: "2026-11-30",
};
