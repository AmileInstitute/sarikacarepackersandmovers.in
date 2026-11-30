import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /bike-transport-services (MEMORY.md row #11). One of the client's four
 * "best" services. Price bands are PLACEHOLDER until confirmed by Sarika Care.
 */
export const bikeTransport: ServicePageContent = {
  slug: "/bike-transport-services",
  name: "Bike Transport",
  metaTitle: "Bike Transport in Mumbai | Scooter Shifting | Sarika Care",
  description: `Bike transport in Mumbai, Navi Mumbai and Thane: bikes and scooters packed, loaded upright and delivered to your door in any city. Call ${site.phones[0].short}.`,
  eyebrow: "Bike & scooter shifting",
  h1: "Bike Transport in Mumbai, Wrapped and Delivered Upright",
  intro:
    "Your bike or scooter gets its own care on a Sarika Care truck. We wrap it in foam and stretch film at your gate, load it upright, strap it down on its own, and hand it back at the new address in Pune, Bangalore or any other city, with no railway parcel office in between.",
  primaryKeyword: "bike transport in mumbai",
  secondaryKeywords: [
    "bike transport charges",
    "bike transport mumbai to pune",
    "bike packing",
    "bike transport by train vs truck",
    "scooter shifting",
    "bike parcel service",
    "two wheeler transport",
  ],
  serviceType: "Motorcycle transport",
  image: {
    src: photo("1650206748193-a7a970c833da", 1200),
    alt: "A motorcycle wrapped and strapped upright inside a truck for bike transport",
  },
  glance: [
    { label: "Vehicles", value: "Bikes and scooters" },
    { label: "Mumbai to Pune", value: "₹2,500 – ₹4,000" },
    { label: "Pickup", value: "From your gate" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Our bike transport in Mumbai covers door pickup, full packing, upright loading in a closed truck and door delivery for motorcycles and scooters. A bike from Mumbai to Pune usually costs **₹2,500 to ₹4,000**, and within the Mumbai region **₹1,500 to ₹3,000**. The price is fixed in writing before pickup, packing included.",

  sections: [
    {
      id: "packing",
      title: "How We Pack a Bike for Transport",
      toc: "Bike packing",
      body: [
        "Most damage to two-wheelers in transit is cosmetic: a scratched tank, a cracked indicator, a bent mirror. Nearly all of it comes from poor packing or a bike that was laid on its side. Our packing is built around those weak spots.",
      ],
      steps: [
        { title: "Condition check at your gate", text: "We note existing scratches and the odometer reading with you, take dated photos and give you a signed copy." },
        { title: "Mirrors and loose parts off", text: "Mirrors come off and are packed separately with any detachable accessories, labelled with your name." },
        { title: "Foam and bubble wrap on the weak spots", text: "Tank, headlamp, indicators, meter console and exhaust get foam sheets and bubble wrap, taped so nothing touches the paint." },
        { title: "Stretch film over everything", text: "Several layers of stretch film hold the padding in place and keep out road dust." },
        { title: "Corrugated sheets for long trips", text: "For intercity moves we add corrugated sheets around the body, or wooden crating on request for premium bikes." },
        { title: "Loaded upright and strapped", text: "The bike stands on its wheels against the truck wall, strapped at the handlebar and frame so it cannot tip or roll." },
      ],
      after: [
        "Scooters get the same treatment, with extra care around the plastic body panels and the floorboard. Electric scooters are packed the same way; tell us the model, since some batteries need to be removed and carried separately.",
      ],
    },
    {
      id: "charges",
      title: "Bike Transport Charges From Mumbai",
      toc: "Charges by route",
      tone: "panel",
      body: [
        "Bike transport charges depend on the distance, the size of the bike and the level of packing. A 100 cc commuter takes less space and weighs less than a 350 cc cruiser, so it costs less on the same route. These indicative prices include pickup, packing, transport and delivery.",
      ],
      table: {
        caption: "Indicative bike transport charges per bike, 2026",
        columns: ["Route", "Commuter / scooter", "Transit"],
        rows: [
          ["Within Mumbai region", "₹1,500 – ₹3,000", "Same day"],
          ["[Bike transport Mumbai to Pune](/packers-and-movers-mumbai-to-pune)", "₹2,500 – ₹4,000", "1 – 2 days"],
          ["[Mumbai to Hyderabad](/packers-and-movers-mumbai-to-hyderabad)", "₹4,500 – ₹7,000", "3 – 5 days"],
          ["[Mumbai to Bangalore](/packers-and-movers-mumbai-to-bangalore)", "₹5,000 – ₹8,000", "4 – 6 days"],
          ["Mumbai to Delhi", "₹6,000 – ₹9,500", "5 – 7 days"],
        ],
        note: "Bikes above 350 cc and premium models cost more because of size and extra packing. GST, tolls and transit insurance are extra and shown on your quote.",
      },
      chart: {
        kind: "bars",
        title: "Upper end of the indicative price per bike, by route",
        bars: [
          { label: "Mumbai region", value: 3000, display: "₹3,000" },
          { label: "Pune", value: 4000, display: "₹4,000", highlight: true },
          { label: "Hyderabad", value: 7000, display: "₹7,000" },
          { label: "Bangalore", value: 8000, display: "₹8,000" },
          { label: "Delhi", value: 9500, display: "₹9,500" },
        ],
        note: "Moving the bike with your household on the same truck usually costs less than booking it on its own.",
      },
      after: [
        "Be careful with quotes far below these ranges. A very cheap bike parcel service often skips the packing, lays the bike on its side to fit more in, or adds loading and delivery charges at the other end. Our quote names every charge in writing before pickup, so the amount you agree is the amount you pay.",
      ],
    },
    {
      id: "local",
      title: "Bike Shifting Across Navi Mumbai, Mumbai and Thane",
      toc: "Local bike shifting",
      body: [
        "Not every bike move is intercity. A lot of our two-wheeler jobs are short: a bike that won't start after the monsoon and needs to reach a service centre, a scooter going from Kharghar to a new flat in Thane, or a bike bought second-hand in Andheri that the new owner would rather not ride across the city without a number plate in place.",
        "For these we send a pickup or a mini tempo with a loading ramp, so the bike is wheeled on instead of lifted. Local bike shifting is usually done within a few hours of pickup, and because we are available 24 hours a day, early morning or late night slots are possible when the roads are clear. Pickups from our Roadpali, Kalamboli base area, such as Kamothe, Panvel and Kharghar, are the quickest to arrange.",
      ],
    },
    {
      id: "truck-vs-train",
      title: "Bike by Truck or by Train: An Honest Comparison",
      toc: "Truck vs train",
      body: [
        "Many people first think of sending the bike as a railway parcel. It can be cheaper on paper, and it works well for some. The difference is in who does the work at each end and how many hands the bike passes through.",
      ],
      table: {
        caption: "Bike transport by truck compared with railway parcel",
        columns: ["", "Truck (Sarika Care)", "Railway parcel"],
        rows: [
          ["Pickup and delivery", "From your door to your door", "You ride to and collect from the station"],
          ["Packing", "Done by our crew", "You arrange it, often at the station"],
          ["Handling", "Loaded once, unloaded once", "Station platforms, loading into the parcel van"],
          ["Paperwork at the station", "None for you", "Booking forms and ID at both stations"],
          ["Fuel in the tank", "Low level is fine", "Usually must be fully drained"],
          ["Price", "Higher", "Lower base fare"],
        ],
      },
      after: [
        "If you are near a major station at both ends and comfortable handling the booking yourself, the train can make sense. If you are already moving house, or simply don't want to take a half day off for the parcel office, the truck saves the running around. You can also send a bike with a few cartons on a shared truck through our [part load transport](/part-load-transport) service.",
      ],
    },
    {
      id: "papers",
      title: "Papers and Prep Before Your Bike Is Picked Up",
      toc: "Papers and prep",
      body: [
        "The bike will cross checkposts on longer routes, so it needs to travel with copies of its papers. Keep the originals with you.",
      ],
      list: {
        style: "check",
        items: [
          "**RC copy**, in your name or with the owner's authority letter",
          "**Insurance copy**, valid for the travel dates",
          "**PUC certificate** copy",
          "**ID proof** of the owner",
          "**Fuel at a low level**, just enough to ride it off the truck",
          "**Helmets, bags and keys to spare locks** packed with your household goods",
        ],
      },
      callout: {
        title: "Moving out of Maharashtra for good?",
        text: "Like cars, two-wheelers kept in another state for over 12 months need to be re-registered there. Get an NOC from your RTO before you leave. Our [car transport services](/car-transport-services) page explains the steps, which are the same for bikes.",
      },
    },
    {
      id: "scooters-and-more",
      title: "Scooters, Superbikes and Several Bikes at Once",
      toc: "What we move",
      tone: "ink",
      body: [
        "Every two-wheeler is a little different to wrap and strap. Here is how we handle the ones people ask about most.",
      ],
      cards: [
        { icon: "bike", meta: "Most common", title: "Commuter bikes", text: "100 to 160 cc bikes are packed with foam, film and corrugated sheets and strapped upright. Two can share one wall of the truck." },
        { icon: "package", meta: "Extra panels", title: "Scooters and e-scooters", text: "Plastic body panels get double foam. For electric scooters we check whether the battery should travel removed, following the maker's guidance." },
        { icon: "container", meta: "On request", title: "Premium and superbikes", text: "Wooden crating or a dedicated closed vehicle for 500 cc and above, imported bikes and anything you would rather not share space with." },
        { icon: "truck", meta: "Families and dealers", title: "Two or more bikes", text: "Several bikes on one booking cost less per bike. Common when a family moves cities together, or for a college student and a parent's scooter." },
      ],
    },
    {
      id: "why-us",
      title: "Why Bike Owners Book Sarika Care",
      toc: "Why Sarika Care",
      body: [
        `We have been shifting homes and vehicles out of the Mumbai region for ${site.experienceYears} years, from our office in Roadpali, Kalamboli. The bike is often the last thing people think about during a move and the first thing they want back at the other end, so we treat its delivery date as seriously as the furniture's.`,
        "One team handles packing, transport and delivery, and someone picks up the phone at any hour while it is on the road. If the bike is part of a full move, add it to your [home shifting services](/home-shifting-services) booking so it travels in the same truck. Students and young professionals moving with just a room's worth of things often pair it with a [tempo service in Mumbai](/tempo-service-in-mumbai) for the local leg.",
        "Ready to book? Share the bike's model, both addresses and your date for a [free bike transport quote](/contact-us#quote), or read more [about Sarika Care](/about-us) first.",
      ],
    },
  ],

  faqs: [
    {
      q: "How much does bike transport cost in Mumbai?",
      a: "Within the Mumbai region, bike transport usually costs ₹1,500 to ₹3,000. From Mumbai to Pune it is ₹2,500 to ₹4,000, to Hyderabad ₹4,500 to ₹7,000, to Bangalore ₹5,000 to ₹8,000 and to Delhi ₹6,000 to ₹9,500. Larger and premium bikes cost more.",
    },
    {
      q: "How long does bike transport from Mumbai to Pune take?",
      a: "Usually one to two days door to door. If the bike travels with your household goods on a dedicated truck, it arrives the same day as everything else.",
    },
    {
      q: "Is bike transport by truck better than by train?",
      a: "A truck gives you door pickup, packing by our crew and fewer handovers. A railway parcel has a lower base fare but you deliver it to the station, handle the booking, and usually drain the fuel. The truck suits most people who are already moving house.",
    },
    {
      q: "Do I need to empty the petrol tank?",
      a: "Not completely. Keep it at a low level, just enough to ride the bike off the truck. A full tank adds weight and is a safety risk in a closed vehicle.",
    },
    {
      q: "Can you transport a scooter or electric scooter?",
      a: "Yes. Scooters get extra foam on the plastic panels. For electric scooters, tell us the model; some batteries are best removed and carried separately as the maker recommends.",
    },
    {
      q: "Which documents do I need for bike transport?",
      a: "Copies of the RC, insurance and PUC certificate, plus the owner's ID proof. Keep the originals with you. If someone else owns the bike, carry an authority letter from them.",
    },
    {
      q: "Can I send my car and bike together?",
      a: "Yes. Both can go on the same booking, and with household goods on a dedicated truck they often travel together. See our [car transport services](/car-transport-services) for how cars are handled.",
    },
  ],

  related: ["/car-transport-services", "/home-shifting-services", "/part-load-transport", "/tempo-service-in-mumbai"],
  updated: "2026-11-30",
};
