import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /full-truck-load-transport (MEMORY.md row #15).
 * Route prices and per-km bands are indicative (PLACEHOLDER until confirmed);
 * the 14 ft / 19–20 ft / 32 ft Pune rows match `pricing.vehicles` in home.ts.
 */
export const fullTruckLoad: ServicePageContent = {
  slug: "/full-truck-load-transport",
  name: "Full Truck Load",
  metaTitle: "Full Truck Load Transport From Mumbai | FTL | Sarika Care",
  description: `Full truck load transport from Mumbai: a dedicated 14 ft to 32 ft truck for your home, office or stock, driven straight to the destination. Call ${site.phones[0].short}.`,
  eyebrow: "Full truck load (FTL)",
  h1: "Full Truck Load Transport From Mumbai, Direct to Your Door",
  intro: `When your goods fill a truck, they deserve to travel alone. With full truck load transport, Sarika Care sends a dedicated vehicle that is loaded once at your home in Mumbai, Navi Mumbai or Thane, sealed, and driven straight to your new address in another city, with no stops to pick up anyone else's cargo.`,
  primaryKeyword: "full truck load transport from mumbai",
  secondaryKeywords: [
    "ftl transport mumbai",
    "ftl vs part load",
    "truck sizes and capacity",
    "full truck load charges",
    "truck rate per km",
    "dedicated truck for house shifting",
    "heavy vehicle entry timings",
    "tolls on mumbai highways",
  ],
  serviceType: "Full truck load (dedicated vehicle) transport",
  image: {
    src: photo("1651928977880-ffb2d963b6b4", 1200),
    alt: "A closed container truck on a coastal highway at sunset",
  },
  glance: [
    { label: "Trucks", value: "14 ft to 32 ft" },
    { label: "14 ft to Pune", value: "₹10,000 – ₹14,000" },
    { label: "Route", value: "Direct, no transfers" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Full truck load transport from Mumbai gives your goods a whole truck that goes directly to the destination, with no sharing and no transfers on the way. A 14 ft truck to Pune usually costs **₹10,000 to ₹14,000**, and a 19 to 20 ft truck to Bangalore ₹40,000 to ₹55,000, plus tolls and GST. It is the right choice for a 2 BHK or larger home, an office or business stock.",

  sections: [
    {
      id: "what-is-ftl",
      title: "What Full Truck Load Transport Means for Your Move",
      toc: "What FTL means",
      body: [
        "In a full truck load, or FTL, you book the entire vehicle. Nothing else is loaded alongside your goods, the truck leaves as soon as loading is done, and the doors are next opened at your new address. That single fact changes three things: speed, safety and control over the date.",
      ],
      list: {
        style: "check",
        items: [
          "**Direct transit:** no waiting for other consignments and no stops at transport hubs",
          "**One loading, one unloading:** fewer hands on your furniture means less chance of scratches and dents",
          "**Your schedule:** pickup and delivery dates are set around you, including night or weekend loading",
          "**Easy tracking:** one vehicle, one driver, one phone number to call",
          "**Room to pack properly:** furniture can stand in its own space with padding instead of being stacked tight",
        ],
      },
      after: [
        "This is why families moving a full home, and companies moving an office or warehouse stock, usually choose a dedicated truck for house shifting and commercial moves. For smaller loads, [part load transport from Mumbai](/part-load-transport) is the more economical route.",
      ],
    },
    {
      id: "truck-sizes",
      title: "Truck Sizes and Capacity for FTL From Mumbai",
      toc: "Truck sizes",
      body: [
        "Choosing the truck is mostly about volume. Household goods are bulky but rarely heavy enough to reach a truck's weight limit, so we match the truck to how much space your furniture and cartons will take once packed.",
      ],
      table: {
        caption: "Common FTL truck sizes and what they carry",
        columns: ["Truck", "Payload (approx.)", "Household fit", "Commercial use"],
        rows: [
          ["14 ft", "3.5 – 4 t", "1 BHK or light 2 BHK", "Small shop, 10 – 15 desk office"],
          ["17 ft", "≈ 5 t", "Full 2 BHK", "Retail stock, furniture"],
          ["19 – 20 ft", "6 – 7 t", "2 BHK with extras or 3 BHK", "Office floor, machinery parts"],
          ["22 – 24 ft", "8 – 10 t", "Large 3 BHK or 4 BHK", "Warehouse stock, exhibitions"],
          ["32 ft container (single axle)", "7 – 9 t", "4 BHK, bungalow, two homes", "Bulk cartons, factory goods"],
          ["32 ft container (multi-axle)", "15 – 18 t", "Not needed for homes", "Heavy industrial freight"],
        ],
        note: "Figures vary by make. We confirm the size after seeing your item list or a short video call.",
      },
      after: [
        "Going one size up is sometimes worth it on a long route. A little spare space lets the crew stand mattresses and glass-fronted cabinets upright with padding around them, instead of squeezing them in, which matters over three or four days of highway driving.",
      ],
    },
    {
      id: "charges",
      title: "Full Truck Load Charges on Popular Routes",
      toc: "FTL charges",
      tone: "panel",
      body: [
        "FTL is priced per trip, worked out from distance, truck size, tolls and the return journey the truck has to make. Over long distances it often helps to think in cost per km: roughly ₹35 to ₹45 per km for a 14 to 17 ft truck, ₹40 to ₹55 for a 19 to 22 ft truck, and ₹50 to ₹70 for a 32 ft container. Per kg, a full truck usually works out cheaper than part load once your goods fill most of the vehicle.",
      ],
      table: {
        caption: "Indicative full truck load charges from Mumbai, 2026 (transport only)",
        columns: ["Route", "Truck", "Charge (approx.)", "Transit"],
        rows: [
          ["Mumbai to Pune", "14 ft", "₹10,000 – ₹14,000", "Same or next day"],
          ["Mumbai to Pune / Nashik", "19 – 20 ft", "₹14,000 – ₹19,000", "Same or next day"],
          ["Mumbai to Pune / Nashik", "32 ft container", "₹20,000 – ₹28,000", "Next day"],
          ["Mumbai to Bangalore", "19 – 20 ft", "₹40,000 – ₹55,000", "3 – 4 days"],
          ["Mumbai to Delhi", "32 ft container", "₹70,000 – ₹95,000", "4 – 5 days"],
        ],
        note: "Tolls, GST, packing, loading labour and optional transit insurance are extra. A full home move quote combines these into one written price.",
      },
      chart: {
        kind: "split",
        title: "What makes up a long-haul FTL trip price",
        parts: [
          { label: "Diesel", value: 45 },
          { label: "Truck hire and driver", value: 25 },
          { label: "Highway tolls", value: 15 },
          { label: "Loading and unloading", value: 10 },
          { label: "Permits and sundries", value: 5 },
        ],
        note: "Indicative split for a Mumbai to Bangalore trip in a 19 to 20 ft truck, before packing and GST.",
      },
    },
    {
      id: "ftl-vs-part-load",
      title: "FTL vs Part Load: How to Decide",
      toc: "FTL vs part load",
      body: [
        "Both options take your goods to the same city. The difference is whether you share the truck. A simple test helps: if your goods would fill more than about two-thirds of a 14 ft truck, compare both quotes, because FTL is often close in price and noticeably faster.",
      ],
      table: {
        caption: "Full truck load compared with part load",
        columns: ["", "Full truck load", "Part load"],
        rows: [
          ["Typical load", "2 BHK and up, offices, stock", "1 RK, 1 BHK, single items"],
          ["Pricing", "Per trip for the whole truck", "Per kg or volume, with a minimum"],
          ["Mumbai to Bangalore", "3 – 4 days", "5 – 7 days"],
          ["Transfers on the way", "None", "Possible at a hub"],
          ["Date control", "Fully yours", "Departure may wait for space"],
        ],
      },
    },
    {
      id: "who-books",
      title: "Who Books a Dedicated Truck With Us",
      toc: "Who books FTL",
      body: [
        "Full truck load bookings usually come from three kinds of customers, and each needs something slightly different from the same truck.",
      ],
      cards: [
        { icon: "house", title: "Families moving a full home", text: "A 2 or 3 BHK moving on a job transfer, packed and loaded in a day through our [home shifting services](/home-shifting-services), with the truck reaching the new city before the family has finished settling the old flat." },
        { icon: "building", title: "Offices and shops", text: "Desks, chairs, files and IT equipment loaded after working hours on a Friday and unloaded by Monday morning, with every carton labelled by desk or department." },
        { icon: "warehouse", title: "Businesses and traders", text: "Stock, fixtures or exhibition material moved between a Navi Mumbai godown and another city, with a GST invoice and a lorry receipt for each trip." },
      ],
      after: [
        "If the timing at the destination is uncertain, the truck can be unloaded into [household storage](/warehouse-and-storage) near our office and delivered later, so you are not paying a truck and driver to wait for a flat to be handed over.",
      ],
    },
    {
      id: "highways",
      title: "Highways, Tolls and Heavy-Vehicle Entry Hours",
      toc: "Highways and timings",
      body: [
        "Our trucks start from Roadpali, Kalamboli, right beside the Sion-Panvel highway and a short run from the Mumbai-Pune Expressway, JNPT and the Konkan road south. That position saves time on almost every long-haul trip.",
      ],
      subsections: [
        {
          title: "The main routes out of Mumbai",
          body: [
            "Pune and Bangalore trucks take the Expressway and then NH48 through Satara, Kolhapur and Belagavi. Goa and the Konkan coast go down NH66. Nashik and the north use the Nashik highway over the Kasara ghat, and Nagpur and Vidarbha loads increasingly run on the Samruddhi Mahamarg. Each route has its own page, including [packers and movers from Mumbai to Goa](/packers-and-movers-mumbai-to-goa) and [Mumbai to Nashik shifting](/packers-and-movers-mumbai-to-nashik).",
          ],
        },
        {
          title: "Tolls",
          body: [
            "Every truck runs on FASTag, and highway tolls are charged at actual cost. Larger trucks pay higher toll rates, so tolls are listed as their own line on your quote instead of hidden inside the freight figure.",
          ],
        },
        {
          title: "City entry hours for heavy vehicles",
          body: [
            "Mumbai, Thane, Pune, Bangalore and most large cities limit when heavy trucks may use certain roads, usually around the morning and evening peaks. The exact windows are set by each city's traffic police and change from time to time, so we check both ends before fixing loading and arrival times. Our guide on [heavy vehicle no-entry timings in Mumbai](/blog/no-entry-timing-heavy-vehicles-mumbai) explains how this shapes a moving day.",
          ],
        },
      ],
    },
    {
      id: "process",
      title: "How a Dedicated Truck Move Runs",
      toc: "How it runs",
      tone: "ink",
      body: [
        "Whether it is a family moving to Bangalore or a business sending stock to Delhi, the flow is the same. Here is what to expect from booking to delivery.",
      ],
      steps: [
        { time: "Day 0", title: "Survey and written quote", text: "We assess the load by video call, photos or a visit, choose the truck size and send one written price covering transport, tolls and any packing." },
        { time: "Day before", title: "Timing check", text: "We confirm the loading slot against your society hours and local truck entry rules, and share the driver and vehicle details." },
        { time: "Loading day", title: "Pack, load and seal", text: "Goods are packed, loaded heavy-first with padding between pieces, and the doors are locked. You sign the item list and receive the lorry receipt." },
        { time: "In transit", title: "Updates on the road", text: "The driver stops only for rest and fuel. You can call us any hour of the day or night for the truck's position." },
        { time: "Arrival", title: "Unload and check", text: "The truck is unloaded at your new address and every piece is checked against the list. Furniture is placed and reassembled if it was part of the booking." },
      ],
      after: [
        "Moving a car too? It can travel on a separate carrier through our [car transport services](/car-transport-services), timed to reach the same week as your household goods. For a [free full truck load quote](/contact-us#quote), send us your item list and both addresses.",
      ],
    },
  ],

  faqs: [
    {
      q: "What is full truck load transport?",
      a: "Full truck load, or FTL, means you hire an entire truck for your goods alone. It is loaded once at pickup and driven directly to the destination without carrying anyone else's cargo.",
    },
    {
      q: "How much does a full truck from Mumbai cost?",
      a: "A 14 ft truck to Pune usually costs ₹10,000 to ₹14,000, a 19 to 20 ft truck to Bangalore ₹40,000 to ₹55,000, and a 32 ft container to Delhi ₹70,000 to ₹95,000. Tolls, GST, packing and insurance are extra.",
    },
    {
      q: "Which truck size do I need for a 3 BHK?",
      a: "Most 3 BHK homes fit in a 19 to 20 ft truck. A large 3 BHK with heavy wooden furniture may need a 22 to 24 ft truck. We confirm the size after seeing your item list.",
    },
    {
      q: "Is FTL better than part load?",
      a: "For a 2 BHK or larger, usually yes. FTL is faster, has no transfers on the way and lets you fix the dates. For a 1 RK or a few items, part load is cheaper.",
    },
    {
      q: "How long does a full truck take from Mumbai to Bangalore?",
      a: "Usually 3 to 4 days for the roughly 985 km drive on NH48. Delhi takes 4 to 5 days, and Pune or Nashik same day or the next morning.",
    },
    {
      q: "Do you provide FTL for business goods as well as homes?",
      a: "Yes. We move office furniture, shop stock, exhibition material and warehouse goods by full truck. Business moves get a GST invoice, and we can plan loading at night or on weekends. See our [office relocation services](/office-relocation-services) for office moves.",
    },
    {
      q: "Are tolls included in the full truck load price?",
      a: "Tolls are charged at actual cost and shown as a separate line on your quote. Every truck uses FASTag, so there is no cash handling at toll plazas.",
    },
  ],

  related: [
    "/part-load-transport",
    "/home-shifting-services",
    "/tempo-service-in-mumbai",
    "/car-transport-services",
  ],
  updated: "2026-11-30",
};
