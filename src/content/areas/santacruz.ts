import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-santacruz (MEMORY.md §5.3B row B13, Neha #19).
 * Short-format page (~800 main words). Angle: moving the car and two-wheeler
 * along with the household (one booking, condition report, papers), Vakola /
 * Kalina lanes.
 */
export const santacruz: AreaPageContent = {
  slug: "/packers-and-movers-in-santacruz",
  name: "Packers and Movers in Santacruz",
  metaTitle: "Packers and Movers in Santacruz, Home + Car + Bike | Sarika Care",
  description: `Packers and movers in Santacruz West and East who move your household, car and scooter in one booking, with a condition report for each vehicle. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Santacruz West · Santacruz East",
  h1: "Packers and Movers in Santacruz for Your Home, Car and Bike Together",
  intro:
    "When a Santacruz family moves to another city, the household is only part of it. There is usually a car in the parking and a scooter or a bike beside it. Sarika Care moves all three in one booking, with one quote, one point of contact and a written condition report for every vehicle.",
  primaryKeyword: "packers and movers in santacruz",
  secondaryKeywords: [
    "packers and movers in santacruz east",
    "movers and packers in santacruz west",
    "packers and movers in santracruz",
    "car and household shifting mumbai",
    "bike shifting from santacruz",
    "packers and movers vakola kalina",
  ],
  serviceType: "Household goods and vehicle moving",
  image: {
    src: photo("1761917904658-2a9ecb84a169", 1200),
    alt: "A car being loaded onto a carrier truck during a family's house move",
  },
  glance: [
    { label: "Covers", value: "Santacruz West and East, Vakola, Kalina, Juhu Tara Road side" },
    { label: "From our office", value: "≈ 34 km, 60 – 100 min" },
    { label: "Vehicles", value: "Car and bike in the same booking" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Santacruz along with the family's car and two-wheeler. Bikes ride upright in the household truck; cars go on a carrier or in a closed container. Within the Mumbai region, a bike usually costs **₹1,500 to ₹3,000** and a car **₹3,000 to ₹6,000** on top of the home move.",
  place: {
    name: "Santacruz",
    alternateNames: ["Santacruz West", "Santacruz East", "Santracruz", "Santa Cruz"],
    localities: ["Vakola", "Kalina", "Prabhat Colony", "Juhu Tara Road", "Linking Road", "Golibar"],
    postalCodes: ["400054", "400055", "400098"],
    geo: { lat: 19.0817, lng: 72.8414 },
  },

  sections: [
    {
      id: "vehicles",
      title: "How the Car and Bike Travel",
      toc: "Vehicles",
      tone: "panel",
      body: [
        "A scooter or bike usually fits in the same truck as your household. We drain most of the petrol, wrap it in foam and corrugated sheet, and tie it upright against the side wall so nothing can lean on it. A car needs its own carrier. For a move within the city, many families simply drive it, so we only move it when you are going to another city or cannot drive it yourself.",
      ],
      table: {
        caption: "Ways to move a vehicle with your home (indicative, 2026)",
        columns: ["Vehicle", "How it travels", "Within Mumbai region", "To Pune"],
        rows: [
          ["Scooter or bike", "Upright in the household truck", "₹1,500 – ₹3,000", "₹2,500 – ₹4,000"],
          ["Hatchback or sedan", "Open car carrier", "₹3,000 – ₹6,000", "₹4,500 – ₹7,500"],
          ["SUV or premium car", "Closed container", "On quote", "Roughly 30 – 50% more than open"],
        ],
        note: "GST, tolls and transit insurance are separate lines. Longer routes are on our car and bike transport pages.",
      },
      after: [
        "For long routes and timings, see [car transport from Mumbai by carrier or container](/car-transport-services) and [bike transport with door pickup](/bike-transport-services).",
      ],
    },
    {
      id: "papers",
      title: "Papers to Keep Ready",
      toc: "Papers",
      body: [
        "Keep the vehicle's registration certificate, insurance and your ID handy on pickup day. We note the odometer reading and every scratch or dent on a condition report, take photos, and both of us sign it. The same report is checked when the vehicle is handed over. Remove toll tags you will not need, and take out the music system faceplate, parking remotes and any loose items from the car.",
      ],
      after: [
        "For a move within the city, the car usually reaches the new home the same day. To another city, it often arrives a day before or after the household truck, so plan a cab for the first day.",
      ],
      list: {
        style: "check",
        items: [
          "RC, insurance copy and owner's ID",
          "Car fuel at about a quarter tank; bike nearly empty",
          "Spare keys stay with you, one key goes with the vehicle",
          "Personal items removed from the boot and the bike's storage box",
        ],
      },
    },
    {
      id: "lanes",
      title: "Vakola, Kalina and the Western Side",
      toc: "Lanes",
      body: [
        "Santacruz East has some of the narrowest lanes in the western suburbs, around Vakola and Golibar, where a car carrier cannot enter. There, we bring the car out to the main road ourselves and load it there. Santacruz West, towards Juhu Tara Road and Prabhat Colony, has wider roads and older bungalows turned into buildings. Neighbours to the south can read about [same-day unpacking in Khar](/packers-and-movers-in-khar-road), and those to the north about [cutting moving costs in Vile Parle](/packers-and-movers-in-vile-parle).",
      ],
    },
  ],

  faqTitle: "Santacruz Shifting Questions, Answered",
  faqs: [
    {
      q: "Can you move my car and household goods together?",
      a: "Yes. We book both under one quote. Household goods go in a closed truck and the car on an open carrier or in a closed container, usually on the same day. Both have separate condition reports and are tracked by the same coordinator until delivery.",
    },
    {
      q: "Does a scooter fit in the same truck as my furniture?",
      a: "Usually, yes. A scooter or bike is wrapped in foam and corrugated sheet and tied upright against the truck wall, away from cartons. For a large bike, or when the truck is full, we send it separately on a bike carrier. Either way, it is on the same quote.",
    },
    {
      q: "How much do packers and movers in Santacruz charge?",
      a: "A 1 BHK move within Mumbai usually costs ₹6,000 to ₹10,000 and a 2 BHK ₹9,000 to ₹15,000. Adding a bike within the region costs about ₹1,500 to ₹3,000, and a car ₹3,000 to ₹6,000. GST, tolls and insurance are shown separately.",
    },
    {
      q: "What documents do I need to move a car?",
      a: "Keep the registration certificate, a copy of the insurance and your ID ready on pickup day. If the car is on a loan, carry the bank's details too. For moves to another state, re-registration is your responsibility later, but we can tell you the usual steps.",
    },
    {
      q: "Do you serve Vakola and Kalina?",
      a: "Yes. Vakola, Kalina, Golibar and the lanes around the university are all covered. Where a truck or carrier cannot enter, we park on the nearest main road and carry goods out by hand or bring the vehicle out ourselves. We check the lane during the survey.",
    },
    {
      q: "Is my car insured while it is being moved?",
      a: "Your own car insurance may not cover transit, so we offer transit insurance as an option on the quote, based on the car's declared value. The condition report signed at pickup is used to check the car at delivery, and any claim is based on it.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Same-day room-by-room unpacking in Khar",
      text: "Kitchen first, cartons taken away.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra movers for storage beds and TV mounts",
      text: "Carpentry and hill-lane loading.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Ways to save on packers and movers in Vile Parle",
      text: "Budget moves, step by step.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri East and West moves planned on a video call",
      text: "Video surveys and weekday plans.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim movers for potted plants",
      text: "Pets, plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga moves from a big flat to a smaller one",
      text: "Downsizing and parents' homes.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Paying guest and 1 RK moves in Dadar",
      text: "Small tempo moves and crowd days.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Prabhadevi sea-facing flat moves with fragile decor",
      text: "Glass, marble and chandeliers.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Lower Parel employee relocation with itemised bills",
      text: "Job transfers and GST invoices.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Rail or road for an out-of-state move from Mumbai Central",
      text: "Long-distance options compared.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Lamington Road shop moves near Grant Road",
      text: "Appliances and electronics shops.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Charni Road safe shifting by weight",
      text: "Heavy safes and wadi lanes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Marine Lines pagdi flat shifting",
      text: "Family splits and furnished rentals.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Leased-flat handover moves in Churchgate",
      text: "Art, insurance and handovers.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Cage-lift building moves around CSMT",
      text: "Heritage buildings and night loading.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Masjid Bunder godown stock moved to Navi Mumbai",
      text: "Stock and handcart relays.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Storing goods during redevelopment near Sandhurst Road",
      text: "Transit flats and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Mazgaon heavy-furniture shifting from Byculla",
      text: "Pianos and society rules.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Chinchpokli to Thane or Kalyan house shifting",
      text: "Best months and moves out of the city.",
    },
    {
      slug: "/packers-and-movers-in-goregaon",
      anchor: "Goregaon home office relocation",
      text: "Home offices and electronics.",
    },
    {
      slug: "/packers-and-movers-in-malad",
      anchor: "Malad East family house shifting",
      text: "Moving with children.",
    },
    {
      slug: "/packers-and-movers-in-kurla",
      anchor: "Kurla packers who carry ID",
      text: "Safe, checked moves.",
    },
    {
      slug: "/packers-and-movers-in-vidyavihar",
      anchor: "Vidyavihar small-load and shared-flat movers",
      text: "Shared flats and part loads.",
    },
    {
      slug: "/packers-and-movers-in-chembur",
      anchor: "Chembur to Santacruz house shifting via SCLR",
      text: "Solid-wood homes and Freeway links.",
    },
    {
      slug: "/packers-and-movers-in-jogeshwari",
      anchor: "Jogeshwari Majas terraces and Patel Estate via WEH from Santacruz",
      text: "North Western Suburbs.",
    },
  ],
  related: ["/car-transport-services", "/bike-transport-services", "/home-shifting-services"],
  updated: "2026-12-01",
};
