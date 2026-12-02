import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-matunga (MEMORY.md §5.3B row B8). Short-format page
 * (~800 main words, client request 2026-12-01). Angle: moving elderly parents
 * (downsizing a long-held home, setting up their room first, medicines and
 * daily things kept aside), plus books and instruments common in Matunga homes.
 */
export const matunga: AreaPageContent = {
  slug: "/packers-and-movers-in-matunga",
  name: "Packers and Movers in Matunga",
  metaTitle: "Packers and Movers in Matunga & King's Circle | Sarika Care",
  description: `Packers and movers in Matunga, King's Circle and Five Gardens for elderly parents' homes, downsizing, books and instruments. Calm, well-planned moves. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Matunga · King's Circle",
  h1: "Packers and Movers in Matunga for Parents' and Family Homes",
  intro:
    "Many Matunga homes have been lived in by the same family for forty years or more. When parents move, to a smaller flat, to a child's home or closer to a hospital, the move is about more than boxes. Sarika Care plans it slowly and keeps the things they use every day close at hand.",
  primaryKeyword: "packers and movers in matunga",
  secondaryKeywords: [
    "packers and movers in matunga east",
    "packers and movers in matunga west",
    "movers and packers near king's circle",
    "shifting elderly parents home",
    "downsizing home shifting mumbai",
    "books packing and moving",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1714647211902-bb711d643a17", 1200),
    alt: "Movers carrying packed cartons into a family's new home",
  },
  glance: [
    { label: "Covers", value: "Matunga East and West, King's Circle, Five Gardens, Hindu Colony" },
    { label: "From our office", value: "≈ 28 km, 55 – 90 min" },
    { label: "Good for", value: "Parents' moves and downsizing" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves families in Matunga, King's Circle and Five Gardens, including elderly parents downsizing from a home they have lived in for decades. Their bedroom is set up first at the new home, medicines and daily things travel with them, and a 2 BHK move usually costs **₹9,000 to ₹15,000** within Mumbai.",
  place: {
    name: "Matunga",
    alternateNames: ["Matunga Road", "Matunga East", "Matunga West"],
    localities: ["King's Circle", "Five Gardens", "Hindu Colony", "Parsi Colony", "Don Bosco", "Matunga Market"],
    postalCodes: ["400019", "400016"],
    geo: { lat: 19.0274, lng: 72.8553 },
  },

  sections: [
    {
      id: "parents",
      title: "Moving Elderly Parents Without the Stress",
      toc: "Parents' moves",
      tone: "panel",
      body: [
        "For an older person, the hard part of a move is the change: the familiar room gone, things in boxes, strangers in the house all day. We keep that as short and calm as possible. Packing is spread over two days instead of one long one, a quiet room is left untouched until the end, and the same crew leader stays with the family from the first day to the last.",
      ],
      list: {
        style: "check",
        items: [
          "A small bag of medicines, glasses, hearing aid, phone charger and papers stays with your parents, never on the truck",
          "Their bedroom is the last room packed at the old home and the first one set up at the new one",
          "The bed is placed on the same side of the room and the cupboards are filled the same way where the space allows",
          "The puja shelf, the photographs and the reading chair go into marked cartons opened on the first evening",
          "A family member checks the list before the truck leaves, so nothing is thrown away by mistake",
        ],
      },
    },
    {
      id: "downsizing",
      title: "Downsizing a 3 BHK Into a Smaller Flat",
      toc: "Downsizing",
      body: [
        "A home of forty years holds more than a smaller flat can take. Measure the new rooms first, then decide what goes, what goes to family, and what is given away or sold. We can move items to two or three addresses on the same day, so a son's flat in Thane and the new home in Sion can both be reached in one move.",
      ],
      table: {
        caption: "Typical sorting for a 3 BHK moving into a 1 or 2 BHK",
        columns: ["Item", "Usual choice", "Why"],
        rows: [
          ["Large wooden wardrobes", "Keep one, give the others to family", "New rooms are smaller"],
          ["Dining table for eight", "Replace with a four-seater", "Space and easier cleaning"],
          ["Steel trunks and old utensils", "Sort and keep a few", "Mostly unused for years"],
          ["Books and papers", "Keep the favourites, donate the rest", "Shelves take wall space"],
          ["Bed and reading chair", "Always keep", "Familiar things help settle in"],
        ],
        note: "A guide from the moves we have done, not a rule. Every family decides for itself.",
      },
    },
    {
      id: "books-instruments",
      title: "Books, Records and Instruments",
      toc: "Books and instruments",
      body: [
        "Matunga is known for its music and its readers, and many homes have a wall of books, old records and an instrument or two. Books go flat in small cartons, so each one stays light enough to carry. Records stand upright. A veena, a tanpura or a harmonium is wrapped in a soft blanket and travels in the cabin space of the truck, not under other things.",
        "Homes nearby in [Dadar, where small moves are timed around the markets](/packers-and-movers-in-dadar), and [Mahim, where we move pets, plants and aquariums](/packers-and-movers-in-mahim), have their own pages.",
      ],
    },
  ],

  faqTitle: "Matunga Shifting Questions, Answered",
  faqs: [
    {
      q: "How do you make a move easier for elderly parents?",
      a: "We pack over two days instead of one, leave their bedroom for last and set it up first at the new home. Their medicines, glasses, phone and papers stay with them, not on the truck. The same crew leader stays with the family from the survey to the last carton.",
    },
    {
      q: "Can you move our things to two different homes on the same day?",
      a: "Yes. When parents downsize, some furniture often goes to a son's or daughter's home. Each carton is labelled with its address, and the truck makes two or three drops on the same day. The extra drop is shown as its own line on the written quote.",
    },
    {
      q: "How much does a 2 BHK move cost in Matunga?",
      a: "Within Mumbai, a 2 BHK usually costs ₹9,000 to ₹15,000, and ₹12,000 to ₹20,000 to Thane or Navi Mumbai. A large book collection or an extra drop adds to it. GST, tolls and optional transit insurance are shown as separate lines on the written quote.",
    },
    {
      q: "How do you pack a large collection of books?",
      a: "Books go flat in small, strong cartons, so each one stays light enough to lift. The cartons are numbered by shelf, so you can put the books back in the same order. Old or fragile books are wrapped in paper first and packed together in their own carton.",
    },
    {
      q: "Can you move a veena or a harmonium safely?",
      a: "Yes. The instrument is wrapped in a soft blanket, and in its own case if it has one. It travels upright or as the instrument maker advises, in a protected spot on the truck with nothing stacked on it, and it is the first thing handed over at the new home.",
    },
    {
      q: "Do old Matunga buildings have lifts for shifting?",
      a: "Many of the older buildings around Five Gardens and Hindu Colony have no lift or a very small one. Heavy furniture is then carried down the stairs on shoulder straps by two or three people, with the banisters and corners padded before the work starts.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Luxury home shifting in Prabhadevi, piece by piece",
      text: "Glass, marble, chandeliers and temple-day planning.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Weekend moves for professionals in Lower Parel",
      text: "Job transfers, GST invoices and mill-compound offices.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar packers who plan around 6 December and Shivaji Park rallies",
      text: "Loading hours, crowd days and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim movers for fish tanks, birds and potted plants",
      text: "Pets, potted plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Mumbai Central movers for interstate household shifting",
      text: "Truck, shared truck or rail to another state.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Grant Road and Tardeo movers for appliance-heavy homes",
      text: "ACs, fridges and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Girgaon packers for heavy safes and home shrines",
      text: "Wadi lanes, shuttle loading and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Two-address family moves from Marine Lines",
      text: "Colour-coded labels and two drops on one truck.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Insured art and antique moves from Churchgate",
      text: "Crates, photo inventories and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Fort and CSMT house shifting with night loading",
      text: "Cage lifts, night loading and transfer moves.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Shop-to-godown moves in Masjid Bunder",
      text: "Stock lists, handcarts and early starts.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Sandhurst Road packers with storage during rebuilding",
      text: "Redevelopment moves and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Packers and movers in Byculla for towers and old Mazgaon homes",
      text: "Move-in rules, pianos and old Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Choosing a moving month in Chinchpokli and Lalbaug",
      text: "The best and worst months to move.",
    },
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra study unit and bookshelf refitting",
      text: "Carpentry and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar unpacking for parents moving in",
      text: "Same-day unpacking.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Kalina and Vakola shifting from Santacruz",
      text: "Car and bike with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle declutter-first moves",
      text: "Budget moves.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Two-day 3 BHK moves in Andheri",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-kings-circle",
      anchor: "Kings Circle movers for sewing machines",
      text: "Home businesses.",
    },
    {
      slug: "/packers-and-movers-in-sion",
      anchor: "Urgent shifting help near Sion Hospital",
      text: "Urgent moves.",
    },
    {
      slug: "/packers-and-movers-in-gtb-nagar",
      anchor: "Punjabi Colony short-distance moves",
      text: "Short moves without a truck.",
    },
    {
      slug: "/packers-and-movers-in-kurla",
      anchor: "Kurla East shifting with numbered cartons",
      text: "Safe, checked moves.",
    },
    {
      slug: "/packers-and-movers-in-vidyavihar",
      anchor: "Vidyavihar movers for students and shared flats",
      text: "Shared flats and vacation storage.",
    },
    {
      slug: "/packers-and-movers-in-wadala",
      anchor: "Wadala Five Gardens lanes and Bhakti Park complexes from Matunga",
      text: "Adjacent east sector.",
    },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
