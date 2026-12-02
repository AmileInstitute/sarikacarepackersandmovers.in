import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-lower-parel (MEMORY.md §5.3B row B7). Short-format page
 * (~800 main words, client request 2026-12-01). Angle: job-transfer moves paid
 * by the employer (itemised GST invoice, quote formats HR asks for), working
 * professionals moving on a weekend, small offices in the mill compounds.
 */
export const lowerParel: AreaPageContent = {
  slug: "/packers-and-movers-in-lower-parel",
  name: "Packers and Movers in Lower Parel",
  metaTitle: "Packers and Movers in Lower Parel for Job Transfers | Sarika Care",
  description: `Packers and movers in Lower Parel for job transfers, company-paid moves and mill-compound offices. Itemised GST invoice, weekend moves. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Lower Parel · Kamala Mills",
  h1: "Packers and Movers in Lower Parel for Job Transfers and Offices",
  intro:
    "Lower Parel is where many people land when a job brings them to Mumbai, and where many leave when the next transfer comes. Sarika Care handles these moves the way your company's HR team needs them: a quote in the right format, a GST invoice with every item listed, and a move that fits around your working week.",
  primaryKeyword: "packers and movers in lower parel",
  secondaryKeywords: [
    "movers and packers in lower parel",
    "corporate relocation lower parel",
    "company paid relocation packers mumbai",
    "packers and movers gst invoice",
    "office shifting kamala mills",
    "packers and movers in parel",
  ],
  serviceType: "Household and corporate relocation",
  image: {
    src: photo("1577412647305-991150c7d163", 1200),
    alt: "An open-plan office with desks and chairs ready to be packed",
  },
  glance: [
    { label: "Covers", value: "Lower Parel, Parel, Kamala Mills, Senapati Bapat Marg" },
    { label: "From our office", value: "≈ 32 km, 60 – 95 min" },
    { label: "Invoice", value: "Itemised, with GST" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves people and offices in Lower Parel and Parel, with quotes and GST invoices in the format company HR teams ask for. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**, and most job-transfer moves are packed on a Friday or Saturday so you lose no working days.",
  place: {
    name: "Lower Parel",
    alternateNames: ["Lower Parel Station", "Parel"],
    localities: ["Kamala Mills", "Senapati Bapat Marg", "Ganpatrao Kadam Marg", "Parel", "Delisle Road", "Phoenix Mills"],
    postalCodes: ["400013", "400012"],
    geo: { lat: 18.9953, lng: 72.8301 },
  },

  sections: [
    {
      id: "company-paid",
      title: "When Your Company Pays for the Move",
      toc: "Company-paid moves",
      tone: "panel",
      body: [
        "Most transfer policies ask for the same things: two or three quotes before the move, a cap on the amount, and a final invoice that shows what was moved and what each part cost. A single line saying \"shifting charges\" is often sent back by the finance team. So our quote and invoice list every part of the job separately.",
      ],
      table: {
        caption: "What our quote and invoice show for a company-paid move",
        columns: ["Line", "What it covers"],
        rows: [
          ["Packing", "Cartons, bubble wrap, crates and the packers' labour"],
          ["Loading and unloading", "Crew at both ends, including stairs or a long carry"],
          ["Transport", "Vehicle size and distance, with tolls shown separately"],
          ["Extras", "AC technician, carpenter, storage days, if used"],
          ["Transit insurance", "Optional, as a percentage of the value you declare"],
          ["GST", "Shown on its own line, with our GST number"],
        ],
        note: "Tell us your company's name and billing address before the move if the invoice must be in the company's name.",
      },
    },
    {
      id: "weekend",
      title: "Moving Without Losing a Working Day",
      toc: "Weekend moves",
      body: [
        "If you are starting a new job on Monday, the move has to happen around it. We usually pack on Friday evening or Saturday morning, load the same day, and deliver on Saturday afternoon or Sunday. You only need to be present at the start and the end; a family member or a friend you name can sign for the delivery.",
        "If your new flat is not ready yet, the goods can wait in our storage for a few days or weeks, and the cost is shown on the same invoice. See our [warehouse and storage services](/warehouse-and-storage) for how that works.",
      ],
      steps: [
        { time: "Friday, 18:00", title: "Packing starts", text: "Clothes, books and the kitchen are packed while you finish work." },
        { time: "Saturday, 08:00", title: "Furniture and loading", text: "Beds and wardrobes are opened, wrapped and loaded." },
        { time: "Saturday, 15:00", title: "Delivered and set up", text: "Furniture is placed and beds are refitted, so you sleep in your own bed that night." },
      ],
    },
    {
      id: "mill-offices",
      title: "Small Offices in the Mill Compounds",
      toc: "Mill-compound offices",
      body: [
        "Kamala Mills, Phoenix Mills and the compounds along Senapati Bapat Marg are full of small offices and studios. Most of them allow moves only at night or on Sundays, with a gate pass and a fixed loading bay. We get the pass, label each desk's cartons with its new seat number and set up the workstations before Monday morning. Bigger offices follow our [office relocation services](/office-relocation-services) plan.",
        "If you are moving into the area from a family home, our neighbouring pages on [Prabhadevi moves for glass, marble and designer furniture](/packers-and-movers-in-prabhadevi) and [Chinchpokli shifting around Ganpati and the monsoon](/packers-and-movers-in-chinchpokli) cover the homes on either side.",
      ],
    },
  ],

  faqTitle: "Lower Parel Shifting Questions, Answered",
  faqs: [
    {
      q: "Can you give a GST invoice for a company-paid move?",
      a: "Yes. Our invoice lists packing, loading, transport, extras, insurance and GST on separate lines, with our GST number. If the invoice must be in your company's name, send us the company name and billing address before the move, because a printed invoice is hard to change later.",
    },
    {
      q: "Can you send a quote in my company's format?",
      a: "Yes. Many HR teams ask for an itemised quote before they approve the move. We send it after a survey, by video or in person, and can fill in your company's own quote form if it has one. The final invoice matches the lines on the approved quote.",
    },
    {
      q: "Can I move on a weekend in Lower Parel?",
      a: "Yes. Most job-transfer moves here are packed on Friday evening or Saturday morning and delivered by Saturday night or Sunday. Your society's move-in rules come first, though, because some buildings do not allow moves on Sundays. We check the rules with both societies before fixing the date.",
    },
    {
      q: "What does a 2 BHK move from Lower Parel cost?",
      a: "Within Mumbai, a 2 BHK usually costs ₹9,000 to ₹15,000, and ₹12,000 to ₹20,000 to Thane or Navi Mumbai. GST, tolls, building charges and optional insurance are shown as separate lines, which is also how most company relocation policies want to see them.",
    },
    {
      q: "Do you shift offices in Kamala Mills and Phoenix Mills?",
      a: "Yes. These compounds usually allow moves only at night or on Sundays, with a gate pass and a fixed loading bay. We arrange the pass, label every desk's cartons with its new seat number, and set up the workstations so your team can start work on Monday morning.",
    },
    {
      q: "Can someone else receive my goods if I am at work?",
      a: "Yes. Tell us the name and phone number of the person who will receive the goods, and they can check the cartons against the list and sign for the delivery. We send you photos of the furniture once it has been placed in the new flat.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Prabhadevi movers for sea-facing towers and delicate furniture",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Packers in Dadar for single rooms, students and paying guests",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga house shifting for elderly parents, done over two days",
      text: "Parents' moves, downsizing and book collections.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Pet-friendly packers and movers in Mahim",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Mumbai Central packers for moves to Gujarat, Delhi and beyond",
      text: "Truck, shared truck or rail to another state.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Grant Road appliance shifting with AC technicians",
      text: "ACs, fridges and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Charni Road movers for safes and jewellery offices",
      text: "Wadi lanes, shuttle loading and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Marine Lines shifting for pagdi flats and furnished rentals",
      text: "Colour-coded labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Packers in Churchgate for antiques and company-leased flats",
      text: "Crates, photo inventories and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Office and home moves around CSMT and Fort",
      text: "Cage lifts, night loading and transfer moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Godown and shop shifting from Masjid Bunder",
      text: "Stock lists, handcarts and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Dongri movers for families leaving buildings under redevelopment",
      text: "Redevelopment moves and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Mazgaon and Byculla packers for pianos and big wardrobes",
      text: "Move-in rules, pianos and old Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Lalbaug movers who know the festival calendar",
      text: "The best and worst months to move.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra Reclamation and Kalanagar shifting",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar movers who clear away the packing waste",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz relocation with the company car",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Cutting the moving bill in Vile Parle",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Andheri MIDC and Chakala relocations",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-currey-road",
      anchor: "Mill-land tower moves near Currey Road",
      text: "Will it fit? Lift and door sizes.",
    },
    {
      slug: "/packers-and-movers-in-wadala",
      anchor: "Wadala New Cuffe Parade and Five Gardens moves from Lower Parel",
      text: "East across Parel.",
    },
  ],
  related: ["/home-shifting-services", "/office-relocation-services", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
