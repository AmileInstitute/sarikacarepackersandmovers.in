import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /warehouse-and-storage (MEMORY.md row #12).
 * Monthly bands are indicative PLACEHOLDERS. Facility details (location, size,
 * CCTV, insurance) are NOT confirmed yet, so the copy only describes what we do
 * and invites customers to visit; add specifics once Sarika Care confirms them.
 */
export const warehouseStorage: ServicePageContent = {
  slug: "/warehouse-and-storage",
  name: "Warehouse & Storage",
  metaTitle: "Household Storage in Mumbai & Warehouse | Sarika Care",
  description: `Household storage in Mumbai and Navi Mumbai: goods packed, listed and stored for a week or months, with pickup and redelivery by our crew. Call ${site.phones[0].short}.`,
  eyebrow: "Warehouse & storage",
  h1: "Household Storage in Mumbai for Days, Weeks or Months",
  intro:
    "Sometimes the old home has to be empty before the new one is ready. Sarika Care packs your household goods, lists every carton, carries them to storage and brings them back to your new address when you call, all handled by the same crew from our base in Roadpali, Kalamboli.",
  primaryKeyword: "household storage in mumbai",
  secondaryKeywords: [
    "warehouse and storage",
    "household goods storage navi mumbai",
    "household storage thane",
    "storage between two homes",
    "storage charges per month",
    "what can be stored",
    "monsoon storage packing",
  ],
  serviceType: "Household goods storage",
  image: {
    src: photo("1587293852726-70cdb56c2866", 1200),
    alt: "Rows of racked storage in a warehouse holding packed household goods",
  },
  glance: [
    { label: "2 BHK per month", value: "₹4,000 – ₹6,500" },
    { label: "Shortest stay", value: "About 1 week" },
    { label: "Pickup & return", value: "By our crew" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Our household storage in Mumbai covers packing for storage, an itemised list, pickup from your home, storage for as long as you need and redelivery to any address. Storing a 2 BHK usually costs **₹4,000 to ₹6,500 a month**, plus a one-time charge for packing and the move into storage. You get both figures in writing before anything leaves your home.",

  sections: [
    {
      id: "when",
      title: "When Families Need Household Storage",
      toc: "When you need storage",
      body: [
        "Storage is usually a bridge between two plans. In a city where flat possession dates slip and rental agreements end on fixed days, a gap of a few weeks is very common. These are the situations we see most often.",
      ],
      cards: [
        { icon: "house", title: "Gap between two homes", text: "The lease ends on the 30th but the new flat is ready on the 15th of next month. Your goods wait with us in between." },
        { icon: "building", title: "Renovation", text: "A kitchen or full-home renovation needs empty rooms. We clear the home and bring everything back when the painters leave." },
        { icon: "globe", title: "Work posting or study abroad", text: "Keep furniture you plan to use again instead of selling it, while you spend a year or two away. See [international relocation](/international-relocation-services) for what travels with you." },
        { icon: "boxes", title: "Downsizing", text: "Moving from a 3 BHK to a 2 BHK? Store the extra furniture while you decide what to keep, sell or give to family." },
        { icon: "calendar", title: "Delayed possession", text: "Builders in Ulwe, Panvel and Thane often shift handover dates. Storage keeps you from paying rent on two homes." },
        { icon: "warehouse", title: "Shop and office stock", text: "Seasonal stock, files and spare furniture for small businesses, stored separately from household goods." },
      ],
    },
    {
      id: "how-it-works",
      title: "How Warehouse and Storage With Sarika Care Works",
      toc: "How storage works",
      body: [
        "Storage starts with packing. Goods that sit for months need tighter, more protective packing than goods that travel for an afternoon, so we treat a storage move as its own job. After 15 years of moving homes around the Mumbai region, our crews know which items suffer most from long stays, and they pack those first.",
      ],
      steps: [
        { title: "Tell us what and how long", text: "Share an item list or room photos, your dates and whether the stay might extend. We suggest the space and give you a written monthly rate." },
        { title: "Packing for storage", text: "Cartons are double-taped, furniture is wrapped in blankets and film, and nothing is packed damp. Fragile items are packed and marked on their own." },
        { title: "Itemised list and photos", text: "Every carton and piece of furniture is numbered and listed. You get a copy of the list and photos of larger items before they leave." },
        { title: "Pickup and storage", text: "Our crew loads, moves and places your goods in storage, kept together as one lot under your name." },
        { title: "Access if you need it", text: "Need a carton out in the middle of your stay? Tell us a day or two ahead and we arrange it." },
        { title: "Redelivery", text: "Call when your new home is ready. We bring everything back, unload room by room and check the list with you." },
      ],
      after: [
        "Before you book, you are welcome to visit and see where your goods will be kept. Ask anything you like about how the space is secured, cleaned and protected from water; a good storage provider will be glad to answer.",
      ],
    },
    {
      id: "charges",
      title: "Household Storage Charges per Month",
      toc: "Storage charges",
      tone: "panel",
      body: [
        "Monthly storage is priced by how much space your goods take up and how long they stay. Longer stays usually work out cheaper per month. Packing and the move into storage are a one-time charge, quoted like a local move, and the same applies to redelivery.",
      ],
      table: {
        caption: "Indicative household storage charges, 2026",
        columns: ["Home size", "Per month", "One-time packing and pickup", "Best for"],
        rows: [
          ["Few items / 1 RK", "₹1,500 – ₹2,500", "₹3,000 – ₹6,000", "Students, a few cartons, a bike"],
          ["1 BHK", "₹2,500 – ₹4,000", "₹5,000 – ₹9,000", "Short gaps between rentals"],
          ["2 BHK", "₹4,000 – ₹6,500", "₹8,000 – ₹14,000", "Renovations, delayed possession"],
          ["3 BHK", "₹6,000 – ₹9,500", "₹12,000 – ₹20,000", "Long stays, postings abroad"],
        ],
        note: "Redelivery is quoted separately and depends on the new address. GST and optional insurance are extra.",
      },
      chart: {
        kind: "bars",
        title: "What a 2 BHK costs to store, by length of stay (storage only)",
        bars: [
          { label: "1 month", value: 6500, display: "≈ ₹6,500" },
          { label: "3 months", value: 16500, display: "≈ ₹16,500" },
          { label: "6 months", value: 30000, display: "≈ ₹30,000", highlight: true },
          { label: "12 months", value: 54000, display: "≈ ₹54,000" },
        ],
        note: "Indicative totals at the upper end of the 2 BHK band, with lower monthly rates for longer stays. Your quote confirms the actual rate.",
      },
      after: [
        "A quick way to judge whether storage makes sense: compare the monthly rate with what you would otherwise pay. Keeping goods in a second rented flat, or paying a broker to find a short lease, usually costs far more than storing a 2 BHK for the same weeks. Selling furniture cheaply and buying it again later is rarely cheaper either. If you are moving to another city in a few months, ask us to quote storage and the onward [part load transport](/part-load-transport) together, so you have one plan and one price.",
      ],
    },
    {
      id: "what-can-be-stored",
      title: "What Can Be Stored, and What Cannot",
      toc: "What can be stored",
      body: [
        "Almost everything in a home can go into storage once it is clean, dry and packed properly. A few things are not allowed, either because they are unsafe for other people's goods or because they spoil.",
      ],
      table: {
        caption: "Household storage: allowed and not allowed",
        columns: ["Item", "Storage?", "Note"],
        rows: [
          ["Furniture, mattresses, cartons", "Yes", "Wrapped, dry and off the floor"],
          ["Fridge, washing machine, TV", "Yes", "Defrosted, drained and dry before packing"],
          ["Books, clothes, kitchenware", "Yes", "In sealed cartons, with clothes fully dry"],
          ["Bikes and scooters", "Yes", "Fuel tank drained, battery disconnected"],
          ["Food, grains, plants", "No", "Attract pests and spoil"],
          ["Gas cylinders, fuel, paint, chemicals", "No", "Fire risk"],
          ["Cash, jewellery, documents", "No", "Keep these with you or in a bank locker"],
        ],
      },
      after: [
        "If you are storing a two-wheeler with your household goods, our [bike transport](/bike-transport-services) team prepares it the same way it would for a long road trip. Unsure about a particular item, such as a piano, an aquarium or a large collection of books? Send a photo on WhatsApp and we will tell you how it should be packed, or whether it is better kept with family.",
      ],
    },
    {
      id: "monsoon",
      title: "Monsoon Storage Packing",
      toc: "Monsoon packing",
      tone: "ink",
      body: [
        "Mumbai's humidity between June and September is hard on stored goods. Wood swells, leather grows mould and cartons go soft if anything was packed even slightly damp. If your stay crosses the monsoon, we pack for it from day one.",
      ],
      list: {
        style: "check",
        items: [
          "Nothing packed wet: clothes and linen fully dry",
          "Stretch film around cartons, sofas and mattresses",
          "Fridge and washing machine dried and left slightly open",
          "Wooden furniture wrapped in breathable blankets",
          "Goods stored on pallets or racks, never on bare floor",
          "Leather and electronics packed with extra padding",
        ],
      },
      after: [
        "When your goods come back, check them with the list as they are unloaded. Our crew stays for that walk-through on every redelivery.",
      ],
    },
    {
      id: "between-homes",
      title: "Storage Between Two Homes in Navi Mumbai and Thane",
      toc: "Between two homes",
      body: [
        "The most common storage booking we get is a short one: two to eight weeks while a family waits for keys. Because our team is based in Roadpali, Kalamboli, pickups and redeliveries across Navi Mumbai are quick to arrange, from [packers and movers in Kharghar](/packers-and-movers-in-kharghar) to [Panvel](/packers-and-movers-in-panvel) and Ulwe. Thane, Kalyan and Mumbai homes are just as routine for us, with a day's notice.",
        "Storage works best when it is planned as part of the move. Book it with our [home shifting services](/home-shifting-services) and the same crew packs your home, stores it and delivers it to the new flat, so your goods are handled by one team the whole way. If your packing is done and you only need space, our [packing and unpacking services](/packing-and-unpacking-services) can top up anything that needs extra protection before it goes in.",
        "Not sure how long you will need? Start with an estimate and extend month by month. Get a [free storage quote](/contact-us#quote) or call us at any hour on 80803 45301.",
      ],
    },
  ],

  faqs: [
    {
      q: "How much does household storage cost in Mumbai?",
      a: "Storing a 1 BHK usually costs ₹2,500 to ₹4,000 a month, a 2 BHK ₹4,000 to ₹6,500 and a 3 BHK ₹6,000 to ₹9,500. Packing and moving the goods into storage is a one-time charge, quoted in writing with the monthly rate.",
    },
    {
      q: "What is the minimum storage period?",
      a: "We can store goods for as little as a week, which suits short gaps between two homes. Most bookings run from one to six months, and longer stays usually get a lower monthly rate.",
    },
    {
      q: "Can I see where my goods will be stored?",
      a: "Yes. You are welcome to visit before you book and ask how the space is secured and kept dry. We would rather you see it than take our word for it.",
    },
    {
      q: "Can I take something out while my goods are in storage?",
      a: "Yes. Give us a day or two of notice and we arrange access or bring the carton to you. Because every carton is numbered on your list, finding one item does not mean opening everything.",
    },
    {
      q: "Is household goods storage available in Navi Mumbai and Thane?",
      a: "Yes. Our office is in Roadpali, Kalamboli, Navi Mumbai, and we pick up and redeliver across Navi Mumbai, Thane, Kalyan, Dombivli and Mumbai.",
    },
    {
      q: "Will my goods be safe during the monsoon?",
      a: "We pack for humidity from day one when a stay crosses June to September: nothing goes in damp, cartons and soft furniture get stretch film, and goods are kept off the floor.",
    },
    {
      q: "Is insurance available for stored goods?",
      a: "Insurance can be arranged on request for an extra charge. Tell us the declared value of your goods when you ask for a quote, and keep jewellery, cash and documents with you.",
    },
  ],

  related: [
    "/home-shifting-services",
    "/packing-and-unpacking-services",
    "/office-relocation-services",
    "/international-relocation-services",
  ],
  updated: "2026-11-30",
};
