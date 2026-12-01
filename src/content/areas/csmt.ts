import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-csmt (MEMORY.md row #26). Angle: heritage and cage-lift
 * buildings in Fort, Ballard Estate offices, transfer moves, night loading.
 * Price bands follow `pricing.homes` in home.ts (PLACEHOLDER until confirmed).
 */
export const csmt: AreaPageContent = {
  slug: "/packers-and-movers-in-csmt",
  name: "Packers and Movers in CSMT",
  metaTitle: "Packers and Movers in CSMT & Fort, Mumbai | Sarika Care",
  description: `Packers and movers in CSMT, Fort and Ballard Estate for heritage flats, offices and staff quarters. Night loading, written quote. Call ${site.phones[0].short}.`,
  eyebrow: "South Mumbai · Fort · Ballard Estate",
  h1: "Packers and Movers in CSMT, Fort and Ballard Estate",
  intro:
    "Moving out of a Fort flat with a cage lift, a Ballard Estate office or a set of staff quarters near the station? Sarika Care plans South Mumbai moves around what actually slows them down here: tight service lanes, old wooden staircases, heritage building rules and the hours a truck is allowed to stand on the road.",
  primaryKeyword: "packers and movers in csmt",
  secondaryKeywords: [
    "packers and movers in mumbai cst",
    "movers and packers in fort mumbai",
    "packers and movers in ballard estate",
    "home shifting in fort mumbai",
    "office shifting near csmt",
    "packers and movers charges in csmt",
    "packers and movers near cst station",
    "heritage building shifting in mumbai",
  ],
  serviceType: "Household and office goods moving",
  image: {
    src: photo("1698917414969-feade59e3343", 1200),
    alt: "Movers loading furniture and cartons into a truck parked beside an old city building",
  },
  glance: [
    { label: "Covers", value: "Fort, Ballard Estate, Kala Ghoda, Dhobi Talao" },
    { label: "From our office", value: "≈ 38 km, 75 – 110 min" },
    { label: "Local 2 BHK", value: "₹9,000 – ₹15,000" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care packs and moves homes and offices around CSMT, Fort, Ballard Estate and Dhobi Talao. A 2 BHK move within South Mumbai usually costs **₹9,000 to ₹15,000**, and to Thane or Navi Mumbai **₹12,000 to ₹20,000**. Larger trucks here load early morning or late at night, so book two to four days ahead.",
  place: {
    name: "CSMT",
    alternateNames: ["Chhatrapati Shivaji Maharaj Terminus", "Mumbai CST", "CST", "VT", "Fort"],
    localities: ["Fort", "Ballard Estate", "Kala Ghoda", "Dhobi Talao", "Azad Maidan", "Colaba"],
    postalCodes: ["400001"],
    geo: { lat: 18.9398, lng: 72.8355 },
  },

  sections: [
    {
      id: "who-moves",
      title: "Who Moves Around CSMT, and What Each Move Needs",
      toc: "Who moves here",
      body: [
        "Most of the people who call us from the CSMT side are not moving across the road. They are leaving South Mumbai, or arriving in it for a posting, and the building they are in decides most of the plan. These are the four kinds of move we see most often between the station, Fort and Ballard Estate.",
      ],
      cards: [
        {
          icon: "house",
          title: "Flats in Fort and Kala Ghoda",
          meta: "1 BHK to 3 BHK",
          text: "Old residential buildings with high ceilings, deep wooden wardrobes and a small cage lift or none.",
        },
        {
          icon: "building",
          title: "Ballard Estate and Fort offices",
          meta: "5 to 50 seats",
          text: "Shipping, legal and accounts offices in stone buildings with a goods lift and a building manager who sets the hours. Most move on a Friday night or a weekend.",
        },
        {
          icon: "fileCheck",
          title: "Transfers and staff quarters",
          meta: "Railway, bank, government",
          text: "Families leaving official quarters on a fixed handover date, usually for another city. They need a dated GST bill and an item list for the reimbursement claim.",
        },
        {
          icon: "boxes",
          title: "Rooms and PG stays near Dhobi Talao",
          meta: "1 RK, a few cartons",
          text: "Students and young professionals with a bed, a table and 10 to 20 cartons. A mini tempo and two packers usually finish in half a day.",
        },
      ],
      after: [
        "If the move is a shop or a godown a few lanes north, the market streets work very differently, and our page on [packers and movers in Masjid Bunder for shop and godown shifting](/packers-and-movers-in-masjid-bunder) covers them. For a home move with no special building issues, the full scope is on our [home shifting services in Mumbai](/home-shifting-services) page.",
      ],
    },
    {
      id: "heritage-buildings",
      title: "Shifting From Heritage and Cage-Lift Buildings in Fort",
      toc: "Heritage buildings",
      tone: "panel",
      body: [
        "A lot of Fort was built between the 1870s and the 1930s. The stone and teak have lasted, but the buildings were never designed for a 7 ft wardrobe going down in one piece. The usual lift is an old collapsible-gate cage that takes three or four people at most, so it is fine for cartons and useless for a sofa. Big pieces go down the staircase.",
        "That staircase is usually the most valuable thing in the building. We wrap the banister and pad every landing corner before the first piece moves, and we never fix anything to the walls. Many of these buildings are in the city's heritage precinct, and the building office may ask for a letter from you before it lets a moving crew work on the common stairs.",
      ],
      table: {
        caption: "Building types around CSMT and how we plan each one",
        columns: ["Building", "What slows the move", "How we handle it", "Extra time (2 BHK)"],
        rows: [
          ["Fort residential with cage lift", "Lift too small for furniture", "Cartons by lift, furniture by stairs, two-person carries", "+1.5 – 2 hrs"],
          ["Walk-up with wooden staircase", "Narrow turns, polished steps", "Banister wrap, landing pads, wardrobes dismantled", "+2 – 3 hrs"],
          ["Ballard Estate office block", "Building manager's hours, shared goods lift", "Night or weekend slot booked in writing", "Planned in slot"],
          ["Railway or government quarters", "Fixed handover date, gate pass", "Gate pass arranged by you, move fixed a day early", "+0.5 hr"],
          ["Newer building with goods lift", "Lift booking and deposit", "Lift padded, one floor at a time", "None"],
        ],
        note: "Extra time is on top of a normal 2 BHK pack-and-load of 5 to 7 hours. These are our planning figures, not fixed charges.",
      },
      chart: {
        kind: "bars",
        title: "Typical hours on site for a 2 BHK in South Mumbai, by building",
        unit: " hrs",
        bars: [
          { label: "Building with goods lift", value: 6, display: "≈ 6 hrs" },
          { label: "Cage-lift building", value: 8, display: "≈ 8 hrs", highlight: true },
          { label: "3rd floor walk-up", value: 8.5, display: "≈ 8.5 hrs" },
          { label: "4th floor walk-up, teak stair", value: 9.5, display: "≈ 9.5 hrs" },
        ],
        note: "Packing and loading only, with a crew of four or five. Indicative planning figures; the survey of your own home sets the real number.",
      },
    },
    {
      id: "truck-timing",
      title: "When a Truck Can Load Near CST Station",
      toc: "Truck timing",
      body: [
        "The roads around the station, D N Road, Azad Maidan and the Fort lanes are among the busiest in the city, and larger goods vehicles are restricted on many island-city roads during the day. A mini tempo or pickup can usually work in daylight. A 14 ft or 19 ft truck for a full home generally loads late at night or very early in the morning, and we check the current traffic police notice for your date before we fix the time.",
        "So a typical Fort home move is split in two. The crew packs during the day, the cartons come down to the lobby, and the truck arrives after the roads clear. This is how a 2 BHK night move usually runs:",
      ],
      steps: [
        { time: "Day before", title: "Building letter and lane check", text: "You inform the building office. We note where the truck can stand and how far the carry is from the gate." },
        { time: "10:00", title: "Packing starts", text: "Kitchen and showcase items first, then clothes and books. Every carton is labelled with its room." },
        { time: "17:00", title: "Furniture dismantled", text: "Beds, wardrobes and tables are opened up and wrapped. Fittings go in a sealed, marked bag." },
        { time: "19:00", title: "Cartons brought down", text: "Cartons come down by the cage lift and wait in the lobby or passage with a crew member beside them." },
        { time: "23:00", title: "Truck arrives and loads", text: "Heavy pieces first, fragile cartons last and on top. Loading takes about two hours." },
        { time: "Next morning", title: "Unloading at the new home", text: "Goods are placed room by room and beds are fitted the same day." },
      ],
      callout: {
        title: "A tip from our South Mumbai crew:",
        text: "keep one bag with medicines, chargers, documents and a change of clothes in your own car or taxi. On a night move you will be at the new home before the truck.",
      },
    },
    {
      id: "office-moves",
      title: "Office Shifting Near CSMT and in Ballard Estate",
      toc: "Office moves",
      body: [
        "Offices around the station rarely have the luxury of closing for a day, so we work backwards from Monday morning. A site visit or a video walk-through gives us a desk count, the IT load and the file cabinets. Each desk gets a number, and that number goes on every carton, chair and monitor box from that desk so the new floor can be set up in the same order.",
        "Files are the slow part in these offices. Old firms in Fort keep years of paper in steel almirahs, and full almirahs cannot go down a staircase. We empty them into numbered file cartons in shelf order, carry the empty almirahs down, and refill them at the other end in the same order. The full method is on our [office relocation services in Mumbai](/office-relocation-services) page.",
      ],
      table: {
        caption: "Indicative office moves from the CSMT and Fort area",
        columns: ["Office size", "Crew", "When we usually move", "Indicative cost"],
        rows: [
          ["Up to 5 seats", "3 – 4", "One evening", "₹10,000 – ₹18,000"],
          ["10 seats", "5 – 6", "Friday night", "₹20,000 – ₹40,000"],
          ["25 seats", "8 – 10", "Saturday and Sunday", "₹45,000 – ₹75,000"],
        ],
        note: "Local move within Mumbai. Building charges, night or weekend premium and GST are listed separately.",
      },
    },
    {
      id: "charges",
      title: "Packers and Movers Charges From CSMT and Fort",
      toc: "Charges",
      tone: "ink",
      body: [
        "Three things set the price of a South Mumbai home move: how much you own, where it is going, and how hard the building is to load. The bands below include packing material, crew and transport for a typical home of each size.",
      ],
      table: {
        caption: "Indicative home shifting charges from CSMT, Fort and Ballard Estate (2026)",
        columns: ["Home size", "Within South Mumbai", "To western or central suburbs", "To Thane or Navi Mumbai"],
        rows: [
          ["1 RK", "₹4,000 – ₹7,000", "₹6,000 – ₹9,000", "₹6,000 – ₹10,000"],
          ["1 BHK", "₹6,000 – ₹10,000", "₹8,000 – ₹12,000", "₹8,000 – ₹14,000"],
          ["2 BHK", "₹9,000 – ₹15,000", "₹12,000 – ₹18,000", "₹12,000 – ₹20,000"],
          ["3 BHK", "₹14,000 – ₹22,000", "₹18,000 – ₹26,000", "₹18,000 – ₹28,000"],
        ],
        note: "GST, tolls, building charges and optional transit insurance are extra and shown as separate lines on your quote.",
      },
      after: [
        "A cage-lift building or a long carry from the gate can move you towards the top of a band. A goods lift and a truck at the door bring it down. Your written quote is built from your own item list and both buildings, so you know the figure before you book.",
      ],
    },
    {
      id: "moving-out-of-mumbai",
      title: "Leaving Mumbai After a CSMT Posting",
      toc: "Moving to another city",
      body: [
        "Many of the families we move from Fort and the quarters near the station are on a transfer order. The packing changes for a long trip: double cartons for crockery, crates for glass tops and mirrors, and furniture wrapped in a second layer because it will spend days on a highway, not an hour on Eastern Express Highway.",
        "For a full home we send a dedicated truck that goes straight to your new address. For a smaller load, such as a single person's room with a bed and 25 cartons, [part load transport from Mumbai](/part-load-transport) shares the truck and costs much less. If the family car is going too, we book it on a carrier through our [car transport services from Mumbai](/car-transport-services) so it arrives within a day or two of the household goods.",
        "Transfer moves need paperwork, and we prepare it with you: a GST invoice in the employee's name, an itemised list signed at pickup, and the lorry receipt. If your posting is overseas, our [international relocation services from Mumbai](/international-relocation-services) handle export packing and the shipment.",
      ],
    },
    {
      id: "before-you-book",
      title: "What to Tell Us Before a CSMT Move",
      toc: "Before you book",
      tone: "panel",
      body: [
        "A two-minute video of the stairs and the gate tells us more than a long phone call, and keeps the quote close to the final bill.",
      ],
      list: {
        style: "check",
        items: [
          "Building name, floor, and whether the lift is a cage lift, a goods lift or none",
          "Where a truck can stand, and how many metres the carry is from there to the gate",
          "Any rules from the building office: letter, timings, deposit",
          "Antique or heirloom furniture, such as teak cupboards, marble tops or glass-front showcases",
          "The new address and its own rules, especially society shifting hours",
          "Whether your date can move by a day if the truck window on your road changes",
        ],
      },
      after: [
        "Moving into the area instead of out? The same notes apply in reverse. Families moving from Fort into the newer towers further up the Central line can read our guide to [packers and movers in Byculla for moves into new towers](/packers-and-movers-in-byculla), and anyone heading to the Lalbaug side will find festival-season timing on our page for [packers and movers in Chinchpokli and Lalbaug](/packers-and-movers-in-chinchpokli). Leaving an old Dongri building for redevelopment? See [transit-flat moves and storage around Sandhurst Road](/packers-and-movers-in-sandhurst-road).",
        "Heading west instead? The Western line side has its own pages: [Churchgate packers and movers for sea-facing flats and fine art](/packers-and-movers-in-churchgate), [Marine Lines shifting when a joint family moves into two homes](/packers-and-movers-in-marine-lines), [Girgaon and Charni Road movers for wadi lanes and heavy safes](/packers-and-movers-in-charni-road), [Tardeo and Grant Road shifting with AC and fridge preparation](/packers-and-movers-in-grant-road) and [Mumbai Central packers for interstate moves by truck or rail](/packers-and-movers-in-mumbai-central).",
      ],
    },
  ],

  faqTitle: "CSMT and Fort Shifting Questions, Answered",
  faqs: [
    {
      q: "How much do packers and movers charge for a 1 BHK in CSMT?",
      a: "A 1 BHK move within South Mumbai usually costs ₹6,000 to ₹10,000, and ₹8,000 to ₹14,000 to Thane or Navi Mumbai. That covers packing material, the crew and a closed vehicle. A cage-lift or walk-up building can push it to the top of the band. GST and tolls are extra.",
    },
    {
      q: "Can a truck load outside a building in Fort during the day?",
      a: "A mini tempo or pickup usually can. Larger trucks are restricted on many South Mumbai roads in the daytime, so a full home move normally loads late at night or early in the morning. We pack during the day, bring the cartons down, and load once the truck is allowed in.",
    },
    {
      q: "Do you move offices in Ballard Estate over a weekend?",
      a: "Yes. Most offices in Ballard Estate and Fort move on a Friday night or across Saturday and Sunday, so work starts on Monday at the new address. Every desk is numbered, IT equipment is packed separately, and file cartons are kept in shelf order. The slot is agreed with the building manager in writing.",
    },
    {
      q: "How do you move a large wardrobe out of a cage-lift building?",
      a: "Old cage lifts are too small for furniture, so large pieces go down the staircase. We dismantle wardrobes and beds in the room, wrap the banister and pad each landing, then carry the parts down with two or three people. Fittings go in a sealed bag taped to the main panel.",
    },
    {
      q: "How early should I book packers and movers near CST station?",
      a: "Two to four days ahead is enough for most home moves. Book a week ahead for an office, for a move at the end of the month, or when you need a large truck on a fixed night. For a few items in a mini tempo, a same-day or next-day booking is often possible.",
    },
    {
      q: "Do you give a GST bill for a transfer move from Mumbai CST?",
      a: "Yes. Transfer moves get a GST invoice in the employee's name, an itemised list signed at pickup and a lorry receipt. Most employers ask for these three papers to approve the relocation claim. Tell us your employer's format, if they have one, before the quote is made.",
    },
    {
      q: "Can you shift just a few items from Fort, like one cupboard?",
      a: "Yes. A single cupboard, a bed or a handful of cartons goes in a mini tempo with one or two loaders, and a mini tempo can usually work in the daytime. Within Mumbai the vehicle costs about ₹1,200 to ₹2,500, and loaders are added per person. See our [tempo service in Mumbai](/tempo-service-in-mumbai).",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Packers and movers in Masjid Bunder for shop and godown shifting",
      text: "One station north. Market lanes, handcart relays and early-morning stock moves.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Home shifting in Sandhurst Road and Dongri during redevelopment",
      text: "Transit-home moves, storage between two homes and steep old staircases.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Packers and movers in Byculla for chawl and new tower moves",
      text: "Society move-in rules, goods-lift slots and families moving within E ward.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Packers and movers in Chinchpokli and Lalbaug, planned around Ganeshotsav",
      text: "Festival-season road closures, mill-land towers and moves out to Thane or Navi Mumbai.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Packers and movers near Churchgate station for Oval and Marine Drive homes",
      text: "Crated paintings, insured moves and lease handovers.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Packers and movers in Marine Lines for multi-drop family moves",
      text: "Colour-coded splits and old pagdi buildings.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Charni Road packers and movers for Opera House jewellery offices",
      text: "Safes, coded cartons and after-hours moves.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Packers and movers in Tardeo for tall towers and appliance-heavy flats",
      text: "Lift checks, AC removal and fridge rest times.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Mumbai Central movers for transfers to Gujarat, Rajasthan and Delhi",
      text: "Truck, shared truck or rail, and the interstate papers.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "HR-ready relocation quotes in Lower Parel",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Packers in Prabhadevi for marble consoles and big sofas",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Tempo moves for 1 RK homes in Dadar",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Movers in Matunga for veenas, records and book walls",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim shifting for homes with pets",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra West movers with an in-house carpenter",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Unpack-the-same-day movers in Khar West",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz family moves with a car on a carrier",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle East and West shifting on a budget",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Lokhandwala and Versova house shifting",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-cotton-green",
      anchor: "Cotton Green and Sewri side house shifting",
      text: "Staff and port quarters.",
    },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/packing-and-unpacking-services", "/car-transport-services"],
  updated: "2026-12-01",
};
