import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-marine-lines (MEMORY.md §5.3B row B2). Angle: joint
 * families splitting one home into two or three addresses (colour-coded,
 * multi-drop moves), old tenanted (pagdi) buildings around Kalbadevi and Chira
 * Bazaar, furnished short-stay rentals. Price bands follow `pricing.homes`.
 */
export const marineLines: AreaPageContent = {
  slug: "/packers-and-movers-in-marine-lines",
  name: "Packers and Movers in Marine Lines",
  metaTitle: "Packers and Movers in Marine Lines & Kalbadevi | Sarika Care",
  description: `Packers and movers in Marine Lines and Kalbadevi for splitting one home into two, pagdi flats and furnished rentals. Colour-coded labels. Call ${site.phones[0].short}.`,
  eyebrow: "South Mumbai · Kalbadevi · Chira Bazaar",
  h1: "Packers and Movers in Marine Lines, When One Home Becomes Two",
  intro:
    "In the old tenanted buildings between Marine Lines station and Kalbadevi, many moves are not one home going to another. A joint family is splitting: the parents to a smaller flat, a son's family to the suburbs, a few things to the village home. Sarika Care plans these as one job with two or three drops, so every carton reaches the right door.",
  primaryKeyword: "packers and movers in marine lines",
  secondaryKeywords: [
    "packers and movers in kalbadevi",
    "movers and packers in chira bazaar",
    "packers and movers near princess street",
    "shifting one house to two locations",
    "multi drop house shifting mumbai",
    "pagdi flat shifting",
    "packers and movers charges in marine lines",
    "furnished flat shifting mumbai",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1769477145932-edd5a9d7567c", 1200),
    alt: "A mover unloading labelled cartons from a truck onto a trolley",
  },
  glance: [
    { label: "Covers", value: "Kalbadevi, Chira Bazaar, Princess Street, Sonapur" },
    { label: "From our office", value: "≈ 39 km, 75 – 110 min" },
    { label: "Extra drop", value: "₹1,500 – ₹4,000" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Marine Lines, Kalbadevi, Chira Bazaar and Princess Street, including joint families splitting into two addresses. A 2 BHK move within South Mumbai usually costs **₹9,000 to ₹15,000**; each extra drop on the same truck adds **₹1,500 to ₹4,000**. Colour-coded labels keep each household's goods apart from packing to unloading.",
  place: {
    name: "Marine Lines",
    alternateNames: ["Marine Lines Station", "Kalbadevi", "Chira Bazar"],
    localities: ["Kalbadevi", "Chira Bazaar", "Princess Street", "Sonapur", "New Marine Lines", "Metro junction"],
    postalCodes: ["400002", "400020"],
    geo: { lat: 18.9456, lng: 72.8238 },
  },

  sections: [
    {
      id: "who-moves",
      title: "Three Kinds of Move We Handle Near Marine Lines",
      toc: "Who moves here",
      body: [
        "On the sea side of the station, Marine Lines looks like Churchgate. On the other side, behind the Metro junction, it turns into some of the oldest tenanted housing in the city, packed between the shops of Kalbadevi and Chira Bazaar. Most calls we get from here fall into one of three groups.",
      ],
      cards: [
        {
          icon: "house",
          title: "Joint families splitting",
          meta: "One home, two or three addresses",
          text: "Three generations who shared a large old flat, now moving to separate homes on the same day.",
        },
        {
          icon: "building",
          title: "Pagdi tenants moving out",
          meta: "Old tenanted buildings",
          text: "Long-time tenants leaving rent-controlled flats after 40 or 50 years, with lofts and cupboards full of a lifetime's things.",
        },
        {
          icon: "boxes",
          title: "Furnished short-stay rentals",
          meta: "Hospital staff, consultants",
          text: "Doctors, nurses and consultants on a stint at the large hospitals nearby, moving only their own suitcases, cartons and a few appliances.",
        },
      ],
    },
    {
      id: "splitting-a-home",
      title: "Splitting One Home Into Two Addresses Without Mix-Ups",
      toc: "Splitting a home",
      tone: "panel",
      body: [
        "The hardest part of a split move is deciding who takes what, and that has to happen before packing, not while the crew is waiting. We walk through the home with each member of the family, room by room, and every piece of furniture gets the colour of its new address. Anything still being discussed gets a colour of its own and stays aside.",
        "Every carton then carries two marks: the colour of its destination and a number from that destination's own list. Each household gets its list on WhatsApp, and ticks it off at its own door.",
      ],
      table: {
        caption: "Colour labels we use on a two- or three-drop move",
        columns: ["Label", "Meaning", "Where it rides in the truck", "Comes off"],
        rows: [
          ["Red tape", "First drop, usually the nearer address", "Loaded last, by the doors", "First"],
          ["Blue tape", "Second drop", "Loaded first, at the front", "Second"],
          ["Yellow tape", "Village home, storage or a third address", "Separate section, roped off", "Last, or to a shared truck"],
          ["White tag, \"Stays\"", "Not moving: the landlord's, or a relative staying on", "Not loaded", "—"],
        ],
        note: "Colours can be changed to suit your family; what matters is that every item has one before the truck arrives.",
      },
      chart: {
        kind: "split",
        title: "How one Kalbadevi 2 BHK split between three destinations",
        parts: [
          { label: "Parents' smaller flat", value: 45 },
          { label: "Son's family in the suburbs", value: 40 },
          { label: "Village home, by shared truck", value: 15 },
        ],
        note: "An example by volume of goods. Every family divides differently, and the split decides the truck size.",
      },
      after: [
        "When the third share is going far, to a village home in another state for example, it usually leaves on a shared truck instead of riding along. Our [part load transport from Mumbai](/part-load-transport) page explains how that is priced by weight or volume.",
      ],
    },
    {
      id: "two-drop-day",
      title: "How a Two-Drop Moving Day Runs",
      toc: "Two-drop moving day",
      body: [
        "Larger trucks are restricted on many South Mumbai roads in the daytime, so split moves here usually run over two days: packing and staging on the first, loading at dawn and both drops on the second.",
      ],
      steps: [
        { time: "Day 1, 10:00", title: "Packing by colour", text: "Packers work room by room, but every carton gets its colour and a number from that destination's list." },
        { time: "Day 1, 18:00", title: "Staged by destination", text: "Cartons are brought down and kept in colour groups in the passage or lobby, with a crew member watching them." },
        { time: "Day 2, 05:30", title: "Loading in reverse", text: "The farther drop goes in first and the nearer drop last, so nothing is unloaded twice." },
        { time: "Day 2, 09:00", title: "First drop", text: "Red items come off and are placed room by room. The person receiving ticks their list." },
        { time: "Day 2, 12:00", title: "Second drop", text: "The truck goes on to the next address, and blue items are checked against their own list." },
      ],
      callout: {
        title: "Agree the split before the crew arrives:",
        text: "a short family call the night before saves an hour of discussion on the day, and keeps the bill to the hours you planned.",
      },
    },
    {
      id: "pagdi-buildings",
      title: "Old Tenanted Buildings Around Kalbadevi and Chira Bazaar",
      toc: "Pagdi buildings",
      body: [
        "Pagdi buildings here were built for families who expected to stay for generations, and many did. A home that has been lived in for fifty years holds more than anyone remembers, so we often drop off cartons a day early and let the family sort into keep, give away and scrap before the packers start. Give-away and scrap piles are kept apart and never go on the truck.",
      ],
      list: {
        style: "dot",
        items: [
          "Ground-floor shopkeepers are told the time, and the passage is cleared in short bursts so their customers can still get in",
          "Shared staircase landings are padded, and a neighbour's door is never blocked for more than a few minutes",
          "Steel cupboards and trunks are emptied before they are carried down",
          "Photo albums, papers and documents go in one sealed carton that travels with you, not in the truck",
        ],
      },
      after: [
        "If the building is going into redevelopment rather than being given up for good, the plan is different, and [packers and movers in Sandhurst Road for redevelopment and transit flats](/packers-and-movers-in-sandhurst-road) explains it. Families moving into a tower with society rules can read about [goods-lift slots and move-in rules in Byculla towers](/packers-and-movers-in-byculla).",
      ],
    },
    {
      id: "big-old-furniture",
      title: "When the Old Furniture Fits Neither New Home",
      toc: "Old furniture",
      body: [
        "Old Kalbadevi flats have high ceilings, and the furniture was made to match: a full-height teak almirah, a carved double bed, a dining table for twelve. When one large home becomes two modern flats, some of these pieces fit neither. It is far cheaper to decide what happens to them before moving day than to carry a 7 ft almirah across the city and find it will not stand under a 9 ft ceiling.",
        "We measure the big pieces during the survey and compare them with the ceiling height, door width and lift size at each new address. Then the family picks one of four routes for every piece that does not fit.",
      ],
      cards: [
        {
          icon: "package",
          title: "Dismantle and refit",
          meta: "Most beds and modular units",
          text: "Pieces built to come apart are opened up, moved in parts and refitted at the new home the same day.",
        },
        {
          icon: "warehouse",
          title: "Store for now",
          meta: "Until a bigger home comes",
          text: "Packed and kept in [household storage in Mumbai](/warehouse-and-storage), charged by the month and the space used.",
        },
        {
          icon: "truck",
          title: "Send to the village home",
          meta: "Yellow-tape share",
          text: "Added to the third share and sent on a shared or dedicated truck, depending on how much goes.",
        },
        {
          icon: "house",
          title: "Sell or give away",
          meta: "Decided before packing",
          text: "Left out of the load and the quote, so you are never paying to move something you will not keep.",
        },
      ],
    },
    {
      id: "furnished-rentals",
      title: "Furnished Flats and Short Stays Near the Hospitals",
      toc: "Furnished rentals",
      tone: "panel",
      body: [
        "Staff who come to work at the hospitals around Marine Lines often rent furnished flats for a year or two. When they leave, only their own things move, so we go through the landlord's inventory sheet first and tag everything that stays. The load is small, and the vehicle is matched to it.",
      ],
      table: {
        caption: "What a short-stay move from Marine Lines usually involves",
        columns: ["Load", "Vehicle", "Crew", "Indicative cost within Mumbai"],
        rows: [
          ["Suitcases and up to 10 cartons", "Mini tempo", "2", "₹2,500 – ₹4,500"],
          ["Bed, desk and about 20 cartons", "8 ft tempo", "2 – 3", "₹4,000 – ₹7,000"],
          ["The above plus fridge, washing machine and TV", "8 ft tempo", "3", "₹5,500 – ₹9,000"],
        ],
        note: "Includes packing material, crew and vehicle. GST and building charges are extra.",
      },
      after: [
        "Moving your own appliances out of a furnished flat? See how we prepare them on our page for [Grant Road, where we shift a lot of fridges, ACs and electronics](/packers-and-movers-in-grant-road). For a single trip with a vehicle and loaders only, our [tempo service in Mumbai](/tempo-service-in-mumbai) is the simpler booking.",
      ],
    },
    {
      id: "charges",
      title: "House Shifting Charges in Marine Lines",
      toc: "Charges",
      tone: "ink",
      body: [
        "A split move costs more than a single one, but less than booking two separate moves, because the packing crew and the truck are shared. The bands below are for typical homes.",
      ],
      table: {
        caption: "Indicative charges for single and split moves from Marine Lines (2026)",
        columns: ["Move", "Within South Mumbai", "To suburbs, Thane or Navi Mumbai"],
        rows: [
          ["1 BHK, one address", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000"],
          ["2 BHK, one address", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000"],
          ["2 BHK split into two addresses", "₹11,000 – ₹19,000", "₹15,000 – ₹25,000"],
          ["3 BHK split into two addresses", "₹17,000 – ₹27,000", "₹22,000 – ₹34,000"],
          ["Each extra drop on the same truck", "₹1,500 – ₹4,000", "₹1,500 – ₹4,000"],
        ],
        note: "GST, tolls, building charges and optional transit insurance are listed separately on the written quote.",
      },
      after: [
        "Two drops on a sensible route keep the price near the bottom of a band. Drops at opposite ends of the city, or a long carry from a lane to the truck, push it up. Your written quote names every drop and its share of the cost.",
      ],
    },
    {
      id: "before-you-book",
      title: "Before You Book a Split or Shared Move",
      toc: "Before you book",
      body: ["A few answers from the family before the survey keep the quote close to the final bill."],
      list: {
        style: "check",
        items: [
          "How many addresses, and the floor and lift at each one",
          "Roughly who takes which rooms, even if a few pieces are still undecided",
          "Whether anything goes to storage, a village home or another state",
          "Building rules at the old address: hours, and the passage the shops share",
          "One contact person at each new address to receive and tick the list",
        ],
      },
      after: [
        "Moving within South Mumbai rather than splitting? The neighbouring pages cover each area's own buildings: [Churchgate moves with crated art and photo inventories](/packers-and-movers-in-churchgate), [office and home moves near CSMT and the Fort precinct](/packers-and-movers-in-csmt), [stock and shop shifting in Masjid Bunder's markets](/packers-and-movers-in-masjid-bunder), [Charni Road moves with shuttle loading from Girgaon wadis](/packers-and-movers-in-charni-road), [long-distance shifting from Mumbai Central to other states](/packers-and-movers-in-mumbai-central) and [Chinchpokli moves planned around the festival calendar](/packers-and-movers-in-chinchpokli).",
      ],
    },
  ],

  faqTitle: "Marine Lines and Kalbadevi Shifting Questions, Answered",
  faqs: [
    {
      q: "How much does it cost to split a 2 BHK into two homes in Marine Lines?",
      a: "Within South Mumbai, a 2 BHK split between two addresses usually costs ₹11,000 to ₹19,000, and ₹15,000 to ₹25,000 if one or both addresses are in the suburbs, Thane or Navi Mumbai. Each extra drop on the same truck adds ₹1,500 to ₹4,000. GST and tolls are extra.",
    },
    {
      q: "Can one truck deliver to two different addresses?",
      a: "Yes, if the two loads fit one truck together and the drops lie on a sensible route. We load the farther drop first and the nearer one last, so nothing is unloaded twice. If the second address is in another city, its share usually goes on a shared truck instead.",
    },
    {
      q: "How do you keep two families' things from getting mixed up?",
      a: "Every carton and piece of furniture gets a coloured tape for its destination and a number from that destination's list. Each household gets its own list on WhatsApp and ticks it off at its door. Anything still undecided gets a third colour and stays aside until the family agrees.",
    },
    {
      q: "Do you shift from old pagdi buildings in Kalbadevi?",
      a: "Yes. We pad the shared staircase, clear the passage in short bursts so ground-floor shops stay open, and empty steel cupboards and trunks before carrying them. For homes lived in for decades, we can drop off cartons a day early so the family can sort things first.",
    },
    {
      q: "I live in a furnished flat. Can you move only my own things?",
      a: "Yes. We go through the landlord's inventory sheet with you, tag the landlord's furniture and appliances so they stay, and pack only what is yours. A short-stay move with suitcases and up to ten cartons usually goes in a mini tempo with two people for ₹2,500 to ₹4,500.",
    },
    {
      q: "Can a truck stand outside a building near Marine Lines station?",
      a: "A mini tempo or small tempo usually can in the daytime. Bigger trucks are restricted on many South Mumbai roads during the day, so we stage the cartons by colour the evening before and load early in the morning. We check the timing for your road and date.",
    },
    {
      q: "What if our old almirah does not fit in the new flat?",
      a: "We measure large pieces during the survey and compare them with the ceiling, door and lift at each new address. A piece that does not fit can be dismantled and refitted, kept in storage, sent to a village home or left out of the move, and the quote changes to match.",
    },
    {
      q: "How far ahead should we book a split move?",
      a: "Four to seven days ahead, so there is time for the family to agree who takes what and for us to plan both drops on one route. A single-address move needs two to four days. A short-stay move with a few cartons can often be done the next day.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Packers and movers in Churchgate for art, antiques and leased flats",
      text: "Crating, photo inventories and lease-end handovers along Marine Drive.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Movers and packers near Mumbai CST for staff quarters and transfers",
      text: "Heritage buildings, transfer paperwork and night loading in Fort.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "House shifting in Charni Road and Girgaon with shuttle loading",
      text: "Narrow wadi lanes, heavy safes and Opera House offices.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Packers and movers in Grant Road and Tardeo for appliance-heavy homes",
      text: "Fridges, ACs, washing machines and electronics, prepared properly.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Packers and movers in Mumbai Central for long-distance household moves",
      text: "Full truck, part load or rail parcel, compared for out-of-state moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Godown and stock shifting in Masjid Bunder before the market opens",
      text: "Handcart relays, stock lists and early-morning loading.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Moving to a transit flat from Sandhurst Road or Dongri",
      text: "Fitting a large home into a small temporary one.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Packers and movers in Byculla East and West for new society flats",
      text: "Move-in rules, goods-lift slots and families with elderly parents.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Shifting house in Chinchpokli around Ganpati and the monsoon",
      text: "A month-by-month calendar for the Lalbaug side.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Lower Parel movers who keep your working week free",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Prabhadevi packers for crystal and glass",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar West shifting from old walk-up buildings",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Book and instrument packing in Matunga",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim shifting with pets, plants and fish",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra Bandstand flat shifting",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Move-in day set-up service in Khar Road",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz movers for vehicle papers and pickup",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle packers who itemise every charge",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri East to West shifting",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-goregaon",
      anchor: "Goregaon moves for two people working from home",
      text: "Home offices and electronics.",
    },
  ],
  related: ["/home-shifting-services", "/part-load-transport", "/tempo-service-in-mumbai", "/packing-and-unpacking-services"],
  updated: "2026-12-01",
};
