import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-kings-circle (MEMORY.md §5.3B row B23). Short-format
 * page (~700 main words). Angle: homes that double as a small business:
 * sewing machines, tuition desks and whiteboards, home-kitchen equipment,
 * stock and records, so the business opens again quickly.
 */
export const kingsCircle: AreaPageContent = {
  slug: "/packers-and-movers-in-kings-circle",
  name: "Packers and Movers in Kings Circle",
  metaTitle: "Packers and Movers in Kings Circle, Home Business Moves | Sarika Care",
  description: `Packers and movers in Kings Circle for homes that run a business: sewing machines, tuition desks, home-kitchen equipment and stock, back in use fast. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Kings Circle · Matunga East",
  h1: "Packers and Movers in Kings Circle for Homes That Run a Business",
  intro:
    "In many Kings Circle flats, one room is a workplace: a tailoring corner, a tuition class with ten desks, or a kitchen that cooks tiffins for the neighbourhood. Moving that home means moving an income too. Sarika Care packs the business side separately, lists every item, and sets it up first, so you lose as few working days as possible.",
  primaryKeyword: "packers and movers in kings circle",
  secondaryKeywords: [
    "packers and movers king circle",
    "packers and movers matunga east",
    "sewing machine shifting mumbai",
    "home business shifting",
    "house shifting in kings circle",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1617909517054-64d4958be1c9", 1200),
    alt: "Labelled cartons for a home and a small home business, stacked for a move",
  },
  glance: [
    { label: "Covers", value: "Kings Circle, Matunga East, Gandhi Market, Sion West edge" },
    { label: "From our office", value: "≈ 26 km, 50 – 85 min" },
    { label: "Business items", value: "Listed and set up first" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves Kings Circle homes that double as a workplace. Sewing machines, tuition furniture, kitchen equipment and stock are packed separately, listed on their own inventory and set up first at the new address. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Kings Circle",
    alternateNames: ["King's Circle", "King Circle", "Maheshwari Udyan"],
    localities: ["Matunga East", "Gandhi Market", "Maheshwari Udyan", "Bhau Daji Road", "Sion West edge"],
    postalCodes: ["400019", "400022"],
    geo: { lat: 19.0322, lng: 72.8577 },
  },

  sections: [
    {
      id: "business-items",
      title: "Packing the Business Side of the Home",
      toc: "Business items",
      tone: "panel",
      body: [
        "Business things are packed by the same crew but kept apart from the household, in cartons marked with a different colour. Each one gets its own line on a separate list, so you can tick it off at the new place.",
      ],
      table: {
        caption: "Home business items and how we move them",
        columns: ["Business", "Items", "How we pack"],
        rows: [
          ["Tailoring", "Sewing machines, overlock machine, cutting table, cloth stock", "Needle and bobbin removed, machine head padded and boxed"],
          ["Tuition class", "Desks, benches, whiteboard, books", "Boards wrapped flat, desks stacked with foam between"],
          ["Home kitchen", "Large vessels, mixers, gas stoves, storage tins", "Tins sealed, mixers boxed, stoves wrapped"],
          ["Small trading", "Stock cartons, display racks, records", "Counted in front of you and sealed"],
        ],
      },
      after: [
        "Records matter as much as machines. Order books, student registers, customer measurements and bills go in one sealed carton that you carry yourself, or in a box marked with your name that is loaded last and unloaded first. If you take orders on a phone or a laptop, keep it charged and with you on the day, so customers can still reach you while the move is on. A short note on the old door with the new address and phone number also helps regular customers find you.",
      ],
    },
    {
      id: "back-to-work",
      title: "Back to Work Quickly",
      toc: "Back to work",
      body: [
        "Tell your customers or students the closing dates a week ahead. We usually pack the household one day and the business corner on the moving morning, so work can go on until the last day. At the new home, the work room is unloaded and arranged first, then the rest of the flat.",
        "If you need a commercial gas connection or a new meter, apply early, as these can take longer than the move.",
      ],
    },
    {
      id: "nearby",
      title: "Kings Circle, Matunga East and Nearby",
      toc: "Nearby",
      body: [
        "The old buildings around Maheshwari Udyan and Bhau Daji Road often have narrow stairs and small lifts. Neighbours can read about [Matunga moves with veenas and book collections](/packers-and-movers-in-matunga) and [Sion movers who can come the next day](/packers-and-movers-in-sion).",
      ],
    },
  ],

  faqTitle: "Kings Circle Shifting Questions, Answered",
  faqs: [
    {
      q: "Can you shift a sewing machine safely?",
      a: "Yes. We remove the needle and bobbin, tie the presser foot down, pad the machine head and pack it in its own carton, upright. Industrial machines are taken off the table and packed separately from the motor. Both are set up at the new place.",
    },
    {
      q: "Do you move tuition class furniture?",
      a: "Yes. Desks and benches are stacked with foam between them, whiteboards are wrapped flat, and books go in strong cartons. We can set up the classroom first at the new address, so classes can start again the next day.",
    },
    {
      q: "Is business stock listed separately?",
      a: "Yes. Stock cartons are counted in front of you, sealed and listed on their own inventory, separate from household items. You check them off at the new address. For valuable stock, ask for transit insurance with the declared value on the quote.",
    },
    {
      q: "How much do packers and movers in Kings Circle charge?",
      a: "Within Mumbai, a 1 BHK usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. Extra business equipment adds to the volume and is priced on the survey. GST and building charges are separate lines.",
    },
    {
      q: "Can you move a home kitchen used for catering?",
      a: "Yes. Large vessels nest inside each other, mixers and grinders are boxed, and storage tins are sealed so nothing spills. Commercial gas stoves are disconnected by your gas agency first. We set up the kitchen first at the new home.",
    },
    {
      q: "Do you cover Matunga East and Gandhi Market?",
      a: "Yes, along with Maheshwari Udyan, Bhau Daji Road and the Sion West side. Many buildings here have no lift or a small one, so we check stairs and lift size during the survey and plan the crew size for it.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-matunga", anchor: "Matunga West shifting for elderly couples", text: "Parents' moves and books." },
    { slug: "/packers-and-movers-in-sion", anchor: "Sion Fort and Pratiksha Nagar quick moves", text: "Urgent moves." },
    { slug: "/packers-and-movers-in-gtb-nagar", anchor: "GTB Nagar moves across the same compound", text: "Short moves without a truck." },
    { slug: "/packers-and-movers-in-kurla", anchor: "Kurla packers with sealed cartons and a valuables list", text: "Safe, checked moves." },
    { slug: "/packers-and-movers-in-vidyavihar", anchor: "Rajawadi and Vidyavihar home and hostel moves", text: "Shared flats and part loads." },
    { slug: "/packers-and-movers-in-cotton-green", anchor: "Port quarters handover moves in Cotton Green", text: "Staff quarters." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Hindmata and Dadar East house shifting", text: "Timing and small moves." },
    { slug: "/packers-and-movers-in-mahim", anchor: "Mahim moves with birds and balcony pots", text: "Pets and plants." },
    { slug: "/packers-and-movers-in-currey-road", anchor: "Measuring sofas for Currey Road tower lifts", text: "Will it fit?" },
    { slug: "/packers-and-movers-in-prabhadevi", anchor: "Prabhadevi moves avoiding temple-day traffic", text: "Fragile pieces." },
    { slug: "/packers-and-movers-in-chinchpokli", anchor: "Chinchpokli monthly moving guide", text: "Festival and monsoon planning." },
    { slug: "/packers-and-movers-in-ghatkopar", anchor: "Ghatkopar West Amrut Nagar and R City area moves", text: "East-west access and shuttles." },
    { slug: "/packers-and-movers-in-chembur", anchor: "Chembur crockery showcase and heirloom packing", text: "Solid-wood homes and Freeway links." },
    { slug: "/packers-and-movers-in-govandi", anchor: "Govandi Sion-Trombay Road household shifting", text: "Narrow lanes and budget tempo moves." },
    { slug: "/packers-and-movers-in-wadala", anchor: "Wadala Bhakti Park luxury towers and Five Gardens from Kings Circle", text: "10 minutes south." },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
