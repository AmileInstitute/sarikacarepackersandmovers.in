import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-mahim (MEMORY.md §5.3B row B10). Short-format page
 * (~800 main words, client request 2026-12-01). Angle: moving with pets,
 * plants and aquariums; pets travel with the family, not on the truck.
 */
export const mahim: AreaPageContent = {
  slug: "/packers-and-movers-in-mahim",
  name: "Packers and Movers in Mahim",
  metaTitle: "Packers and Movers in Mahim, Pets & Plants | Sarika Care",
  description: `Packers and movers in Mahim for homes with pets, potted plants and aquariums. Pet-calm moving days, plant and fish tank packing. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Mahim · Mahim Causeway",
  h1: "Packers and Movers in Mahim for Homes With Pets and Plants",
  intro:
    "A Mahim home often has a dog by the door, a balcony full of plants and sometimes a fish tank in the hall. None of them should be packed like furniture. Sarika Care plans the move so your pets stay calm, your plants survive the trip and the aquarium is running again by night.",
  primaryKeyword: "packers and movers in mahim",
  secondaryKeywords: [
    "movers and packers in mahim",
    "packers and movers in mahim west",
    "shifting house with pets mumbai",
    "plant shifting packers and movers",
    "aquarium shifting mumbai",
    "packers and movers mahim to bandra",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1617909517054-64d4958be1c9", 1200),
    alt: "Packed and labelled cartons stacked for a home move",
  },
  glance: [
    { label: "Covers", value: "Mahim West and East, Mahim Causeway, Shivaji Park edge" },
    { label: "From our office", value: "≈ 29 km, 55 – 90 min" },
    { label: "Pets", value: "Travel with you, not on the truck" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Mahim, including the pets, plants and aquariums that ordinary packing leaves out. Pets travel with the family, plants go in open crates at the top of the load, and fish tanks are drained and packed empty. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Mahim",
    alternateNames: ["Mahim Junction", "Mahim West", "Mahim East"],
    localities: ["Mahim Causeway", "Mahim Fort", "Lady Jamshedji Road", "Cadell Road", "Mori Road", "Mahim Creek"],
    postalCodes: ["400016", "400017"],
    geo: { lat: 19.0410, lng: 72.8402 },
  },

  sections: [
    {
      id: "pets",
      title: "Moving Day With a Dog or a Cat",
      toc: "Pets",
      tone: "panel",
      body: [
        "Strangers, noise and an emptying house upset most animals, and an open door on moving day is how pets get lost. We do not carry animals on the truck. They travel with you by car or with a pet taxi you book, and on the day we follow a few simple rules.",
      ],
      list: {
        style: "check",
        items: [
          "Keep the pet in one closed room, or with a friend, while the crew works",
          "Pack its bowl, food, lead, bed and medicines in a bag that stays with you",
          "Tell the crew leader which door must stay shut, and we put a note on it",
          "Set up the pet's bed and water first at the new home, before the cartons come in",
          "Bird cages travel with you too, covered with a light cloth",
        ],
      },
    },
    {
      id: "plants",
      title: "Packing Potted Plants",
      toc: "Plants",
      body: [
        "Plants travel well for a few hours if they are packed right. Water them two days before the move, not on the day, so the soil is not heavy or muddy. Large pots are wrapped with sacking around the pot only, and small pots stand in open crates so the leaves get air. All of them ride at the top or back of the load, never under cartons.",
        "A long trip in a closed truck is harder on plants, so for moves to another city we suggest giving away the large ones or sending them separately.",
      ],
      table: {
        caption: "How we pack each kind of plant",
        columns: ["Plant", "How we pack it", "Tip"],
        rows: [
          ["Small pots on a balcony", "Upright in open crates, gaps filled with paper", "Group them by room"],
          ["Large floor pots", "Sacking around the pot, stem tied loosely", "Ride at the back, against the wall"],
          ["Tall palms and creepers", "Leaves tied gently, pot wrapped", "Trim long shoots first"],
          ["Cactus and succulents", "Thick paper around the plant, then a box", "Keep dry for a few days"],
        ],
      },
    },
    {
      id: "aquarium",
      title: "Shifting a Fish Tank",
      toc: "Aquarium",
      body: [
        "A fish tank is never moved with water in it; the weight and the sloshing can crack the glass. On the day, you move the fish into bags or a bucket with water from the tank, and keep some of the old water. We drain the tank, pack the filter, heater and stones separately, and carry the empty tank on its base, wrapped in foam. At the new home, the tank is set up first, so the water has time to settle before the fish go back in.",
      ],
    },
    {
      id: "short-moves",
      title: "Moving From Mahim to Bandra and Beyond",
      toc: "Short moves",
      body: [
        "Many Mahim moves are short ones, across the causeway to Bandra or up to the western suburbs, often done in half a day. Closer to home, our pages on [Matunga moves for parents and book collections](/packers-and-movers-in-matunga) and [Dadar shifting around Shivaji Park crowds](/packers-and-movers-in-dadar) cover the neighbourhoods to the east and south.",
      ],
    },
  ],

  faqTitle: "Mahim Shifting Questions, Answered",
  faqs: [
    {
      q: "Do packers and movers carry pets on the truck?",
      a: "No. A closed truck is hot, noisy and unsafe for an animal. Your dog, cat or bird travels with you by car or by a pet taxi you book. We help by keeping one room closed for the pet while we pack, and by setting up its bed first at the new home.",
    },
    {
      q: "Can you shift potted plants in Mahim?",
      a: "Yes. Small pots go upright in open crates, and large ones are wrapped around the pot with sacking, with the stems tied loosely. They ride at the top or back of the load. Water them two days before the move, so the soil is not wet and heavy on the day.",
    },
    {
      q: "How do you move a fish tank safely?",
      a: "The tank is always drained first, because water makes it heavy and can crack the glass. You keep the fish in bags with old tank water. We pack the filter, heater and stones separately and carry the empty tank on its base. It is set up first at the new home.",
    },
    {
      q: "How much does a move from Mahim to Bandra cost?",
      a: "A 1 BHK move from Mahim to Bandra usually costs ₹6,000 to ₹10,000, and a 2 BHK ₹9,000 to ₹15,000, because the distance is short. Plant crates or a large aquarium can add a little. GST and building charges are shown separately on the written quote.",
    },
    {
      q: "How should I keep my dog calm on moving day?",
      a: "Keep the dog in one closed room or with a friend while the crew works, with its bed, water and a favourite toy. Take it for a long walk before the crew arrives. At the new home, set up its bed and bowl first, before the cartons come in.",
    },
    {
      q: "Can plants survive a move to another city?",
      a: "Small, hardy plants can manage a trip of a day or two, but a closed truck is hard on large ones. For long moves, we suggest giving the big plants to friends or sending them separately with a nursery transporter, and packing only the ones you value most.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Prabhadevi packers who avoid the Tuesday temple crowds",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Mill-compound office shifting in Lower Parel",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Early-morning house shifting in Dadar",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Downsizing moves in Matunga, with a room set up first",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Moving out of Mumbai from Mumbai Central",
      text: "Truck, shared truck or rail to another state.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "AC removal and refitting with Grant Road movers",
      text: "ACs, fridges and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Shuttle loading for Girgaon wadis near Charni Road",
      text: "Wadi lanes, shuttle loading and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Colour-labelled two-home moves in Marine Lines",
      text: "Colour-coded labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Marine Drive and Churchgate art packing",
      text: "Crates, photo inventories and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Heritage-building shifting near CSMT",
      text: "Cage lifts, night loading and transfer moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Market lane moves in Masjid Bunder",
      text: "Stock lists, handcarts and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Redevelopment shifting in Dongri and Sandhurst Road",
      text: "Redevelopment moves and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Heavy furniture and piano moves in Byculla",
      text: "Move-in rules, pianos and old Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Monsoon-wise house shifting in Chinchpokli",
      text: "The best and worst months to move.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra across the causeway, with carpentry",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar same-day unpacking and kitchen set-up",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz movers for a household with vehicles",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Saving money on a Vile Parle house shift",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri video-call moving quotes",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-sion",
      anchor: "Sion house shifting within 48 hours",
      text: "Urgent moves.",
    },
    {
      slug: "/packers-and-movers-in-kings-circle",
      anchor: "Kings Circle home-business shifting",
      text: "Home businesses.",
    },
    {
      slug: "/packers-and-movers-in-kurla",
      anchor: "Kurla West verified packers and movers",
      text: "Safe, checked moves.",
    },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/tempo-service-in-mumbai"],
  updated: "2026-12-01",
};
