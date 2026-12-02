import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-andheri (MEMORY.md §5.3B row B15, Neha #17).
 * Short-format page (~800 main words). Angle: busy working households, so a
 * video-call survey and a fixed quote, a two-day plan (pack day, move day),
 * Andheri East vs West roads and the main-road truck hours.
 */
export const andheri: AreaPageContent = {
  slug: "/packers-and-movers-in-andheri",
  name: "Packers and Movers in Andheri",
  metaTitle: "Packers and Movers in Andheri East & West | Sarika Care",
  description: `Packers and movers in Andheri East and West with a video-call survey, a fixed written quote and a two-day pack-and-move plan for working families. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Andheri East · Andheri West",
  h1: "Packers and Movers in Andheri, Planned Around Your Work Week",
  intro:
    "Most Andheri households we move have two people working, long commutes and little time for a survey visit. Sarika Care can survey your home on a video call in fifteen minutes, send a fixed written quote the same day, and split the job into a packing day and a moving day so you lose as little work as possible.",
  primaryKeyword: "packers and movers in andheri",
  secondaryKeywords: [
    "packers and movers in andheri east",
    "packers and movers in andheri west",
    "movers and packers andheri lokhandwala",
    "video survey packers and movers",
    "house shifting in andheri",
    "packers and movers marol",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1698917414969-feade59e3343", 1200),
    alt: "Movers loading furniture into a truck on a busy suburban road",
  },
  glance: [
    { label: "Covers", value: "Andheri East and West, Lokhandwala, Versova, Marol, Chakala, JB Nagar" },
    { label: "From our office", value: "≈ 38 km, 70 – 110 min" },
    { label: "Survey", value: "On a video call, or at home" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Andheri East and West after a short video-call survey, with a fixed written quote sent the same day. Larger homes are packed on one day and moved the next, often over a weekend. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**, and a 3 BHK **₹14,000 to ₹22,000**.",
  place: {
    name: "Andheri",
    alternateNames: ["Andheri East", "Andheri West", "Andheri Station"],
    localities: ["Lokhandwala", "Versova", "Four Bungalows", "Marol", "Chakala", "JB Nagar", "Sher-e-Punjab", "DN Nagar"],
    postalCodes: ["400053", "400058", "400061", "400069", "400093", "400059"],
    geo: { lat: 19.1197, lng: 72.8464 },
  },

  sections: [
    {
      id: "video-survey",
      title: "A Video-Call Survey and a Fixed Quote",
      toc: "Video survey",
      tone: "panel",
      body: [
        "You walk through the home with your phone while our surveyor watches, room by room, and opens a few cupboards and the loft with you. We note the large pieces, the fragile ones and anything that must be taken apart, and ask about the floor, the lift and the road outside both homes. The quote follows on WhatsApp or email the same day, with each charge on its own line.",
        "A quote from a video survey is as firm as one from a home visit, as long as nothing big was left out of the call. If you add items later, we revise it in writing before the move, not on the day.",
      ],
    },
    {
      id: "two-day-plan",
      title: "The Two-Day Plan for 2 and 3 BHK Homes",
      toc: "Two-day plan",
      body: [
        "Packing a full 3 BHK and moving it on the same day makes for a long, rushed day. We would rather split it.",
      ],
      steps: [
        {
          title: "Day one: packing",
          text: "The crew packs everything except what you need overnight. Cartons are numbered by room and stacked near the door.",
          time: "Saturday, 9 am – 6 pm",
        },
        {
          title: "Evening: your overnight bag",
          text: "Clothes, chargers, medicines, papers and a few utensils stay with you, not in the truck.",
          time: "Saturday night",
        },
        {
          title: "Day two: loading and moving",
          text: "Beds and the last items are packed, the truck is loaded and the move is done, with furniture placed at the new home.",
          time: "Sunday, 7 am onwards",
        },
        {
          title: "Unpacking, if you want it",
          text: "The kitchen and beds are set up first, so you can work from home on Monday.",
          time: "Sunday afternoon",
        },
      ],
      after: [
        "A 1 BHK, or a 2 BHK with little furniture, can usually be packed and moved in one day.",
      ],
    },
    {
      id: "east-west",
      title: "Andheri East and West: Roads and Truck Hours",
      toc: "East and West",
      body: [
        "Andheri is large, and the two sides move differently. In Andheri West, Lokhandwala, Four Bungalows and Versova have towers with service lifts but busy inner roads, so we load early in the morning. Andheri East, around Marol, Chakala and the MIDC side, has offices and housing mixed together, and heavy weekday traffic on the main roads. Crossing between the two by the flyover or the subway can take longer than the rest of a short move, so we plan the route before the day.",
        "Our pages on [budget house shifting in Vile Parle](/packers-and-movers-in-vile-parle) and [Santacruz moves with vehicles in tow](/packers-and-movers-in-santacruz) cover the stations to the south. For workplaces, see [office relocation services](/office-relocation-services).",
      ],
    },
  ],

  faqTitle: "Andheri Shifting Questions, Answered",
  faqs: [
    {
      q: "Can I get a moving quote without a home visit in Andheri?",
      a: "Yes. A 15-minute video call is enough for most homes. You show each room, the loft and cupboards on your phone, and we send a written, itemised quote the same day. It stays fixed unless you add items, and any change is confirmed in writing before the move.",
    },
    {
      q: "How much do packers and movers in Andheri charge?",
      a: "Within Mumbai, a 1 BHK usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. A move from Andheri to Thane or Navi Mumbai costs a little more. GST, building charges and insurance are shown separately on the quote.",
    },
    {
      q: "Do you move homes on weekends?",
      a: "Yes. Many Andheri families pack on Saturday and move on Sunday, so neither of them loses a working day. Weekend slots fill up first, especially at the start and end of the month, so it helps to book about two weeks ahead.",
    },
    {
      q: "How long does a move within Andheri take?",
      a: "A 1 BHK within Andheri is usually packed and moved in one day, in six to eight hours. A 2 or 3 BHK is better done over two days: packing on the first, loading, moving and setting up on the second. Moving between East and West adds some travel time.",
    },
    {
      q: "Do you cover Lokhandwala, Versova and Marol?",
      a: "Yes. We cover all of Andheri West, including Lokhandwala, Four Bungalows, Versova and DN Nagar, and all of Andheri East, including Marol, Chakala, JB Nagar and Sher-e-Punjab. Our crews know the society rules in many of the larger complexes there.",
    },
    {
      q: "Is a video survey quote reliable?",
      a: "Yes, if nothing large is missed on the call. That is why we ask you to open the loft, the wardrobes and the store room. If something big turns up later, we revise the quote in writing before the move day, never at the door with the truck loaded.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle moves that keep the cost down",
      text: "Budget tips and cheap-quote checks.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Vakola and Kalina home and vehicle shifting",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Kitchen-first unpacking service in Khar",
      text: "Unpacking and carton pick-up.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Wardrobe dismantling and refitting in Bandra",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim homes moving with fish tanks and plants",
      text: "Pets, plants and aquariums.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga shifting for retired parents",
      text: "Downsizing and books.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar moves that skip Shivaji Park rally days",
      text: "Timing and small moves.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Fragile furniture shifting in Prabhadevi",
      text: "Marble, glass and chandeliers.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Lower Parel office shifting over a weekend",
      text: "Offices and job transfers.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Mumbai Central movers for moves out of Maharashtra",
      text: "Truck, part load or rail.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Appliance-safe moves from Grant Road",
      text: "Fridges, ACs and washing machines.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Charni Road devghar and puja room packing",
      text: "Wadis, safes and shrines.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Furnished rental moves in Marine Lines",
      text: "Family splits and colour labels.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate packers with photo inventories",
      text: "Art, antiques and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Old Fort building shifting near CST",
      text: "Cage lifts and night loading.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Masjid Bunder handcart relays for stock",
      text: "Shops, godowns and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Sandhurst Road loft and old-building moves",
      text: "Redevelopment and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Byculla society tower move-ins",
      text: "Society rules and pianos.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Best time to shift house in Chinchpokli",
      text: "Moving calendar and monsoon tips.",
    },
    {
      slug: "/packers-and-movers-in-goregaon",
      anchor: "Goregaon movers for standing desks and office chairs",
      text: "Home offices and electronics.",
    },
    {
      slug: "/packers-and-movers-in-malad",
      anchor: "Malad packers for cribs and bunk beds",
      text: "Moving with children.",
    },
    {
      slug: "/packers-and-movers-in-kandivali",
      anchor: "Kandivali shifting with 5-ply cartons",
      text: "Packing material explained.",
    },
    {
      slug: "/packers-and-movers-in-borivali",
      anchor: "Borivali to Bhayander shifting charges",
      text: "Mira Road, Vasai and Virar.",
    },
    {
      slug: "/packers-and-movers-in-kurla",
      anchor: "Kurla moves with an inventory signed twice",
      text: "Safe, checked moves.",
    },
    {
      slug: "/packers-and-movers-in-vidyavihar",
      anchor: "Vidyavihar packers with vacation storage for students",
      text: "Shared flats, hostels and storage.",
    },
    {
      slug: "/packers-and-movers-in-vikhroli",
      anchor: "Vikhroli to Andheri moves across JVLR",
      text: "Townships, Tagore Nagar and offices.",
    },
    {
      slug: "/packers-and-movers-in-kanjurmarg",
      anchor: "Kanjurmarg Powai-edge and Runwal tower moves",
      text: "New high-rises and storage.",
    },
    {
      slug: "/packers-and-movers-in-bhandup",
      anchor: "Bhandup LBS Marg towers and industrial estate shifting",
      text: "Towers, hill lanes and galas.",
    },
    {
      slug: "/packers-and-movers-in-jogeshwari",
      anchor: "Jogeshwari Behram Baug furniture and Meghwadi hill shuttles from Andheri",
      text: "Next station north.",
    },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
