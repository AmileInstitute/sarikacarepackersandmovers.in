import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-prabhadevi (MEMORY.md §5.3B row B6). Short-format page
 * (~800 main words, client request 2026-12-01). Angle: premium furnishings in
 * sea-facing towers (glass and marble tops, chandeliers, imported sofas, wine
 * fridges), plus the Tuesday crowd around Siddhivinayak temple.
 */
export const prabhadevi: AreaPageContent = {
  slug: "/packers-and-movers-in-prabhadevi",
  name: "Packers and Movers in Prabhadevi",
  metaTitle: "Packers and Movers in Prabhadevi & Worli Sea Face | Sarika Care",
  description: `Packers and movers in Prabhadevi for glass, marble, chandeliers and designer furniture in sea-facing towers. Moves planned around Tuesday temple crowds. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Prabhadevi · Siddhivinayak",
  h1: "Packers and Movers in Prabhadevi for Premium Homes",
  intro:
    "A Prabhadevi flat often holds the most delicate furniture in the city: glass dining tops, marble consoles, a chandelier, an imported sofa that came in through the balcony. Sarika Care packs these pieces one at a time, and plans the day so the truck is never stuck in the temple crowd.",
  primaryKeyword: "packers and movers in prabhadevi",
  secondaryKeywords: [
    "movers and packers in prabhadevi",
    "chandelier packing and moving",
    "glass table top shifting",
    "marble furniture shifting mumbai",
    "packers and movers near siddhivinayak",
    "luxury home shifting in mumbai",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1758351507026-71ad3645cb43", 1200),
    alt: "A carton sealed with fragile tape for delicate household items",
  },
  glance: [
    { label: "Covers", value: "Prabhadevi, Siddhivinayak, Century Bazaar, Worli edge" },
    { label: "From our office", value: "≈ 31 km, 60 – 95 min" },
    { label: "Avoid", value: "Tuesdays near the temple" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves premium homes in Prabhadevi, packing glass and marble tops in wooden frames, taking chandeliers down piece by piece and wrapping designer furniture in soft blankets. A 3 BHK move within Mumbai usually costs **₹14,000 to ₹22,000**, plus crating for any glass or stone piece that needs it.",
  place: {
    name: "Prabhadevi",
    alternateNames: ["Prabhadevi Station", "Elphinstone Road"],
    localities: ["Siddhivinayak", "Century Bazaar", "Kakasaheb Gadgil Marg", "Appasaheb Marathe Marg", "Worli Sea Face"],
    postalCodes: ["400025", "400030"],
    geo: { lat: 19.0166, lng: 72.8296 },
  },

  sections: [
    {
      id: "delicate-pieces",
      title: "How We Pack Glass, Marble and Chandeliers",
      toc: "Delicate pieces",
      tone: "panel",
      body: [
        "Large flat pieces of glass and stone break when they are carried flat or flexed. A long marble top can crack under its own weight if two people lift it at the ends. So these pieces always travel on their edge, and the larger ones get a wooden frame made to size.",
      ],
      table: {
        caption: "How each kind of delicate piece is packed",
        columns: ["Piece", "How we pack it", "How it travels"],
        rows: [
          ["Glass dining or coffee table top", "Corner guards, foam sheet, cardboard, then a wooden frame for large tops", "On its edge, strapped to the truck wall"],
          ["Marble or granite console top", "Removed from the base, foam and wooden frame", "On its edge, never flat"],
          ["Chandelier", "Crystals taken off and wrapped one by one, frame packed separately", "In marked cartons, on top of the load"],
          ["Large mirror or glass shelves", "Corner guards, foam and a mirror carton", "On its edge, next to the mattresses"],
          ["Leather or velvet sofa", "Clean sheet first, then blanket and stretch film", "Standing, with nothing stacked on top"],
        ],
        note: "Crating is quoted separately after we measure the pieces at the survey.",
      },
    },
    {
      id: "chandeliers",
      title: "Taking Down a Chandelier",
      toc: "Chandeliers",
      body: [
        "An electrician switches off the circuit and takes the fitting off the ceiling first. Then our packer removes each crystal or glass arm, wraps it in tissue and bubble wrap, and keeps the pieces in small labelled bags, because a set of 60 crystals goes back together only if every piece is accounted for. We photograph the chandelier before it comes down, so it can be put back the same way.",
      ],
    },
    {
      id: "towers",
      title: "Sea-Facing Towers and Their Rules",
      toc: "Tower rules",
      body: [
        "Most of the new towers in Prabhadevi have strict move-in rules: fixed hours, a refundable deposit, padding inside the service lift and a staff member at the lift while we work. Some do not allow moves on Sundays at all. We ask your society manager for the rules in writing, and plan the day around them.",
        "Very large sofas sometimes came in through a balcony or before the doors were fitted. If one will not fit the service lift, we tell you at the survey, and we arrange a rope or crane lift only where the building allows it.",
      ],
    },
    {
      id: "temple",
      title: "Moving Near Siddhivinayak Temple",
      toc: "Temple days",
      body: [
        "Tuesdays bring long queues and heavy traffic around the temple, from late night on Monday until Tuesday evening, and the roads are also busy on Angarki and Sankashti days. We avoid these dates for homes in the lanes around the temple. Next door, [Dadar moves timed around market and station hours](/packers-and-movers-in-dadar) face the same kind of crowds, and offices in the mill compounds move on the plan on our [Lower Parel page for job transfers and office desks](/packers-and-movers-in-lower-parel).",
      ],
    },
  ],

  faqTitle: "Prabhadevi Shifting Questions, Answered",
  faqs: [
    {
      q: "How do you move a glass dining table top?",
      a: "The glass is taken off the base, its corners are covered with guards, and it is wrapped in foam and cardboard. Large tops also get a wooden frame. It always travels on its edge, strapped to the truck wall, because flat glass cracks easily on a bumpy road.",
    },
    {
      q: "Can packers and movers in Prabhadevi shift a chandelier?",
      a: "Yes. An electrician takes it down from the ceiling, and our packer removes each crystal, wraps it and keeps the pieces in labelled bags. We photograph the chandelier first, so the pieces go back in the right places, and the frame is packed separately in its own carton.",
    },
    {
      q: "Should I avoid moving on a Tuesday in Prabhadevi?",
      a: "If you live near Siddhivinayak temple, yes. Tuesday brings long queues and heavy traffic from late Monday night to Tuesday evening, and Angarki and Sankashti days are busier still. We check the date before booking and suggest a different day if your lane is on the temple route.",
    },
    {
      q: "How much does it cost to move a 3 BHK in Prabhadevi?",
      a: "Within Mumbai, a 3 BHK usually costs ₹14,000 to ₹22,000. Wooden crates for large glass or marble pieces are added after we measure them at the survey. GST, tolls, building charges and optional transit insurance are shown as separate lines on the written quote.",
    },
    {
      q: "What if my sofa does not fit the service lift?",
      a: "We measure the sofa and the lift at the survey. Some sofas can be taken apart. If it still does not fit, it may have to come down by rope from a balcony, which we do only where the building allows it and with the right equipment and crew.",
    },
    {
      q: "Do you move marble and granite furniture?",
      a: "Yes. The stone top is taken off its base, wrapped in foam and fixed in a wooden frame. It travels standing on its edge, never flat, because a long marble top can crack under its own weight when it is lifted or carried flat at the ends.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Lower Parel packers for company-paid transfers and weekend moves",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar East and West movers who load before the markets open",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "King's Circle packers for parents downsizing to a smaller flat",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim house shifting with dogs, cats and balcony gardens",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Interstate movers starting from Mumbai Central",
      text: "Truck, shared truck or rail to another state.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Tardeo packers for split ACs, fridges and tall-tower lifts",
      text: "ACs, fridges and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Girgaon wadi movers with shuttle loading",
      text: "Wadi lanes, shuttle loading and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Movers in Marine Lines for one household going to two flats",
      text: "Colour-coded labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate art crating and lease handover moves",
      text: "Crates, photo inventories and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "CSMT and Fort movers for heritage stone buildings",
      text: "Cage lifts, night loading and transfer moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Masjid Bunder packers for market stock and godowns",
      text: "Stock lists, handcarts and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Sandhurst Road movers for redevelopment transit flats",
      text: "Redevelopment moves and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Byculla tower move-in rules and heavy furniture shifting",
      text: "Move-in rules, pianos and old Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Chinchpokli packers who plan around Ganpati and the monsoon",
      text: "The best and worst months to move.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra carpenter-led furniture moves",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar Road homes unpacked by the packing crew",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz Juhu Tara Road vehicle and home moves",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle movers for first-time renters",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri West tower moves at dawn",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-currey-road",
      anchor: "Currey Road moves where the lift is too small",
      text: "Will it fit? Lift and door sizes.",
    },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
