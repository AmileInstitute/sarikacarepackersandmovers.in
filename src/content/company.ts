/**
 * Copy for the About Us and Contact Us pages, written fresh in the Sarika Care
 * voice. Business details come from site.ts so they stay in one place.
 * Years of experience (15) and 24-hour availability are confirmed by Sarika
 * Care (2026-11-30). Team size and move counts are not: add them only once confirmed.
 */
import { site } from "./site";

const [p1, p2] = site.phones;

/* ───────────────────────── About ───────────────────────── */

export const about = {
  metaTitle: "About Sarika Care Packers and Movers | Roadpali, Kalamboli",
  description: `About Sarika Care Packers and Movers: a moving company in Roadpali, Kalamboli, Navi Mumbai, packing and shifting homes, offices and vehicles. Call ${p1.short}.`,
  eyebrow: "About us",
  h1: "About Sarika Care Packers and Movers",
  intro: `For ${site.experienceYears} years, Sarika Care Packers and Movers has packed and moved homes across the Mumbai region. We work out of a ground-floor shop in ${site.address.building}, Sector 17, Roadpali, Kalamboli. From here our crews pack and move homes, offices and vehicles across Navi Mumbai, Mumbai and Thane, and drive household goods to cities across India.`,

  name: {
    eyebrow: "The name",
    title: "Why “Care” Is in Our Name",
    paras: [
      "A move is rarely just furniture. It is the steel almirah that came with a wedding, the TV still on EMI, the school books a child will need on the first morning in a new home. People remember how those things were handled long after they forget the date they shifted.",
      "The word Care in our name is the standard we hold every move to, whether it is a single room in Kamothe or a full office in Belapur. In practice it comes down to three things.",
    ],
  },

  pillars: [
    {
      icon: "package",
      title: "Care for your things",
      text: "Glassware and pooja items are wrapped one at a time. Furniture gets blankets and stretch film, cartons are packed and labelled room by room, and fragile boxes travel on top, never under a wardrobe.",
    },
    {
      icon: "house",
      title: "Care for your family",
      text: "Tell us who will be at home on packing day, whether that is elderly parents, small children or a pet. We plan the order of rooms around them and pack the everyday essentials box first.",
    },
    {
      icon: "calendar",
      title: "Care for your time",
      text: "You get the price in writing before the date is fixed, a loading time you can plan the day around, and updates on call or WhatsApp while your goods are on the road.",
    },
  ],

  process: {
    eyebrow: "Working with us",
    title: "How a Move With Sarika Care Runs",
    steps: [
      {
        title: "You call, message or walk in",
        text: `Ring ${p1.short} or ${p2.short}, send a WhatsApp, or come to the Roadpali office. Tell us both addresses, the floors and the date you have in mind.`,
      },
      {
        title: "We understand what's moving",
        text: "Share an item list, photos of each room or a short video call. Mention anything heavy, fragile or valuable so it is planned for, not discovered on the day.",
      },
      {
        title: "You get the price in writing",
        text: "Packing, labour, transport and every extra are written down, so the amount on moving day is the amount you agreed to.",
      },
      {
        title: "One crew packs, moves and unloads",
        text: "The team that packs your home loads it, travels with it and unloads it at the new address, then places furniture in the rooms you choose and refits the beds and wardrobes it took apart.",
      },
    ],
  },

  base: {
    eyebrow: "Where we work from",
    title: "A Base Built for Short Hops and Long Drives",
    paras: [
      "Kalamboli sits where the Sion–Panvel Highway meets the start of the Mumbai–Pune Expressway, and the Mumbai–Goa highway begins a few kilometres away at Panvel.",
      "For the families we move, that means a short run to Kharghar, Kamothe, Panvel and Ulwe, a direct road into Mumbai and Thane, and an early start for trucks heading to Pune, Goa and the rest of India.",
    ],
  },
};

/* ───────────────────────── Contact ───────────────────────── */

export const contact = {
  metaTitle: `Contact Sarika Care Packers and Movers | ${p1.short}`,
  description: `Contact Sarika Care Packers and Movers: call ${p1.short} or ${p2.short}, WhatsApp us, or visit Shop No. 4, ${site.address.building}, Sector 17, Roadpali, Kalamboli, Navi Mumbai 410218.`,
  eyebrow: "Contact us",
  h1: "Contact Sarika Care Packers and Movers",
  intro:
    "Call or WhatsApp us 24 hours a day, or walk into our office in Roadpali, Kalamboli. Tell us where you're moving from and to, and we'll come back with a clear price in writing.",

  checklist: {
    title: "What to Send for an Accurate Quote",
    intro: "The more we know up front, the closer the quote is to the final bill. These five details cover most moves.",
    items: [
      { title: "Both addresses", text: "Area and building name at each end, the floor, and whether there is a lift the crew can use." },
      { title: "What's moving", text: "An item list, photos of each room or a short video call. Note big pieces like a sofa set, fridge or double bed." },
      { title: "Your date", text: "The day you want to move and how flexible it is. Month-end dates fill up first." },
      { title: "Special items", text: "A car or bike, a piano, an aquarium, plants, or anything that needs crating or extra care." },
      { title: "Building rules", text: "Society shifting hours, goods-lift booking and where a truck can park at both addresses." },
    ],
  },

  faqs: [
    {
      q: "What is the Sarika Care Packers and Movers contact number?",
      a: `Call or WhatsApp ${p1.short}, which is also our office telephone, or call ${p2.short}. Both numbers reach the Sarika Care team at our Roadpali, Kalamboli office, and we answer 24 hours a day, 7 days a week.`,
    },
    {
      q: "Where is your office, and can I visit?",
      a: `Yes. We're at ${site.address.full}, near the Navi Mumbai Police Headquarters. Call before you come so the right person is there to go through your move with you.`,
    },
    {
      q: "Can I get a quote on WhatsApp?",
      a: `Yes. Send both addresses with floor and lift details, your moving date, and an item list or photos of each room to ${p1.short}. We reply with a written quote you can keep.`,
    },
    {
      q: "Which areas do you cover from Kalamboli?",
      a: "All of Navi Mumbai, Mumbai and Thane, plus Kalyan, Dombivli and Badlapur. For moves out of the region we go to 23 cities across India, including Pune, Goa, Hyderabad, Bangalore and Lucknow.",
    },
    {
      q: "Someone called saying they are from Sarika Care. How do I check?",
      a: `Our only numbers are ${p1.short} and ${p2.short}. If a call or message comes from any other number, call us back on one of these before you share documents or pay anything.`,
    },
  ],
};
