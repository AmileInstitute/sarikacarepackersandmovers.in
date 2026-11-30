import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /international-relocation-services (MEMORY.md §6 A2). One of the client's
 * four "best" services. NOT fully confirmed (MEMORY.md §7): sea vs air, customs
 * in-house vs partner, door-to-door vs port. Copy is written so every claim
 * holds either way: the written quote confirms mode, customs handling and
 * delivery point. No international price numbers until Sarika Care confirms them.
 */
export const internationalRelocation: ServicePageContent = {
  slug: "/international-relocation-services",
  name: "International Relocation",
  metaTitle: "International Packers and Movers in Mumbai | Sarika Care",
  description: `International packers and movers in Mumbai: export-standard packing, inventory and your overseas shipment arranged from your door. Call ${site.phones[0].short}.`,
  eyebrow: "Moving abroad",
  h1: "International Packers and Movers in Mumbai for Your Move Abroad",
  intro:
    "Moving abroad from Mumbai for a job, studies or to join family? Sarika Care packs your household goods to export standard at your home, prepares a detailed inventory, and arranges the shipment from your door, so the things you choose to take arrive ready to use in your new country.",
  primaryKeyword: "international packers and movers in mumbai",
  secondaryKeywords: [
    "international relocation services",
    "moving abroad from mumbai",
    "sea freight vs air freight household goods",
    "export packing",
    "shipping household goods overseas",
    "customs documents for moving abroad",
  ],
  serviceType: "International household goods relocation",
  image: {
    src: photo("1578575437130-527eed3abbec", 1200),
    alt: "A container ship at port carrying household goods shipped overseas from Mumbai",
  },
  glance: [
    { label: "Packing", value: "Export standard" },
    { label: "Shipping", value: "Sea or air" },
    { label: "Inventory", value: "Itemised, numbered" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "As international packers and movers in Mumbai, we pack your household goods to **export standard** at your home, prepare a numbered inventory for customs, and arrange the shipment by **sea or air** from your door. Your written quote confirms the shipping mode, how customs clearance is handled and whether delivery is to your new door or the destination port.",

  sections: [
    {
      id: "what-we-do",
      title: "What Our International Relocation Service Covers",
      toc: "What's covered",
      body: [
        "People moving abroad from Mumbai are often professionals starting a new job in the Gulf, Singapore, the UK or North America, students heading out for a master's degree, or parents going to live with children settled overseas. Each needs something different: a full home, a few cartons, or a small shipment of things that matter.",
        "An overseas move has more steps than a move within India, and most of them happen before the cartons leave your home. This is the part we take on directly, from our team in Roadpali, Kalamboli.",
      ],
      list: {
        style: "check",
        items: [
          "**A survey** of your home in person or on video, to work out volume and what is worth shipping",
          "**Export-standard packing** with heavier cartons, moisture protection and wooden crating where needed",
          "**A numbered inventory** listing every carton and its contents, which customs at both ends will ask for",
          "**Loading at your door** and transport to the port, airport or consolidation warehouse",
          "**Arranging the shipment** by sea or air, as agreed in your quote",
          "**Guidance on documents** you need to prepare, with a checklist for your destination",
        ],
      },
      after: [
        "Before you book, we confirm in writing who handles export and import customs clearance, and whether the shipment is delivered to your new home or held for collection at the destination port. Ask us about this at the survey stage so you can plan around it.",
      ],
    },
    {
      id: "sea-vs-air",
      title: "Sea Freight vs Air Freight for Household Goods",
      toc: "Sea vs air freight",
      tone: "panel",
      body: [
        "Most household moves abroad go by sea because it carries large volumes at a far lower cost per cubic foot. Air freight is quicker but priced by weight or volume, whichever is higher, so it suits a small load you need soon after landing.",
        "Sea shipments come in two forms. With **LCL (less than container load)**, your goods share a container with other shipments and you pay for the space you use. With **FCL (full container load)**, a container is yours alone. A 20 ft container holds roughly 1,000 cubic feet of usable space, and a 40 ft container about 2,000.",
      ],
      table: {
        caption: "Typical transit times from Mumbai by region (port to port or airport to airport)",
        columns: ["Destination region", "Sea freight", "Air freight"],
        rows: [
          ["Gulf (UAE, Oman, Qatar)", "1 – 3 weeks", "3 – 5 days"],
          ["Singapore and South-East Asia", "2 – 4 weeks", "3 – 6 days"],
          ["UK and Europe", "5 – 8 weeks", "5 – 8 days"],
          ["Australia and New Zealand", "6 – 9 weeks", "5 – 8 days"],
          ["USA and Canada", "7 – 10 weeks", "6 – 10 days"],
        ],
        note: "General ranges only. Add time at both ends for packing, customs clearance and delivery. Your quote gives the estimate for your exact destination and mode.",
      },
      after: [
        "Many families split the move: a few cartons of essentials by air so the first weeks are comfortable, and the rest of the home by sea. We can pack both shipments on the same day and keep the inventories separate.",
      ],
    },
    {
      id: "volume",
      title: "How Much Will You Ship? Volume by Home Size",
      toc: "Volume guide",
      body: [
        "Shipping costs follow volume, so the most useful decision you make is what to take. Large furniture often costs more to ship than to buy again, while personal items, books, artwork, a good mattress or a family heirloom are usually worth sending.",
      ],
      chart: {
        kind: "bars",
        title: "Typical shipping volume by home size, full household",
        unit: " cft",
        bars: [
          { label: "Student / 1 room", value: 150, display: "100 – 200 cft" },
          { label: "1 BHK", value: 350, display: "250 – 400 cft" },
          { label: "2 BHK", value: 600, display: "450 – 700 cft", highlight: true },
          { label: "3 BHK", value: 1000, display: "750 – 1,100 cft" },
          { label: "4 BHK", value: 1500, display: "1,200 – 1,600 cft" },
        ],
        note: "Rough guide for a full household. Most families ship far less by leaving large furniture and appliances behind. Under about 1,000 cft, LCL is usually the economical choice; around 1,000 cft a 20 ft container starts to make sense.",
      },
      after: [
        "Appliances deserve a second look. Voltage, plug type and frequency differ in many countries: the USA and Canada run on 110 to 120 volts, for example. A fridge or washing machine bought in India may not suit the new home, and it takes a lot of space in a container. Things you leave behind can go to family in another city through our [part load transport from Mumbai](/part-load-transport), and a car you are not taking can be moved to a relative with our [car transport services](/car-transport-services).",
      ],
    },
    {
      id: "packing",
      title: "Export Packing: Built for Weeks at Sea",
      toc: "Export packing",
      body: [
        "A container crossing the Arabian Sea and the Indian Ocean goes through heat, humidity and repeated handling at ports. Export packing is heavier than domestic packing for that reason.",
      ],
      cards: [
        { icon: "package", meta: "Every carton", title: "Heavier cartons, sealed tight", text: "Export-grade cartons, double-taped, with fragile items wrapped individually in paper, bubble wrap and foam." },
        { icon: "boxes", meta: "Moisture", title: "Protection from humidity", text: "Furniture and fabrics wrapped in plastic and stretch film, with moisture protection inside cartons where needed, so nothing arrives musty." },
        { icon: "container", meta: "On request", title: "Wooden crating", text: "Custom crates for artwork, mirrors, marble, idols and electronics. Many countries require treated or certified wood for crates, which we plan for." },
        { icon: "clipboard", meta: "For customs", title: "Numbered inventory", text: "Each carton is numbered and listed with its contents and value. You sign the inventory and keep a copy for both customs offices." },
      ],
    },
    {
      id: "documents",
      title: "Customs Documents for Moving Abroad",
      toc: "Documents",
      tone: "ink",
      body: [
        "Customs rules for household goods are set by the destination country and change from time to time. Some countries allow used personal effects duty free for people taking up residence, others limit what you can bring and when. Always check the official guidance of your destination country's customs authority before you pack. These are the documents most moves need.",
      ],
      steps: [
        { title: "Passport copy", text: "Copies of the passports of everyone moving, with the pages showing personal details and the latest entry or exit stamps." },
        { title: "Visa or residence permit", text: "A copy of your work visa, student visa, residence permit or proof of the right to live in the destination country." },
        { title: "Signed inventory and valuation", text: "The numbered packing list we prepare, signed by you, with a value for the shipment." },
        { title: "PAN and Indian address proof", text: "Usually needed for export paperwork on the Indian side." },
        { title: "Destination forms", text: "Many countries have their own declaration forms for household goods, often filed through the customs broker at the destination." },
        { title: "Address at the destination", text: "Your new address or a contact address, and a local phone number if you have one." },
      ],
      callout: {
        title: "Items that often cause trouble",
        text: "Food, seeds, plants, soil, unprocessed wood, medicines in bulk, alcohol, and anything made from animal products are restricted in many countries. Australia and New Zealand are particularly strict. Leave them out unless the destination's rules clearly allow them.",
      },
    },
    {
      id: "cost",
      title: "What Decides the Cost of Shipping Household Goods Overseas",
      toc: "Cost factors",
      body: [
        "International moves are priced per shipment, so we quote after the survey. These are the factors that move the price most, roughly in order of weight for a typical sea shipment.",
      ],
      chart: {
        kind: "split",
        title: "Relative weight of cost factors in a typical sea shipment",
        parts: [
          { label: "Volume shipped", value: 35 },
          { label: "Destination and route", value: 25 },
          { label: "Sea or air, LCL or FCL", value: 15 },
          { label: "Destination port charges and delivery", value: 12 },
          { label: "Packing and crating", value: 8 },
          { label: "Insurance", value: 5 },
        ],
        note: "Illustrative weights to show what matters most, not a price breakdown. Your written quote lists every charge for your move.",
      },
      after: [
        `Moving within India first, or holding goods until your visa comes through? Our [household storage](/warehouse-and-storage) keeps your things safe in Navi Mumbai between moves, and our [packing and unpacking services](/packing-and-unpacking-services) can sort what ships, what stays and what goes to family. For the part of the home staying in India, our [home shifting services](/home-shifting-services) can move it on the same day. With ${site.experienceYears} years of moving homes from Mumbai, we would be glad to plan your move abroad: ask for a [free international moving quote](/contact-us#quote), or read more [about Sarika Care](/about-us).`,
      ],
    },
  ],

  faqs: [
    {
      q: "Do you provide international packers and movers services from Mumbai?",
      a: "Yes. We pack your household goods to export standard at your home anywhere in Mumbai, Navi Mumbai or Thane, prepare the inventory, and arrange the shipment by sea or air. Your quote confirms the shipping mode, customs handling and delivery point.",
    },
    {
      q: "Should I ship my household goods by sea or air?",
      a: "Sea freight suits most household moves because it is far cheaper for larger volumes, though it takes weeks. Air freight suits a small load of essentials you need soon after arriving. Many families send a few cartons by air and the rest by sea.",
    },
    {
      q: "How long does shipping household goods abroad take?",
      a: "By sea, roughly 1 to 3 weeks to the Gulf, 5 to 8 weeks to the UK and Europe and 7 to 10 weeks to North America, port to port. Air freight takes about 3 to 10 days. Packing, customs and delivery add time at both ends.",
    },
    {
      q: "Is delivery door to door?",
      a: "It depends on the destination and how the shipment is booked. Your written quote states clearly whether we deliver to your new home or the shipment is cleared and collected at the destination port, so there is no confusion later.",
    },
    {
      q: "Which documents do I need for moving abroad?",
      a: "Usually passport copies, a visa or residence permit, the signed inventory with values, PAN and Indian address proof, and any declaration forms the destination country asks for. Check your destination's official customs guidance, since rules vary by country.",
    },
    {
      q: "Can I ship furniture and appliances overseas?",
      a: "You can, but it is worth weighing up. Large furniture can cost more to ship than to replace, and many appliances will not suit the voltage or plugs in the new country. We help you decide during the survey, and can move whatever stays behind with our other [packers and movers services](/services).",
    },
    {
      q: "How do I get an international moving quote?",
      a: "Call or WhatsApp 80803 45301, or send us your destination city, move date and a list or video of what you plan to take. We can survey in person or on a video call and send a written quote after that.",
    },
  ],

  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/warehouse-and-storage", "/car-transport-services"],
  updated: "2026-11-30",
};
