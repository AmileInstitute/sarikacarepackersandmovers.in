import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-churchgate (MEMORY.md §5.3B row B1). Angle: art,
 * antiques and other valuables, photo inventory + transit insurance, handing
 * back company-leased flats, students leaving the college belt.
 * Price bands follow `pricing.homes` in home.ts (PLACEHOLDER until confirmed).
 */
export const churchgate: AreaPageContent = {
  slug: "/packers-and-movers-in-churchgate",
  name: "Packers and Movers in Churchgate",
  metaTitle: "Packers and Movers in Churchgate & Marine Drive | Sarika Care",
  description: `Packers and movers in Churchgate, Marine Drive and Nariman Point for art, antiques and lease-end flat moves. Photo inventory, insurance. Call ${site.phones[0].short}.`,
  eyebrow: "South Mumbai · Marine Drive · Nariman Point",
  h1: "Packers and Movers in Churchgate, for Homes With Things Worth Protecting",
  intro:
    "Homes around Churchgate tend to hold the things people worry about most in a move: paintings, inherited furniture, a wall of books, and a sea-facing flat whose deposit depends on how it is handed back. Sarika Care packs each valuable piece in its own material, records it with photos and insures it for the value you declare.",
  primaryKeyword: "packers and movers in churchgate",
  secondaryKeywords: [
    "packers and movers in marine drive",
    "movers and packers in nariman point",
    "packers and movers in cuffe parade",
    "painting and antique packing mumbai",
    "fine art movers mumbai",
    "packers and movers charges in churchgate",
    "transit insurance for household goods",
    "leased flat handover shifting",
  ],
  serviceType: "Household goods and fine-art moving",
  image: {
    src: photo("1758351507026-71ad3645cb43", 1200),
    alt: "A packed carton sealed with fragile tape, ready for a careful home move",
  },
  glance: [
    { label: "Covers", value: "Marine Drive, Nariman Point, Cuffe Parade, Oval Maidan" },
    { label: "From our office", value: "≈ 40 km, 80 – 115 min" },
    { label: "Local 2 BHK", value: "₹9,000 – ₹15,000" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes and small offices in Churchgate, Marine Drive, Nariman Point and Cuffe Parade, with custom packing for art, antiques and electronics. A 2 BHK move within South Mumbai usually costs **₹9,000 to ₹15,000**, and crating for paintings, mirrors or marble is priced per piece. Every valuable item is photographed, numbered and insured for your declared value.",
  place: {
    name: "Churchgate",
    alternateNames: ["Churchgate Station", "Marine Drive", "Backbay Reclamation"],
    localities: ["Marine Drive", "Nariman Point", "Cuffe Parade", "Oval Maidan", "Backbay Reclamation", "Cooperage"],
    postalCodes: ["400020", "400021", "400005"],
    geo: { lat: 18.9353, lng: 72.8273 },
  },

  sections: [
    {
      id: "who-moves",
      title: "Who Calls Us From Churchgate and Marine Drive",
      toc: "Who moves here",
      body: [
        "Churchgate sits at the tip of the Western line, between the Oval Maidan and the curve of Marine Drive, and its homes are among the oldest and best kept in the city. That shapes who calls us. Very few moves from here are only furniture and cartons. Most include a few things the family would never want replaced by an insurance cheque.",
      ],
      cards: [
        {
          icon: "house",
          title: "Sea-facing flats on Marine Drive",
          meta: "2 BHK to 4 BHK",
          text: "Art Deco buildings from the 1930s and 40s, often holding collected art, books and inherited furniture that cannot be bought again.",
        },
        {
          icon: "fileCheck",
          title: "Company-leased apartments",
          meta: "1 to 3 year leases",
          text: "Executives finishing a posting. The lease sets the handover date, and the deposit depends on walls and floors being left as they were.",
        },
        {
          icon: "building",
          title: "Small offices and consulting rooms",
          meta: "2 to 15 seats",
          text: "Moved after hours, with screens, files and the reception's art packed as carefully as a home.",
        },
        {
          icon: "boxes",
          title: "Students near the college belt",
          meta: "Hostel rooms and PGs",
          text: "Students at the colleges around Churchgate leave in April and May with a bed, a study table and some cartons, usually for another city.",
        },
      ],
      after: [
        "Students heading home with a bed and twenty cartons do not need a whole truck: [part load transport from Mumbai](/part-load-transport) shares one and costs far less. For a small office near the Oval, our [office relocation services in Mumbai](/office-relocation-services) describe the desk-numbering method we use.",
      ],
    },
    {
      id: "valuables",
      title: "How We Pack Art, Antiques and Other Valuables",
      toc: "Packing valuables",
      tone: "panel",
      body: [
        "A painting, a marble-topped table and a set of bone china each fail in a different way. Canvas punctures, marble cracks along its veins when it is carried flat, and china breaks from the jolt of a carton being set down hard. So each kind of object gets its own material and its own packer, and none of it goes into a general carton with kitchen things.",
        "We pack the valuables first, while the home is calm and the crew is fresh, and keep them together in one room until the truck is ready. They are loaded last, so they ride at the back of the truck and come off first at the other end.",
      ],
      table: {
        caption: "How each kind of valuable is packed for a Churchgate move",
        columns: ["Item", "How it is packed", "Handled by", "Indicative extra cost"],
        rows: [
          ["Framed painting or print", "Corner guards, acid-free paper, bubble wrap, then a crate cut to size", "Senior packer", "₹800 – ₹3,500 per piece"],
          ["Large mirror or glass top", "Foam sheet on both faces, wooden crate, always carried upright", "Two packers", "₹1,500 – ₹4,000 per piece"],
          ["Marble top or sculpture", "Lifted off its base, foam and a timber frame around it", "Three-person carry", "₹2,000 – ₹6,000 per piece"],
          ["Antique teak or rosewood furniture", "Blanket wrap, no tape on polished wood, corners padded", "Senior packer", "Included"],
          ["Books and records", "Small cartons of about 15 kg, numbered in shelf order", "Packer", "Included"],
          ["Bone china, crystal, silver", "Each piece wrapped, cell dividers, double-wall cartons", "Packer", "Included"],
        ],
        note: "Indicative 2026 figures. The crating price depends on the size of each piece and is written on your quote before packing starts.",
      },
      chart: {
        kind: "split",
        title: "Where the packing hours go in a typical Marine Drive 3 BHK",
        parts: [
          { label: "Art, mirrors and glass", value: 25 },
          { label: "Books and records", value: 20 },
          { label: "Kitchen and crockery", value: 20 },
          { label: "Furniture", value: 20 },
          { label: "Clothes and the rest", value: 15 },
        ],
        note: "An example from how we plan homes with a collection. Your own survey sets the real split.",
      },
    },
    {
      id: "inventory-insurance",
      title: "Photo Inventory and Transit Insurance",
      toc: "Inventory and insurance",
      body: [
        "Before anything valuable is wrapped, a crew member photographs it, gives it a number and notes any scratch or chip that is already there. The list reaches you on WhatsApp the same day, so there is a record of how each piece looked before we touched it.",
        "Transit insurance is optional and costs a small share of the value you declare. It covers the goods on the road and in our hands, and the premium sits on the quote as its own line. This is how the record follows your things from one home to the next:",
      ],
      steps: [
        { time: "Before packing", title: "Photo and number", text: "Each valuable piece is photographed from two sides and given a number that goes on its wrapping." },
        { time: "At loading", title: "You sign the list", text: "The numbered list is signed by you and our supervisor, and a copy stays with you." },
        { time: "At delivery", title: "Opened in front of you", text: "Crates and wrapped pieces are opened in your presence and checked against the photos." },
        { time: "Within 48 hours", title: "Report anything wrong", text: "Send photos of any damage to us within 48 hours of delivery, as our terms set out." },
        { time: "After that", title: "Claim support", text: "We share the list, photos and lorry receipt the insurer asks for, and follow the claim through." },
      ],
      callout: {
        title: "Declare real values:",
        text: "a claim pays only up to the value you declared, so under-declaring to save on the premium works against you. A bill or a valuation, if you have one, makes the figure easy to agree.",
      },
    },
    {
      id: "lease-handover",
      title: "Handing Back a Leased Flat Near Churchgate",
      toc: "Lease handover",
      body: [
        "Many flats between Churchgate and Cuffe Parade are leased by companies for senior staff. When the posting ends, the move and the deposit are tied together: the landlord inspects walls, floors and fittings, and anything left damaged comes out of the deposit. We plan the last day around that inspection.",
      ],
      list: {
        style: "check",
        items: [
          "The landlord's furniture and appliances get red tape on day one, so nobody packs them by mistake",
          "TV mounts, curtain rods and shelves you put up come down, and every screw goes in a labelled bag",
          "Floors along the carry path are covered with sheets, and door frames are padded at the corners",
          "Once the rooms are empty, we walk through with you and photograph each one for the handover",
          "Keys, access cards and parking stickers are listed, so none of them leaves in a carton",
        ],
      },
      after: [
        "If the new home is not ready on the day the lease ends, we can hold everything in [household storage in Mumbai](/warehouse-and-storage) and deliver when you are. If the fridge, washing machine and ACs are yours rather than the landlord's, our page on [packers and movers in Grant Road for appliance and AC shifting](/packers-and-movers-in-grant-road) explains how each one is prepared.",
      ],
    },
    {
      id: "loading",
      title: "Loading Near Marine Drive and the Churchgate Lanes",
      toc: "Loading and timing",
      body: [
        "Buildings along Marine Drive and in the lanes behind the station usually have a short drive or a service gate, but little room for a truck to stand. Larger goods vehicles are restricted on many island-city roads in the daytime, so the size of the vehicle decides the hour of the move. We check the current traffic police notice for your date before fixing a time.",
      ],
      table: {
        caption: "Which vehicle we usually send in Churchgate, and when it loads",
        columns: ["Home", "Vehicle", "When it usually loads", "Crew"],
        rows: [
          ["Hostel room or 1 RK", "Mini tempo", "Daytime", "2"],
          ["1 BHK", "8 ft tempo", "Daytime or early morning", "3"],
          ["2 BHK", "14 ft closed truck", "Early morning or late night", "4 – 5"],
          ["3 BHK with art and books", "19 ft closed truck", "Night, or two trips", "6 – 7"],
        ],
        note: "Indicative. A survey or video call fixes the vehicle, and crated pieces never travel in an open vehicle.",
      },
      after: [
        "Across the Oval the buildings change: older stone blocks with cage lifts, which our page on [packers and movers near CST station for Fort's cage-lift buildings](/packers-and-movers-in-csmt) covers in detail. One station up, the old tenanted buildings around [Marine Lines, where we often split one home between two new addresses](/packers-and-movers-in-marine-lines), need a different plan again.",
      ],
    },
    {
      id: "charges",
      title: "Packers and Movers Charges in Churchgate",
      toc: "Charges",
      tone: "ink",
      body: [
        "Two things lift the price of a Churchgate move above an ordinary one: crating for the pieces that need it, and the extra hours a home full of books and art takes to pack. Everything else follows the same bands as the rest of South Mumbai.",
      ],
      table: {
        caption: "Indicative home shifting charges from Churchgate and Marine Drive (2026)",
        columns: ["Home size", "Within South Mumbai", "To suburbs, Thane or Navi Mumbai", "Crating, if needed"],
        rows: [
          ["1 RK", "₹4,000 – ₹7,000", "₹6,000 – ₹10,000", "Rarely needed"],
          ["1 BHK", "₹6,000 – ₹10,000", "₹8,000 – ₹14,000", "₹1,000 – ₹4,000"],
          ["2 BHK", "₹9,000 – ₹15,000", "₹12,000 – ₹20,000", "₹2,000 – ₹8,000"],
          ["3 BHK", "₹14,000 – ₹22,000", "₹18,000 – ₹28,000", "₹4,000 – ₹15,000"],
        ],
        note: "GST, transit insurance, tolls and building charges are separate lines on your written quote.",
      },
      after: [
        "Crating is priced piece by piece, so you decide which items need a crate and which are fine in foam and blankets. The written quote is built from your own list and photos before you book.",
      ],
    },
    {
      id: "moving-away",
      title: "Moving From Churchgate to Another City or Abroad",
      toc: "Moving away",
      body: [
        "When a posting ends, the move usually leaves Mumbai. Long trips change the packing: double-wall cartons, crates for anything glass, and a second wrap on furniture that will spend days on a highway. The family car can follow on a carrier through our [car transport services from Mumbai](/car-transport-services).",
        "For an overseas move, our [international relocation services from Mumbai](/international-relocation-services) pack to export standard and arrange the shipment. If you are weighing a full truck against sharing one for a smaller load to another state, our page on [packers and movers in Mumbai Central for out-of-state moves](/packers-and-movers-in-mumbai-central) compares the options side by side.",
      ],
    },
    {
      id: "before-you-book",
      title: "What to Send Us Before a Churchgate Quote",
      toc: "Before you book",
      tone: "panel",
      body: ["A short video and a list of your valuable pieces let us price the crating properly the first time."],
      list: {
        style: "check",
        items: [
          "A video of each room, including the walls with paintings and the bookshelves",
          "A list of the pieces you consider valuable, with a rough value for insurance",
          "Building rules: moving hours, lift booking and any deposit",
          "Your lease end date and the time of the landlord's inspection",
          "The new address, its floor and whether it has a goods lift",
        ],
      },
      after: [
        "Not moving far? We also work the neighbourhoods up the line: [home shifting in Charni Road and Girgaon's wadi lanes](/packers-and-movers-in-charni-road), the market streets of [Masjid Bunder, where we shift shops and godowns at dawn](/packers-and-movers-in-masjid-bunder), redevelopment moves into [Sandhurst Road and Dongri transit flats](/packers-and-movers-in-sandhurst-road), new towers in [Byculla, from old chawls to society flats](/packers-and-movers-in-byculla), and festival-season planning for [Chinchpokli and Lalbaug house moves](/packers-and-movers-in-chinchpokli).",
      ],
    },
  ],

  faqTitle: "Churchgate and Marine Drive Shifting Questions, Answered",
  faqs: [
    {
      q: "How much do packers and movers charge in Churchgate for a 2 BHK?",
      a: "A 2 BHK move within South Mumbai usually costs ₹9,000 to ₹15,000, and ₹12,000 to ₹20,000 to the suburbs, Thane or Navi Mumbai. Crating for paintings, mirrors or marble is added per piece, typically ₹2,000 to ₹8,000 for a 2 BHK. GST and optional insurance are listed separately.",
    },
    {
      q: "Do you crate paintings and mirrors for a Marine Drive move?",
      a: "Yes. Framed art and large mirrors get corner guards, acid-free paper and bubble wrap, then a crate cut to size. Crated pieces travel upright, are loaded last and come off first. Each one is photographed and numbered before packing, and you get the list on WhatsApp.",
    },
    {
      q: "Is transit insurance worth it for antiques and art?",
      a: "For pieces that cannot be replaced, usually yes. The premium is a small share of the value you declare and appears as its own line on the quote. Declare real values, because a claim pays only up to the declared figure. A bill or valuation makes the figure easy to agree.",
    },
    {
      q: "Can you help with handing back a company-leased flat?",
      a: "Yes. We tag the landlord's furniture so it is never packed, take down the mounts and rods you put up, protect floors and door frames on the carry path, and photograph every empty room with you for the inspection. The last day is planned around the landlord's visit.",
    },
    {
      q: "Can a truck load on Marine Drive during the day?",
      a: "A mini tempo or small tempo usually can, which is enough for a hostel room or a 1 BHK. Larger trucks are restricted on many island-city roads in the daytime, so a 2 or 3 BHK usually loads early in the morning or late at night. We confirm the timing for your date.",
    },
    {
      q: "Do you move students' things from Churchgate colleges to another city?",
      a: "Yes. A hostel room or PG with a bed, a study table and 15 to 25 cartons usually goes on a shared truck, which costs much less than a dedicated one. We pack, label and load it, and it is delivered to the home address in the other city.",
    },
    {
      q: "How early should I book a move from Churchgate?",
      a: "Three to five days ahead is usually enough for a home. Allow a week if the move includes crating, a lease inspection on a fixed day or an overseas shipment. For a single room or a few items, a next-day booking is often possible, since we work 24 hours, seven days.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Packers and movers in CSMT and Fort for heritage flats and offices",
      text: "Across the Oval. Cage lifts, teak staircases and weekend office moves.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Packers and movers in Marine Lines for two-address household splits",
      text: "One station north. Joint families moving into two homes, and furnished rentals.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Movers and packers in Charni Road for safes and Girgaon wadi homes",
      text: "Heavy safes, Opera House offices and shuttle loading from narrow lanes.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Shifting services in Grant Road for fridges, ACs and electronics",
      text: "Appliance preparation, Tardeo towers and Lamington Road stock.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Packers and movers in Mumbai Central for moves to another state",
      text: "Full truck, part load or rail parcel: choosing how your goods leave Mumbai.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Shop and home shifting in Masjid Bunder's market lanes",
      text: "Early-morning stock moves and handcart relays to the truck.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Packers and movers in Sandhurst Road for redevelopment moves",
      text: "Transit flats, storage between two homes and steep old stairs.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "House shifting in Byculla and Mazgaon into society towers",
      text: "Goods-lift slots, move-in rules and moving elderly parents.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Packers and movers in Chinchpokli timed around Ganeshotsav",
      text: "Month-by-month planning, monsoon moves and mill chawls.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Corporate transfer moves through Lower Parel",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Designer furniture moves in Prabhadevi towers",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Budget small moves from Dadar",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga home downsizing with gentle packing",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Moving a fish tank from Mahim",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Hydraulic bed dismantling in Bandra",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar movers who fill wardrobes on arrival",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz car transport with a condition report",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle moves by the right-size vehicle",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri moves surveyed in fifteen minutes",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-borivali",
      anchor: "Borivali shifting before the Dahisar rush",
      text: "Mira Road, Vasai and Virar.",
    },
  ],
  related: ["/packing-and-unpacking-services", "/home-shifting-services", "/international-relocation-services", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
