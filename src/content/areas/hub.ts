import { areaZones, images } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "../services/types";

const allLocalityCount = areaZones.reduce((acc, z) => acc + z.areas.length, 0);

/**
 * /areas-we-serve hub (MEMORY.md row #16). Targets "packers and movers areas we serve".
 * The live zone cards grid is rendered from `areaZones` in `home.ts` inside `app/areas-we-serve/page.tsx`.
 */
export const areasHub: ServicePageContent = {
  slug: "/areas-we-serve",
  name: "Areas we serve",
  metaTitle: "Packers and Movers Areas We Serve in Mumbai & Navi Mumbai",
  description: `Packers and movers areas we serve across ${allLocalityCount}+ pockets in Mumbai, Navi Mumbai, Thane, Kalyan and Raigad from Roadpali, Kalamboli. Call ${site.phones[0].short}.`,
  eyebrow: "Where our crews work",
  h1: "Packers and Movers Areas We Serve Across Mumbai, Navi Mumbai & Thane",
  intro: `Every local truck dispatches from our Roadpali, Kalamboli base across ${allLocalityCount}+ station belts and residential hubs spanning South Mumbai heritage blocks, Western and Central Suburbs, Navi Mumbai nodes, Thane, Kalyan–Dombivli–Badlapur townships, and Raigad foothills—backed by written estimates and ${site.experienceYears} years of route planning.`,
  primaryKeyword: "packers and movers areas we serve",
  secondaryKeywords: [
    "sarika care service areas",
    "packers and movers in mumbai zones",
    "navi mumbai shifting areas covered",
    "thane kalyan dombivli moving coverage",
    "local truck rules mumbai shifting",
  ],
  serviceType: "Regional packing and moving service coverage directory",
  image: {
    src: images.hero,
    alt: "Closed Sarika Care moving truck travelling along Mumbai-Navi Mumbai highway corridor",
  },
  glance: [
    { label: "Live locality guides", value: `${allLocalityCount}+ areas across 3 belts` },
    { label: "Home hub", value: "Roadpali, Kalamboli" },
    { label: "Vehicle sizing", value: "8 ft shuttles to 17 ft closed vans" },
    { label: "Dispatch hours", value: "24/7 phone & early 07:30 arrivals" },
  ],
  summary:
    "Sarika Care covers every residential belt across **Mumbai, Navi Mumbai, Thane, Kalyan–Dombivli–Badlapur, and nearby Raigad highway hubs (Karjat & Khopoli)** from our operations base in Roadpali, Kalamboli. Rather than charging flat city-wide guesses, quotes match building lifts, market-lane shuttle sizes, and bridge or highway tolls accurately to each locality.",

  sections: [
    {
      id: "zones-overview",
      title: "Why Zone Rules Matter More Than Straight-Line Kilometres",
      toc: "How zones differ",
      tone: "panel",
      body: [
        "Two moves covering the exact same twelve-kilometre driving distance behave completely differently across the Mumbai Metropolitan Region depending on housing stock, municipal street widths, and society rules. Moving a 2 BHK inside wide CIDCO sectors in Nerul or Kharghar often wraps loading within three hours using a direct 17-foot closed truck docked next to a goods lift.",
        "Running that identical household weight out of fourth-floor Charni Road pagdi staircases, narrow S.V. Road lanes in Jogeshwari, or Kolsewadi alleys in Kalyan East calls for 07:30 am arrival windows, extra shoulder-strap loaders, and compact eight-foot shuttle vans shuttling loads out to main arterial highways.",
        "Mapping every residential belt separately inside the directory above lets our Kalamboli dispatch desk confirm exact vehicle clearance, weekend lift bans, and toll routes ahead—so crews never arrive with trucks too wide to enter your street or wait idle outside luxury boom gates.",
      ],
      cards: [
        {
          title: "South & Central Heritage Core",
          text: "CSMT, Colaba edge, Marine Lines, Charni Road, Dadar, and Byculla rely on early morning market openings, cage-lift measurements, and careful antique or marble crating.",
        },
        {
          title: "Western & Eastern Suburbs",
          text: "Bandra through Borivali and Kurla through Mulund balance tight Pali/Asalpha hill shuttles with multi-tower basement ramps along JVLR and LBS Marg.",
        },
        {
          title: "Navi Mumbai & Atal Setu Belt",
          text: "Airoli down to Ulwe, Panvel, and Kamothe sit 10 to 55 minutes from our Roadpali yard—eliminating long deadhead travel surcharges on every home move.",
        },
        {
          title: "Thane, Kalyan & Raigad Foothills",
          text: "Thane Ghodbunder, Khadakpada, Palava City, Badlapur, Karjat, and Khopoli benefit from direct Taloja–Shilphata bypass routes straight to Navi Mumbai and Pune.",
        },
      ],
    },
    {
      id: "distance-by-zone",
      title: "Road Distance and Travel Time From Our Kalamboli Base by Zone",
      toc: "Distance by zone",
      body: [
        "Operating from Sector 17, Roadpali in Kalamboli places Sarika Care right beside the junction of Sion–Panvel Expressway, Taloja Bypass, and the Mumbai–Pune Expressway exit. Every local quote accounts realistically for dispatch proximity and cross-harbour bridges rather than hiding arbitrary outstation fuel fees inside vague line items.",
      ],
      table: {
        caption: "Approximate distance and off-peak arrival window from Roadpali, Kalamboli base",
        columns: ["Service zone", "Example pockets covered", "Approx. road distance", "Off-peak dispatch time"],
        rows: [
          [
            "Kalamboli–Panvel–Kamothe Core",
            "Kamothe, Mansarovar, Khandeshwar, Kharghar, Panvel",
            "≈ 4 – 8 km",
            "10 – 25 min",
          ],
          [
            "Harbour Navi Mumbai Belt",
            "CBD Belapur, Seawoods, Nerul, Jui Nagar, Vashi, Ulwe",
            "≈ 8 – 18 km",
            "20 – 45 min",
          ],
          [
            "Thane-Belapur Creek Corridor",
            "Kopar Khairane, Ghansoli, Airoli, Mankhurd, Chembur",
            "≈ 17 – 26 km",
            "30 – 65 min",
          ],
          [
            "South Mumbai (via Atal Setu / Vashi)",
            "Wadala, CSMT, Byculla, Churchgate, Marine Lines, Dadar",
            "≈ 26 – 38 km",
            "35 – 75 min",
          ],
          [
            "Western & Central Suburbs",
            "Bandra, Santacruz, Andheri, Jogeshwari, Borivali, Mulund",
            "≈ 28 – 48 km",
            "55 – 100 min",
          ],
          [
            "Thane, Kalyan & Raigad Foothills",
            "Thane, Dombivli, Kalyan, Badlapur, Karjat, Khopoli",
            "≈ 26 – 42 km",
            "45 – 95 min",
          ],
        ],
        note: "Ranges assume non-peak highway clearance via Atal Setu, Sion–Panvel Expressway, or Taloja–Shilphata road; morning/evening rush extends urban legs by 20–40 min.",
      },
      chart: {
        kind: "bars",
        title: "Representative travel span from Roadpali Kalamboli base by corridor (minutes)",
        unit: " min",
        bars: [
          { label: "Kamothe / Kharghar / Panvel", value: 18, display: "15 – 25 min", highlight: true },
          { label: "Vashi / Nerul / Ulwe / Belapur", value: 32, display: "25 – 40 min" },
          { label: "Wadala / Chembur (Atal Setu)", value: 45, display: "35 – 55 min" },
          { label: "Kalyan / Dombivli (Taloja Rd)", value: 58, display: "45 – 70 min" },
          { label: "Bandra / Andheri / Jogeshwari", value: 75, display: "60 – 90 min" },
        ],
        note: "Early 07:30 am crew departures arrive cleanly ahead of weekday office queues in Mumbai and Thane.",
      },
    },
    {
      id: "truck-rules-by-zone",
      title: "Truck Entry Timings, Height Limits, and Shuttle Rules by Zone",
      toc: "Truck rules by zone",
      tone: "ink",
      body: [
        "Understanding heavy-vehicle no-entry hours and gated township dock ceilings separates calm shifting days from expensive roadside unloading scrambles. Large 17-foot closed trucks face strict daytime restrictions across South Mumbai market corridors, Bandra Pali Hill gradients, and central town crossroads like Dadar TT or Kalyan Patri Pool.",
        "Every neighbourhood page links exact gate rules, though four practical standards guide vehicle allocation across all zones.",
      ],
      table: {
        caption: "Truck sizing and access patterns by building & zone type",
        columns: ["Access pattern", "Where common", "Right truck & strategy", "Key timing tip"],
        rows: [
          [
            "Market & bazaar narrow grids",
            "Masjid Bunder, Bail Bazaar, Dadar, Phadke Rd",
            "Compact 8 ft closed mini-tempo + bypass trans-ship",
            "Load sharp 07:30 – 09:00 before wholesale trucks arrive",
          ],
          [
            "Hill slopes & gaothan lanes",
            "Meghwadi, Asalpha, Pali Hill, Ghansoli Gaon",
            "Short-wheelbase 8 ft pickup with extra wheel chocks",
            "Avoid narrow wet bends after dark during monsoons",
          ],
          [
            "Mega-township basements",
            "Palava City, Hiranandani, Bhakti Park, Kharghar",
            "14 ft container clearing 2.35 m beam; Aadhaar list",
            "Submit society portal NOC & IDs 48 – 72 hrs ahead",
          ],
          [
            "Walk-up CIDCO / CGS quarters",
            "Antop Hill, Kalina, Kolsewadi, Sectors 1–10",
            "Extra staircase loaders with padded shoulder harnesses",
            "Empty steel almirahs fully before stair descent",
          ],
        ],
        note: "Heavy goods vehicles entering busy Mumbai and Thane arterial corridors face daytime no-entry bands—our closed sub-3.5T 8–14 ft trucks move lawfully all day.",
      },
      after: [
        "Not sure whether your society boom arch permits a fourteen-foot closed container? Send a 30-second entrance-and-basement WhatsApp video when requesting your quote.",
      ],
    },
    {
      id: "pricing-differences",
      title: "Indicative Shifting Costs Across Zones (And What Changes Price)",
      toc: "Charges across zones",
      body: [
        "Base packing material and five-ply box quality stay identical whether moving two buildings down the road in Navi Mumbai or crossing the harbour from South Mumbai into Ulwe. Final written estimates shift primarily across three practical factors: distance run from Kalamboli, non-lift stair flights or shuttle legs, and highway or Atal Setu bridge tolls.",
      ],
      table: {
        caption: "Indicative regional house-shifting price bands (2026)",
        columns: ["Home size", "Local same node (within 5–8 km)", "Across Mumbai / Navi Mumbai / Thane", "To Pune or Nashik"],
        rows: [
          ["1 RK / studio", "₹4,000 – ₹7,000", "₹6,000 – ₹10,000", "₹10,000 – ₹16,000"],
          ["1 BHK flat", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000", "₹14,000 – ₹22,000"],
          ["2 BHK home", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000", "₹18,000 – ₹30,000"],
          ["3 BHK / large villa", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000", "₹25,000 – ₹40,000"],
        ],
        note: "Standard quotes cover 5-ply cartons, bubble wrap, furniture blankets, loaders, and closed container transit. GST, tolls, stairs without lift, and custom wooden crates appear explicitly on separate lines.",
      },
      after: [
        "Check your target destination guide above or call our office directly for an itemised written cost breakdown matching both origin and unloading addresses.",
      ],
    },
    {
      id: "multi-zone-packing",
      title: "Uniform Five-Step Crew Process Across Every Area",
      toc: "Our 5-step process",
      tone: "panel",
      body: [
        "Regardless of whether you live in an independent Karjat farmhouse, a Wadala luxury tower, or a narrow Chinchpokli wadi lane, every booking runs through the exact same trained five-step sequence.",
      ],
      steps: [
        {
          title: "Video or site access assessment",
          text: "We inspect furniture volume alongside approach lanes, lobby widths, and lift booking windows cleanly ahead of quote confirmation.",
        },
        {
          title: "Single transparent written quote",
          text: "Your itemized estimate locks carton allowances, carpenter dismantling scope, vehicle fit, toll lines, and morning crew start times.",
        },
        {
          title: "Five-layer packaging & ID submission",
          text: "Crew ID sheets reach building security early while furniture wraps cleanly inside heavy blankets, foam corners, corrugated sheets, and stretch film.",
        },
        {
          title: "Weather-sealed container transport",
          text: "Hard cargo straps secure appliances tight inside rainproof closed metal containers—backed by direct driver tracking across highways.",
        },
        {
          title: "Target room setup & carton clean-up",
          text: "Labelled cartons land inside matching rooms, storage beds bolt back square, and used wrap debris gathers cleanly before billing close.",
        },
      ],
    },
    {
      id: "storage-and-outstation-hub",
      title: "Temporary Kalamboli Warehousing & Outstation Moves From Any Zone",
      toc: "Storage & outstation",
      body: [
        "Because our dry, CCTV-monitored warehouse sits centrally inside Sector 17, Roadpali, Kalamboli right beside Sion–Panvel Expressway and Atal Setu links, families anywhere from Borivali or Dadar to Katrap can bridge possession delays safely without double-paying outstation rent. Goods travel straight into raised pallets cleanly wrapped and exit on your delivery date.",
        "Planning an interstate relocation to Pune, Goa, Bengaluru, Hyderabad, Delhi, or overseas? Combine any local pickup with [home shifting services](/home-shifting-services), [part load transport](/part-load-transport), [full truck load transport](/full-truck-load-transport), [car transport](/car-transport-services), [bike transport](/bike-transport-services), or [warehouse storage](/warehouse-and-storage).",
      ],
      callout: {
        title: "Move spans two distant zones or overlapping possession dates?",
        text: "Call 80803 45301 or 98333 04133 any day of the week—our Kalamboli coordinators map origin shuttles, storage weeks, and destination lifts onto one combined schedule.",
      },
    },
    {
      id: "zone-booking-checklist",
      title: "Six Details to Share When Booking Across Any Mumbai or Navi Mumbai Area",
      toc: "Quick booking prep",
      tone: "panel",
      body: [
        "Sending these six practical items via WhatsApp helps our estimators return exact pricing within hours.",
      ],
      list: {
        style: "check",
        items: [
          "Exact origin and destination localities plus street landmark pins for both ends.",
          "Photos or a short room-by-room video showing lofts, balconies, wardrobes, and marble/glass tops.",
          "Floor numbers and lift status (service lift, passenger lift only, or walk-up staircase).",
          "Society move-in/move-out NOC rules, Sunday curfews, and refundable lift security deposit notes.",
          "Narrow lane, overhead wire, steep hill slope, or basement height-bar details if applicable.",
          "Whether you need car/bike shipping, GST company reimbursement invoices, or Roadpali storage weeks.",
        ],
      },
    },
  ],

  faqTitle: "Service Areas & Regional Moving Questions",
  faqs: [
    {
      q: "Which cities and residential zones does Sarika Care cover for local shifting?",
      a: "We handle full-time local door-to-door moves across 64+ dedicated belts in Mumbai (South, Central, Harbour, Western & Eastern Suburbs), Navi Mumbai (Airoli through Panvel & Ulwe), Thane, the Kalyan–Dombivli–Badlapur corridor, plus Karjat and Khopoli across neighbouring Raigad foothills.",
    },
    {
      q: "Where is Sarika Care's main office and storage warehouse located?",
      a: "Our main operations office and guarded pallet storage warehouse sit in Sector 17, Roadpali, Kalamboli, Navi Mumbai (410218) beside Sion–Panvel Expressway. Dispatching directly from Roadpali keeps local Navi Mumbai shifts fast while connecting swiftly onto Mumbai–Pune Expressway and Atal Setu.",
    },
    {
      q: "Do charges increase if my building sits in South Mumbai or Western Suburbs?",
      a: "Quotes reflect actual driving distance from Kalamboli, vehicle transit tolls like Atal Setu or Vashi Plaza, walk-up floor stairs without lifts, and 8-foot market shuttle requirements fairly—printed clearly upfront without arbitrary surcharge hikes after goods are packed inside vans.",
    },
    {
      q: "Can your crews reach narrow chawl lanes or hillside slums across Mumbai?",
      a: "Yes, from Charni Road wadis, Kolsewadi alleys, and Bail Bazaar to sloped Meghwadi and Asalpha hillsides, crews deploy agile 8-foot closed shuttle vans right up to staircases early morning and transfer loads cleanly onto sealed highway trucks staged nearby.",
    },
    {
      q: "Do you coordinate society move-in portals and Aadhaar passes in modern towers?",
      a: "Yes, our supervisors routinely submit crew Aadhaar ID copies, driver licences, and closed-van registration numbers 48 to 72 hours early for Palava City, New Cuffe Parade, Bhakti Park, Hiranandani, NRI Complex, and Godrej Hill security portals while padding elevator interiors cleanly.",
    },
    {
      q: "How fast can you shift between South Mumbai and Navi Mumbai via Atal Setu?",
      a: "Using Atal Setu from Sewri straight into Chirle cuts cross-harbour drives down to roughly 30–45 minutes off-peak. Morning household packs in Wadala, Dadar, or Byculla frequently settle completely across Ulwe, Belapur, Kharghar, or Panvel inside a single calm day.",
    },
    {
      q: "Are GST bills provided across all zones for company transfer claims?",
      a: "Yes, corporate employees, IT professionals, and Antop Hill or Shahad government/PSU staff transferring across any locality receive official GST-compliant tax invoices, itemised carton lists, and signed lorry receipts matching approved written quotes smoothly for HR reimbursement claims.",
    },
    {
      q: "Can we store furniture temporarily if moving across zones with a handover gap?",
      a: "Yes, families moving out of any Mumbai, Thane, or Navi Mumbai pin code ahead of new possession keys can store sealed household goods on dry, raised wooden pallets inside our 24/7 CCTV-guarded Roadpali warehouse near Kalamboli by the week or month.",
    },
  ],
  related: [
    "/home-shifting-services",
    "/office-relocation-services",
    "/packing-and-unpacking-services",
    "/warehouse-and-storage",
  ],
  updated: "2026-12-02",
};
