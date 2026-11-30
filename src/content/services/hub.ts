import { images } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /services hub (MEMORY.md row #6). Targets "packers and movers services in mumbai".
 * The services grid itself is rendered from `services` in home.ts (see app/services/page.tsx).
 * Price bands mirror the individual service pages (PLACEHOLDER until confirmed).
 */
export const servicesHub: ServicePageContent = {
  slug: "/services",
  name: "Services",
  metaTitle: "Packers and Movers Services in Mumbai | Sarika Care",
  description: `Packers and movers services in Mumbai, Navi Mumbai and Thane: home shifting, office moves, packing, car and bike transport, storage, trucks. Call ${site.phones[0].short}.`,
  eyebrow: "What we do",
  h1: "Packers and Movers Services in Mumbai, Navi Mumbai & Thane",
  intro: `Ten moving services, one crew and one written quote. For ${site.experienceYears} years Sarika Care has packed and shifted homes, offices, cars and bikes from our office in Roadpali, Kalamboli, and we answer the phone 24 hours a day.`,
  primaryKeyword: "packers and movers services in mumbai",
  secondaryKeywords: [
    "moving services in mumbai",
    "packing and moving services",
    "shifting services navi mumbai",
    "relocation services thane",
    "moving services compared",
    "home move cost mumbai",
  ],
  serviceType: "Moving and relocation services",
  image: {
    src: images.hero,
    alt: "A closed container truck on a coastal highway at sunset",
  },
  glance: [
    { label: "Services", value: "10, one team" },
    { label: "Experience", value: `${site.experienceYears} years` },
    { label: "Local moves", value: "Mumbai region" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care's packers and movers services in Mumbai cover **home shifting, office relocation, packing and unpacking, car and bike transport, storage, tempo and truck hire, part load, full truck load and international relocation**. You can book one service or combine several, and every booking starts with a written quote that names each charge.",

  sections: [
    {
      id: "which-service",
      title: "Which Moving Service Do You Need?",
      toc: "Find your service",
      body: [
        "Most people know where they are going and roughly when. Fewer know which kind of move fits. Start from your situation in the left column and the table points you to the service, and to the page that explains it in detail.",
      ],
      table: {
        caption: "Match your move to a service",
        columns: ["Your situation", "Service to book", "How it is priced"],
        rows: [
          ["Moving a full home, locally or to another city", "[Home shifting services](/home-shifting-services)", "Per move, from your item list"],
          ["Shifting an office, shop or clinic", "[Office relocation services](/office-relocation-services)", "Per workstation or per move"],
          ["You only want the packing done", "[Packing and unpacking services](/packing-and-unpacking-services)", "Per home or per item"],
          ["Taking your car to a new city", "[Car transport services](/car-transport-services)", "Per car, by route and carrier"],
          ["Sending a bike or scooter", "[Bike transport](/bike-transport-services)", "Per bike, by route"],
          ["New home not ready yet", "[Household storage](/warehouse-and-storage)", "Per month, by volume"],
          ["A few items, no packing needed", "[Tempo service in Mumbai](/tempo-service-in-mumbai)", "Per trip, by vehicle"],
          ["A small load going to another city", "[Part load transport](/part-load-transport)", "By weight or volume"],
          ["A large load needing its own truck", "[Full truck load transport](/full-truck-load-transport)", "Per truck, by route"],
          ["Moving abroad", "[International relocation](/international-relocation-services)", "Per shipment, by volume"],
        ],
      },
      after: [
        "Not sure where you fit? Describe the move on a call and we will tell you which option costs less. A 1 BHK going to Pune, for example, is often cheaper as a shared part load than as a whole truck, if your dates are flexible by a day or two.",
      ],
    },
    {
      id: "charges",
      title: "Packers and Movers Charges in Mumbai Across Services",
      toc: "Charges compared",
      tone: "panel",
      body: [
        "Each service is priced differently because each one uses different resources. A tempo trip is mostly vehicle time. A house move is mostly crew hours and packing material. Storage is space over time. These starting bands give you a fair idea before you ask for a quote.",
      ],
      table: {
        caption: "Indicative starting prices by service, 2026",
        columns: ["Service", "Typical range", "Main cost driver"],
        rows: [
          ["Local 1 BHK home shift", "₹6,000 – ₹10,000", "Crew hours and floors"],
          ["Local 2 BHK home shift", "₹9,000 – ₹15,000", "Volume and building access"],
          ["Packing only, 2 BHK", "₹4,000 – ₹7,000", "Cartons and fragile items"],
          ["Car, Mumbai to Pune (open carrier)", "₹4,500 – ₹7,500", "Distance and carrier type"],
          ["Bike, Mumbai to Pune", "₹2,500 – ₹4,000", "Distance and packing"],
          ["Storage, 1 BHK goods", "₹2,500 – ₹4,000 / month", "Volume and duration"],
          ["Mini tempo, within Mumbai", "₹1,200 – ₹2,500 / trip", "Vehicle size and distance"],
        ],
        note: "GST, tolls, society charges and optional transit insurance are extra. Your final price is always the written quote for your move.",
      },
      chart: {
        kind: "bars",
        title: "How early to book, by service (comfortable notice)",
        unit: " days",
        bars: [
          { label: "Tempo hire", value: 1, display: "Same day – 1 day" },
          { label: "Local home shift", value: 4, display: "3 – 4 days" },
          { label: "Car or bike transport", value: 5, display: "3 – 5 days" },
          { label: "Intercity home move", value: 7, display: "About 1 week", highlight: true },
          { label: "Office relocation", value: 21, display: "2 – 4 weeks" },
          { label: "International move", value: 45, display: "4 – 8 weeks" },
        ],
        note: "Month-end dates and weekends fill first. We take short-notice jobs whenever a crew and vehicle are free.",
      },
    },
    {
      id: "standards",
      title: "What Every Sarika Care Service Includes",
      toc: "Our standard on every job",
      body: [
        "Whether you book a single tempo trip or a full 3 BHK move to Bangalore, a few things stay the same. They are the reason the word Care sits in our name, and they are written into how our supervisors run every job.",
      ],
      list: {
        style: "check",
        items: [
          "**A written quote before you book**, with every extra named, so the price on the day matches the price you agreed to",
          "**One supervisor** who stays reachable on the phone from the first call until the last carton is inside",
          "**Our own crew**, trained in our packing methods, handling your goods from start to finish",
          "**Fragile items packed on their own**, labelled, and loaded on top, never under heavy furniture",
          "**Updates on call or WhatsApp**, at any hour, while your goods are on the road",
          "**A walk-through at both ends**, so you check the item list with us before we leave",
        ],
      },
      after: [
        "If something does go wrong, you have one company to call and one person who knows your move, instead of a chain of subcontractors. Our [terms and conditions](/terms-and-conditions) set out how damage claims are reported and settled.",
      ],
    },
    {
      id: "combine",
      title: "Combining Services in One Booking",
      toc: "Combine services",
      body: [
        "Many moves need more than one thing. When services are booked together, one supervisor plans the whole job, the same crew handles your goods, and you get a single quote instead of three separate bills from three companies.",
      ],
      cards: [
        { icon: "house", title: "Home shift plus car or bike", text: "Your vehicle travels on a carrier while the household goes by truck, timed so both reach the new city within a day of each other. See [car transport from Mumbai](/car-transport-services)." },
        { icon: "warehouse", title: "Move out now, move in later", text: "When the old lease ends before the new flat is ready, we pack once, keep everything in [storage between two homes](/warehouse-and-storage) and deliver when you have the keys." },
        { icon: "building", title: "Weekend office move with IT packing", text: "Desks and files move on Saturday, systems are packed in anti-static wrap, and the team logs in on Monday. Read about [office shifting services in Mumbai](/office-relocation-services)." },
        { icon: "packageOpen", title: "Packing only, your own vehicle", text: "Some families have a vehicle arranged through work. We send a packing crew with material and leave the transport to you, through our [packing only service](/packing-and-unpacking-services)." },
      ],
    },
    {
      id: "local-intercity-abroad",
      title: "Local, Intercity or Abroad: How the Service Changes",
      toc: "Local vs intercity vs abroad",
      tone: "ink",
      body: [
        "The same sofa needs different care depending on how far it travels. Here is what changes as the distance grows.",
      ],
      cards: [
        { icon: "map", meta: "Within the region", title: "Local moves", text: "Single-layer packing, one loading and one unloading, usually finished in a day. Planning is about society hours, goods lifts and truck timings on city roads." },
        { icon: "route", meta: "Across India", title: "Intercity moves", text: "Double-taped cartons, extra corner foam, a strapped load built for highway braking, and a lorry receipt. You choose a dedicated truck or a shared part load. A small load can go by [part load transport](/part-load-transport)." },
        { icon: "globe", meta: "Overseas", title: "International moves", text: "Export-standard packing, a numbered inventory for customs, and a shipment arranged from your door. Timelines run in weeks. Read how [international packers and movers in Mumbai](/international-relocation-services) work." },
      ],
    },
    {
      id: "choosing",
      title: "How to Choose Moving Services in Mumbai",
      toc: "How to choose",
      body: [
        "Quotes from different movers can look similar until moving day, when the extras appear. A few checks before you book protect you from the most common problems we hear about from families who come to us after a bad experience.",
      ],
      list: {
        style: "check",
        items: [
          "The quote is **in writing** and built from your item list, not a guess over the phone",
          "Packing material, labour and transport are named as **included or extra**",
          "GST, tolls, society charges and insurance are listed **by name**",
          "The company has an **office you can visit**, and a landline or fixed number",
          "A **lorry receipt and item list** are handed over before the truck leaves",
          "Advance payment is **modest**; be wary of a large advance for a low price",
        ],
      },
      after: [
        "You can read more about how we work on our [about Sarika Care](/about-us) page, or walk into the office in Atlaantis Aura, Sector 17, Roadpali, and talk to us in person. The [packers and movers FAQ](/faq) answers the questions people ask most before booking.",
      ],
    },
    {
      id: "areas",
      title: "Where Our Moving Crews Work",
      toc: "Areas we cover",
      body: [
        "Our office is in Roadpali, Kalamboli, so Navi Mumbai is the zone we reach fastest: [packers and movers in Kharghar](/packers-and-movers-in-kharghar), Kamothe, Panvel, Ulwe, Nerul and CBD Belapur. Every day our crews also work across Mumbai's western, central and harbour suburbs, and in Thane, Kalyan, Dombivli and Badlapur.",
        "For moves out of the region, the busiest routes are Mumbai to Pune, Nashik, Goa, Hyderabad and Bangalore. Within the city, our locality pages cover the buildings and timings of each area, such as [packers and movers in Byculla](/packers-and-movers-in-byculla) and [packers and movers in CSMT and Fort](/packers-and-movers-in-csmt); the full list of localities is in the [areas we serve](/#areas) section of our home page.",
      ],
    },
  ],

  faqs: [
    {
      q: "What services do packers and movers in Mumbai provide?",
      a: "A full-service mover like Sarika Care handles home shifting, office relocation, packing and unpacking, car and bike transport, storage, tempo and truck hire, part load and full truck load transport, and international relocation. You can book one or combine them in a single quote.",
    },
    {
      q: "Which is cheaper for a small move: part load or a full truck?",
      a: "For a 1 RK, a 1 BHK or a few items going to another city, part load is usually cheaper because you pay only for the space you use. It takes one to three days longer. For a 2 BHK or larger, a dedicated truck is often similar in price and faster.",
    },
    {
      q: "Do you provide services in Navi Mumbai and Thane?",
      a: "Yes. Our office is in Roadpali, Kalamboli, Navi Mumbai, and we work across Navi Mumbai, Mumbai, Thane, Kalyan, Dombivli and Badlapur, plus intercity routes from Mumbai.",
    },
    {
      q: "Can I book only packing, or only a vehicle?",
      a: "Yes. Book our packing and unpacking service if you have your own transport, or a tempo or truck with a driver if your goods are already packed. Both are priced on their own.",
    },
    {
      q: "Are your services available at night or on Sundays?",
      a: `Yes. We are available 24 hours a day, 7 days a week on ${site.phones[0].short} and ${site.phones[1].short}. Night moves are common for offices and for buildings with strict daytime rules.`,
    },
    {
      q: "Is transit insurance included?",
      a: "Goods-in-transit insurance is optional and quoted separately, usually as a small percentage of the declared value of your goods. We recommend it for intercity moves and for high-value items.",
    },
    {
      q: "How long has Sarika Care been providing moving services?",
      a: `${site.experienceYears} years. Over that time our crews have moved homes, offices, cars and bikes across Navi Mumbai, Mumbai and Thane, and driven household goods from Mumbai to cities across India.`,
    },
    {
      q: "How do I get a quote for more than one service?",
      a: "Tell us everything you need in one message: both addresses, the date, your item list or room photos, and any vehicle or storage needs. You get one written quote covering all of it. Start with a [free moving quote](/contact-us#quote).",
    },
  ],

  related: [],
  updated: "2026-11-30",
};
