import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-dadar (MEMORY.md §5.3B row B9). Short-format page
 * (~800 main words, client request 2026-12-01). Angle: timing a move around
 * Dadar's crowds (flower and vegetable markets, station rush, Shivaji Park and
 * Chaitya Bhoomi dates) and small moves (1 RK, bachelors, students) by tempo.
 */
export const dadar: AreaPageContent = {
  slug: "/packers-and-movers-in-dadar",
  name: "Packers and Movers in Dadar",
  metaTitle: "Packers and Movers in Dadar East & West | Sarika Care",
  description: `Packers and movers in Dadar East and West, Shivaji Park and Hindmata. Moves timed around market and station crowds, small 1 RK tempo moves. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Dadar East · Dadar West",
  h1: "Packers and Movers in Dadar, Shivaji Park and Hindmata",
  intro:
    "In Dadar, the hour you load matters as much as the truck you book. Markets open before sunrise, the station roads fill by nine, and some days bring crowds of lakhs to Shivaji Park and Chaitya Bhoomi. Sarika Care plans each Dadar move around those hours, from a full 3 BHK to a single room.",
  primaryKeyword: "packers and movers in dadar",
  secondaryKeywords: [
    "packers and movers in dadar west",
    "packers and movers in dadar east",
    "movers and packers near shivaji park",
    "1 rk shifting in dadar",
    "tempo for house shifting in dadar",
    "packers and movers charges in dadar",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1769477145932-edd5a9d7567c", 1200),
    alt: "A mover unloading a small household's cartons onto a trolley",
  },
  glance: [
    { label: "Covers", value: "Dadar East and West, Shivaji Park, Hindmata, Naigaon" },
    { label: "From our office", value: "≈ 30 km, 55 – 90 min" },
    { label: "Best loading hours", value: "6 – 8:30 am, or after 9 pm" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes across Dadar East and West, Shivaji Park and Hindmata, loading early in the morning or late at night to stay clear of the market and station crowds. A 1 RK move by tempo usually costs **₹4,000 to ₹7,000** within the city, and a 2 BHK **₹9,000 to ₹15,000**.",
  place: {
    name: "Dadar",
    alternateNames: ["Dadar East", "Dadar West", "Dadar TT"],
    localities: ["Shivaji Park", "Hindmata", "Naigaon", "Dadar TT", "Kabutar Khana", "Gokhale Road"],
    postalCodes: ["400014", "400028"],
    geo: { lat: 19.0178, lng: 72.8478 },
  },

  sections: [
    {
      id: "timing",
      title: "When to Load a Truck in Dadar",
      toc: "Timing",
      tone: "panel",
      body: [
        "Dadar is one of the busiest junctions in the city, and its lanes change by the hour. The flower market near the station is at its busiest before seven, the vegetable and cloth markets on both sides take over the pavements from mid-morning, and the roads around the station stay packed until late evening. A truck that arrives at the wrong time can wait an hour just to reach the gate.",
        "So we load early, between six and half past eight, or late, after nine at night, and the crew carries out cartons while the truck is parked for the shortest possible time.",
      ],
      chart: {
        kind: "bars",
        title: "How hard it is to park a truck near Dadar station, by time of day",
        unit: "",
        bars: [
          { label: "6 – 8:30 am", value: 2, display: "Easy", highlight: true },
          { label: "10 am – 1 pm", value: 8, display: "Very hard" },
          { label: "4 – 8 pm", value: 9, display: "Very hard" },
          { label: "After 9 pm", value: 3, display: "Easy" },
        ],
        note: "Our crews' experience on weekdays, not an official measure. Lanes away from the station are easier at all hours.",
      },
    },
    {
      id: "crowd-days",
      title: "Days to Avoid in Dadar",
      toc: "Crowd days",
      body: [
        "A few dates every year fill Dadar West with crowds that close roads for a day or more. We check the date against this list before confirming it with you.",
      ],
      list: {
        style: "check",
        items: [
          "Early December, around 6 December, when large crowds gather at Chaitya Bhoomi and Shivaji Park",
          "Rallies and public meetings at Shivaji Park, often announced only a week or two ahead",
          "Ganpati immersion days, when processions head to Dadar Chowpatty",
          "Gudi Padwa morning, with processions through the old Dadar lanes",
        ],
      },
    },
    {
      id: "small-moves",
      title: "Small Moves: 1 RK, Paying Guest Rooms and Students",
      toc: "Small moves",
      body: [
        "Many Dadar moves are small. A student leaving a paying guest room near the colleges, a young couple moving out of a 1 RK in Naigaon, or one person taking a bed, a cupboard and fifteen cartons to a new rental. These go in a tempo with two or three loaders, and the whole job is usually done in three to four hours. You can read more on our [tempo service in Mumbai](/tempo-service-in-mumbai) page.",
        "For a small move, the cheapest option is to pack the light things yourself and leave the fragile and heavy ones to us. We bring the cartons, tape and bubble wrap the evening before.",
      ],
      table: {
        caption: "Indicative charges from Dadar (2026)",
        columns: ["Move", "Within the city", "To Thane or Navi Mumbai"],
        rows: [
          ["1 RK or single room, by tempo", "₹4,000 – ₹7,000", "₹5,000 – ₹8,500"],
          ["1 BHK home", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000"],
          ["2 BHK home", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000"],
          ["3 BHK home", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000"],
        ],
        note: "GST, tolls, building charges and optional transit insurance are separate lines on the quote.",
      },
    },
    {
      id: "buildings",
      title: "Old Buildings Around Shivaji Park and Hindmata",
      toc: "Buildings",
      body: [
        "Dadar West still has many three- and four-storey buildings from the 1930s to the 1960s, with wooden stairs and no lift. Heavy pieces go down on shoulder straps, and we pad the banisters. In Hindmata and Dadar East, newer towers have service lifts and move-in rules. Nearby, our page for [packers and movers in Matunga for elderly parents' homes](/packers-and-movers-in-matunga) covers similar old buildings, and [Mahim movers for homes with pets and plants](/packers-and-movers-in-mahim) covers the lanes to the west.",
      ],
    },
  ],

  faqTitle: "Dadar Shifting Questions, Answered",
  faqs: [
    {
      q: "What is the best time to shift a house in Dadar?",
      a: "Early morning, between six and half past eight, or late at night after nine. During those hours the markets and station roads are quieter and the truck can park close to the gate. A mid-morning start in Dadar West can add an hour of waiting to the move.",
    },
    {
      q: "How much does a 1 RK move cost in Dadar?",
      a: "A 1 RK or single room usually costs ₹4,000 to ₹7,000 within the city and ₹5,000 to ₹8,500 to Thane or Navi Mumbai, by tempo with two or three loaders. Packing the light things yourself keeps it at the lower end. GST and tolls are shown separately.",
    },
    {
      q: "Which days should I avoid moving in Dadar?",
      a: "Avoid the days around 6 December, big rallies at Shivaji Park, Ganpati immersion days and Gudi Padwa morning. Roads near the park and the sea front can close for the whole day. We check your date against these before confirming the booking with you.",
    },
    {
      q: "Can you move furniture down the stairs of an old Dadar building?",
      a: "Yes. Most old buildings near Shivaji Park have no lift, so heavy pieces such as wardrobes and beds go down on shoulder straps with two or three people. We open beds and wardrobes where we can, wrap them in blankets and pad the banisters before we start.",
    },
    {
      q: "Do you shift students and paying guests in Dadar?",
      a: "Yes. A paying guest room or hostel room is a tempo move: a bed or mattress, a cupboard, a study table and some cartons. We can bring cartons the evening before, and the move usually takes three to four hours from start to finish.",
    },
    {
      q: "Do packers and movers work at night in Dadar?",
      a: "Yes. Our crews work 24 hours, and in Dadar a night move is often the easiest, as long as your society allows it. Many societies have quiet hours, so we check the rules with your secretary before fixing a night time for loading.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Chandelier and glass-top packing in Prabhadevi",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Parel and Lower Parel movers with itemised company invoices",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Five Gardens movers for long-held family homes",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim to Bandra house shifting with plants and aquariums",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Long-distance shifting from Mumbai Central by truck or rail",
      text: "Truck, shared truck or rail to another state.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Fridge and washing machine shifting in Grant Road",
      text: "ACs, fridges and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Packers in Charni Road for narrow Girgaon lanes",
      text: "Wadi lanes, shuttle loading and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Joint-family moves to two homes from Marine Lines",
      text: "Colour-coded labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate packers for paintings and leased-flat handovers",
      text: "Crates, photo inventories and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "CSMT movers for old stone buildings and cage lifts",
      text: "Cage lifts, night loading and transfer moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Masjid Bunder movers for traders and stock",
      text: "Stock lists, handcarts and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Transit-home shifting in Sandhurst Road",
      text: "Redevelopment moves and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Byculla society tower moves with deposits and lift rules",
      text: "Move-in rules, pianos and old Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Chinchpokli house shifting outside the rainy months",
      text: "The best and worst months to move.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Pali Hill movers for steep lanes",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar Road packers for a ready-to-live home",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz bike and home shifting together",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle mid-month moving rates",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "JB Nagar and Sher-e-Punjab shifting",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-currey-road",
      anchor: "Currey Road shifting into 40-floor towers",
      text: "Will it fit? Lift and door sizes.",
    },
    {
      slug: "/packers-and-movers-in-sion",
      anchor: "Sion Circle and hospital-area moves",
      text: "Urgent moves.",
    },
    {
      slug: "/packers-and-movers-in-kings-circle",
      anchor: "Maheshwari Udyan home moves",
      text: "Home businesses.",
    },
    {
      slug: "/packers-and-movers-in-gtb-nagar",
      anchor: "Sion Koliwada colony moves by trolley",
      text: "Short moves without a truck.",
    },
    {
      slug: "/packers-and-movers-in-cotton-green",
      anchor: "Cotton Green staff quarters shifting",
      text: "Staff and port quarters.",
    },
    {
      slug: "/packers-and-movers-in-vidyavihar",
      anchor: "Kohinoor City and Vidyavihar society move-ins",
      text: "Shared flats and gated societies.",
    },
    {
      slug: "/packers-and-movers-in-wadala",
      anchor: "Wadala Bhakti Park towers and CGS Antop Hill quarters from Dadar",
      text: "East across TT Circle.",
    },
  ],
  related: ["/home-shifting-services", "/tempo-service-in-mumbai", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
