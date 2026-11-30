import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /home-shifting-services (MEMORY.md row #7). Card title on home/menu is
 * "Domestic Relocation"; the page targets "home shifting services in mumbai".
 * Price bands match `pricing.homes` in home.ts (PLACEHOLDER until confirmed).
 */
export const homeShifting: ServicePageContent = {
  slug: "/home-shifting-services",
  name: "Home Shifting",
  metaTitle: "Home Shifting Services in Mumbai, 1 RK to 3 BHK | Sarika Care",
  description: `Home shifting services in Mumbai, Navi Mumbai and Thane: packing, loading, transport and unpacking for 1 RK to 3 BHK homes, quoted in writing. Call ${site.phones[0].short}.`,
  eyebrow: "Domestic relocation",
  h1: "Home Shifting Services in Mumbai, Packed and Moved With Care",
  intro: `Sarika Care moves 1 RK to 3 BHK homes across Mumbai, Navi Mumbai and Thane, and from Mumbai to cities across India. One crew packs, loads, drives and unpacks, so the people who wrapped your glassware are the same people who open the cartons at the other end.`,
  primaryKeyword: "home shifting services in mumbai",
  secondaryKeywords: [
    "house shifting in mumbai",
    "home shifting charges in mumbai",
    "1 bhk shifting",
    "2 bhk shifting charges",
    "3 bhk house shifting",
    "domestic relocation",
    "home shifting navi mumbai",
    "house shifting thane",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1714647211902-bb711d643a17", 1200),
    alt: "Movers carrying packed cartons into a new home during a house shift",
  },
  glance: [
    { label: "Home sizes", value: "1 RK to 3 BHK+" },
    { label: "Local 2 BHK", value: "₹9,000 – ₹15,000" },
    { label: "Typical time", value: "1 day, local" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Our home shifting service in Mumbai covers packing material, packing, loading, a closed vehicle sized to your home, unloading and placing furniture room by room. A local 2 BHK move usually costs **₹9,000 to ₹15,000** and finishes in one day. You get the exact price in writing before you book, built from your own item list.",

  sections: [
    {
      id: "what-is-included",
      title: "What Our House Shifting Service Includes",
      toc: "What's included",
      body: [
        "A house shift has more moving parts than most people expect. The quote you get from us lists each of them, so you can see what you are paying for and nothing turns up as a surprise on the day.",
      ],
      list: {
        style: "check",
        items: [
          "**Packing material:** 5-ply cartons, bubble wrap, foam sheets, stretch film and furniture blankets, all brought by the crew",
          "**Room-by-room packing**, with every carton labelled by room and contents",
          "**Dismantling and refitting** of standard beds, wardrobes and tables",
          "**Loading** with straps and padding, heavy items at the base and fragile cartons on top",
          "**A closed vehicle** sized to your home, so goods stay dry in the monsoon",
          "**Unloading and placement** in the right rooms, and beds reassembled the same day",
          "**Unpacking** of kitchen and essentials on request, with the packing waste taken away",
          "**A lorry receipt and item list** that travel with your goods",
        ],
      },
      after: [
        "If you only need part of this, such as a crew to pack while you arrange your own vehicle, our [packing and unpacking services](/packing-and-unpacking-services) can be booked on their own. For a few items with no packing at all, a [tempo service in Mumbai](/tempo-service-in-mumbai) is usually the cheaper route.",
      ],
    },
    {
      id: "charges",
      title: "Home Shifting Charges in Mumbai by Home Size",
      toc: "Charges by home size",
      tone: "panel",
      body: [
        "Most of the price comes from three things: how much you own, how far it travels, and how easy the two buildings are to load. The bands below cover packing material, labour and transport for a typical home of each size.",
      ],
      table: {
        caption: "Indicative home shifting charges, 2026",
        columns: ["Home size", "Same area", "Across Mumbai region", "Mumbai to Pune"],
        rows: [
          ["1 RK", "₹4,000 – ₹7,000", "₹6,000 – ₹10,000", "₹10,000 – ₹16,000"],
          ["1 BHK", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000", "₹14,000 – ₹22,000"],
          ["2 BHK", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000", "₹18,000 – ₹30,000"],
          ["3 BHK", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000", "₹25,000 – ₹40,000"],
        ],
        note: "GST, society move-in charges, tolls and optional transit insurance are extra and listed separately on your quote.",
      },
      chart: {
        kind: "split",
        title: "Where the money goes in a typical local 2 BHK move",
        parts: [
          { label: "Crew labour (packing, loading, unloading)", value: 38 },
          { label: "Vehicle, driver and fuel", value: 30 },
          { label: "Packing material", value: 20 },
          { label: "Dismantling, refitting and handling", value: 7 },
          { label: "Tolls, parking and sundries", value: 5 },
        ],
        note: "Indicative split before GST. Your written quote shows each part as its own line.",
      },
      after: [
        "A packed 2 BHK on a fourth-floor walk-up takes more hours and hands than a lightly furnished one with a goods lift, which is why we price from your item list, not a flat rate per BHK.",
      ],
    },
    {
      id: "sizing",
      title: "Sizing a 1 BHK, 2 BHK or 3 BHK Move",
      toc: "Crew, truck and time",
      body: [
        "Here is how we usually plan each home size for a local move. Your own numbers will move up or down with the amount of furniture and how many books, utensils and clothes you have.",
      ],
      table: {
        caption: "Typical crew, vehicle and time by home size (local move)",
        columns: ["Home size", "Cartons", "Crew", "Vehicle", "Pack + load"],
        rows: [
          ["1 RK", "15 – 25", "2 – 3", "Mini tempo or pickup", "2 – 3 hours"],
          ["1 BHK", "25 – 40", "3 – 4", "Pickup or 14 ft truck", "3 – 5 hours"],
          ["2 BHK", "40 – 65", "4 – 5", "14 ft truck", "5 – 7 hours"],
          ["3 BHK", "65 – 100", "5 – 7", "19 – 20 ft truck", "7 – 9 hours"],
          ["4 BHK / bungalow", "100+", "7+", "32 ft container", "1 – 2 days"],
        ],
      },
      chart: {
        kind: "bars",
        title: "Hours on site, packing to doors closed (local move)",
        unit: " hrs",
        bars: [
          { label: "1 RK", value: 3, display: "2 – 3 hrs" },
          { label: "1 BHK", value: 5, display: "3 – 5 hrs" },
          { label: "2 BHK", value: 7, display: "5 – 7 hrs", highlight: true },
          { label: "3 BHK", value: 9, display: "7 – 9 hrs" },
        ],
        note: "Unloading and placement at the new home usually takes about half the packing time.",
      },
    },
    {
      id: "buildings",
      title: "Societies, Goods Lifts and Walk-Up Buildings",
      toc: "Building types",
      body: [
        "In this city the building often decides the day more than the distance does. We ask about both buildings when we quote, because it changes the crew size, the time and sometimes the vehicle.",
      ],
      subsections: [
        {
          title: "Housing societies with a goods lift",
          body: [
            "Most towers in Kharghar, Ghodbunder Road and Powai have a service lift and fixed shifting hours, often 9 am to 6 pm with a break at lunch. We book the lift slot through your society office a day ahead, pad the lift walls, and carry a copy of your society NOC so the guard at the gate has no reason to stop the truck.",
          ],
        },
        {
          title: "Walk-ups, chawls and older buildings",
          body: [
            "Older buildings in Byculla, Dadar or Kalyan West often have narrow stairs and no lift. We add one or two people to the crew, take larger furniture apart before it goes down, and use rope and shoulder straps for almirahs. A second-floor walk-up adds roughly an hour to a 2 BHK move; a fourth floor adds two.",
          ],
        },
        {
          title: "New towers in Navi Mumbai and Thane",
          body: [
            "Fresh possessions in Ulwe, Panvel or Thane West come with their own rules: a fit-out deposit, protected lift lobbies, sometimes a move-in date per wing. Send us the society's guidelines and we plan around them. With our office in Roadpali, Kalamboli, Navi Mumbai moves are the quickest for us to schedule.",
          ],
        },
      ],
    },
    {
      id: "moving-day",
      title: "How a Local 2 BHK Move Runs, Hour by Hour",
      toc: "Moving day timeline",
      tone: "ink",
      body: [
        "This is a real-world plan for a 2 BHK moving about 15 km inside the Mumbai region, starting at 8 am. Longer distances or tight society hours shift the times, and we confirm the plan with you the evening before.",
      ],
      steps: [
        { time: "8:00 am", title: "Crew arrives and walks the home", text: "The supervisor confirms the item list with you, marks what stays behind, and sets aside your essentials box and valuables." },
        { time: "8:30 am", title: "Kitchen and fragile items first", text: "Glassware, crockery and pooja items are wrapped piece by piece while a second team starts on books and clothes." },
        { time: "11:00 am", title: "Furniture dismantled and wrapped", text: "Beds and wardrobes come apart, screws go into labelled bags, and everything gets blankets and stretch film." },
        { time: "1:00 pm", title: "Loading", text: "Heavy furniture goes in first, cartons are stacked by room, and the load is strapped and padded." },
        { time: "2:30 pm", title: "Drive to the new home", text: "You get the vehicle number and the supervisor's phone number. Most local drives take 45 to 90 minutes." },
        { time: "4:00 pm", title: "Unloading and setting up", text: "Cartons go to their labelled rooms, beds are refitted first, and we walk through the item list with you before leaving." },
      ],
    },
    {
      id: "intercity",
      title: "Domestic Relocation From Mumbai to Another City",
      toc: "Moving to another city",
      body: [
        "When the move leaves Mumbai, the packing gets heavier and the planning gets longer. Cartons are double-taped, furniture corners get extra foam, and the load is strapped for highway braking and ghat roads. You choose between a dedicated truck that carries only your goods and a shared truck where you pay for the space you use.",
        "We drive most often to Pune, Nashik, Goa, Hyderabad and Bangalore. Each route has its own page with distance, transit time and charges, starting with [packers and movers from Mumbai to Pune](/packers-and-movers-mumbai-to-pune) and [house shifting from Mumbai to Bangalore](/packers-and-movers-mumbai-to-bangalore). The full list sits on our [intercity house shifting](/intercity-transport) page.",
      ],
      table: {
        caption: "Dedicated truck or shared truck for an intercity home move",
        columns: ["", "Dedicated truck", "Shared truck (part load)"],
        rows: [
          ["Best for", "2 BHK and larger, fixed dates", "1 RK, 1 BHK or a few items"],
          ["Price", "Whole truck, higher", "Your share of space, lower"],
          ["Transit", "Direct, fastest", "1 – 3 days longer"],
          ["Handling", "Loaded once, unloaded once", "May share a truck with other loads"],
        ],
      },
      after: [
        "For a smaller load, read how [part load transport from Mumbai](/part-load-transport) works. If you are bringing a vehicle, we can add [car transport](/car-transport-services) or [bike transport](/bike-transport-services) to the same booking, and if the new home is not ready yet, we can hold everything in [household storage](/warehouse-and-storage) until it is.",
      ],
    },
    {
      id: "prepare",
      title: "How to Get Your Home Ready for Shifting Day",
      toc: "Getting ready",
      body: [
        "A little preparation saves hours on the day and keeps the bill where the quote put it. This is the short list we send every family after booking.",
      ],
      cards: [
        { icon: "calendar", meta: "7 days before", title: "Sort and tell the society", text: "Give away what you don't want to move, and get the NOC or shifting permission from both societies. Book the goods lift if there is one." },
        { icon: "clipboard", meta: "3 days before", title: "Book your technicians", text: "AC uninstallation, geyser, gas and water purifier need your own technician. Use up frozen food and stop new grocery deliveries." },
        { icon: "package", meta: "The night before", title: "Pack a personal bag", text: "Keep jewellery, cash, documents, medicines, chargers and a change of clothes with you, not in the truck. Defrost and dry the fridge." },
        { icon: "house", meta: "On the day", title: "Stay for the walk-through", text: "Be there when the supervisor checks the item list at both ends, and point out anything you want handled with extra care." },
      ],
      callout: {
        title: "Moving with elderly parents, small children or pets?",
        text: "Tell us when you book. We pack the rooms they use last, keep one room quiet until the end, and pack a separate essentials box for them that rides on top of the load.",
      },
    },
  ],

  faqs: [
    {
      q: "How much do home shifting services cost in Mumbai?",
      a: "For a local move within the same area, a 1 RK usually costs ₹4,000 to ₹7,000, a 1 BHK ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. Moving across the region costs a little more. The final price is the written quote we send after seeing your item list.",
    },
    {
      q: "Can you shift a 2 BHK in one day?",
      a: "Yes. A local 2 BHK move usually takes five to seven hours from packing to loading, and unloading is done the same evening. Very full homes, walk-ups or strict society hours can stretch it, in which case we pack the day before.",
    },
    {
      q: "Do you provide house shifting in Navi Mumbai and Thane?",
      a: "Yes. Navi Mumbai is our home zone, with the office in Roadpali, Kalamboli. We also shift homes daily across Thane, Kalyan, Dombivli and Badlapur, and between any of these and Mumbai.",
    },
    {
      q: "Is packing material included in the home shifting price?",
      a: "Yes. Cartons, bubble wrap, foam, stretch film and furniture blankets are included in every quote. Wooden crates for marble tops, large mirrors or idols are quoted separately if you need them.",
    },
    {
      q: "What should I not pack in the truck?",
      a: "Keep cash, jewellery, documents, laptops, medicines and anything irreplaceable with you. We also cannot carry gas cylinders with gas in them, fuel, paint thinners or other flammables.",
    },
    {
      q: "How far ahead should I book house shifting?",
      a: "Three to four days ahead is fine for most local moves. For month-end dates, weekends or a move to another city, book about a week ahead. We still take short-notice moves when a crew and vehicle are free; call us on 80803 45301.",
    },
    {
      q: "Can I get a quote without a home visit?",
      a: "Yes. Send photos of each room or an item list on WhatsApp, or show us the home on a short video call. Most people get their written quote the same day. You can also ask for a [free moving quote](/contact-us#quote) online.",
    },
  ],

  related: [
    "/packing-and-unpacking-services",
    "/car-transport-services",
    "/warehouse-and-storage",
    "/part-load-transport",
  ],
  updated: "2026-11-30",
};
