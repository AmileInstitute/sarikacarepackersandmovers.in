import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-kurla (MEMORY.md §5.3B row B25). Short-format page
 * (~700 main words). Angle: trust and security: our own employed crew with ID,
 * numbered and sealed cartons, a signed inventory at both ends, what to keep
 * with you, and how to spot a fake mover.
 */
export const kurla: AreaPageContent = {
  slug: "/packers-and-movers-in-kurla",
  name: "Packers and Movers in Kurla",
  metaTitle: "Packers and Movers in Kurla, Safe & Verified | Sarika Care",
  description: `Packers and movers in Kurla East and West with our own ID-carrying crew, numbered sealed cartons and a signed inventory at both ends. Call ${site.phones[0].short}.`,
  eyebrow: "Central and Harbour · Kurla East · Kurla West",
  h1: "Packers and Movers in Kurla You Can Check and Trust",
  intro:
    "Handing your whole home to strangers is the hardest part of a move. Fake movers who quote low and then hold goods for more money are a real problem around Mumbai. Sarika Care makes every Kurla move easy to check: who is on the crew, what is in each carton, and what arrived at the other end.",
  primaryKeyword: "packers and movers in kurla",
  secondaryKeywords: [
    "packers and movers in kurla west",
    "packers and movers in kurla east",
    "trusted packers and movers mumbai",
    "verified movers kurla",
    "house shifting in kurla",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1758351507026-71ad3645cb43", 1200),
    alt: "A sealed and numbered carton ready for a secure home move",
  },
  glance: [
    { label: "Covers", value: "Kurla East and West, Nehru Nagar, Kamani, Vinoba Bhave Nagar, BKC edge" },
    { label: "From our office", value: "≈ 23 km, 45 – 75 min" },
    { label: "Inventory", value: "Signed at both ends" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves Kurla homes with its own crew, who carry ID. Every carton is numbered and sealed, the inventory is signed by you at loading and again at delivery, and the quote is fixed in writing. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Kurla",
    alternateNames: ["Kurla East", "Kurla West", "Kurla Junction"],
    localities: ["Nehru Nagar", "Kamani", "Vinoba Bhave Nagar", "Halav Pool", "Kurla Depot", "BKC edge"],
    postalCodes: ["400024", "400070"],
    geo: { lat: 19.0656, lng: 72.8794 },
  },

  sections: [
    {
      id: "checks",
      title: "How Every Kurla Move Can Be Checked",
      toc: "Checks",
      tone: "panel",
      body: [
        "Trust is easier when each step leaves a record. These are the checks on every move we do.",
      ],
      steps: [
        { title: "Written quote", text: "Itemised and fixed before the day, with our company name, GST number and office address.", time: "After the survey" },
        { title: "Named crew", text: "The crew leader's name and number are sent to you in advance; every member carries ID.", time: "Day before" },
        { title: "Numbered cartons", text: "Every carton is numbered, sealed with our tape and listed by room.", time: "Packing" },
        { title: "Signed inventory", text: "You sign the list at loading and check every number at delivery before signing again.", time: "Both ends" },
      ],
    },
    {
      id: "fake-movers",
      title: "How to Spot a Fake Mover",
      toc: "Fake movers",
      body: [
        "Fake movers usually give a very low price on the phone without seeing the home, ask for a large advance in cash, and have no office you can visit. Once your goods are on the truck, the price goes up, and the goods are held until you pay. Check the mover's office address, GST number and reviews before booking, and never pay most of the amount in advance.",
      ],
      list: {
        style: "cross",
        items: [
          "A quote given without any survey or video call",
          "A large advance asked in cash",
          "No written quote, or one without a company name",
          "A truck that turns up with a different company's name",
        ],
      },
    },
    {
      id: "nearby",
      title: "Kurla East, West and Nearby",
      toc: "Nearby",
      body: [
        "Kurla West, around Halav Pool and the station, has dense lanes where we park on the main road. Kurla East, around Nehru Nagar, has older colonies and some new towers. Neighbours can read about [Sion moves arranged within a day](/packers-and-movers-in-sion) and [Santacruz moves that include the family car](/packers-and-movers-in-santacruz).",
      ],
    },
  ],

  faqTitle: "Kurla Shifting Questions, Answered",
  faqs: [
    {
      q: "How do I know packers and movers in Kurla are genuine?",
      a: "Check for a written quote with the company name, GST number and an office address you can visit. A genuine mover surveys the home, in person or on video, before quoting, and does not ask for a large cash advance. Read recent reviews too.",
    },
    {
      q: "Are your crew members your own staff?",
      a: "Yes. Our crew are our own trained staff and carry ID. Before the day, we send you the crew leader's name and phone number. If anyone else turns up claiming to be from us, call our office number on the website before letting them in.",
    },
    {
      q: "How do I know nothing is missing after the move?",
      a: "Every carton is numbered and sealed, and listed by room. You sign the list at loading. At delivery, you check every number before signing again. If a carton is missing or damaged, it is noted on the spot, which is the basis for any claim.",
    },
    {
      q: "What should I keep with me instead of packing?",
      a: "Cash, jewellery, important papers, passports, laptops, hard drives and medicines. These are small and valuable, and you should carry them yourself. We pack everything else. Transit insurance covers the declared value of the goods we carry.",
    },
    {
      q: "How much do packers and movers in Kurla charge?",
      a: "Within Mumbai, a 1 BHK usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. The quote is fixed in writing. GST, building charges and optional transit insurance are shown as separate lines.",
    },
    {
      q: "How much advance do you take?",
      a: "Only a small booking amount to hold the date, paid to the company account with a receipt. The balance is paid after delivery, once you have checked the inventory. Be careful of any mover who asks for most of the amount in cash before loading.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-vidyavihar", anchor: "Vidyavihar shared-flat and hostel room moves", text: "Shared flats, hostels and townships." },
    { slug: "/packers-and-movers-in-sion", anchor: "Sion packers who can start tomorrow", text: "Urgent moves." },
    { slug: "/packers-and-movers-in-gtb-nagar", anchor: "Moving back into a redeveloped GTB Nagar tower", text: "Short moves without a truck." },
    { slug: "/packers-and-movers-in-kings-circle", anchor: "Home kitchen and catering equipment moves at Kings Circle", text: "Home businesses." },
    { slug: "/packers-and-movers-in-matunga", anchor: "Matunga packers for music instruments", text: "Parents' moves and books." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Dadar shifting around Ganpati immersion days", text: "Timing and small moves." },
    { slug: "/packers-and-movers-in-bandra", anchor: "Kalanagar and Bandra East moves", text: "Carpentry and hill lanes." },
    { slug: "/packers-and-movers-in-santacruz", anchor: "Kalina house shifting with a two-wheeler", text: "Vehicles with the home." },
    { slug: "/packers-and-movers-in-andheri", anchor: "Marol house shifting surveyed on a call", text: "Video surveys." },
    { slug: "/packers-and-movers-in-mahim", anchor: "Fish tank shifting in Mahim", text: "Pets and plants." },
    { slug: "/packers-and-movers-in-currey-road", anchor: "Will your sofa fit? Currey Road movers check", text: "Lift and door sizes." },
    { slug: "/packers-and-movers-in-ghatkopar", anchor: "Ghatkopar Asalpha slopes and MG Road loading hours", text: "East-west access and shuttles." },
    { slug: "/packers-and-movers-in-vikhroli", anchor: "Vikhroli Pirojshanagar office and IT gear moves", text: "Townships and offices." },
    { slug: "/packers-and-movers-in-kanjurmarg", anchor: "Kanjurmarg storage between old leases and interiors", text: "New towers and storage." },
    { slug: "/packers-and-movers-in-bhandup", anchor: "Bhandup Datar Colony and hillside lane shifting", text: "Galas, slopes and towers." },
    { slug: "/packers-and-movers-in-nahur", anchor: "Nahur East gaothan and Airoli Bridge moves", text: "Quiet lobbies and kitchens." },
    { slug: "/packers-and-movers-in-chembur", anchor: "Chembur Pestom Sagar and Shell Colony shifting", text: "Solid-wood homes and Freeway links." },
    { slug: "/packers-and-movers-in-govandi", anchor: "Govandi Shivaji Nagar and Lotus Colony relays", text: "Narrow lanes and budget tempo moves." },
    { slug: "/packers-and-movers-in-mankhurd", anchor: "Mankhurd to Vashi and Kalamboli fast moves", text: "Gateway to Navi Mumbai & Pune." },
    { slug: "/packers-and-movers-in-vashi", anchor: "Vashi APMC-edge and Sector 28 residential moves", text: "Row-houses, walk-ups and offices." },
    { slug: "/packers-and-movers-in-nerul", anchor: "Nerul East and West flat and hostel shifting", text: "Towers, hostels and clinics." },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
