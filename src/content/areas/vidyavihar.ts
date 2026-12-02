import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-vidyavihar (MEMORY.md §5.3B row B26). Short-format
 * page (~700 main words). Angle: shared flats, campus hostel rooms (Somaiya
 * Vidyavihar), moving only your tagged belongings, mini-tempo vs part-load vs
 * vacation storage, plus gated-township rules (Kohinoor City, Neelkanth Kingdom).
 */
export const vidyavihar: AreaPageContent = {
  slug: "/packers-and-movers-in-vidyavihar",
  name: "Packers and Movers in Vidyavihar",
  metaTitle: "Packers and Movers in Vidyavihar East & West | Sarika Care",
  description: `Packers and movers in Vidyavihar East and West for shared flats, campus hostels and society homes, plus short-term storage. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Vidyavihar East · Vidyavihar West",
  h1: "Packers and Movers in Vidyavihar for Shared Flats, Hostels and Homes",
  intro:
    "Between the Somaiya campus on the east and the gated townships on the west, many Vidyavihar moves are smaller than a full family flat. Students leave hostels, flatmates split a 3 BHK, and families shift off LBS Marg. Sarika Care moves only what is yours, or the whole flat.",
  primaryKeyword: "packers and movers in vidyavihar",
  secondaryKeywords: [
    "packers and movers in vidyavihar west",
    "packers and movers in vidyavihar east",
    "hostel shifting near somaiya vidyavihar",
    "shared flat shifting mumbai",
    "house shifting in vidyavihar",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1617909517054-64d4958be1c9", 1200),
    alt: "Tagged cartons stacked and ready for a shared-flat or hostel move",
  },
  glance: [
    { label: "Covers", value: "Vidyavihar East and West, Rajawadi, Kirol, Kohinoor City, Somaiya campus" },
    { label: "From our office", value: "≈ 23 km, 45 – 75 min" },
    { label: "Small loads", value: "Single rooms, hostels, shared flats" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves shared flats, hostel rooms and family homes in Vidyavihar East and West. In a shared flat, only your tagged items are packed, with storage between leases. Within Mumbai, a single room usually costs **₹4,000 to ₹7,000**, and a 2 BHK **₹9,000 to ₹15,000**.",
  place: {
    name: "Vidyavihar",
    alternateNames: ["Vidyavihar East", "Vidyavihar West", "Vidya Vihar", "Vidyavihar Station"],
    localities: ["Rajawadi", "Chitranjan Nagar", "Kirol Road", "Kohinoor City", "Neelkanth Kingdom", "Somaiya Campus"],
    postalCodes: ["400086", "400077"],
    geo: { lat: 19.0799, lng: 72.8973 },
  },

  sections: [
    {
      id: "shared-and-hostel",
      title: "Moving Only Your Things From a Shared Flat or Hostel",
      toc: "Shared and hostel",
      tone: "panel",
      body: [
        "When one person leaves a shared flat in Rajawadi or a campus hostel, the worry is mixing up belongings. Put coloured stickers on your own boxes, shelves and appliances before we arrive, or keep everything inside your room. Our crew packs only the tagged items and leaves your flatmates' things untouched.",
        "For a few cartons, a mattress and a study desk, you do not need a full house truck. A mini tempo handles local drops, while part-load space works for moves to another city.",
      ],
      table: {
        caption: "Options for smaller and full moves from Vidyavihar (2026)",
        columns: ["What you are moving", "Best option", "Local Mumbai rate"],
        rows: [
          ["Hostel room or few cartons", "Mini tempo or part load", "₹4,000 – ₹7,000"],
          ["One bedroom in a shared flat", "Mini tempo or pickup", "₹4,500 – ₹8,000"],
          ["1 BHK home", "14 ft closed truck", "₹6,000 – ₹10,000"],
          ["2 BHK or 3 BHK home", "14 – 19 ft closed truck", "₹9,000 – ₹22,000"],
        ],
        note: "Indicative ranges including packing and labour. GST, society charges, tolls and optional transit insurance are extra.",
      },
    },
    {
      id: "townships-and-storage",
      title: "Society Rules and Vacation Storage",
      toc: "Societies and storage",
      body: [
        "Vidyavihar West has gated complexes like Kohinoor City and Neelkanth Kingdom off LBS Marg that ask for gate passes, deposits and fixed service-lift hours. Older buildings in Chitranjan Nagar and Rajawadi are simpler, though some lack lifts. Tell your society early so we match your slot.",
      ],
      list: {
        style: "check",
        items: [
          "Sticker or group your own items separately before packing begins",
          "Keep textbooks, laptops, certificates and keys in your own bag",
          "Book a society NOC and service-lift slot for weekend tower moves",
          "Use short-term storage between leases or during college breaks",
        ],
      },
      after: [
        "A [tempo service in Mumbai](/tempo-service-in-mumbai) suits local single-room drops, [part load transport from Mumbai](/part-load-transport) handles intercity moves, and [warehouse and storage](/warehouse-and-storage) holds trunks between leases.",
      ],
    },
    {
      id: "nearby",
      title: "Vidyavihar East, West and Nearby",
      toc: "Nearby",
      body: [
        "Vidyavihar links to LBS Marg on the west and the Eastern Express Highway via Rajawadi. Neighbours can read about [Kurla packers with numbered and sealed cartons](/packers-and-movers-in-kurla), [Sion movers who can reach within 24 hours](/packers-and-movers-in-sion) and [Santacruz shifting for your home, car and scooter](/packers-and-movers-in-santacruz).",
      ],
    },
  ],

  faqTitle: "Vidyavihar Shifting Questions, Answered",
  faqs: [
    {
      q: "Can packers and movers in Vidyavihar move one room from a shared flat?",
      a: "Yes. Mark your own boxes, shelves and furniture with stickers or keep them in your room before we arrive. Our crew packs and lists only your tagged items, loads them into a mini tempo or pickup, and leaves your flatmates' things untouched.",
    },
    {
      q: "Do you handle student and hostel moves near Somaiya Vidyavihar?",
      a: "Yes. We pack hostel rooms, study desks, mattresses, trunks and books around the Somaiya campus, Rajawadi and Vidyavihar East. Tell your hostel warden or gate security the exact pickup time in advance so the tempo can enter smoothly for loading.",
    },
    {
      q: "Can I store my hostel or flat items during a semester break?",
      a: "Yes. If you leave Mumbai for a summer internship or between rental agreements, we pack and label your cartons and hold them safely in our storage facility until you return. Storage is billed monthly, and delivery back is quoted separately.",
    },
    {
      q: "What rules do Kohinoor City and Neelkanth Kingdom have for shifting?",
      a: "Large gated complexes in Vidyavihar West usually require prior written notice, a society NOC, a refundable security deposit and moving inside fixed daytime hours. Book the service-lift slot with the estate office two days ahead and share the timing with us.",
    },
    {
      q: "How much do packers and movers in Vidyavihar charge?",
      a: "Within Mumbai, a 1 RK or single room usually costs ₹4,000 to ₹7,000, a 1 BHK ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. GST, society charges and optional insurance are separate lines.",
    },
    {
      q: "Do you move a few items from Vidyavihar to another city?",
      a: "Yes. Instead of hiring a full dedicated truck, your cartons, mattress and bike can travel as part load in a shared truck to cities such as Pune, Bangalore or Delhi. You pay by weight and volume, with one to three days extra transit.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-kurla", anchor: "Kurla movers with ID-carrying staff and signed lists", text: "Safe, checked moves." },
    { slug: "/packers-and-movers-in-sion", anchor: "Urgent house shifting in Sion within 24 hours", text: "Short-notice moves." },
    { slug: "/packers-and-movers-in-gtb-nagar", anchor: "GTB Nagar trolley moves within the same compound", text: "Short moves without a truck." },
    { slug: "/packers-and-movers-in-kings-circle", anchor: "Kings Circle packing for tuition desks and sewing machines", text: "Home businesses." },
    { slug: "/packers-and-movers-in-matunga", anchor: "Matunga family moves for books and instruments", text: "Parents' moves and downsizing." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Dadar early-morning loading around station roads", text: "Timing and small moves." },
    { slug: "/packers-and-movers-in-currey-road", anchor: "Measuring tower lifts and flat doors in Currey Road", text: "Will it fit?" },
    { slug: "/packers-and-movers-in-santacruz", anchor: "Kalina and Santacruz moves with car and bike", text: "Vehicles with the home." },
    { slug: "/packers-and-movers-in-bandra", anchor: "Bandra East moves with a carpenter for wardrobes", text: "Carpentry and hill lanes." },
    { slug: "/packers-and-movers-in-andheri", anchor: "Andheri weekend pack-and-move after a video survey", text: "Video surveys and two-day plans." },
    { slug: "/packers-and-movers-in-ghatkopar", anchor: "Pant Nagar and Garodia Nagar moves in Ghatkopar", text: "East-west access and shuttles." },
    { slug: "/packers-and-movers-in-vikhroli", anchor: "Kannamwar Nagar and Godrej township moves in Vikhroli", text: "Townships and offices." },
    { slug: "/packers-and-movers-in-kanjurmarg", anchor: "Kanjurmarg new-tower move-ins with floor protection", text: "New towers and storage." },
    { slug: "/packers-and-movers-in-bhandup", anchor: "Bhandup LBS Marg towers and workshop gala shifting", text: "Galas, slopes and towers." },
    { slug: "/packers-and-movers-in-nahur", anchor: "Nahur GMLR society moves with tidy lobbies", text: "Quiet lobbies and kitchens." },
    { slug: "/packers-and-movers-in-chembur", anchor: "Chembur Diamond Garden and Chheda Nagar moves", text: "Solid-wood homes and Freeway links." },
    { slug: "/packers-and-movers-in-govandi", anchor: "Govandi Telecom Colony and Station Road moves", text: "Narrow lanes and budget tempo moves." },
    { slug: "/packers-and-movers-in-mankhurd", anchor: "Mankhurd Maharashtra Nagar and creek-side moves", text: "Gateway to Navi Mumbai & Pune." },
    { slug: "/packers-and-movers-in-juinagar", anchor: "Juinagar Sector 23–24 flats and Kalamboli storage", text: "Fast intra-Navi-Mumbai shifts." },
  ],
  related: ["/tempo-service-in-mumbai", "/part-load-transport", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
