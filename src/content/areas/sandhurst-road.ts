import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-sandhurst-road (new locality, client list 2026-11-30).
 * Angle: redevelopment and transit-home moves (move out, store, move back in),
 * old cessed buildings with lofts and steep stairs, single items from Chor Bazaar.
 * Storage rates follow warehouse-storage.ts (PLACEHOLDER until confirmed).
 */
export const sandhurstRoad: AreaPageContent = {
  slug: "/packers-and-movers-in-sandhurst-road",
  name: "Packers and Movers in Sandhurst Road",
  metaTitle: "Packers and Movers in Sandhurst Road, Dongri | Sarika Care",
  description: `Packers and movers in Sandhurst Road and Dongri for redevelopment moves, transit flats, storage and old buildings. Written quote. Call ${site.phones[0].short}.`,
  eyebrow: "South Mumbai · Dongri · Bhendi Bazaar",
  h1: "Packers and Movers in Sandhurst Road, Dongri and Bhendi Bazaar",
  intro:
    "Around Sandhurst Road, a lot of families are not moving once but twice: out of an old building that is being rebuilt, into a transit flat, and back into a new tower a few years later. Sarika Care plans both moves together, stores what will not fit in the meantime, and keeps one item list from the first carton to the last.",
  primaryKeyword: "packers and movers in sandhurst road",
  secondaryKeywords: [
    "packers and movers in dongri",
    "packers and movers in bhendi bazaar",
    "redevelopment shifting in mumbai",
    "transit flat shifting",
    "home shifting in umarkhadi",
    "household storage during redevelopment",
    "packers and movers charges in sandhurst road",
    "chor bazaar furniture delivery",
  ],
  serviceType: "Household goods moving and storage",
  image: {
    src: photo("1587293852726-70cdb56c2866", 1200),
    alt: "Racked storage holding packed household goods while a family's building is redeveloped",
  },
  glance: [
    { label: "Covers", value: "Dongri, Umarkhadi, Bhendi Bazaar, Chinch Bunder" },
    { label: "Transit-flat move", value: "₹6,000 – ₹15,000" },
    { label: "Storage, 1 BHK load", value: "₹2,500 – ₹4,000 / month" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care handles house shifting in Sandhurst Road, Dongri, Umarkhadi and Bhendi Bazaar, including two-step redevelopment moves. Moving a 1 BHK or 2 BHK into a nearby transit flat usually costs **₹6,000 to ₹15,000**. Goods that will not fit can be stored for **₹2,500 to ₹4,000 a month** for a 1 BHK load, then delivered to your new flat.",
  place: {
    name: "Sandhurst Road",
    alternateNames: ["Sandhurst Road station", "Dongri"],
    localities: ["Dongri", "Umarkhadi", "Bhendi Bazaar", "Chor Bazaar", "Null Bazaar", "Chinch Bunder", "Wadi Bunder"],
    postalCodes: ["400009", "400003"],
    geo: { lat: 18.9612, lng: 72.8392 },
  },

  sections: [
    {
      id: "redevelopment-moves",
      title: "Redevelopment Moves: Out to a Transit Flat, Back to a New Home",
      toc: "Redevelopment moves",
      body: [
        "Many of the buildings between Sandhurst Road station, Dongri and Bhendi Bazaar are old cessed structures, and several are being rebuilt, either one at a time or as part of the cluster redevelopment in Bhendi Bazaar. For the families inside, that means leaving a home they may have lived in for 40 years, living somewhere smaller for a while, and then moving into a flat with a lift and a society office.",
        "We treat this as one job in four stages, with one item list that carries through all of them. That list is what you check against when the last carton arrives at the new flat, sometimes years after the first one left.",
      ],
      steps: [
        { time: "Stage 1", title: "Sort the home", text: "We walk through with you and mark each item: goes to the transit flat, goes to storage, or is given away or sold. Lofts are emptied first." },
        { time: "Stage 2", title: "Move out", text: "Transit items are packed and moved. Storage items are packed for a long stay, listed, photographed and taken to our warehouse." },
        { time: "Stage 3", title: "Wait", text: "Stored goods stay sealed. You can ask for a carton or a piece of furniture to be taken out with a day or two of notice." },
        { time: "Stage 4", title: "Move in", text: "Transit goods and stored goods arrive at the new flat on the same day, checked against the original list." },
      ],
      after: [
        "Both moves can be quoted at the start so you know the full cost before the first one. Storage is quoted per month, so it does not matter if the new building takes longer than the developer promised.",
      ],
    },
    {
      id: "transit-flat",
      title: "Fitting a Big Home Into a Small Transit Flat",
      toc: "Transit flat planning",
      tone: "panel",
      body: [
        "Transit flats and rented stop-gap homes are usually smaller than the flat being rebuilt. Trying to squeeze in everything makes for two years of living around cartons. The usual answer is to keep daily-use items in the transit flat and store the rest.",
      ],
      table: {
        caption: "A typical split for a family leaving a 2 BHK for a 1 BHK transit flat",
        columns: ["Item", "Transit flat", "Storage"],
        rows: [
          ["Beds, mattresses, one wardrobe", "Yes", "Extra beds and wardrobes"],
          ["Kitchen", "Daily utensils, gas, fridge", "Festival vessels, extra crockery, dinner sets"],
          ["Clothes", "Current season", "Off-season, wedding clothes, blankets"],
          ["Living room", "TV, a small sofa or chairs", "Large sofa set, showcase, centre table"],
          ["Papers and valuables", "Keep with you", "Never in storage"],
          ["Books, decor, old trunks", "A few", "The rest, in sealed cartons"],
        ],
      },
      chart: {
        kind: "bars",
        title: "What storing half a 2 BHK costs over time",
        bars: [
          { label: "3 months", value: 9000, display: "≈ ₹9,000" },
          { label: "6 months", value: 18000, display: "≈ ₹18,000" },
          { label: "12 months", value: 36000, display: "≈ ₹36,000", highlight: true },
          { label: "24 months", value: 72000, display: "≈ ₹72,000" },
        ],
        note: "At about ₹3,000 a month, the middle of our 1 BHK storage band. Compare it with the extra rent of a bigger transit flat before you decide.",
      },
      after: [
        "Before anything goes into storage, each carton gets a number and a line on the list, and furniture is photographed from two sides. Two years is a long time to remember what was in carton 37, so the list says it in plain words, such as steel vessels, a dinner set and two brass lamps. When you need something out, you tell us the number.",
        "Storage details, including access and what cannot be stored, are on our page for [household storage in Mumbai during a redevelopment or a gap between homes](/warehouse-and-storage).",
      ],
    },
    {
      id: "old-buildings",
      title: "Lofts, Steep Stairs and Old Buildings in Dongri",
      toc: "Old buildings",
      body: [
        "The buildings here were built for people, not for furniture trucks. Staircases are steep and turn tightly, landings are small, and most flats have a wooden loft (a mala) that has collected trunks, vessels and paper for decades. Clearing the loft is usually the first half-day of the job, and it often decides how many cartons the home really needs.",
        "When a piece will not turn on the stairs, we take it apart. Old cupboards and beds were usually built to come apart, and our crew labels every part. Glass panes in old cupboard doors come out first and travel in their own padded carton. Lowering an item by rope from a balcony is a last option. We only do it with the building's permission, on a clear road, and when the crew lead is satisfied it is safe. If not, the item is dismantled further or left for you to decide.",
      ],
      list: {
        style: "check",
        items: [
          "Loft items are brought down first and sorted before packing starts",
          "Old trunks and steel almirahs are emptied before they move",
          "Stair rails and landings are padded on the way down",
          "Furniture parts are labelled and fittings bagged per piece",
          "Brass and copper vessels are wrapped separately so they do not dent",
        ],
      },
    },
    {
      id: "access",
      title: "Getting a Vehicle In Around Sandhurst Road",
      toc: "Timing and access",
      body: [
        "Sandhurst Road station sits on two levels, with Harbour line platforms above the Central line, and the roads around it are just as layered with traffic. Bhendi Bazaar and the lanes off Mohammed Ali Road are crowded from late morning to night, and redevelopment sites take up part of several roads with barricades and machinery.",
        "So we plan the vehicle first. A mini tempo or pickup can usually stand close to the building in the early morning. A larger truck for a full home waits on a wider road, and the crew carries to it. Friday midday prayers and Ramzan evenings fill the lanes near the mosques, and we avoid those hours. For moves deeper in the market lanes near Masjid, our guide to [shop and stock shifting in Masjid Bunder's market lanes](/packers-and-movers-in-masjid-bunder) explains how a handcart relay works.",
      ],
      table: {
        caption: "Vehicle choice for a Sandhurst Road move",
        columns: ["Load", "Vehicle", "Where it usually stands", "Best time"],
        rows: [
          ["Single item or 1 RK", "Mini tempo", "At or near the building", "Early morning"],
          ["1 BHK", "Pickup", "Nearest road wide enough to stop", "6 – 10 AM"],
          ["2 BHK", "14 ft truck", "Main road, with a short carry", "Early morning or night"],
          ["2 BHK + storage load", "14 ft truck plus a pickup", "Main road; pickup shuttles to it", "Early morning"],
        ],
      },
    },
    {
      id: "single-items",
      title: "Bought Something at Chor Bazaar? Single-Item Delivery",
      toc: "Single items",
      body: [
        "The old furniture and antique shops on Mutton Street sell pieces that are heavy, old and often fragile: teak chairs, glass-front cabinets, mirrors, lamps and clocks. Most shops will help load a taxi, which is not what an old cabinet needs. We collect a single item, wrap it properly and deliver it anywhere in Mumbai, Thane or Navi Mumbai.",
      ],
      table: {
        caption: "Indicative single-item delivery from Chor Bazaar",
        columns: ["Item", "How we pack it", "Vehicle", "Indicative cost within Mumbai"],
        rows: [
          ["Chair, stool or side table", "Furniture blanket and stretch film", "Mini tempo", "₹1,500 – ₹3,000"],
          ["Cupboard or almirah", "Blankets, doors taped shut", "Pickup", "₹2,500 – ₹4,500"],
          ["Mirror or glass-front cabinet", "Foam corners and a wooden frame crate", "Pickup", "₹3,000 – ₹5,500"],
          ["Lamps, clocks, small antiques", "Bubble wrap, double carton", "Mini tempo", "₹1,500 – ₹2,500"],
        ],
        note: "Includes the vehicle, one or two loaders and packing. Floors without a lift at the delivery end may add a little.",
      },
    },
    {
      id: "charges",
      title: "House Shifting Charges in Sandhurst Road and Dongri",
      toc: "Charges",
      tone: "ink",
      body: [
        "These bands cover packing material, crew and transport for a typical home. Most redevelopment moves fall in the first column, because transit flats are often close by.",
      ],
      table: {
        caption: "Indicative house shifting charges from Sandhurst Road (2026)",
        columns: ["Home size", "Nearby, same area", "To Mazgaon, Byculla or Wadala", "To Thane or Navi Mumbai"],
        rows: [
          ["1 RK", "₹4,000 – ₹7,000", "₹5,000 – ₹8,000", "₹6,000 – ₹10,000"],
          ["1 BHK", "₹6,000 – ₹10,000", "₹7,000 – ₹11,000", "₹8,000 – ₹14,000"],
          ["2 BHK", "₹9,000 – ₹15,000", "₹10,000 – ₹16,000", "₹12,000 – ₹20,000"],
          ["3 BHK", "₹14,000 – ₹22,000", "₹15,000 – ₹24,000", "₹18,000 – ₹28,000"],
        ],
        note: "Storage, if needed, is quoted per month on the same quote. GST and tolls are extra.",
      },
      after: [
        "A worked example: a family leaves a 2 BHK in Dongri for a 1 BHK transit flat nearby and stores half its goods for 18 months. The move out is about ₹12,000, storage about ₹3,000 a month, and the move into the new flat about ₹12,000 to ₹14,000 because the new tower has a goods lift. All three figures sit on one written quote from day one.",
        "Families whose new flat is in one of the towers further up the line can read about goods-lift slots and society deposits on our page for [moving into a new tower in Byculla, with society rules explained](/packers-and-movers-in-byculla).",
      ],
    },
    {
      id: "before-you-book",
      title: "What to Have Ready Before a Redevelopment Move",
      toc: "Before you book",
      tone: "panel",
      list: {
        style: "check",
        items: [
          "The date the developer or society needs the building empty, in writing if you have it",
          "The transit flat's address, floor and whether it has a lift",
          "A rough list of what goes to the transit flat and what goes to storage",
          "Photos of the loft, since it is the part people underestimate",
          "Documents, jewellery and cash kept with you on the day",
          "If the developer pays a shifting allowance, the name the invoice should carry",
        ],
      },
      after: [
        "Moving within South Mumbai to an older building instead? Read our notes on [movers and packers near CST station for Fort flats and offices](/packers-and-movers-in-csmt), or, for the Lalbaug side, [Chinchpokli packers and movers for mill-land tower moves](/packers-and-movers-in-chinchpokli).",
        "Or towards the sea side: [packers and movers in Cuffe Parade and Churchgate for leased flats](/packers-and-movers-in-churchgate), [two-address moves from Marine Lines for growing families](/packers-and-movers-in-marine-lines), [Khetwadi and Girgaon house shifting by shuttle vehicle](/packers-and-movers-in-charni-road), [Nana Chowk and Grant Road movers for appliances and towers](/packers-and-movers-in-grant-road) and [interstate packers and movers from Mumbai Central](/packers-and-movers-in-mumbai-central).",
      ],
    },
  ],

  faqTitle: "Sandhurst Road and Dongri Shifting Questions, Answered",
  faqs: [
    {
      q: "How much does it cost to move into a transit flat near Dongri?",
      a: "Moving a 1 BHK into a nearby transit flat usually costs ₹6,000 to ₹10,000, and a 2 BHK ₹9,000 to ₹15,000. That includes packing material, crew and a closed vehicle. If part of your home goes into storage, the monthly storage charge is shown separately on the same written quote.",
    },
    {
      q: "Can you store my furniture until the redeveloped building is ready?",
      a: "Yes. Goods are packed for a long stay, listed, photographed and kept sealed in our warehouse. Storage is charged per month, so a delay in possession only adds months, not a new contract. When the new flat is ready, we deliver the stored goods and the transit goods together.",
    },
    {
      q: "Will the same item list be used when I move back?",
      a: "Yes. The list made on the day you move out is the list we check against when everything arrives at the new flat. Each carton carries the same number on both moves. You keep a signed copy, and we keep one with the stored goods.",
    },
    {
      q: "Can you move a big cupboard down a narrow Dongri staircase?",
      a: "Usually, by dismantling it. Most old cupboards and beds come apart, and we label every part and bag the fittings. Lowering by rope from a balcony is a last option, done only with the building's permission and when our crew lead judges it safe.",
    },
    {
      q: "Do you deliver a single piece of furniture bought at Chor Bazaar?",
      a: "Yes. We collect it from the shop on Mutton Street, wrap or crate it for the trip and deliver it anywhere in Mumbai, Thane or Navi Mumbai. A chair or side table usually costs ₹1,500 to ₹3,000 within Mumbai, and a glass-front cabinet ₹3,000 to ₹5,500.",
    },
    {
      q: "What is the best time to shift near Sandhurst Road station?",
      a: "Early morning, roughly 6 to 10 AM, before Bhendi Bazaar and the lanes off Mohammed Ali Road get crowded. Avoid Friday midday and Ramzan evenings near the mosques. A full home with a larger truck can also load late at night, once the roads clear.",
    },
    {
      q: "How long does a redevelopment move take?",
      a: "Sorting and packing a 2 BHK, including the loft, usually takes one day, and the move to a nearby transit flat is done the next morning. Goods going into storage leave the same day. The move into the new flat later takes one day, sometimes two if the society allows only short lift slots.",
    },
    {
      q: "Do you give a bill if the developer pays the shifting allowance?",
      a: "Yes. We issue a GST invoice in the name the developer or society asks for, with the item list attached. Tell us the name and any format they need before the quote is made, so the paperwork is ready on the day of the move.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Shop and stock shifting in Masjid Bunder's market lanes",
      text: "One station south. Handcart relays, stock counts and early-morning loading.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Moving into a new tower in Byculla, with society rules explained",
      text: "One station north. Goods-lift slots, deposits and chawl-to-tower moves.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Movers and packers near CST station for Fort flats and offices",
      text: "Cage-lift buildings, heritage staircases and weekend office moves.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Packers and movers in Chinchpokli for mill-land towers and festival dates",
      text: "Two stations north. Ganeshotsav timing, Lalbaug crowds and moves out to the suburbs.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate shifting for company-leased apartments",
      text: "Handover photos and red-tagged landlord furniture.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Marine Lines movers for families splitting into two flats",
      text: "Colour labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Thakurdwar and Charni Road movers for the devghar and heirlooms",
      text: "Shrine packing, safes and narrow lanes.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Gamdevi and Grant Road packers and movers for older buildings",
      text: "Fridges down the stairs and AC wiring checks.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Packers and movers from Mumbai Central to north India",
      text: "Long-trip packing and the papers for state borders.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Lower Parel job-transfer shifting with a GST bill",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Worli Sea Face and Prabhadevi tower moves",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Night and dawn shifting in crowded Dadar",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga movers for old buildings without lifts",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim Causeway house shifting with animals at home",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra East moves into Kalanagar towers",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar East Golibar lane moves",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz East moves with a two-wheeler",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle shifting with self-packing to save",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri West weekend house shifting",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-cotton-green",
      anchor: "Vacating port quarters near Cotton Green",
      text: "Staff and port quarters.",
    },
  ],
  related: ["/warehouse-and-storage", "/home-shifting-services", "/packing-and-unpacking-services", "/tempo-service-in-mumbai"],
  updated: "2026-12-01",
};
