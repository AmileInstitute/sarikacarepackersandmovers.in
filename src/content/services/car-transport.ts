import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /car-transport-services (MEMORY.md row #10). One of the client's four
 * "best" services. Price bands are PLACEHOLDER until confirmed by Sarika Care.
 */
export const carTransport: ServicePageContent = {
  slug: "/car-transport-services",
  name: "Car Transport",
  metaTitle: "Car Transport Services From Mumbai | Sarika Care",
  description: `Car transport services from Mumbai and Navi Mumbai by open carrier or closed container, with condition checks at pickup and delivery. Call ${site.phones[0].short}.`,
  eyebrow: "Car shifting",
  h1: "Car Transport Services From Mumbai to Anywhere in India",
  intro:
    "Taking the car to a new city should not mean a 1,000 km drive or a week of worry. Sarika Care picks up your car from your society gate in Mumbai, Navi Mumbai or Thane, records its condition with you, and hands it back at the destination with the same check done again.",
  primaryKeyword: "car transport services from mumbai",
  secondaryKeywords: [
    "car transport in mumbai",
    "car shifting services",
    "car transport charges",
    "open carrier vs closed container",
    "car transport documents",
    "car re-registration in another state",
    "car carrier mumbai to bangalore",
  ],
  serviceType: "Vehicle transport",
  image: {
    src: photo("1761917904658-2a9ecb84a169", 1200),
    alt: "A car being loaded onto a carrier truck for car transport from Mumbai",
  },
  glance: [
    { label: "Carriers", value: "Open or closed" },
    { label: "Mumbai to Pune", value: "₹4,500 – ₹7,500" },
    { label: "Transit", value: "1 to 7 days" },
    { label: "Pickup", value: "From your door" },
  ],
  summary:
    "Our car transport services from Mumbai move hatchbacks, sedans and SUVs by **open car carrier** or **closed container**, door to door. Mumbai to Pune by open carrier usually costs **₹4,500 to ₹7,500** and Mumbai to Bangalore **₹12,000 to ₹18,000**, with a written condition report signed at both ends.",

  sections: [
    {
      id: "carrier-types",
      title: "Open Carrier vs Closed Container: Which Suits Your Car",
      toc: "Open vs closed carrier",
      body: [
        "Most cars that leave Mumbai travel on an open car carrier, the double-deck trailer you see on the expressway with eight or ten cars on it. It is the most economical way to move a car over a long distance, and for a daily-use hatchback or sedan it is usually all you need.",
        "A closed container keeps the car out of sight, dust and rain for the whole trip. We suggest it for new cars still under their first service, premium and vintage cars, and any car moving during the monsoon on ghat routes. It costs more because one container carries fewer cars.",
      ],
      table: {
        caption: "Open car carrier compared with a closed container",
        columns: ["", "Open carrier", "Closed container"],
        rows: [
          ["Best for", "Everyday hatchbacks, sedans, SUVs", "New, premium or vintage cars"],
          ["Weather and dust", "Exposed on the trailer", "Fully covered"],
          ["Cars per trip", "6 – 10", "1 – 4"],
          ["Price", "Base price", "About 30 – 50% more"],
          ["Departures", "Frequent on major routes", "Planned per booking"],
        ],
      },
      after: [
        "Moving the household at the same time? A car can ride in the same closed container as your furniture on a dedicated truck, which sometimes works out cheaper than two separate bookings. Ask for it with your [home shifting services](/home-shifting-services) quote.",
      ],
    },
    {
      id: "charges",
      title: "Car Transport Charges From Mumbai",
      toc: "Charges by route",
      tone: "panel",
      body: [
        "The price of car transport depends mainly on distance, the type of carrier and the size of the car. An SUV takes more deck space than a hatchback, so it costs a little more on the same route. These are indicative ranges for open carrier transport, door to door.",
      ],
      table: {
        caption: "Indicative car transport charges by open carrier, 2026",
        columns: ["Route", "Distance", "Hatchback / sedan", "Transit"],
        rows: [
          ["Within Mumbai region", "Up to 60 km", "₹3,000 – ₹6,000", "Same day"],
          ["[Mumbai to Pune](/packers-and-movers-mumbai-to-pune)", "≈150 km", "₹4,500 – ₹7,500", "1 – 2 days"],
          ["[Mumbai to Hyderabad](/packers-and-movers-mumbai-to-hyderabad)", "≈710 km", "₹10,000 – ₹15,000", "3 – 5 days"],
          ["[Mumbai to Bangalore](/packers-and-movers-mumbai-to-bangalore)", "≈985 km", "₹12,000 – ₹18,000", "4 – 6 days"],
          ["Mumbai to Delhi", "≈1,400 km", "₹16,000 – ₹24,000", "5 – 7 days"],
        ],
        note: "SUVs cost about 10 – 20% more. A closed container adds roughly 30 – 50%. GST, tolls and transit insurance are extra and shown on your quote.",
      },
      chart: {
        kind: "bars",
        title: "Typical door-to-door transit days from Mumbai (open carrier)",
        bars: [
          { label: "Pune", value: 2, display: "1 – 2 days" },
          { label: "Goa", value: 4, display: "3 – 4 days" },
          { label: "Hyderabad", value: 5, display: "3 – 5 days" },
          { label: "Bangalore", value: 6, display: "4 – 6 days", highlight: true },
          { label: "Delhi", value: 7, display: "5 – 7 days" },
        ],
        note: "Carriers leave once enough cars are booked on a route, so the first day can be a loading day. A closed container on a dedicated booking is often faster.",
      },
      after: [
        "Driving the car yourself can look cheaper until you add it up. Mumbai to Bangalore is two long days on the road, with fuel, tolls, a night in a hotel and wear on tyres and clutch, and the car arrives with nearly 1,000 km more on the odometer. For most families who are already busy with a house move, the carrier is the calmer choice.",
      ],
    },
    {
      id: "handover",
      title: "Pickup and Delivery Checks, Step by Step",
      toc: "Handover checks",
      body: [
        "The condition report is the most important piece of paper in a car move. It is what you compare against when the car comes off the carrier, so we fill it in slowly, together with you, in daylight or good light.",
      ],
      steps: [
        { title: "Book the pickup slot", text: "Tell us the pickup and delivery addresses and your preferred date. We confirm the carrier type and send the written quote." },
        { title: "Walk around the car together", text: "Our supervisor notes every existing scratch, dent and chip on a diagram, reads the odometer and fuel level, and takes dated photos from all sides." },
        { title: "Sign the condition report and receipt", text: "You both sign. You keep a copy along with the consignment note that names the car's registration and chassis number." },
        { title: "Loading and securing", text: "The car is driven up the ramp, wheels are chocked and strapped to the deck, and mirrors are folded in." },
        { title: "Updates on the road", text: "Call or WhatsApp us at any hour for the carrier's current location. We are available 24 hours a day." },
        { title: "Delivery check", text: "At delivery you walk around the car again with the same report and photos before signing. Any new mark is noted on the spot." },
      ],
      after: [
        "Can't be there in person? Anyone you trust can hand over or receive the car, as long as they carry a copy of your ID and an authority letter. Share their name and number with us in advance, and we will send you the condition photos on WhatsApp the moment the check is done.",
      ],
    },
    {
      id: "documents",
      title: "Car Transport Papers and Getting the Car Ready",
      toc: "Papers and preparation",
      body: [
        "Car carriers cross state borders and checkposts, so the car needs to travel with valid papers. Keep the originals with you and hand over self-attested copies. A day before pickup, wash the car so existing marks are easy to see during the check, and switch off any car alarm that might go off on the deck.",
      ],
      list: {
        style: "check",
        items: [
          "**Registration certificate (RC)** copy, in your name or with an authority letter from the owner",
          "**Valid insurance** copy, since your own policy stays primary for the car itself",
          "**Pollution under control (PUC)** certificate copy",
          "**ID proof** of the owner, such as Aadhaar or PAN",
          "**Company letter**, if the car is registered to your employer",
          "**Fuel at about a quarter tank** or less, enough to drive on and off the carrier",
        ],
      },
      callout: {
        title: "Empty the car before pickup",
        text: "Remove valuables, documents, the music system faceplate and loose items from the boot. Carriers transport the car, not goods inside it, and loose items can rattle and scratch the interior. Pack them with your household goods instead.",
      },
    },
    {
      id: "re-registration",
      title: "Re-Registering Your Car in a New State",
      toc: "Re-registration",
      tone: "ink",
      body: [
        "If you are moving out of Maharashtra for good, the car eventually needs to be registered in the new state. Under Section 47 of the Motor Vehicles Act, a car kept in another state for more than 12 months must be re-registered there. The outline below is general guidance; the transport department of your new state has the final word on forms and fees.",
      ],
      cards: [
        { icon: "fileCheck", meta: "Before you leave", title: "Get an NOC from your RTO", text: "Apply for a no-objection certificate from the Maharashtra RTO where the car is registered. If the car has a loan, you also need the lender's NOC." },
        { icon: "map", meta: "Within 12 months", title: "Register in the new state", text: "Submit the NOC, RC, insurance, PUC and address proof at the new RTO and pay the road tax that state charges, usually after claiming a refund for the unused Maharashtra tax." },
        { icon: "car", meta: "Transferable jobs", title: "Check the BH series", text: "Central and state government staff, defence personnel, and private-sector employees whose company has offices in four or more states can opt for a Bharat (BH) series number, which avoids re-registering at every transfer." },
      ],
    },
    {
      id: "why-us",
      title: "Why Car Owners Choose Sarika Care",
      toc: "Why Sarika Care",
      body: [
        `For ${site.experienceYears} years we have been moving families out of the Mumbai region, and the car is often the item people worry about most. Our base in Roadpali, Kalamboli sits close to the Mumbai-Pune Expressway and the Sion-Panvel Highway, which makes Navi Mumbai and Thane pickups quick to arrange.`,
        "You deal with one team from quote to delivery, the price is fixed in writing before pickup, and someone answers the phone at any hour while the car is on the road. If you are moving a two-wheeler too, our [bike transport services](/bike-transport-services) can travel on the same booking, and you can read more [about Sarika Care](/about-us) and how we work.",
      ],
      list: {
        style: "dot",
        items: [
          "Door pickup across Navi Mumbai, Mumbai and Thane",
          "Condition report with photos, signed at both ends",
          "Open carrier and closed container options",
          "Transit insurance arranged on request",
        ],
      },
      after: [
        "For a whole-home move, see how our [intercity house shifting](/intercity-transport) works, or get a [free car transport quote](/contact-us#quote) with your pickup and delivery cities.",
      ],
    },
  ],

  faqs: [
    {
      q: "How much does car transport from Mumbai cost?",
      a: "By open carrier, Mumbai to Pune usually costs ₹4,500 to ₹7,500, Mumbai to Hyderabad ₹10,000 to ₹15,000, Mumbai to Bangalore ₹12,000 to ₹18,000 and Mumbai to Delhi ₹16,000 to ₹24,000. A closed container costs roughly 30 to 50% more. GST, tolls and insurance are extra.",
    },
    {
      q: "How many days does car transport take?",
      a: "Mumbai to Pune takes one to two days, Hyderabad three to five, Bangalore four to six and Delhi five to seven, door to door. The first day can be a loading day while the carrier fills up on that route.",
    },
    {
      q: "Is open carrier transport safe for my car?",
      a: "For most everyday cars, yes. The car is strapped and chocked on the deck and travels with other cars. It is exposed to dust and weather, so for a new, premium or vintage car, or a monsoon move on ghat roads, we suggest a closed container.",
    },
    {
      q: "Which documents do I need for car transport?",
      a: "Copies of the RC, valid insurance, PUC certificate and the owner's ID proof. If the car is in a company's name, add an authority letter from the company. Keep the originals with you.",
    },
    {
      q: "Can I keep luggage inside the car during transport?",
      a: "Please don't. Carriers move the car only, and loose items can shift and damage the interior. Pack them with your household goods through our [home shifting services](/home-shifting-services) instead.",
    },
    {
      q: "Do I need to re-register my car after moving to another state?",
      a: "If the car stays in the new state for more than 12 months, yes. Take an NOC from your Maharashtra RTO before leaving and register at the new RTO within that period. Eligible employees can opt for a BH series number instead.",
    },
    {
      q: "Do you pick up cars from Navi Mumbai and Thane?",
      a: "Yes. Our office is in Roadpali, Kalamboli, so Navi Mumbai pickups are the easiest to schedule. We also pick up from Thane, Kalyan, Dombivli and anywhere in Mumbai.",
    },
  ],

  related: ["/bike-transport-services", "/home-shifting-services", "/full-truck-load-transport", "/international-relocation-services"],
  updated: "2026-11-30",
};
