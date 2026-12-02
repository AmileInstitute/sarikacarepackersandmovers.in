import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-bandra (MEMORY.md §5.3B row B11, Neha #18). Short-format
 * page (~800 main words). Angle: dismantling and refitting (modular wardrobes,
 * storage beds, TV mounts, curtain rods), hill lanes around Pali Hill and
 * Bandstand, Mount Mary fair week.
 */
export const bandra: AreaPageContent = {
  slug: "/packers-and-movers-in-bandra",
  name: "Packers and Movers in Bandra",
  metaTitle: "Packers and Movers in Bandra, Dismantle & Refit | Sarika Care",
  description: `Packers and movers in Bandra West and East: modular wardrobes, storage beds and TV mounts taken apart and refitted, hill lanes handled. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Bandra West · Bandra East",
  h1: "Packers and Movers in Bandra, With Furniture Taken Apart and Put Back",
  intro:
    "Most Bandra flats are full of things that are screwed to a wall or built in pieces: modular wardrobes, hydraulic storage beds, TV mounts, curtain rods and study units. Sarika Care sends a carpenter with the crew, takes each piece apart with its screws bagged and labelled, and fits it back at the new home on the same day.",
  primaryKeyword: "packers and movers in bandra",
  secondaryKeywords: [
    "movers and packers in bandra west",
    "packers and movers in bandra east",
    "furniture dismantling and assembly mumbai",
    "wardrobe shifting bandra",
    "packers and movers pali hill",
    "house shifting in bandra",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1714647211902-bb711d643a17", 1200),
    alt: "Movers carrying packed cartons and furniture parts into a new flat",
  },
  glance: [
    { label: "Covers", value: "Bandra West and East, Pali Hill, Bandstand, Khar Danda edge" },
    { label: "From our office", value: "≈ 32 km, 60 – 100 min" },
    { label: "Carpenter", value: "Comes with the crew on request" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Bandra with a carpenter on the crew, so wardrobes, storage beds and wall-mounted TVs are taken apart and fitted back the same day. Hill lanes are planned with a smaller vehicle where a truck cannot turn. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Bandra",
    alternateNames: ["Bandra West", "Bandra East", "Bandra Station", "Vandre"],
    localities: ["Pali Hill", "Bandstand", "Hill Road", "Carter Road", "Mount Mary", "Kalanagar", "Bandra Reclamation"],
    postalCodes: ["400050", "400051"],
    geo: { lat: 19.0544, lng: 72.8406 },
  },

  sections: [
    {
      id: "dismantling",
      title: "What We Take Apart and Fit Back in Bandra Homes",
      toc: "Dismantling",
      tone: "panel",
      body: [
        "Built-in furniture does not go through a door in one piece, and forcing it breaks the hinges and swells the board. Our carpenter opens each piece in the right order, puts every screw, cam lock and bracket in a zip bag, and writes the piece name on the bag and on the panels. Doors and shelves are wrapped flat so the edges do not chip.",
      ],
      table: {
        caption: "Common Bandra fittings and how long they take",
        columns: ["Item", "Take apart", "Fit back", "Note"],
        rows: [
          ["Two- or three-door modular wardrobe", "45 – 75 min", "60 – 90 min", "Mirror doors packed in a frame"],
          ["Hydraulic storage bed", "30 – 45 min", "40 – 60 min", "Gas struts are taped and boxed"],
          ["Wall-mounted TV with bracket", "15 – 20 min", "20 – 30 min", "Holes filled at the old flat on request"],
          ["Curtain rods and blinds", "5 – 10 min each", "10 – 15 min each", "New wall plugs carried by us"],
          ["Study unit or bookshelf", "20 – 40 min", "30 – 50 min", "Shelves numbered top to bottom"],
        ],
        note: "Our crews' usual times. Very old or glued furniture may take longer, and some cheap board may not survive a second fitting.",
      },
      after: [
        "If a wardrobe was built in by a carpenter to fit one wall, it may not fit the new room. We tell you during the survey which pieces can move and which are better left or sold.",
      ],
    },
    {
      id: "hill-lanes",
      title: "Pali Hill, Bandstand and the Narrow Lanes",
      toc: "Hill lanes",
      body: [
        "Bandra West is not flat. The lanes up Pali Hill and around Mount Mary are steep and narrow, with tight turns and cars parked on both sides. A large truck often cannot reach the gate. In those lanes we park the truck on a wider road, such as Hill Road or Carter Road, and shuttle the goods in a tempo, so nothing is dragged up or down a slope by hand.",
        "In older Bandra houses and cottages there is often no lift and a wooden stair, so heavy pieces go down on straps. Bandra East, around Kalanagar and the Reclamation, has wider roads and towers with service lifts, which makes loading quicker.",
      ],
    },
    {
      id: "dates",
      title: "Dates to Avoid and Moves Nearby",
      toc: "Dates",
      body: [
        "The Mount Mary fair in September brings big crowds to the Basilica lanes for about a week, and Bandstand and Carter Road are packed on weekend evenings. We plan around both. Next door, our page on [Mahim moves for homes with pets and balcony gardens](/packers-and-movers-in-mahim) covers the other side of the causeway, and [Khar Road shifting with same-day unpacking](/packers-and-movers-in-khar-road) covers the next station north. For wider planning, see our [home shifting services across Mumbai](/home-shifting-services).",
      ],
    },
  ],

  faqTitle: "Bandra Shifting Questions, Answered",
  faqs: [
    {
      q: "Do your packers in Bandra dismantle modular wardrobes?",
      a: "Yes. A carpenter comes with the crew, takes the wardrobe apart panel by panel, and bags and labels every screw and fitting. Mirror doors are packed in a wooden frame. At the new flat, the same carpenter fits it back on the same day, so you can hang clothes that night.",
    },
    {
      q: "Is carpentry included in the moving price?",
      a: "Simple jobs, like opening a bed or a table, are part of the quote. Full wardrobe and TV refitting is shown as a separate line, usually ₹1,500 to ₹4,000 for a 2 BHK, depending on the number of pieces. You see the figure on the written quote before you book.",
    },
    {
      q: "Can a truck reach houses on Pali Hill?",
      a: "Often not to the gate. In the steep, narrow lanes we park the truck on a wider road nearby and shuttle the goods in a tempo. This adds a small charge but keeps furniture safe on the slope. We check the lane during the survey and tell you before the move.",
    },
    {
      q: "How much do packers and movers in Bandra charge?",
      a: "A 1 BHK move within Mumbai usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. Carpentry, a tempo shuttle in hill lanes, GST and building charges are shown separately on the written quote.",
    },
    {
      q: "Will you fill the holes after removing a TV mount?",
      a: "Yes, on request. Many landlords in Bandra ask for the walls to be returned clean. After taking down the TV bracket and curtain rods, our carpenter fills the holes with wall putty. Painting over the patch is not included, but we can suggest a local painter.",
    },
    {
      q: "When is the worst time to move in Bandra West?",
      a: "Mount Mary fair week in September, when the Basilica lanes are crowded for about a week, and weekend evenings near Bandstand and Carter Road. Weekday mornings are the easiest. We check your date against these before confirming it, and suggest another slot if needed.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-khar-road",
      anchor: "Khar Road movers who unpack and set up the kitchen first",
      text: "Unpacking, kitchen set-up and carton pick-up.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Santacruz home shifting with your car and scooter on the same day",
      text: "Cars and bikes moved with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Low-cost house shifting in Vile Parle",
      text: "Simple ways to bring the price down.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Video-survey quotes from Andheri movers",
      text: "Video surveys and two-day moves.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Mahim Causeway shifting for homes with aquariums",
      text: "Pets, plants and fish tanks.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Matunga movers for a parents' downsizing move",
      text: "Parents' moves and book collections.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar shifting timed before the market rush",
      text: "Loading hours and 1 RK tempo moves.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Chandelier and marble-top packing in Prabhadevi",
      text: "Glass, marble and sea-facing towers.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Company-paid relocation from Lower Parel with a GST bill",
      text: "Job transfers and itemised invoices.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Mumbai Central packers for a move to another state",
      text: "Truck, shared truck or rail.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Fridge and washing machine shifting near Grant Road",
      text: "Appliances and Tardeo tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Charni Road movers for heavy safes and wadi lanes",
      text: "Shuttle loading and safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Splitting one home into two from Marine Lines",
      text: "Colour labels and two drops.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Crated antique moves around Churchgate",
      text: "Art crates and photo inventories.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Night loading for Fort buildings near CSMT",
      text: "Heritage buildings and cage lifts.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Shop and godown stock moves from Masjid Bunder",
      text: "Stock lists and handcart relays.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Transit-flat moves with storage near Sandhurst Road",
      text: "Redevelopment and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Byculla chawl-to-tower move-ins",
      text: "Society rules and heavy furniture.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Ganeshotsav-season moving advice for Chinchpokli",
      text: "The best months to move.",
    },
    {
      slug: "/packers-and-movers-in-goregaon",
      anchor: "Goregaon packers who set up screens first",
      text: "Home offices and electronics.",
    },
    {
      slug: "/packers-and-movers-in-kurla",
      anchor: "Avoiding fake movers in Kurla",
      text: "Safe, checked moves.",
    },
    {
      slug: "/packers-and-movers-in-sion",
      anchor: "Short-notice house shifting in Sion",
      text: "Urgent moves.",
    },
    {
      slug: "/packers-and-movers-in-jogeshwari",
      anchor: "Jogeshwari S.V. Road showrooms and Meghwadi moves from Bandra",
      text: "Up Western Express.",
    },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/tempo-service-in-mumbai"],
  updated: "2026-12-01",
};
