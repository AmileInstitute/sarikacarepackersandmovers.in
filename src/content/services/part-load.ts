import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /part-load-transport (MEMORY.md row #14).
 * Per-kg bands and transit days are indicative (PLACEHOLDER until confirmed).
 */
export const partLoad: ServicePageContent = {
  slug: "/part-load-transport",
  name: "Part Load Transport",
  metaTitle: "Part Load Transport From Mumbai | Shared Truck | Sarika Care",
  description: `Part load transport from Mumbai to Pune, Bangalore, Delhi and more: share a truck for a small household move and pay only for your space. Call ${site.phones[0].short}.`,
  eyebrow: "Part load transport",
  h1: "Part Load Transport From Mumbai for Smaller Moves",
  intro: `Moving a 1 RK, a 1 BHK or a few pieces of furniture to another city? With part load transport, your packed goods share a truck with other consignments going the same way, and you pay for the weight and space you use. Sarika Care packs, labels and books the load from our office in Roadpali, Kalamboli.`,
  primaryKeyword: "part load transport from mumbai",
  secondaryKeywords: [
    "part load meaning",
    "part load charges",
    "shared truck from mumbai",
    "part truck load services",
    "part load vs full truck load",
    "small household move to another city",
    "part load packers and movers",
  ],
  serviceType: "Part load (shared truck) household transport",
  image: {
    src: photo("1758351507026-71ad3645cb43", 1200),
    alt: "A packed carton sealed with red fragile tape, ready for a shared truck",
  },
  glance: [
    { label: "Best for", value: "1 RK, 1 BHK, a few items" },
    { label: "To Pune", value: "≈ ₹6 – ₹10 per kg" },
    { label: "Transit", value: "1 – 3 days over direct" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Part load transport from Mumbai means your goods travel in a shared truck with other consignments, so you pay only for your share instead of a whole vehicle. It suits a 1 RK, a 1 BHK or a few items going to another city, and costs roughly **₹6 to ₹10 per kg to Pune** with a minimum charge. The trade-off is time: delivery usually takes one to three days longer than a dedicated truck.",

  sections: [
    {
      id: "meaning",
      title: "Part Load Meaning: How a Shared Truck Works",
      toc: "How part load works",
      body: [
        "In trucking terms, a part load is any consignment smaller than a full vehicle. Instead of sending a 14 ft truck half empty from Mumbai to Bangalore, the space is shared between several customers whose goods are heading in the same direction. Each customer pays for their portion, and the truck leaves once it is full or on its scheduled departure day.",
        "For a household move, that means your cartons and furniture are packed to travel alongside other loads, picked up from your home, and delivered to your new door. You do not need to drop anything at a depot, and you do not deal with the transporter directly. We handle the booking, the paperwork and the updates.",
      ],
      cards: [
        { icon: "package", title: "Packed for sharing", text: "Every piece is wrapped, sealed and marked with your name and a consignment number, so it can never be mixed up with another load." },
        { icon: "truck", title: "Grouped by route", text: "Goods going to the same city or corridor are loaded together, with fragile cartons kept on top and heavy furniture tied to the truck walls." },
        { icon: "house", title: "Delivered to your door", text: "At the destination your goods are unloaded and brought to your new home, checked against the item list you signed in Mumbai." },
      ],
      after: [
        "You may also hear part load called a shared truck, a part truck load or LTL (less than truckload). They all mean the same thing. The one thing to plan for is flexibility: the pickup happens on the date you choose, but the truck's departure can wait a day or two until its space is filled.",
      ],
    },
    {
      id: "charges",
      title: "Part Load Charges From Mumbai by Weight and Volume",
      toc: "Part load charges",
      tone: "panel",
      body: [
        "Part load is priced on the larger of two numbers: the actual weight, or the space the goods take up. A wardrobe weighs less than its size suggests, so bulky furniture is charged by volume. Books, utensils and appliances are dense, so they are charged by weight. Each route also has a minimum charge, which covers loading and handling even for a very small consignment.",
      ],
      table: {
        caption: "Indicative part load charges from Mumbai, 2026",
        columns: ["Destination", "Rate (approx.)", "Minimum charge", "Typical transit"],
        rows: [
          ["Pune", "₹6 – ₹10 per kg", "≈ ₹3,000", "2 – 3 days"],
          ["Nashik", "₹7 – ₹11 per kg", "≈ ₹3,000", "2 – 3 days"],
          ["Hyderabad", "₹10 – ₹15 per kg", "≈ ₹5,000", "4 – 6 days"],
          ["Bangalore", "₹12 – ₹18 per kg", "≈ ₹6,000", "5 – 7 days"],
          ["Delhi NCR", "₹14 – ₹20 per kg", "≈ ₹7,000", "6 – 9 days"],
        ],
        note: "Freight only. Packing, loading, door delivery, GST and optional transit insurance are listed separately on your quote.",
      },
      after: [
        "To give a sense of scale, a lightly furnished 1 BHK usually weighs somewhere between 700 and 1,200 kg once packed. A single room for a student or a working professional is often 200 to 400 kg. We weigh or measure your goods at packing and the final figure goes on your lorry receipt, so you can check it against the quote.",
      ],
    },
    {
      id: "vs-dedicated",
      title: "Part Load vs Dedicated Truck: Transit and Cost",
      toc: "Part load vs dedicated",
      body: [
        "The question we get most often is whether part load is worth the wait. For small moves it almost always is. Once your goods fill most of a vehicle, the saving shrinks and a dedicated truck becomes the better deal.",
      ],
      table: {
        caption: "Part load or full truck for a move out of Mumbai",
        columns: ["", "Part load (shared)", "Full truck (dedicated)"],
        rows: [
          ["Good for", "1 RK, 1 BHK, a few items", "2 BHK and larger, offices"],
          ["You pay for", "Your weight or volume", "The whole vehicle"],
          ["Pickup date", "Fixed with you, departure may wait for space", "Fixed with you, leaves the same day"],
          ["Transit", "1 – 3 days longer", "Direct, fastest"],
          ["Handling", "Possible transfer at a hub", "Loaded once, unloaded once"],
        ],
      },
      chart: {
        kind: "bars",
        title: "Typical transit days from Mumbai, part load against a dedicated truck",
        unit: " days",
        bars: [
          { label: "Pune · dedicated", value: 1, display: "1 day" },
          { label: "Pune · part load", value: 3, display: "2 – 3 days", highlight: true },
          { label: "Bangalore · dedicated", value: 4, display: "3 – 4 days" },
          { label: "Bangalore · part load", value: 7, display: "5 – 7 days", highlight: true },
          { label: "Delhi · dedicated", value: 5, display: "4 – 5 days" },
          { label: "Delhi · part load", value: 9, display: "6 – 9 days", highlight: true },
        ],
        note: "Upper end of each range shown. Festivals, monsoon closures and route demand can add a day or two.",
      },
      after: [
        "If your goods would fill a 14 ft truck or more, compare the part load quote with [full truck load transport from Mumbai](/full-truck-load-transport). Within the Mumbai region there is no real part load option; a single [tempo service in Mumbai](/tempo-service-in-mumbai) is quicker and cheaper for a few items.",
      ],
    },
    {
      id: "what-fits",
      title: "What Moves Well in a Part Truck Load",
      toc: "What fits part load",
      body: [
        "Shared trucks work best for goods that pack into regular shapes and can sit safely beside someone else's cartons.",
      ],
      list: {
        style: "check",
        items: [
          "**A student or bachelor room:** a bed, a study table, a fridge and 10 to 20 cartons",
          "**A small 1 BHK:** furniture dismantled, kitchen and wardrobe in cartons",
          "**Single pieces:** a sofa, a dining set, a piano or an almirah going to family in another city",
          "**Appliances:** a fridge, washing machine or TV, packed in thick foam and cartons",
          "**Books, documents and archives**, sealed in strong cartons",
          "**A bike**, crated or wrapped, through our [bike transport services](/bike-transport-services)",
        ],
      },
      callout: {
        title: "When part load is the wrong choice",
        text: "If you need goods on a fixed date, are moving antiques or very fragile art, or own enough to fill most of a truck, a dedicated vehicle is safer and often only slightly more expensive. We will tell you honestly when that is the case.",
      },
      after: [
        "A little preparation keeps the weight and the bill down. Give away furniture that will not suit the new home, sell old appliances locally instead of paying to move them, and pack heavy books into small cartons so each one is easy to lift. Gas cylinders, fuel, paint and anything flammable cannot travel in a shared truck.",
      ],
    },
    {
      id: "packing",
      title: "Packing and Handling for a Shared Truck",
      toc: "Packing for part load",
      tone: "ink",
      body: [
        "Goods in a part load may be handled more than once, so the packing is heavier than for a local move. This is how we prepare and move a consignment from your home to the truck.",
      ],
      steps: [
        { title: "Survey and quote", text: "We take your item list or a video call, estimate weight and volume, and send a written quote with freight and packing as separate lines." },
        { title: "Heavy-duty packing at your home", text: "Double-walled cartons, extra foam on furniture corners, and wooden crating for glass tops or large mirrors if needed. Our [packing and unpacking services](/packing-and-unpacking-services) team does the work." },
        { title: "Labelling and paperwork", text: "Every piece carries your name, the destination city and a consignment number. You sign the item list and receive a lorry receipt." },
        { title: "Loading and transit", text: "Your goods are loaded with others on the same route, strapped and separated by padding. You get updates on call or WhatsApp as the truck moves." },
        { title: "Door delivery", text: "At the destination your consignment is unloaded, delivered to your address and checked piece by piece against the list." },
      ],
    },
    {
      id: "routes",
      title: "Small Household Moves to Another City",
      toc: "Popular routes",
      body: [
        "Our busiest part load lanes run from Mumbai and Navi Mumbai to Pune, Hyderabad, Bangalore and the north. Being based in Kalamboli, close to the Mumbai-Pune Expressway and the highways leading south and north, helps us connect consignments to trucks without long detours through the city.",
        "Each major route has its own page with distance, transit and moving tips, such as [packers and movers from Mumbai to Hyderabad](/packers-and-movers-mumbai-to-hyderabad) and [Mumbai to Bangalore shifting](/packers-and-movers-mumbai-to-bangalore). For every city we serve, see our [intercity house shifting](/intercity-transport) page. If your new place is not ready on arrival day, your goods can wait in [household storage](/warehouse-and-storage) until it is.",
      ],
    },
  ],

  faqs: [
    {
      q: "What does part load mean in transport?",
      a: "Part load means your goods take up only part of a truck, and the rest of the space is used by other customers going the same way. Each customer pays for their share, which makes it cheaper than hiring a whole vehicle.",
    },
    {
      q: "How are part load charges calculated?",
      a: "Charges are based on weight or volume, whichever is greater, with a minimum charge per route. From Mumbai to Pune it is roughly ₹6 to ₹10 per kg, to Bangalore ₹12 to ₹18 and to Delhi ₹14 to ₹20, before packing, GST and insurance.",
    },
    {
      q: "How long does part load delivery take?",
      a: "Usually one to three days longer than a dedicated truck: about 2 to 3 days to Pune, 5 to 7 days to Bangalore and 6 to 9 days to Delhi. We give you an expected delivery window in writing at booking.",
    },
    {
      q: "Is part load safe for household goods?",
      a: "Yes, when the goods are packed for it. We use heavier cartons, extra padding and clear labels with your consignment number, and every piece is checked against a signed item list at delivery. Transit insurance is available on request.",
    },
    {
      q: "Is part load cheaper than a full truck?",
      a: "For a 1 RK, a 1 BHK or a few items, yes, often by a large margin. Once your goods fill most of a 14 ft truck, a dedicated truck usually costs about the same and arrives sooner.",
    },
    {
      q: "Can I send a single item by part load?",
      a: "Yes. A sofa, a fridge or an almirah can travel by part load. Because of the route's minimum charge, very small consignments may cost a little more per kg than larger ones.",
    },
    {
      q: "How do I get a part load quote?",
      a: `Send your item list or photos on WhatsApp to ${site.phones[0].short}, with your Mumbai address and destination city, or request a [free moving quote](/contact-us#quote). We reply with weight, volume and a written price.`,
    },
  ],

  related: [
    "/full-truck-load-transport",
    "/home-shifting-services",
    "/packing-and-unpacking-services",
    "/bike-transport-services",
  ],
  updated: "2026-11-30",
};
