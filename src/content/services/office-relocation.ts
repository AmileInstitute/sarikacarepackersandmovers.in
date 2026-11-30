import { photo } from "../home";
import { site } from "../site";
import type { ServicePageContent } from "./types";

/**
 * /office-relocation-services (MEMORY.md row #8).
 * Price bands are indicative PLACEHOLDERS until confirmed by Sarika Care.
 */
export const officeRelocation: ServicePageContent = {
  slug: "/office-relocation-services",
  name: "Office Relocation",
  metaTitle: "Office Relocation Services in Mumbai | Sarika Care",
  description: `Office relocation services in Mumbai and Navi Mumbai: IT and file packing, desk-labelled cartons, weekend or night moves, quoted in writing. Call ${site.phones[0].short}.`,
  eyebrow: "Office & commercial shifting",
  h1: "Office Relocation Services in Mumbai, Planned Around Your Working Week",
  intro:
    "Sarika Care moves offices, shops and clinics across Mumbai, Navi Mumbai and Thane. We pack desks by seat number, move computers and files with care, and schedule the heavy work for evenings and weekends, so your team logs in at the new address with as little lost time as possible.",
  primaryKeyword: "office relocation services in mumbai",
  secondaryKeywords: [
    "office shifting services in mumbai",
    "office shifting charges",
    "office move timeline",
    "weekend office move",
    "it equipment packing",
    "file packing",
    "shop shifting",
    "clinic shifting",
  ],
  serviceType: "Office and commercial relocation",
  image: {
    src: photo("1577412647305-991150c7d163", 1200),
    alt: "An empty open-plan office with desks and chairs ready to be packed for relocation",
  },
  glance: [
    { label: "Office sizes", value: "5 to 100+ seats" },
    { label: "Per workstation", value: "₹1,500 – ₹3,000" },
    { label: "Move window", value: "Evenings & weekends" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Our office relocation services in Mumbai cover planning, packing of desks, IT equipment and files, labelled transport and setting each workstation back in place. A local move for a 10-seat office usually costs **₹20,000 to ₹40,000**, and most small offices move over a single weekend. You get a written plan and quote after a site visit or video walk-through.",

  sections: [
    {
      id: "what-we-move",
      title: "Office Shifting Services in Mumbai: What We Move",
      toc: "What we move",
      body: [
        "An office move is really several moves at once: furniture, electronics, paper records and the small things people keep in their drawers. Each needs its own packing, and each has someone in your team who worries about it. We plan them separately and bring them together on the day.",
      ],
      cards: [
        { icon: "building", title: "Workstations and furniture", text: "Modular desks, pedestals, chairs, conference tables and reception counters, dismantled where needed and wrapped in blankets and stretch film." },
        { icon: "package", title: "Computers and IT", text: "Desktops, monitors, printers, routers and small server racks, packed in padded cartons with cables bagged and tagged to each machine." },
        { icon: "clipboard", title: "Files and records", text: "Lever-arch files, client folders and archive boxes packed in their shelf order and sealed, with a box list your admin team can sign." },
        { icon: "boxes", title: "Pantry and stores", text: "Pantry appliances, water dispensers, stationery stock and marketing material, packed so they can be unpacked last without slowing anyone down." },
        { icon: "warehouse", title: "Safes and heavy items", text: "Fire safes, steel cabinets and compactors moved with extra crew, trolleys and floor protection for marble or wooden flooring." },
        { icon: "house", title: "Shops and clinics", text: "Display shelves, glass counters, dental chairs and diagnostic equipment handled with the care the item and its warranty need." },
      ],
    },
    {
      id: "timeline",
      title: "A Four-Week Office Move Timeline",
      toc: "4-week move timeline",
      body: [
        "Four weeks is a comfortable lead time for a 20 to 50 seat office. A small office of five to ten people can be done with a week's notice, and we have moved urgent shifts in three days when a lease ran out early. This is the plan we usually agree with an office manager.",
      ],
      steps: [
        { time: "Week 4", title: "Survey and floor plan", text: "We visit both premises or walk through on video, note lift sizes and loading bays, and you share the new seating plan." },
        { time: "Week 3", title: "Written plan and quote", text: "You get the move date, the crew size, the vehicles and a price for each part of the job, plus the building permissions we need from you." },
        { time: "Week 2", title: "Labels and pre-packing", text: "Each employee gets coloured labels for their seat number. Archive files and rarely used stock are packed early and moved first if you like." },
        { time: "Week 1", title: "IT and building sign-off", text: "Your IT person backs up data and shuts down servers on schedule. Both buildings confirm the lift booking and gate passes for the vehicles." },
        { time: "Move weekend", title: "Pack, move and place", text: "Packing starts Friday evening. Furniture and cartons go into the new office floor by floor, and desks are set up against the seating plan." },
        { time: "Monday", title: "Settling-in support", text: "A small team stays on call to move a desk, fix a drawer or collect the last empty cartons while your staff settle in." },
      ],
      after: [
        "One supervisor owns your move from the survey to Monday morning, so your office manager has a single number to call. If your staff are also relocating their families for the new office, we can quote their [home shifting services](/home-shifting-services) alongside the office plan. You can read how our crews work on the [about Sarika Care](/about-us) page.",
      ],
    },
    {
      id: "charges",
      title: "Office Shifting Charges in Mumbai",
      toc: "Office shifting charges",
      tone: "panel",
      body: [
        "Office moves are priced from the number of workstations, the amount of IT and file packing, the floors at both ends and the time window you need. Night and weekend work costs a little more than a weekday move because it needs a larger crew to finish on time.",
      ],
      table: {
        caption: "Indicative office relocation charges for a local move, 2026",
        columns: ["Office size", "Typical crew", "Vehicles", "Local move"],
        rows: [
          ["Up to 5 seats", "3 – 4", "1 pickup or 14 ft truck", "₹10,000 – ₹18,000"],
          ["10 seats", "5 – 6", "1 × 14 ft truck", "₹20,000 – ₹40,000"],
          ["25 seats", "8 – 10", "1 – 2 × 19 ft trucks", "₹45,000 – ₹75,000"],
          ["50 seats", "12 – 15", "2 – 3 × 19 ft trucks", "₹85,000 – ₹1,40,000"],
        ],
        note: "Works out to roughly ₹1,500 – ₹3,000 per workstation. GST, building charges, crating and night/weekend premiums are listed separately on your quote.",
      },
      chart: {
        kind: "split",
        title: "Where the money goes in a typical 25-seat local office move",
        parts: [
          { label: "Crew labour and supervision", value: 40 },
          { label: "Vehicles, drivers and fuel", value: 24 },
          { label: "IT and file packing material", value: 18 },
          { label: "Dismantling and reassembly", value: 12 },
          { label: "Permits, parking and sundries", value: 6 },
        ],
        note: "Indicative split before GST. Each part appears as its own line on your written quote.",
      },
    },
    {
      id: "it-and-files",
      title: "IT and File Packing Without the Mix-Ups",
      toc: "IT and file packing",
      body: [
        "Most office moves go wrong in the small details: a monitor cable that ends up three floors away, or a client file that sat in the wrong box for a week. Our packing system exists to stop that, using the same materials and methods as our [professional packing services](/packing-and-unpacking-services) for homes.",
      ],
      subsections: [
        {
          title: "Computers, monitors and printers",
          body: [
            "Every machine gets a tag with its seat number. Monitors are wrapped in foam and stood upright in cartons, keyboards and mice go into a bag taped to the CPU, and cables are coiled and labelled. Laser printers travel with their toner removed and sealed, so powder does not spill inside.",
          ],
        },
        {
          title: "Servers and networking",
          body: [
            "We move server racks and network switches once your IT team has backed up and powered them down. We do not touch configuration or wiring; we pack, carry and place the hardware, and your technician brings it back online at the new office.",
          ],
        },
        {
          title: "Files and confidential records",
          body: [
            "Files are packed in shelf order into numbered boxes, sealed with tape and listed on a sheet your team signs at both ends. Sensitive records can travel in a separate locked vehicle with one of your staff on board.",
          ],
        },
      ],
    },
    {
      id: "weekend-moves",
      title: "Weekend and Night Office Moves",
      toc: "Weekend and night moves",
      tone: "ink",
      body: [
        "Because we answer the phone 24 hours a day, scheduling around your business is routine for us. Most offices in Andheri, BKC and Lower Parel prefer to stop work on Friday evening and open on Monday morning in the new space. Commercial buildings often allow goods lifts only after office hours anyway, and heavy vehicles move more easily at night.",
      ],
      list: {
        style: "check",
        items: [
          "Packing starts after your team leaves on Friday",
          "Night loading where the building allows it",
          "Desks set up against your seating plan by Sunday",
          "A supervisor you can call at any hour of the move",
          "Phased moves, one department per weekend, for larger offices",
          "A Monday support crew for small fixes",
        ],
      },
      after: [
        "Moving between Navi Mumbai business districts, such as from Vashi to the IT parks in Airoli or the offices around CBD Belapur, is quick to plan because our team works out of Roadpali, Kalamboli. Read more about local conditions on our pages for [packers and movers in Airoli](/packers-and-movers-in-airoli) and [packers and movers in CBD Belapur](/packers-and-movers-in-belapur).",
      ],
    },
    {
      id: "shops-clinics",
      title: "Shop, Clinic and Small Office Shifting",
      toc: "Shops and clinics",
      body: [
        "Not every commercial move is a corporate floor. A lot of our work is a chemist moving two lanes down, a clinic changing buildings or a three-person CA office upgrading its space. These moves are small, but the cost of a closed shutter is real, so we keep them short.",
      ],
      table: {
        caption: "How we plan common small commercial moves",
        columns: ["Business", "Main concern", "How we handle it"],
        rows: [
          ["Retail shop", "Stock count and display", "Stock packed by shelf with your count sheet; racks moved and refitted"],
          ["Clinic or dental practice", "Equipment and hygiene", "Equipment packed per maker's guidance; sterile items kept sealed and separate"],
          ["CA or law office", "Confidential files", "Numbered, sealed boxes with a signed box list"],
          ["Salon or boutique", "Mirrors and fixtures", "Mirrors crated if needed; chairs and fittings blanket-wrapped"],
        ],
      },
      after: [
        "For a few items between two branches, a [tempo on hire in Mumbai](/tempo-service-in-mumbai) with two helpers is often all you need. If the new premises are not ready on time, we can hold furniture and stock in [warehouse and storage](/warehouse-and-storage) until the fit-out is done. Moving a whole office to Pune or Hyderabad? We plan it like an intercity [full truck load](/full-truck-load-transport) with your goods alone on the vehicle.",
      ],
    },
  ],

  faqs: [
    {
      q: "How much do office relocation services cost in Mumbai?",
      a: "A local office move usually works out to about ₹1,500 to ₹3,000 per workstation. A 10-seat office typically costs ₹20,000 to ₹40,000 and a 25-seat office ₹45,000 to ₹75,000. The written quote after a survey is your final price.",
    },
    {
      q: "Can you shift our office over a weekend?",
      a: "Yes, that is how most of our office moves run. Packing begins Friday evening, the move happens on Saturday and desks are set up by Sunday, so staff start work on Monday at the new address.",
    },
    {
      q: "How early should we book an office move?",
      a: "Four weeks is ideal for 20 seats or more, as it leaves time for a survey, building permissions and IT planning. Smaller offices can usually be moved with a week's notice.",
    },
    {
      q: "Do you disconnect and set up computers?",
      a: "We unplug, pack, move and place every computer at its labelled desk. Network setup, server configuration and software checks should be done by your own IT team or vendor.",
    },
    {
      q: "Will our files stay confidential?",
      a: "Files are packed into sealed, numbered boxes and checked against a signed list at both ends. If you prefer, sensitive records can travel in a separate vehicle with one of your staff.",
    },
    {
      q: "Do you move shops and clinics too?",
      a: "Yes. We shift retail shops, clinics, salons and small professional offices across Mumbai, Navi Mumbai and Thane, usually in a single day or overnight to keep the shutter closed for as little time as possible.",
    },
    {
      q: "Can you handle the building permissions?",
      a: "We tell you exactly what each building needs, such as lift bookings, gate passes and work permits, and coordinate with the facility teams. The permission letters themselves usually have to come from your company. Ask for a [free office moving quote](/contact-us#quote) to start the plan.",
    },
  ],

  related: [
    "/packing-and-unpacking-services",
    "/warehouse-and-storage",
    "/tempo-service-in-mumbai",
    "/full-truck-load-transport",
  ],
  updated: "2026-11-30",
};
