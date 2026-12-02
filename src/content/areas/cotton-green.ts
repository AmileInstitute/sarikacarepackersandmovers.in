import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-cotton-green (MEMORY.md §5.3B row B22; client wrote
 * "Cottan Green"). Short-format page (~700 main words). Angle: vacating staff
 * and port quarters on a fixed date: working back from the handover day,
 * inspection, keys and meter readings.
 */
export const cottonGreen: AreaPageContent = {
  slug: "/packers-and-movers-in-cotton-green",
  name: "Packers and Movers in Cotton Green",
  metaTitle: "Packers and Movers in Cotton Green, Quarters Moves | Sarika Care",
  description: `Packers and movers in Cotton Green for families vacating staff or port quarters by a fixed date, with the move planned back from handover day. Call ${site.phones[0].short}.`,
  eyebrow: "Harbour line · Cotton Green · Kalachowki",
  h1: "Packers and Movers in Cotton Green for Quarters With a Handover Date",
  intro:
    "Around Cotton Green, many families live in staff or port quarters that must be handed back on a fixed date, after a transfer, a retirement or an allotment elsewhere. The date does not move, so the plan cannot slip. Sarika Care works back from your handover day and leaves the quarters empty and swept in time for the inspection.",
  primaryKeyword: "packers and movers in cotton green",
  secondaryKeywords: [
    "packers and movers in cottan green",
    "movers and packers kalachowki",
    "vacating staff quarters shifting",
    "house shifting in cotton green",
    "packers and movers sewri cotton green",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1769477145932-edd5a9d7567c", 1200),
    alt: "A mover unloading a family's cartons from a truck onto a trolley",
  },
  glance: [
    { label: "Covers", value: "Cotton Green, Kalachowki, Ghodapdeo, Sewri edge" },
    { label: "From our office", value: "≈ 30 km, 55 – 90 min" },
    { label: "Plan", value: "Worked back from handover day" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves families out of staff and port quarters in Cotton Green by a fixed handover date. We book the move two days before the date, so there is a full day spare for cleaning, meter readings and the inspection. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Cotton Green",
    alternateNames: ["Cottan Green", "Cotton Green Station", "Kalachowki"],
    localities: ["Kalachowki", "Ghodapdeo", "Abhyudaya Nagar", "Sewri edge", "Port Trust colonies"],
    postalCodes: ["400033"],
    geo: { lat: 18.9866, lng: 72.8435 },
  },

  sections: [
    {
      id: "countdown",
      title: "Working Back From the Handover Date",
      toc: "Countdown",
      tone: "panel",
      body: [
        "Once you have the vacating letter, the rest follows from the handover date. This is the plan we use for most quarters moves.",
      ],
      steps: [
        { title: "Book the move", text: "Fix the moving day two days before handover, and the survey within the week.", time: "3 – 4 weeks before" },
        { title: "Sort and sell", text: "Decide what goes, what is sold and what is given away. Fittings that belong to the quarters stay.", time: "2 weeks before" },
        { title: "Packing day", text: "The crew packs everything except what you need for one night.", time: "3 days before" },
        { title: "Moving day", text: "Loading, transport and unloading at the new home.", time: "2 days before" },
        { title: "Spare day", text: "Cleaning, final meter readings, photos of each room and keys ready.", time: "1 day before" },
      ],
    },
    {
      id: "handover",
      title: "What to Leave and What to Take",
      toc: "Handover",
      body: [
        "Quarters usually come with fittings that are listed in the allotment papers: fans, tube lights, geysers, kitchen platforms and sometimes cupboards. These stay. Our crew takes down only what you bought yourself, such as extra lights, curtain rods or a water purifier, and we leave the walls neat. Take photos of every room on the spare day, with meter readings, in case a question comes up later.",
      ],
    },
    {
      id: "nearby",
      title: "Cotton Green, Kalachowki and Nearby",
      toc: "Nearby",
      body: [
        "The area mixes old port colonies, chawls in Kalachowki and newer towers towards Sewri. Neighbours can read about [Currey Road tower moves measured for lift size](/packers-and-movers-in-currey-road) and [Byculla move-ins with heavy furniture from Mazgaon](/packers-and-movers-in-byculla).",
      ],
    },
  ],

  faqTitle: "Cotton Green Shifting Questions, Answered",
  faqs: [
    {
      q: "How early should I book a move out of staff quarters?",
      a: "Book three to four weeks before the handover date, as soon as you have the vacating letter. We fix the moving day two days before handover, so a full day is left for cleaning, meter readings and the inspection. Month-end dates fill fastest.",
    },
    {
      q: "Will you remove fittings from the quarters?",
      a: "Only the ones you bought yourself, like extra lights, curtain rods or a water purifier. Fans, geysers, tube lights and anything listed in the allotment papers belong to the quarters and stay. We leave the walls neat after taking things down.",
    },
    {
      q: "Can you move us if we get a short vacating notice?",
      a: "Yes. With a week's notice, we can usually pack and move a 2 BHK in two days. With less, we bring a larger crew and pack and move on the same day. Share the handover date when you call, and we will tell you which plan fits.",
    },
    {
      q: "How much do packers and movers in Cotton Green charge?",
      a: "Within Mumbai, a 1 BHK usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. Moves to Navi Mumbai or Thane cost a little more. GST and building charges are separate lines on the written quote.",
    },
    {
      q: "Can you store our goods if the new home is not ready?",
      a: "Yes. If the handover date comes before your new flat is ready, we move your goods into our storage, packed and listed, and deliver them when you are ready. Storage is charged by the month, and the delivery is a separate move on the quote.",
    },
    {
      q: "Do you give a bill for a transfer reimbursement?",
      a: "Yes. We give a GST invoice with packing, transport, insurance and other charges on separate lines, along with the lorry receipt for moves to another city. Many offices ask for these to approve a transfer claim, so tell us their format in advance.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-currey-road", anchor: "Currey Road packers who check lift sizes first", text: "Will it fit?" },
    { slug: "/packers-and-movers-in-chinchpokli", anchor: "Kalachowki to Thane shifting via Chinchpokli", text: "Best months and moves out." },
    { slug: "/packers-and-movers-in-byculla", anchor: "Agripada and Byculla East home shifting", text: "Society rules and old homes." },
    { slug: "/packers-and-movers-in-sandhurst-road", anchor: "Umarkhadi transit-flat moves near Sandhurst Road", text: "Redevelopment and storage." },
    { slug: "/packers-and-movers-in-masjid-bunder", anchor: "Masjid Bunder market shifting at dawn", text: "Shops and godowns." },
    { slug: "/packers-and-movers-in-csmt", anchor: "CSMT office and flat moves in Fort", text: "Heritage buildings." },
    { slug: "/packers-and-movers-in-kings-circle", anchor: "Kings Circle shifting for tailors and tutors", text: "Home businesses." },
    { slug: "/packers-and-movers-in-gtb-nagar", anchor: "Shifting within a GTB Nagar colony by trolley", text: "Short moves without a truck." },
    { slug: "/packers-and-movers-in-sion", anchor: "Same-day shifting from Sion", text: "Urgent moves." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Dadar moves around Chaitya Bhoomi crowds", text: "Timing and small moves." },
    { slug: "/packers-and-movers-in-mankhurd", anchor: "Mankhurd Trombay quarters and Kalamboli storage moves", text: "Gateway to Navi Mumbai & Pune." },
    { slug: "/packers-and-movers-in-wadala", anchor: "Wadala East towers and Sewri Atal Setu corridor from Cotton Green", text: "Harbour line north." },
  ],
  related: ["/home-shifting-services", "/warehouse-and-storage", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
