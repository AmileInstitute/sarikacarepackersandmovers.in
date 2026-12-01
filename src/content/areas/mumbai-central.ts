import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-mumbai-central (MEMORY.md §5.3B row B5). Angle:
 * out-of-state moves (dedicated truck vs part load vs rail parcel), packing for
 * a long road trip, interstate papers, moving into Mumbai, plus local moves
 * around Bellasis Road. Not a route page (client said no route pages): no
 * per-city sections, only a comparison. Rates mirror the FTL and part-load
 * service pages; local bands follow `pricing.homes`.
 */
export const mumbaiCentral: AreaPageContent = {
  slug: "/packers-and-movers-in-mumbai-central",
  name: "Packers and Movers in Mumbai Central",
  metaTitle: "Packers and Movers in Mumbai Central | Sarika Care",
  description: `Packers and movers in Mumbai Central for local moves and shifting to Gujarat, Rajasthan or Delhi. Full truck, shared truck or rail compared. Call ${site.phones[0].short}.`,
  eyebrow: "South-central Mumbai · Bellasis Road",
  h1: "Packers and Movers in Mumbai Central, Across the City or Out of the State",
  intro:
    "Mumbai Central is where many families first arrived in the city, off a long-distance train from Gujarat, Rajasthan or the north, and it is often where the move back begins. Sarika Care helps you choose how your goods should travel, by a full truck, a shared truck or a rail parcel, and then packs them for the length of the trip.",
  primaryKeyword: "packers and movers in mumbai central",
  secondaryKeywords: [
    "movers and packers in mumbai central",
    "packers and movers near bellasis road",
    "interstate packers and movers mumbai",
    "household shifting from mumbai to gujarat",
    "packers and movers mumbai to delhi",
    "part load vs full truck",
    "household goods by train parcel",
    "packers and movers charges in mumbai central",
  ],
  serviceType: "Local and interstate household goods moving",
  image: {
    src: photo("1651928977880-ffb2d963b6b4", 1200),
    alt: "A closed container truck on a highway, carrying household goods to another state",
  },
  glance: [
    { label: "Covers", value: "Bellasis Road, Morland Road, Maratha Mandir, Navjivan Society" },
    { label: "From our office", value: "≈ 36 km, 70 – 105 min" },
    { label: "To Ahmedabad", value: "≈ 530 km, 1 – 2 days" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Mumbai Central, Bellasis Road and Morland Road, locally and to other states. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹20,000**, depending on the distance. To Gujarat, a dedicated truck usually arrives in **1 to 2 days**, and to Rajasthan or Delhi in **3 to 5 days**. A shared truck costs less but takes a few days longer.",
  place: {
    name: "Mumbai Central",
    alternateNames: ["Mumbai Central Station", "Bombay Central", "Bellasis Road"],
    localities: ["Bellasis Road", "Morland Road", "Maratha Mandir", "Navjivan Society", "J B Behram Marg"],
    postalCodes: ["400008"],
    geo: { lat: 18.9696, lng: 72.8194 },
  },

  sections: [
    {
      id: "three-ways",
      title: "Three Ways to Send Your Goods Out of Mumbai",
      toc: "Truck, shared or rail",
      tone: "panel",
      body: [
        "The first decision in an out-of-state move is not the packing, it is how your goods travel. The right answer depends mostly on how much you are sending. A full home needs its own truck. A single room is cheaper on a shared one. A bike or a handful of cartons can go by rail. This is how the three compare.",
      ],
      table: {
        caption: "Dedicated truck, shared truck and rail parcel compared",
        columns: ["", "Dedicated truck", "Shared truck (part load)", "Rail parcel"],
        rows: [
          ["Best for", "A full home, 1 BHK and up", "A room, or 10 – 40 cartons and a few pieces", "A bike or a handful of cartons"],
          ["Who handles your goods", "Only our crew, door to door", "Our crew, plus one transfer at a hub", "Railway staff at both stations"],
          ["Speed", "Fastest; drives straight to you", "A few days slower; waits to fill", "Depends on the train and connections"],
          ["Delivery", "To your door", "To your door", "Station to station; door legs extra"],
          ["How it is priced", "Per trip, by distance and truck size", "By weight or volume, with a minimum", "By weight, at the parcel office"],
        ],
        note: "Rough guide. For mixed loads, such as a room's goods plus a bike, we sometimes combine two of these.",
      },
      chart: {
        kind: "bars",
        title: "Road distance from Mumbai Central, with typical dedicated-truck transit",
        unit: " km",
        bars: [
          { label: "Surat", value: 280, display: "≈ 280 km · 1 day" },
          { label: "Vadodara", value: 420, display: "≈ 420 km · 1 – 2 days" },
          { label: "Ahmedabad", value: 530, display: "≈ 530 km · 1 – 2 days", highlight: true },
          { label: "Jaipur", value: 1150, display: "≈ 1,150 km · 3 – 4 days" },
          { label: "Delhi", value: 1400, display: "≈ 1,400 km · 4 – 5 days" },
        ],
        note: "Approximate road distances. A shared truck usually takes one to four days longer than these times.",
      },
      after: [
        "How each option is priced is set out on our [full truck load transport from Mumbai](/full-truck-load-transport) and [part load transport from Mumbai](/part-load-transport) pages. A bike on its own is usually simplest through our [bike transport in Mumbai](/bike-transport-services) service.",
      ],
    },
    {
      id: "long-haul-packing",
      title: "Packing for a Two- to Five-Day Road Trip",
      toc: "Long-trip packing",
      body: [
        "A local move lasts an hour on the road. A trip to Rajasthan or Delhi means days of vibration, summer heat inside a closed truck, or damp air if it is the monsoon. Goods that would survive a local move with light packing need more for a long one, and a shared truck adds a transfer at the hub.",
      ],
      table: {
        caption: "What changes between a local and an out-of-state pack",
        columns: ["Item", "Local move", "Out-of-state move"],
        rows: [
          ["Crockery and glass", "Single-wall carton, paper wrap", "Double-wall carton, bubble wrap, cell dividers"],
          ["Wooden furniture", "Blanket wrap", "Blanket, corrugated sheet and stretch film"],
          ["Mattresses and sofas", "Plastic cover", "Plastic cover plus a carton or fabric bag"],
          ["TV and electronics", "Blanket and foam", "Original box or foam-lined carton"],
          ["Every carton", "Sealed and labelled", "Sealed, numbered and listed on a signed inventory"],
        ],
        note: "The heavier pack adds material and time, and both appear on the quote.",
      },
      after: [
        "Moisture is the quiet risk on monsoon trips, so cartons stand on pallets or sheets, never on a bare truck floor, and anything leather or wooden gets an extra plastic layer.",
      ],
    },
    {
      id: "choosing-a-date",
      title: "Choosing a Date for a Long-Distance Move",
      toc: "Choosing a date",
      body: [
        "On a trip of several days, the weather on the road matters as much as the weather at either end. A good date keeps the goods dry and cool and gets the truck through without delays. These are the seasons we plan around on the routes north from Mumbai:",
      ],
      list: {
        style: "dot",
        items: [
          "June to September: monsoon rain along the coast and in Gujarat, so extra plastic layers and pallets on the truck floor",
          "April to June: strong heat on the Rajasthan and north Indian highways, so candles, cosmetics, medicines and vinyl records travel with you, not in the truck",
          "December and January: winter fog in the north can add a day to Delhi trips, especially for early-morning driving",
          "Around Diwali, and at the end of the school year in May, trucks are in demand, so book two to three weeks ahead",
        ],
      },
      after: [
        "If your date is fixed by a joining letter or a school admission, tell us early, and we will build the season into the packing and the expected delivery date instead of hoping for the best.",
      ],
    },
    {
      id: "vehicle-along",
      title: "Sending Your Car or Bike Along",
      toc: "Car or bike",
      body: [
        "A family car does not ride in the household truck on a long trip. It goes on a car carrier, usually loaded a day or two either side of the household goods so both arrive close together, with condition photos at pickup and delivery; our [car transport services from Mumbai](/car-transport-services) explain the open and closed options. A bike can share a dedicated household truck if there is room, standing upright and strapped on its own, or travel on its own by carrier or rail. Either way, carry the RC, insurance and a copy of your ID for the trip.",
      ],
    },
    {
      id: "papers",
      title: "Papers for an Interstate Household Move",
      toc: "Papers",
      tone: "panel",
      body: [
        "Used household goods moving with their owner are not trade goods, but a truck crossing state borders can still be stopped and asked what it carries. These are the papers we prepare or ask you for, so the answer is always on hand:",
      ],
      list: {
        style: "check",
        items: [
          "An itemised list of goods, signed by you and our crew at pickup",
          "A short self-declaration that the goods are your own used household items, not for sale",
          "The lorry receipt (LR), with the truck number and the delivery address",
          "A GST invoice for the move, in your name or your employer's",
          "For a car or bike going separately, its RC, insurance and a copy of your ID",
        ],
      },
      callout: {
        title: "Keep the list and LR with you:",
        text: "not in a carton. They are what you check against at the other end, and what any claim is built on.",
      },
    },
    {
      id: "local-moves",
      title: "Local Shifting Around Bellasis Road and Morland Road",
      toc: "Local moves",
      body: [
        "Not every move from here leaves the state. Around the station, the long-distance bus depot keeps the main roads busy with buses for most of the day, so local moves are loaded from the side lanes, and full trucks come early in the morning. The buildings fall into three kinds, each with its own plan.",
      ],
      cards: [
        {
          icon: "building",
          title: "Older co-operative buildings",
          meta: "Lift for people only",
          text: "Cartons by lift and furniture by the stairs, with wardrobes and beds dismantled in the room.",
        },
        {
          icon: "house",
          title: "Newer residential towers",
          meta: "Service lift and podium",
          text: "Service lift booked and padded; the truck stands at road level if the ramp is too low.",
        },
        {
          icon: "boxes",
          title: "Rooms near the station",
          meta: "Workers and students",
          text: "A bed, a trunk and a few cartons: a mini tempo and two people, often booked the same day.",
        },
      ],
      after: [
        "Neighbouring pages go deeper into each kind of building: [goods-lift slots and society rules for Byculla towers](/packers-and-movers-in-byculla), [old Dongri buildings and transit flats near Sandhurst Road](/packers-and-movers-in-sandhurst-road) and [fridge and AC preparation for Grant Road and Tardeo homes](/packers-and-movers-in-grant-road).",
      ],
    },
    {
      id: "charges",
      title: "Packers and Movers Charges From Mumbai Central",
      toc: "Charges",
      tone: "ink",
      body: [
        "Local and short-haul moves follow fixed bands. Longer moves are priced from the distance and the space your goods take, so they are worked out for each quote.",
      ],
      table: {
        caption: "Indicative home shifting charges from Mumbai Central (2026)",
        columns: ["Home size", "Within the area", "Across Mumbai, Thane or Navi Mumbai", "To Pune or Nashik"],
        rows: [
          ["1 RK", "₹4,000 – ₹7,000", "₹6,000 – ₹10,000", "₹10,000 – ₹16,000"],
          ["1 BHK", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000", "₹14,000 – ₹22,000"],
          ["2 BHK", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000", "₹18,000 – ₹30,000"],
          ["3 BHK", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000", "₹25,000 – ₹40,000"],
        ],
        note: "Includes packing material, labour and transport. GST, tolls, building charges and optional transit insurance are extra.",
      },
      after: [
        "For Gujarat, Rajasthan, Delhi and beyond, a dedicated truck works out at roughly **₹35 to ₹45 per km** for a 14 to 17 ft truck, and a shared truck to Delhi at roughly **₹14 to ₹20 per kg**, before packing, GST and insurance. Your written quote combines these with your own item list.",
      ],
    },
    {
      id: "moving-in",
      title: "Moving Into Mumbai Through Mumbai Central",
      toc: "Moving into Mumbai",
      body: [
        "The trip also runs the other way. When a family moves to Mumbai from another state, we can receive the goods, unload them room by room and fit the beds the same day. If the flat is not ready when the truck arrives, the goods wait packed and listed in our [household storage in Mumbai](/warehouse-and-storage) until it is, and our [packing and unpacking services](/packing-and-unpacking-services) can empty the cartons onto shelves so the home works from the first evening. Send us the lorry receipt and the item list from the other city, and our crew will check every carton against it as it comes off the truck.",
      ],
    },
    {
      id: "before-you-book",
      title: "Before You Book an Out-of-State Move",
      toc: "Before you book",
      tone: "panel",
      body: ["Four answers let us tell you which of the three options suits you, and give a firm date."],
      list: {
        style: "check",
        items: [
          "The destination city and the date the new home is ready",
          "A video or list of everything going, including any bike or car",
          "Whether you can wait a few extra days to save with a shared truck",
          "Who pays: you, or your employer, and in whose name the invoice goes",
        ],
      },
      after: [
        "Staying in South Mumbai after all? Our neighbouring pages cover [insured moves for art and antiques from Churchgate](/packers-and-movers-in-churchgate), [one home split between two addresses in Marine Lines](/packers-and-movers-in-marine-lines), [shuttle loading and safe moving in Charni Road](/packers-and-movers-in-charni-road), [Fort and CSMT moves out of cage-lift buildings](/packers-and-movers-in-csmt), [dawn stock moves in the Masjid Bunder markets](/packers-and-movers-in-masjid-bunder) and [Chinchpokli shifting dates around Ganeshotsav](/packers-and-movers-in-chinchpokli).",
      ],
    },
  ],

  faqTitle: "Mumbai Central Shifting Questions, Answered",
  faqs: [
    {
      q: "How are charges worked out for a move from Mumbai Central to Gujarat or Delhi?",
      a: "A dedicated truck is priced per trip, roughly ₹35 to ₹45 per km for a 14 to 17 ft truck. A shared truck is priced by weight or volume, about ₹14 to ₹20 per kg to Delhi. Packing, GST, tolls and insurance are added, and the written quote combines it all with your item list.",
    },
    {
      q: "Is a shared truck safe for household goods?",
      a: "Yes, when the goods are packed for it. Your cartons ride with other customers' loads and are moved once at the hub, so we use double-wall cartons, number everything and sign a list with you. It costs less than a full truck but usually takes a few days longer.",
    },
    {
      q: "Can I send household goods by train from Mumbai Central?",
      a: "A rail parcel suits a bike or a few cartons, not a full home. Goods are booked at the parcel office and collected at the destination station, so the last leg needs arranging separately. For more than a room's worth, a shared or dedicated truck with door delivery is usually simpler.",
    },
    {
      q: "What papers do I need to shift household goods to another state?",
      a: "Keep an itemised list signed at pickup, a self-declaration that the goods are your own used household items, the lorry receipt and the GST invoice for the move. If a car or bike goes separately, carry its RC and insurance. We prepare the list, LR and invoice with you.",
    },
    {
      q: "How long does a truck take from Mumbai to Delhi?",
      a: "A dedicated truck usually takes four to five days for the roughly 1,400 km, depending on the season and stops at state borders. A shared truck takes longer, often six to nine days, because it waits to fill and transfers at a hub. The expected date is written on your quote.",
    },
    {
      q: "Do you also move homes within Mumbai Central?",
      a: "Yes. Local moves around Bellasis Road and Morland Road follow the usual South Mumbai bands: a 2 BHK costs ₹9,000 to ₹15,000 within the area. Full trucks load early in the morning, because the main roads near the bus depot stay busy for most of the day.",
    },
    {
      q: "When is the best time of year for a move from Mumbai to the north?",
      a: "October to March, outside the Diwali peak, is usually the smoothest: dry roads and mild heat. Monsoon moves need extra waterproofing, summer moves to Rajasthan need heat-sensitive items kept out of the truck, and winter fog can add a day to Delhi. Book two to three weeks ahead around Diwali.",
    },
    {
      q: "Can you store our goods if the new home in another city is not ready?",
      a: "Yes. We can hold your packed goods in our storage in Mumbai and send them once you have the keys. Storage is charged by the month and the space used, and the goods stay packed, numbered and listed, so nothing needs repacking before the trip.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate and Nariman Point packers and movers for valuables",
      text: "Crated art, photo inventories and leased-flat handovers.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Kalbadevi and Marine Lines movers for split households",
      text: "One family, two new homes, one truck.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Packers and movers in Girgaon and Opera House for lane-locked homes",
      text: "Shuttle loading, safes and shrine items.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Grant Road and Nana Chowk packers and movers for appliance moves",
      text: "AC removal, fridge rest times and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "CSMT packers and movers for Ballard Estate office moves",
      text: "Weekend office shifts and heritage buildings.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Masjid Bunder movers for wholesale stock and shop counters",
      text: "Handcart relays and dawn loading.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Sandhurst Road packers and movers for redevelopment buildings",
      text: "Transit homes, lofts and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Byculla house shifting for chawl families moving into towers",
      text: "Society paperwork and same-day moves.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Chinchpokli movers for moves to Thane, Navi Mumbai and Kalyan",
      text: "Mill chawls and a monsoon plan.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Transfers out of Lower Parel with company paperwork",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Prabhadevi premium homes packed for long trips",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar movers for small loads and quick moves",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga families moving parents to another city",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim homes moving with plants and pets",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra shifting with wardrobes refitted the same day",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar unpacking after a long move",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz car and home to another city",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Shared-truck savings for Vile Parle moves",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri moves quoted on WhatsApp",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-borivali",
      anchor: "Borivali East moves along the National Park",
      text: "Mira Road, Vasai and Virar.",
    },
    {
      slug: "/packers-and-movers-in-kandivali",
      anchor: "Kandivali home shifting with proper foam and film",
      text: "Packing material explained.",
    },
  ],
  related: ["/full-truck-load-transport", "/part-load-transport", "/home-shifting-services", "/car-transport-services"],
  updated: "2026-12-01",
};
