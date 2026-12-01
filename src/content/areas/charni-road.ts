import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-charni-road (MEMORY.md §5.3B row B3). Angle: Girgaon
 * wadi lanes and shuttle loading (small vehicle to a truck on the main road),
 * heavy safes, jewellery and diamond offices around Opera House, home shrines
 * and heirlooms. Price bands follow `pricing.homes` in home.ts.
 */
export const charniRoad: AreaPageContent = {
  slug: "/packers-and-movers-in-charni-road",
  name: "Packers and Movers in Charni Road",
  metaTitle: "Packers and Movers in Charni Road & Girgaon | Sarika Care",
  description: `Packers and movers in Charni Road, Girgaon and Opera House for wadi homes, heavy safes and jewellery offices. Shuttle loading, written quote. Call ${site.phones[0].short}.`,
  eyebrow: "South Mumbai · Girgaon · Opera House",
  h1: "Packers and Movers in Charni Road, Girgaon and Opera House",
  intro:
    "The wadis of Girgaon were laid out for people on foot, and the offices around Opera House were built to keep heavy safes exactly where they are. Sarika Care moves both: homes in lanes no truck can enter, using a small vehicle to shuttle goods to the main road, and safes and jewellery offices that need a plan of their own.",
  primaryKeyword: "packers and movers in charni road",
  secondaryKeywords: [
    "packers and movers in girgaon",
    "movers and packers in girgaum",
    "packers and movers in opera house",
    "safe shifting services mumbai",
    "packers and movers in khetwadi",
    "home shifting in thakurdwar",
    "packers and movers charges in charni road",
    "jewellery office shifting mumbai",
  ],
  serviceType: "Household, safe and office goods moving",
  image: {
    src: photo("1698917414969-feade59e3343", 1200),
    alt: "Movers loading furniture into a truck waiting on a main road beside old buildings",
  },
  glance: [
    { label: "Covers", value: "Girgaon, Khetwadi, Thakurdwar, Opera House" },
    { label: "From our office", value: "≈ 38 km, 75 – 110 min" },
    { label: "Home safe", value: "from ≈ ₹2,500" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Charni Road, Girgaon, Khetwadi and Thakurdwar, and offices around Opera House. A 2 BHK move within South Mumbai usually costs **₹9,000 to ₹15,000**, and shuttle loading from a narrow wadi lane adds **₹1,500 to ₹3,500**. Safes are quoted by weight and floor, from about **₹2,500** for a small home safe.",
  place: {
    name: "Charni Road",
    alternateNames: ["Girgaon", "Girgaum", "Charni Road Station"],
    localities: ["Girgaon", "Khetwadi", "Thakurdwar", "Opera House", "Girgaum Chowpatty", "Khotachiwadi"],
    postalCodes: ["400004"],
    geo: { lat: 18.9518, lng: 72.8187 },
  },

  sections: [
    {
      id: "girgaon-wadis",
      title: "Moving Out of a Girgaon Wadi Lane",
      toc: "Wadi lanes",
      body: [
        "A wadi is a cluster of old homes along a lane off the main road, and Girgaon is full of them. Some lanes are wide enough for a handcart, some barely for two people passing. The houses are often two or three storeys with wooden stairs, mixed in with older chawl-style buildings. A truck stops at the main road, so the real question for every Girgaon move is how far your door is from that truck.",
      ],
      table: {
        caption: "How far the vehicle usually stands from a Girgaon door",
        columns: ["Where you live", "Typical carry to the vehicle", "How we bridge it"],
        rows: [
          ["On a main road such as Girgaon Road", "0 – 20 m", "Truck at the gate"],
          ["In a wide wadi lane", "20 – 80 m", "Hand carry with trolleys"],
          ["Deep in a narrow wadi", "80 – 250 m", "A pickup shuttles to the truck"],
          ["Upper floor with a steep wooden stair", "Plus the stair itself", "Dismantling first; rope lowering only with your consent"],
        ],
        note: "Measured during the survey or from your video. The carry distance is written on the quote, so it cannot become a surprise charge.",
      },
      after: [
        "The market lanes further east are worked differently, with handcarts and very early starts; that is on our page for [packers and movers in Masjid Bunder for lane-bound shops and godowns](/packers-and-movers-in-masjid-bunder).",
      ],
    },
    {
      id: "shuttle-loading",
      title: "Shuttle Loading When the Truck Cannot Reach Your Door",
      toc: "Shuttle loading",
      tone: "panel",
      body: [
        "When a lane is too narrow or too long for carrying by hand, we use two vehicles. A pickup or mini tempo that fits the lane runs between your door and the big truck, which waits on the main road. Larger trucks are restricted on many South Mumbai roads in the daytime, so the truck usually waits early in the morning or at night. One crew member stays with it the whole time.",
      ],
      steps: [
        { time: "Before the day", title: "Two spots fixed", text: "We find where the pickup can stand in the lane and where the truck can wait on the main road, and check the hours for both." },
        { time: "Trip 1", title: "Furniture first", text: "Dismantled beds and wardrobes go first, so they sit at the front of the truck." },
        { time: "Trips 2 – 4", title: "Cartons by room", text: "Each trip carries one or two rooms' cartons, ticked off at the truck by the crew member who stays with it." },
        { time: "Last trip", title: "Fragile and personal", text: "Glassware, the shrine items and your documents carton travel last, held by hand." },
        { time: "Before leaving", title: "Lane check", text: "We walk the lane and every landing once more for anything left behind." },
      ],
      chart: {
        kind: "bars",
        title: "Extra time on site for a 2 BHK, by how far the door is from the truck",
        unit: " hrs",
        bars: [
          { label: "Wide lane, hand carry", value: 1, display: "+1 hr" },
          { label: "Narrow wadi, 2 shuttle trips", value: 1.5, display: "+1.5 hrs" },
          { label: "Deep wadi, 4 shuttle trips", value: 2.5, display: "+2.5 hrs", highlight: true },
          { label: "Plus rope lowering for 1 – 2 pieces", value: 3, display: "+3 hrs" },
        ],
        note: "On top of a normal 2 BHK pack-and-load. Indicative planning figures; your own lane sets the real number.",
      },
    },
    {
      id: "neighbours",
      title: "Keeping the Lane Open for Your Neighbours",
      toc: "Neighbours and the lane",
      body: [
        "In a wadi, a move happens in front of everyone. The lane is the only way in and out for a dozen families, the milk and vegetable carts come through it every morning, and children walk down it to school. A move that blocks it for a whole morning makes the last day in the neighbourhood an unhappy one, so we plan around the lane as carefully as around the house.",
        "Cartons are staged inside the house or in the courtyard, never along the lane, and the pickup is loaded and sent off in short bursts. During Ganeshotsav, when many lanes put up a pandal, we check the lane a few days before the move, because a pandal can take away the space the pickup needed.",
      ],
      list: {
        style: "dot",
        items: [
          "We tell you the loading windows a day ahead, so you can let the neighbours know",
          "School and morning cart hours are kept clear wherever the move allows",
          "Nothing is left standing in the lane, even for a few minutes, without a crew member beside it",
          "The lane is swept of packing scraps before the last vehicle leaves",
        ],
      },
    },
    {
      id: "safes",
      title: "Moving Heavy Safes and Steel Almirahs",
      toc: "Safes",
      body: [
        "Many Girgaon homes and nearly every office around Opera House have a safe, and a safe is the one item where weight matters more than size. We never drag a safe or tip it end over end. It moves on rollers and ply sheets across floors, and on shoulder straps up or down stairs, with enough people that nobody carries more than they should.",
      ],
      table: {
        caption: "Indicative safe moving charges within Mumbai, by weight",
        columns: ["Safe", "Approx. weight", "Crew", "Indicative charge"],
        rows: [
          ["Small home safe", "40 – 80 kg", "2 – 3", "₹2,500 – ₹4,000"],
          ["Large home safe", "80 – 200 kg", "4", "₹4,000 – ₹8,000"],
          ["Office safe", "200 – 450 kg", "5 – 6", "₹8,000 – ₹18,000"],
          ["Strongroom cabinet or vault door", "450 kg and above", "Site visit first", "Quoted after the visit"],
        ],
        note: "Ground floor or goods lift at both ends. Each floor carried by stairs adds ₹500 – ₹1,500. Safes are moved empty and locked; the keys and contents stay with you.",
      },
      after: [
        "Before we lift, we check the floor at both ends and the turning space on each landing. In old houses with wooden floors, a heavy safe rolls over spread ply boards so its weight never rests on a single plank. At the new home, we place it exactly where you want it the first time, because moving it a second time is a whole job again.",
      ],
    },
    {
      id: "opera-house-offices",
      title: "Jewellery and Diamond Offices Around Opera House",
      toc: "Opera House offices",
      tone: "panel",
      body: [
        "The offices around Opera House are small, busy and security-conscious. A move here is mostly about discretion and timing: nothing on the outside of a carton should say what is inside, and the work should start only after the day's trading is done.",
      ],
      list: {
        style: "check",
        items: [
          "Cartons are marked with codes, never with the company's name or what they contain",
          "Your staff carry the stock and documents; we move the furniture, safes, sorting tables, lamps and computers",
          "Crew names and ID copies go to your security desk the day before",
          "Work starts after market hours or on a Sunday, and your staff lock the office at the end",
        ],
      },
      after: [
        "For larger offices with dozens of desks, the method on our [office relocation services in Mumbai](/office-relocation-services) page applies, and firms in Ballard Estate can read [how we plan weekend office moves near CSMT and Fort](/packers-and-movers-in-csmt).",
      ],
    },
    {
      id: "shrine-and-heirlooms",
      title: "Moving the Devghar, Old Photographs and Family Heirlooms",
      toc: "Shrine and heirlooms",
      body: [
        "Girgaon is one of the old Marathi neighbourhoods of the city, and in many homes the most important thing to move is the devghar, the family's home shrine. We treat it as the family wants it treated, and we ask before touching anything in it.",
      ],
      list: {
        style: "dot",
        items: [
          "A shrine built to come apart is dismantled; a carved one is wrapped whole and carried upright",
          "If the family prefers to handle the idols, we bring clean cloth and a small padded box",
          "Brass and copper lamps and vessels are wrapped in paper, then cloth, and packed upright",
          "Unloading can be timed to the griha pravesh muhurat, with the shrine going in first if you wish",
        ],
      },
      after: [
        "Framed family photographs and old certificates go in one sealed carton that travels with you. Festival timing matters here too, with Ganesh visarjan at Girgaum Chowpatty; for a month-by-month view, see [the moving calendar for Chinchpokli and Lalbaug households](/packers-and-movers-in-chinchpokli).",
      ],
    },
    {
      id: "charges",
      title: "Packers and Movers Charges in Charni Road and Girgaon",
      toc: "Charges",
      tone: "ink",
      body: [
        "In Girgaon, the distance from your door to the truck changes the bill as much as the size of the home. That is why shuttle loading has its own column below.",
      ],
      table: {
        caption: "Indicative home shifting charges from Charni Road and Girgaon (2026)",
        columns: ["Home size", "Within South Mumbai", "To suburbs, Thane or Navi Mumbai", "Shuttle loading, if needed"],
        rows: [
          ["1 RK", "₹4,000 – ₹7,000", "₹6,000 – ₹10,000", "₹1,000 – ₹2,000"],
          ["1 BHK", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000", "₹1,500 – ₹2,500"],
          ["2 BHK", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000", "₹1,500 – ₹3,500"],
          ["3 BHK", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000", "₹2,500 – ₹5,000"],
        ],
        note: "GST, tolls, safes, building charges and optional transit insurance are separate lines on your written quote.",
      },
      after: [
        "A home on a main road with a lift sits at the bottom of its band. A deep wadi, a steep wooden stair and a safe on the second floor move it up. Each of these is named on the quote before you book.",
      ],
    },
    {
      id: "before-you-book",
      title: "What We Need to Know Before a Charni Road Move",
      toc: "Before you book",
      body: ["A walk down your lane on video, from the main road to your door, answers most of our questions in two minutes."],
      list: {
        style: "check",
        items: [
          "The lane: its width at the narrowest point and the distance to the main road",
          "Your floor, and whether the stair is wooden, stone or concrete",
          "Any safe, with its rough size and the floor it stands on",
          "Shrine items or heirlooms the family wants to handle personally",
          "The new address, its access and whether it has a lift",
        ],
      },
      after: [
        "Moving elsewhere in South Mumbai? Each neighbouring page deals with its own streets: [crated art and leased-flat handovers in Churchgate](/packers-and-movers-in-churchgate), [colour-coded split moves from Marine Lines](/packers-and-movers-in-marine-lines), [AC and fridge preparation for Grant Road homes](/packers-and-movers-in-grant-road), [interstate moves from Mumbai Central by truck or rail](/packers-and-movers-in-mumbai-central), [redevelopment shifting around Sandhurst Road](/packers-and-movers-in-sandhurst-road) and [chawl-to-tower moves in Byculla](/packers-and-movers-in-byculla).",
      ],
    },
  ],

  faqTitle: "Charni Road and Girgaon Shifting Questions, Answered",
  faqs: [
    {
      q: "How do you shift a house from a narrow wadi in Girgaon?",
      a: "If the truck cannot reach your door, a pickup or mini tempo that fits the lane shuttles the goods to the truck waiting on the main road. One crew member stays with the truck and ticks off every trip. Shuttle loading adds ₹1,500 to ₹3,500 to a typical 2 BHK move.",
    },
    {
      q: "How much does it cost to move a safe in Charni Road?",
      a: "A small home safe of 40 to 80 kg usually costs ₹2,500 to ₹4,000 to move within Mumbai, a large home safe ₹4,000 to ₹8,000 and an office safe ₹8,000 to ₹18,000. Each floor carried by stairs adds ₹500 to ₹1,500. Very heavy safes need a site visit first.",
    },
    {
      q: "Do you move jewellery and diamond offices near Opera House?",
      a: "Yes. We move the furniture, safes, sorting tables and computers after market hours or on a Sunday, while your staff carry the stock and documents. Cartons carry codes rather than your company name, and crew ID copies go to your security desk the day before.",
    },
    {
      q: "Will you move our devghar and idols?",
      a: "Yes, in the way your family prefers. Carved shrines are wrapped whole and carried upright, idols can be wrapped by a family member in clean cloth we bring, and brass items are packed upright. Unloading can be timed to your griha pravesh muhurat, with the shrine going in first.",
    },
    {
      q: "Can a big truck enter the lanes in Girgaon?",
      a: "Usually not. Most wadi lanes are too narrow, and larger trucks are restricted on many South Mumbai roads in the daytime. The truck waits on a main road, often early in the morning or at night, and a smaller vehicle shuttles between your door and the truck.",
    },
    {
      q: "Do you use ropes to lower furniture from upper floors?",
      a: "Only when a piece cannot turn the staircase, and only with your consent. The piece is wrapped, tied at several points and lowered slowly by a trained team while the lane below is kept clear. For most homes, dismantling the furniture removes the need altogether.",
    },
    {
      q: "Will the move block our wadi lane for the neighbours?",
      a: "We keep it to short bursts. Cartons wait inside the house or courtyard, not in the lane, and the pickup loads and leaves quickly. We share the loading windows a day ahead so you can tell the neighbours, keep school and morning cart hours clear where possible, and sweep the lane afterwards.",
    },
    {
      q: "How early should I book packers and movers in Charni Road?",
      a: "Three to five days ahead for a home, so we can check the lane and plan the shuttle trips. Allow a week for a safe over 200 kg or an office near Opera House. A mini tempo for a few items can often be booked for the next day.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Packers and movers in Churchgate for fine art and Marine Drive flats",
      text: "Crates, photo inventories and insured moves.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Splitting a joint-family home in Marine Lines and Kalbadevi",
      text: "Colour-coded two-drop moves and pagdi buildings.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Fridge, AC and TV shifting in Grant Road and Tardeo",
      text: "Appliance preparation and tall towers.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Out-of-state house shifting from Mumbai Central",
      text: "Choosing between a full truck, a shared truck and rail.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Office and home shifting in CSMT, Fort and Ballard Estate",
      text: "Cage lifts, teak stairs and weekend office moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Packers and movers in Masjid Bunder for traders and godowns",
      text: "Market-lane loading before the shops open.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Redevelopment house shifting in Sandhurst Road and Bhendi Bazaar",
      text: "Transit flats, storage and steep stairs.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Packers and movers in Byculla for tower move-ins and older parents",
      text: "Society rules, deposits and padded goods lifts.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Chinchpokli and Lalbaug packers and movers, season by season",
      text: "Festival weeks, monsoon months and mill chawls.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Company relocation invoices from Lower Parel movers",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Stone and glass furniture shifting in Prabhadevi",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar shifting timed around the flower market",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Two-drop family moves from Matunga",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim packers for homes with birds and pets",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra cottage moves with no lift",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar Danda home shifting",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz moves with car and bike on one quote",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Budget 1 BHK shifting in Vile Parle",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Four Bungalows and DN Nagar moves",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-kandivali",
      anchor: "Charkop and Poisar packers in Kandivali",
      text: "Packing material explained.",
    },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/tempo-service-in-mumbai", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
