import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-goregaon (MEMORY.md §5.3B row B16, Neha #21).
 * Short-format page (~700 main words). Angle: home offices and electronics
 * (desktop PCs, monitors, printers, routers, data backup) for work-from-home
 * households near the Goregaon East IT parks and Film City side.
 */
export const goregaon: AreaPageContent = {
  slug: "/packers-and-movers-in-goregaon",
  name: "Packers and Movers in Goregaon",
  metaTitle: "Packers and Movers in Goregaon, Home Office Moves | Sarika Care",
  description: `Packers and movers in Goregaon East and West who pack home offices: desktops, monitors, printers and routers, so you are back online the next day. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Goregaon East · Goregaon West",
  h1: "Packers and Movers in Goregaon for Homes With a Work Desk",
  intro:
    "Many Goregaon homes have a desk that matters as much as the bed: two monitors, a desktop tower, a printer and a router, used every working day. Sarika Care packs that corner separately and sets it up first at the new flat, so a missed meeting is the only thing you lose.",
  primaryKeyword: "packers and movers in goregaon",
  secondaryKeywords: [
    "packers and movers in goregaon east",
    "packers and movers in goregaon west",
    "computer and monitor packing mumbai",
    "home office shifting goregaon",
    "house shifting in goregaon",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1577412647305-991150c7d163", 1200),
    alt: "A desk with computer equipment ready to be packed for a move",
  },
  glance: [
    { label: "Covers", value: "Goregaon East and West, Aarey side, Bangur Nagar, Motilal Nagar" },
    { label: "From our office", value: "≈ 40 km, 70 – 110 min" },
    { label: "Desk set-up", value: "First thing at the new home" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Goregaon with the work desk packed as its own set: screens in padded cartons, cables bagged by device, and the desk set up first at the new home. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Goregaon",
    alternateNames: ["Goregaon East", "Goregaon West", "Goregaon Station"],
    localities: ["Bangur Nagar", "Motilal Nagar", "Aarey Colony edge", "Oberoi Garden City", "Jawahar Nagar", "Film City Road"],
    postalCodes: ["400062", "400063", "400104"],
    geo: { lat: 19.1646, lng: 72.8493 },
  },

  sections: [
    {
      id: "desk",
      title: "How We Pack a Work Desk",
      toc: "Work desk",
      tone: "panel",
      body: [
        "Before the crew touches anything, take a photo of the back of your computer and the router, so the cables go back the same way. Back up your files and log out of anything you need to sign in to again. Then we take over.",
      ],
      table: {
        caption: "Home office items and how they travel",
        columns: ["Item", "How we pack it"],
        rows: [
          ["Monitors and laptops", "Screen-side padded, in their own cartons, carried upright"],
          ["Desktop tower", "Side panel taped, foam on all sides, marked This Side Up"],
          ["Printer", "Ink or toner taken out and bagged, paper tray emptied"],
          ["Router and cables", "One labelled zip bag per device, packed in the desk box"],
          ["Office chair", "Wrapped whole; the gas lift is not taken apart"],
        ],
      },
      after: [
        "Company laptops, hard drives and anything with client data should travel with you, not on the truck. If your employer has given you a monitor or a docking station, check whether they need to be told about the new address, because some companies track their equipment by location.",
      ],
    },
    {
      id: "back-online",
      title: "Back Online on Day One",
      toc: "Day one",
      body: [
        "The desk box is the last carton loaded and the first one unloaded. At the new flat, we place the desk, the chair and the screens where you want them before the rest of the home comes in. Ask your internet provider for the shift date a week ahead, because a new connection in a Goregaon East tower can take a few days.",
        "If two people work from home, we pack two desk sets in different colours, so nothing gets mixed up.",
      ],
    },
    {
      id: "nearby",
      title: "Goregaon East, West and Next Door",
      toc: "Nearby",
      body: [
        "Goregaon East, with the IT parks, Oberoi towers and the Film City road, has big complexes with service lifts and fixed move-in hours. Goregaon West, around Bangur Nagar and Motilal Nagar, has older buildings and narrower roads. Neighbours can read about [Andheri moves planned on a video survey](/packers-and-movers-in-andheri) to the south, and [Malad moves for families with school-going children](/packers-and-movers-in-malad) to the north.",
      ],
    },
  ],

  faqTitle: "Goregaon Shifting Questions, Answered",
  faqs: [
    {
      q: "Do packers in Goregaon pack computers and monitors?",
      a: "Yes. Monitors and laptops go into padded cartons, screen side protected, and travel upright. The desktop tower is wrapped in foam with its side panel taped. Cables are bagged and labelled by device. Please back up your data before the move, as we cannot check files.",
    },
    {
      q: "Can you set up my work desk first at the new home?",
      a: "Yes. The desk box is loaded last and unloaded first. We place the desk, chair and screens before the other cartons come in, so you can plug in and start work. Connecting to the internet depends on your provider, so book the shift with them early.",
    },
    {
      q: "How much do packers and movers in Goregaon charge?",
      a: "A 1 BHK move within Mumbai usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. GST, building charges and optional transit insurance are separate lines on the written quote.",
    },
    {
      q: "Should I take my laptop with me instead?",
      a: "Yes, for laptops, hard drives and anything with work data, we suggest you carry them yourself. They are small and valuable. We pack the bigger things, like monitors, towers, printers and the desk, which are hard to carry in a car.",
    },
    {
      q: "Do you move office chairs and standing desks?",
      a: "Yes. Office chairs travel whole, wrapped in foam and film. A standing desk is taken apart at the legs, with the motor box and cables packed together and labelled. We fit it back at the new home and check that it goes up and down.",
    },
    {
      q: "Do you cover both Goregaon East and West?",
      a: "Yes, including Oberoi Garden City, Aarey side, Film City road, Bangur Nagar, Motilal Nagar and Jawahar Nagar. Large complexes in Goregaon East often ask for crew details in advance, which we send to the society office before the day.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-malad", anchor: "Malad house shifting planned around the school year", text: "Moving with children." },
    { slug: "/packers-and-movers-in-kandivali", anchor: "Kandivali packers who explain their packing material", text: "Cartons, bubble wrap and foam." },
    { slug: "/packers-and-movers-in-borivali", anchor: "Borivali moves north to Mira Road and Virar", text: "Moves past Dahisar." },
    { slug: "/packers-and-movers-in-andheri", anchor: "Andheri packers with a fixed quote after a video call", text: "Video surveys and two-day moves." },
    { slug: "/packers-and-movers-in-vile-parle", anchor: "Vile Parle moving tips that lower the bill", text: "Budget moves." },
    { slug: "/packers-and-movers-in-santacruz", anchor: "Santacruz shifting with the family car", text: "Cars and bikes with the home." },
    { slug: "/packers-and-movers-in-khar-road", anchor: "Khar Road crews that unpack before they leave", text: "Same-day unpacking." },
    { slug: "/packers-and-movers-in-bandra", anchor: "Bandra wardrobe and bed refitting", text: "Carpentry and hill lanes." },
    { slug: "/packers-and-movers-in-kurla", anchor: "Kurla movers with a sealed valuables list", text: "Safe, checked moves." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Dadar loading slots before the markets open", text: "Timing and small moves." },
    { slug: "/packers-and-movers-in-vikhroli", anchor: "Vikhroli IT park and Godrej Colony shifting", text: "Townships and offices." },
    { slug: "/packers-and-movers-in-kanjurmarg", anchor: "Kanjurmarg high-rise move-ins with floor sheets", text: "New towers and storage." },
    { slug: "/packers-and-movers-in-bhandup", anchor: "Bhandup Tembhipada hillside shuttle moving", text: "Galas, slopes and towers." },
    { slug: "/packers-and-movers-in-nahur", anchor: "Nahur to Goregaon moves via GMLR and JVLR", text: "Quiet lobbies and kitchens." },
    { slug: "/packers-and-movers-in-mulund", anchor: "Mulund West to Goregaon moves across GMLR", text: "Bungalows and Check Naka." },
    { slug: "/packers-and-movers-in-jogeshwari", anchor: "Jogeshwari East Majas slopes and Patel Estate from Goregaon", text: "Next station south." },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
