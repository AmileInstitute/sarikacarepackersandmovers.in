import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /tempo-service-in-mumbai (MEMORY.md row #13). Card title: "Tempo & Truck Hire".
 * Rates match `pricing.vehicles` in home.ts (PLACEHOLDER until confirmed).
 * Vehicle payloads are approximate Indian-market figures.
 */
export const tempoService: ServicePageContent = {
  slug: "/tempo-service-in-mumbai",
  name: "Tempo & Truck Hire",
  metaTitle: "Tempo Service in Mumbai | Tempo on Rent | Sarika Care",
  description: `Tempo service in Mumbai and Navi Mumbai: mini tempo, pickup and 14 to 32 ft trucks on rent with a driver, priced per trip. Loaders on request. Call ${site.phones[0].short}.`,
  eyebrow: "Tempo & truck hire",
  h1: "Tempo Service in Mumbai: Mini Tempo to 32 ft Truck on Rent",
  intro: `Need a vehicle and a driver, without a full packing crew? Sarika Care hires out mini tempos, pickups and trucks from 14 ft to a 32 ft container, by the trip, across Mumbai, Navi Mumbai and Thane. Our vehicles start from Roadpali, Kalamboli, and you can book one at any hour.`,
  primaryKeyword: "tempo service in mumbai",
  secondaryKeywords: [
    "tempo on rent in mumbai",
    "tempo hire rates per trip",
    "mini tempo on rent",
    "pickup on rent",
    "truck on hire in mumbai",
    "14 ft truck on rent",
    "tempo for house shifting",
    "light and heavy vehicle timings",
  ],
  serviceType: "Tempo and truck hire with driver",
  image: {
    src: photo("1769477145932-edd5a9d7567c", 1200),
    alt: "A mover unloading cartons from the back of a truck onto a trolley",
  },
  glance: [
    { label: "Vehicles", value: "Mini tempo to 32 ft" },
    { label: "Mini tempo, local", value: "₹1,200 – ₹2,500" },
    { label: "Priced", value: "Per trip, with driver" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Our tempo service in Mumbai gives you a vehicle, a driver and fuel for one trip, from a mini tempo at **₹1,200 to ₹2,500** within the city up to a 32 ft container. Loaders, packing and tolls are added only if you need them. Tell us what you are moving and we suggest the smallest vehicle that carries it in one go.",

  sections: [
    {
      id: "vehicles",
      title: "Tempo and Truck Sizes, and What Each One Carries",
      toc: "Vehicle sizes",
      body: [
        "The most common mistake with tempo hire is booking by guesswork. Too small, and you pay for a second trip. Too large, and you pay for empty space and may not get past a narrow society gate. This table is the rough guide we use when someone calls with an item list.",
      ],
      table: {
        caption: "Vehicle sizes and approximate payload",
        columns: ["Vehicle", "Body length", "Payload (approx.)", "Usually fits"],
        rows: [
          ["Mini tempo", "7 – 8 ft", "750 kg", "A bed, fridge, washing machine and 15 cartons"],
          ["Pickup", "8 – 9 ft", "1 – 1.5 t", "A 1 RK, or a 1 BHK with little furniture"],
          ["14 ft truck", "14 ft", "3.5 – 4 t", "A 1 BHK or a lightly furnished 2 BHK"],
          ["19 – 20 ft truck", "19 – 20 ft", "6 – 7 t", "A full 2 BHK or a 3 BHK"],
          ["32 ft container", "32 ft", "7 – 9 t (single axle)", "A 3 BHK+, bungalow or office floor"],
        ],
        note: "Payloads vary by make and model. Bulky furniture fills space before it reaches the weight limit, so we size by volume first.",
      },
      chart: {
        kind: "bars",
        title: "Approximate payload by vehicle",
        bars: [
          { label: "Mini tempo", value: 750, display: "750 kg" },
          { label: "Pickup", value: 1250, display: "1 – 1.5 t" },
          { label: "14 ft truck", value: 3750, display: "3.5 – 4 t", highlight: true },
          { label: "19 – 20 ft truck", value: 6500, display: "6 – 7 t" },
          { label: "32 ft container", value: 8000, display: "7 – 9 t" },
        ],
        note: "Single-axle figures. Multi-axle 32 ft containers carry roughly 15 to 18 tonnes and are used for long-haul freight.",
      },
      after: [
        "If you are unsure, send a few photos of the largest items with the floor and lift details. After 15 years of loading tempos across Navi Mumbai and the city, our team can usually tell from a quick look whether a pickup will do or you need a 14 ft truck. It also helps to mention the approach road at both ends: a narrow gully or a low society gate can rule out a larger truck even when the load needs one.",
      ],
    },
    {
      id: "rates",
      title: "Tempo Hire Rates per Trip in Mumbai",
      toc: "Rates per trip",
      tone: "panel",
      body: [
        "Every rate below includes the vehicle, a licensed driver and fuel for one trip between two addresses. We quote a fixed figure before the vehicle leaves, so the price does not climb with traffic on the Sion-Panvel highway or a slow lift at the other end.",
      ],
      table: {
        caption: "Indicative vehicle hire per trip, 2026",
        columns: ["Vehicle", "Within Mumbai", "Thane / Kalyan ↔ Mumbai", "To Pune / Nashik"],
        rows: [
          ["Mini tempo", "₹1,200 – ₹2,500", "₹2,000 – ₹3,500", "₹5,000 – ₹7,500"],
          ["Pickup", "₹1,800 – ₹3,000", "₹2,800 – ₹4,500", "₹6,500 – ₹9,000"],
          ["14 ft truck", "₹3,500 – ₹6,000", "₹5,000 – ₹8,000", "₹10,000 – ₹14,000"],
          ["19 – 20 ft truck", "₹6,000 – ₹9,000", "₹8,000 – ₹12,000", "₹14,000 – ₹19,000"],
          ["32 ft container", "₹10,000 – ₹15,000", "₹12,000 – ₹18,000", "₹20,000 – ₹28,000"],
        ],
        note: "Tolls, loaders, GST and optional transit insurance are extra. Night trips for heavy vehicles may carry a small surcharge, shown on your quote.",
      },
      after: [
        "Where a trip lands inside its band depends on the distance, the time of day and how long loading takes. The trip price covers a normal loading and unloading window; if the vehicle is kept waiting for hours, the waiting time is charged at a rate written on your quote. For a sense of how these numbers compare with a full packed move, see our [home shifting charges in Mumbai](/home-shifting-services).",
      ],
    },
    {
      id: "choosing",
      title: "Mini Tempo, Pickup or Truck on Hire: Which One to Book",
      toc: "Choosing a vehicle",
      body: [
        "Most calls we get fall into a handful of situations. Here is what we usually recommend for each.",
      ],
      subsections: [
        {
          title: "Mini tempo for small, quick jobs",
          body: [
            "A mini tempo suits a new fridge from a showroom, a sofa going to a relative's flat, or a student moving a room's worth of things between Kharghar and Nerul. It slips into tight lanes and gated societies that turn bigger trucks away, and it is the cheapest way to move a few heavy items across town.",
          ],
        },
        {
          title: "Pickup for a 1 RK or a shop restock",
          body: [
            "The open pickup carries more and is quicker to load from the side. It works for a 1 RK, a small shop's stock or event material. Because it is open, we cover the load with tarpaulin in the monsoon and avoid it for mattresses and electronics during heavy rain.",
          ],
        },
        {
          title: "14 ft to 20 ft truck on hire for homes and offices",
          body: [
            "Closed trucks between 14 and 20 ft are the workhorses for house moves. A 14 ft truck takes most 1 BHK homes in one trip; a 19 to 20 ft truck handles a full 2 BHK or a 3 BHK. Offices use them for furniture, servers and file cabinets, often on a weekend under our [office relocation services](/office-relocation-services).",
          ],
        },
        {
          title: "32 ft container for bungalows and bulk loads",
          body: [
            "A 32 ft container suits a bungalow, two homes being combined into one, or a shop clearing its stock into a godown. It needs a wide approach road and room to park and turn, so we check access at both addresses before suggesting it. Inside the city it is often cheaper to run a 19 ft truck twice than to fit a container into a tight lane.",
          ],
        },
      ],
    },
    {
      id: "timings",
      title: "Light and Heavy Vehicle Timings in Mumbai",
      toc: "Vehicle timings",
      body: [
        "Mumbai, Thane and Navi Mumbai restrict when heavy goods vehicles can enter certain roads. The windows are set by the traffic police, usually around the morning and evening peaks, and they differ from one city, road and bridge to the next. Notifications also change, so we check the current rules for both addresses before we fix a time.",
        "Light vehicles such as mini tempos and pickups face far fewer restrictions, which is one reason they suit daytime jobs in the city. Larger trucks are often planned for early morning, mid-day or late evening slots. Our guide to [no-entry timings for heavy vehicles in Mumbai](/blog/no-entry-timing-heavy-vehicles-mumbai) explains how this affects a moving day.",
      ],
      callout: {
        title: "Tip for society moves",
        text: "Many societies allow shifting only between set daytime hours. If those hours clash with truck timings, we send a light vehicle for the first trips or shift the larger truck to a permitted window. Mention your society's rules when you book.",
      },
    },
    {
      id: "booking",
      title: "How Booking a Tempo on Rent Works",
      toc: "How booking works",
      tone: "ink",
      body: [
        "Most bookings take a single call or a few WhatsApp messages. Because we are available around the clock, a vehicle can often be arranged the same day when one is free.",
      ],
      steps: [
        { title: "Tell us what is moving", text: "Send a list or photos, both addresses, floors and whether there is a lift. Mention anything unusually heavy, like a stone dining top or a steel almirah." },
        { title: "Get the vehicle and price", text: "We suggest a vehicle size and send a per-trip price with tolls and loaders listed as separate lines." },
        { title: "Confirm the slot", text: "Pick a time that works with your society hours and truck timings. You receive the driver's name, phone number and vehicle number before pickup." },
        { title: "Load, drive, unload", text: "The driver and any loaders you booked handle the goods. Furniture is tied down and padded so it does not shift on speed breakers." },
        { title: "Pay after delivery", text: "Pay the balance once everything is off the vehicle and checked. Ask for a GST bill if you need one for your company." },
      ],
    },
    {
      id: "tempo-vs-movers",
      title: "Tempo for House Shifting or a Full Packers and Movers Job?",
      toc: "Tempo vs full move",
      body: [
        "Hiring a tempo for house shifting saves money when you can pack yourself and only need transport. It gets risky when glassware, a large TV or a fully furnished kitchen is involved, because nobody on a plain tempo booking is responsible for packing them.",
      ],
      list: {
        style: "check",
        items: [
          "**Book a tempo** when you have packed everything, have a few items, or are moving within the same building complex",
          "**Add loaders** when you have packed but the furniture is heavy or the building has no lift",
          "**Add a packing crew** through our [packing and unpacking services](/packing-and-unpacking-services) when you want material and packing but your own timeline",
          "**Book full home shifting** when you want one team to pack, move, unload and set up a whole home",
        ],
      },
      after: [
        "If your goods are leaving the city and do not fill a vehicle, sharing space through [part load transport from Mumbai](/part-load-transport) usually costs less than hiring a whole truck. When they do fill one, a [full truck load](/full-truck-load-transport) goes straight to the destination. Ready to book? Ask for a [free tempo quote](/contact-us#quote).",
      ],
    },
  ],

  faqs: [
    {
      q: "What are tempo hire rates in Mumbai?",
      a: "Within Mumbai a mini tempo usually costs ₹1,200 to ₹2,500 per trip, a pickup ₹1,800 to ₹3,000 and a 14 ft truck ₹3,500 to ₹6,000. Rates include the driver and fuel. Tolls, loaders and GST are extra.",
    },
    {
      q: "Do your tempos come with loaders?",
      a: "Only if you ask. The base price covers the vehicle and driver. Loaders are added per person, and the number depends on how heavy the items are and how many floors there are without a lift.",
    },
    {
      q: "Can I book a tempo at night or at short notice?",
      a: `Yes. We take calls 24 hours a day on ${site.phones[0].short}, and if a vehicle is free we can send it the same day. Night slots also help larger trucks avoid daytime entry restrictions.`,
    },
    {
      q: "Which vehicle do I need for a 1 BHK?",
      a: "A 14 ft truck takes most 1 BHK homes in one trip. A lightly furnished 1 BHK may fit in a pickup. Send us photos or a list and we will tell you which one saves you money.",
    },
    {
      q: "Do you hire out tempos in Navi Mumbai and Thane?",
      a: "Yes. Our vehicles start from Roadpali, Kalamboli, so Navi Mumbai jobs from Airoli to Panvel are the quickest to schedule. We also cover Thane, Kalyan, Dombivli and all of Mumbai.",
    },
    {
      q: "Can I hire a tempo from Mumbai to Pune?",
      a: "Yes. A mini tempo to Pune or Nashik usually costs ₹5,000 to ₹7,500 and a 14 ft truck ₹10,000 to ₹14,000, plus tolls. For a full home, our [home shifting services](/home-shifting-services) include packing and a crew at both ends.",
    },
    {
      q: "Is the tempo closed or open?",
      a: "Mini tempos and pickups are usually open-bodied and covered with tarpaulin. Trucks from 14 ft upward are closed, which is what we recommend for furniture, mattresses and electronics, especially in the monsoon.",
    },
  ],

  related: [
    "/home-shifting-services",
    "/part-load-transport",
    "/full-truck-load-transport",
    "/office-relocation-services",
  ],
  updated: "2026-11-30",
};
