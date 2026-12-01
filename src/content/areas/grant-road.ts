import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-grant-road (MEMORY.md §5.3B row B4). Angle: appliances
 * and electronics (fridge, split AC, washing machine, TV, PCs), measuring tall
 * Tardeo towers and their lifts, Lamington Road electronics shops, appliances
 * abroad (voltage). Price bands follow `pricing.homes`; AC technician rates are
 * indicative and need client confirmation (MEMORY.md §7).
 */
export const grantRoad: AreaPageContent = {
  slug: "/packers-and-movers-in-grant-road",
  name: "Packers and Movers in Grant Road",
  metaTitle: "Packers and Movers in Grant Road & Tardeo | Sarika Care",
  description: `Packers and movers in Grant Road, Tardeo and Nana Chowk for fridges, ACs, TVs and electronics. Appliance prep, tower lifts, written quote. Call ${site.phones[0].short}.`,
  eyebrow: "South Mumbai · Tardeo · Nana Chowk",
  h1: "Packers and Movers in Grant Road, Tardeo and Nana Chowk",
  intro:
    "Homes around Grant Road and Tardeo tend to be full of machines: a split AC in every room, a double-door fridge, a front-load washing machine, a large TV and a work-from-home desk. Sarika Care prepares each appliance the way it needs to be prepared before it moves, and tells you how long to wait before switching it back on.",
  primaryKeyword: "packers and movers in grant road",
  secondaryKeywords: [
    "packers and movers in tardeo",
    "movers and packers in nana chowk",
    "packers and movers in gamdevi",
    "fridge shifting in mumbai",
    "ac uninstallation and installation while shifting",
    "washing machine shifting",
    "packers and movers charges in grant road",
    "electronics shop shifting lamington road",
  ],
  serviceType: "Household goods and appliance moving",
  image: {
    src: photo("1617909517054-64d4958be1c9", 1200),
    alt: "Packed and labelled moving cartons stacked for a home move",
  },
  glance: [
    { label: "Covers", value: "Tardeo, Nana Chowk, Gamdevi, Lamington Road" },
    { label: "From our office", value: "≈ 37 km, 70 – 105 min" },
    { label: "AC remove + refit", value: "₹1,200 – ₹2,500 per unit" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Grant Road, Tardeo, Nana Chowk and Gamdevi, preparing every appliance before it is packed. A 2 BHK move within South Mumbai usually costs **₹9,000 to ₹15,000**. AC removal and refitting is arranged through a technician for about **₹1,200 to ₹2,500 per unit**, and a fridge should rest upright for a few hours before you switch it on.",
  place: {
    name: "Grant Road",
    alternateNames: ["Grant Road Station", "Tardeo", "Nana Chowk"],
    localities: ["Tardeo", "Nana Chowk", "Gamdevi", "Lamington Road", "Kennedy Bridge", "Malabar Hill"],
    postalCodes: ["400007", "400034", "400006"],
    geo: { lat: 18.9633, lng: 72.8165 },
  },

  sections: [
    {
      id: "appliance-prep",
      title: "Getting Each Appliance Ready to Move",
      toc: "Appliance prep",
      tone: "panel",
      body: [
        "Most appliance damage in a move happens before anything is lifted: a fridge that was not defrosted, a washing machine drum left loose, an AC pulled off the wall with its gas still in the pipes. So the preparation starts a day before the packers arrive, and some of it is yours to do. This is what each machine needs.",
      ],
      table: {
        caption: "How we prepare and pack the common appliances",
        columns: ["Appliance", "Before we arrive", "How we pack it", "Before switching on"],
        rows: [
          ["Refrigerator", "Emptied, defrosted and dried 12 hours ahead", "Upright, doors taped with low-tack tape, blanket and stretch wrap", "Rest upright 2 – 4 hrs; about 24 hrs if it was laid down"],
          ["Split AC", "Technician pumps the gas into the outdoor unit", "Indoor unit in a carton, outdoor unit upright, pipe ends capped", "Refitted by the technician; gas only if it is low"],
          ["Front-load washing machine", "Run empty, drained, unplugged a day before", "Transit bolts refitted, door taped, blanket wrap", "Take the transit bolts out first"],
          ["Large TV", "Keep the original box if you have one", "Original box or a TV crate, screen never laid flat", "Mount refitted, cables checked"],
          ["Desktop PC or home server", "Data backed up; sensitive drives stay with you", "Original box or foam-lined carton, cables bagged and labelled", "Reconnect by the labels"],
          ["Water purifier, microwave", "Tank drained, turntable removed", "Upright, parts packed separately", "Flush the purifier before drinking"],
        ],
        note: "General guidance. Your appliance's own manual comes first where it says something different.",
      },
      chart: {
        kind: "bars",
        title: "Typical wait before switching an appliance back on",
        unit: " hrs",
        bars: [
          { label: "TV and electronics", value: 0.5, display: "≈ 30 min" },
          { label: "Water purifier", value: 1, display: "≈ 1 hr, after a flush" },
          { label: "Fridge moved upright", value: 3, display: "2 – 4 hrs", highlight: true },
          { label: "Fridge that was laid down", value: 24, display: "≈ 24 hrs" },
        ],
        note: "Common practice for household appliances, not a manufacturer's instruction. Check your manual if it gives a figure.",
      },
    },
    {
      id: "ac-shifting",
      title: "AC Shifting in Grant Road and Tardeo Homes",
      toc: "AC shifting",
      body: [
        "A split AC is the one appliance our packers do not take down themselves. A technician pumps the refrigerant gas back into the outdoor unit, so it is not lost, then disconnects the pipes, removes both units and caps the pipe ends. At the new home, the same is done in reverse. We arrange the technician and put the cost on your quote, usually ₹1,200 to ₹2,500 per unit for removal and refitting together.",
        "Gas top-up is charged only if the technician finds the gas low after refitting, and extra copper pipe only if the new wall is farther from the outdoor unit than the old one. In tall towers, an outdoor unit on an outside ledge may need the building's permission and a safe way to reach it, which we check during the survey.",
      ],
      callout: {
        title: "Count your ACs early:",
        text: "a 3 BHK in Tardeo often has four or five split units. Each takes 30 to 60 minutes to remove, so we take them down the day before packing, not on the morning of the move.",
      },
    },
    {
      id: "appliance-timeline",
      title: "An Appliance-Heavy Move, From the Day Before to the First Night",
      toc: "Move timeline",
      body: [
        "In a home with five ACs, a big fridge and a washing machine, the move starts a day early and ends only when the last machine is running again. This is how we usually space it out for a 3 BHK in Tardeo or Nana Chowk.",
      ],
      steps: [
        { time: "Day before, 11:00", title: "ACs come down", text: "The technician removes each split unit, caps the pipes and labels every indoor and outdoor unit by room." },
        { time: "Day before, 21:00", title: "Fridge switched off", text: "You empty the fridge and leave the doors open overnight so it defrosts and dries." },
        { time: "Moving day, 08:00", title: "Machines packed first", text: "Washing machine bolts go in, the TV goes into its box or crate, and the fridge is wrapped standing." },
        { time: "Moving day, 15:00", title: "Unloaded room by room", text: "Machines go straight to their places, and the fridge stands upright from the moment it is placed." },
        { time: "Moving day, 18:00", title: "Back on, in order", text: "TV and computers first, the fridge after its rest time, and the ACs refitted by the technician, usually the next day." },
      ],
    },
    {
      id: "tower-lifts",
      title: "Will It Fit the Lift? Moving in Tardeo's Tall Towers",
      toc: "Tower lifts",
      tone: "panel",
      body: [
        "Tardeo has some of the tallest residential towers in the city, and in a 40-storey building the stairs are not a fallback. Everything goes by lift, so the lift decides what can move in one piece. A tall double-door fridge or a 7 ft wardrobe panel has to fit the door, the car and the diagonal. We measure before moving day instead of finding out in the lobby.",
      ],
      list: {
        style: "check",
        items: [
          "Service lift door width and height, and the depth of the lift car",
          "The diagonal of the car, for long items such as wardrobe panels and mattresses",
          "Lift booking hours, and how long the society lets one move hold the lift",
          "Clear height at the basement or podium ramp, since many ramps are too low for a 14 ft truck",
          "The carry from where the truck can stand to the service lift lobby",
        ],
      },
      after: [
        "Most towers also have their own move-in rules, deposits and padding requirements; we cover those on our page for [packers and movers in Byculla for society tower shifting](/packers-and-movers-in-byculla).",
      ],
    },
    {
      id: "gamdevi-buildings",
      title: "Older Buildings in Gamdevi and Nana Chowk",
      toc: "Older buildings",
      body: [
        "Not everything here is a glass tower. The streets around Gamdevi and Nana Chowk still have low-rise buildings from the early and middle 1900s, with wide stairs, tall rooms and lifts that were added later and are often too small for appliances. In these buildings the fridge and washing machine usually go down the stairs on a shoulder strap, carried by two or three people, and a large fridge is kept as upright as the turns allow.",
        "Older wiring is the other thing to watch. Before an AC is refitted in an old building, the technician checks that the point it plugs into can take the load, because a new 1.5 tonne unit on an old socket is a common cause of tripping.",
      ],
    },
    {
      id: "lamington-road",
      title: "Electronics Shops and Small Offices on Lamington Road",
      toc: "Lamington Road shops",
      body: [
        "Lamington Road is one of the city's oldest electronics markets, and the shops and back offices along it move stock between shop, godown and new premises. Small, valuable stock is best counted and boxed by your own staff in its retail packaging, because they know it and are accountable for it. We move the racks, counters, display units, computers and sealed cartons, usually after closing time, and each carton carries a code that matches your stock list.",
        "For stock moves into godowns further east, our page on [packers and movers in Masjid Bunder for godown and stock shifting](/packers-and-movers-in-masjid-bunder) shows how we work the market lanes. An office with a dozen desks follows the plan on our [office relocation services in Mumbai](/office-relocation-services) page.",
      ],
    },
    {
      id: "charges",
      title: "Packers and Movers Charges in Grant Road and Tardeo",
      toc: "Charges",
      tone: "ink",
      body: [
        "Home shifting here follows the usual South Mumbai bands. What changes the total in an appliance-heavy home is the number of ACs and whether anything heavy has to move without a lift.",
      ],
      table: {
        caption: "Indicative charges from Grant Road, Tardeo and Nana Chowk (2026)",
        columns: ["Move or job", "Within South Mumbai", "To suburbs, Thane or Navi Mumbai"],
        rows: [
          ["1 BHK home", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000"],
          ["2 BHK home", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000"],
          ["3 BHK home", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000"],
          ["Split AC removal and refitting, per unit", "₹1,200 – ₹2,500", "₹1,200 – ₹2,500"],
          ["One fridge or washing machine, by tempo", "₹1,500 – ₹3,000", "₹2,500 – ₹4,500"],
        ],
        note: "GST, tolls, gas top-up, extra copper pipe, building charges and optional transit insurance are separate lines on the quote.",
      },
    },
    {
      id: "appliances-far-away",
      title: "Taking Your Appliances to Another City or Abroad",
      toc: "Long-distance appliances",
      body: [
        "On a long road trip, a fridge rides upright and strapped, never on its side, and every machine gets a second layer of wrapping against the vibration. If the fridge or washing machine is the main thing going, a shared truck is often enough; our page on [packers and movers in Mumbai Central for interstate shifting](/packers-and-movers-in-mumbai-central) compares a full truck, a shared truck and rail.",
        "Moving abroad is different. India runs on 230 volts, and many countries use 110 to 120 volts with different plugs, so some appliances will not work there without a converter. Large machines are also costly to ship. Before you book [international relocation services from Mumbai](/international-relocation-services), we list which appliances are worth sending and which are better sold here.",
      ],
    },
    {
      id: "before-you-book",
      title: "Before You Book: An Appliance Checklist",
      toc: "Before you book",
      tone: "panel",
      body: ["Send us this list with your room photos, and the quote will include every technician visit and wait time."],
      list: {
        style: "check",
        items: [
          "Number of split and window ACs, and where each outdoor unit sits",
          "Fridge type and height, and whether the washing machine's transit bolts are still with you",
          "TV sizes, and which are wall-mounted",
          "Computers, servers or drives that need special care or stay with you",
          "Floor and lift details at both homes, including the ramp height for the truck",
        ],
      },
      after: [
        "Other South Mumbai pages cover their own kinds of home: [Churchgate moves with art crating and lease handovers](/packers-and-movers-in-churchgate), [Marine Lines households splitting between two new flats](/packers-and-movers-in-marine-lines), [Charni Road wadi homes and heavy safes](/packers-and-movers-in-charni-road), [heritage buildings and offices around CSMT](/packers-and-movers-in-csmt), [transit-flat moves in Sandhurst Road during redevelopment](/packers-and-movers-in-sandhurst-road) and [Chinchpokli moves planned around Ganpati and the rains](/packers-and-movers-in-chinchpokli).",
      ],
    },
  ],

  faqTitle: "Grant Road and Tardeo Shifting Questions, Answered",
  faqs: [
    {
      q: "How long should I wait to switch on my fridge after shifting?",
      a: "If the fridge travelled upright, wait two to four hours so the oil settles back into the compressor. If it was laid on its side, wait around 24 hours. Our crew moves fridges upright wherever the lift and stairs allow, and tells you the wait time on delivery.",
    },
    {
      q: "Do packers and movers in Grant Road remove and refit ACs?",
      a: "We arrange a technician who pumps the gas into the outdoor unit, removes both units and caps the pipes, then refits them at the new home. It usually costs ₹1,200 to ₹2,500 per unit. A gas top-up and extra copper pipe are charged only if they turn out to be needed.",
    },
    {
      q: "How do you pack a front-load washing machine?",
      a: "The transit bolts that came with the machine are refitted to lock the drum, the water is drained, and the door is taped shut before the machine is wrapped in blankets. If the bolts are lost, we brace the drum with packing. Take the bolts out before you run it again.",
    },
    {
      q: "Will a double-door fridge fit in a Tardeo tower lift?",
      a: "Usually, but we measure first: the lift door, the car depth and its diagonal. A fridge that does not fit standing goes by the service lift or is tilted only for a short time. We also check whether the truck can use the basement ramp, since many are too low.",
    },
    {
      q: "Can you move just one appliance in Grant Road?",
      a: "Yes. A single fridge, washing machine or TV goes in a mini tempo with two loaders, wrapped in blankets and stretch film. Within Mumbai it usually costs ₹1,500 to ₹3,000, and ₹2,500 to ₹4,500 to Thane or Navi Mumbai. A day's notice is usually enough.",
    },
    {
      q: "Is it worth taking my appliances abroad from Mumbai?",
      a: "Often not. India uses 230 volts, and many countries use 110 to 120 volts with different plugs, so some appliances will not work without converters. Large machines also cost a lot to ship. We list which appliances are worth sending and which to sell before you book.",
    },
    {
      q: "Can a fridge be carried down the stairs in an old Gamdevi building?",
      a: "Yes. Two or three people carry it on a shoulder strap, kept as upright as the turns allow, with the doors taped and the body wrapped in blankets. If it has to tilt on a tight landing, it is only for a moment, and we tell you whether to allow the longer rest time.",
    },
    {
      q: "Do you move shop stock from Lamington Road?",
      a: "Yes. Your staff count and box the small stock in its own packaging, and we move the racks, counters, display units and sealed cartons to the new shop or godown, usually after closing time. Each carton carries a code that matches the stock list your staff keep.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate movers and packers for paintings, antiques and Marine Drive homes",
      text: "Crates, photo inventories and insurance.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Marine Lines packers and movers for families moving into two homes",
      text: "Colour-coded labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Charni Road and Girgaon packers for safes and Opera House offices",
      text: "Wadi lanes, shuttle loading and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Shifting from Mumbai Central to Gujarat, Rajasthan or Delhi",
      text: "Truck, shared truck or rail, and the papers you need.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Packers and movers in Fort and CSMT for old stone buildings",
      text: "Cage lifts, night loading and transfer moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Masjid Bunder shop shifting, from market lane to truck",
      text: "Stock lists, handcarts and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Dongri and Sandhurst Road house shifting into transit homes",
      text: "Redevelopment moves and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Byculla and Mazgaon packers and movers for heavy furniture and towers",
      text: "Move-in rules, pianos and old Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Lalbaug and Chinchpokli house shifting outside the festival rush",
      text: "The best and worst months to move.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Lower Parel relocation for new jobs in Mumbai",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Imported sofa and chandelier moves in Prabhadevi",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar 1 RK and single-room shifting",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Senior citizens' home shifting in Matunga",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Aquarium and plant moves in Mahim",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra modular furniture moves",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar West shifting into rebuilt towers",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Two-wheeler packing for a Santacruz move",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle tempo moves for small homes",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Weekend pack-and-move for Andheri families",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-malad",
      anchor: "Malad moves with the school bag packed separately",
      text: "Moving with children.",
    },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/tempo-service-in-mumbai", "/international-relocation-services"],
  updated: "2026-12-01",
};
