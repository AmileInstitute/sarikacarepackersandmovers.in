import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-khar-road (MEMORY.md §5.3B row B12). Short-format page
 * (~800 main words). Angle: unpacking and same-day set-up at the new home
 * (kitchen first, beds by night, room-by-room order, empty cartons taken away),
 * plus Khar West redevelopment towers with move-in rules.
 */
export const kharRoad: AreaPageContent = {
  slug: "/packers-and-movers-in-khar-road",
  name: "Packers and Movers in Khar Road",
  metaTitle: "Packers and Movers in Khar, Unpack & Set Up | Sarika Care",
  description: `Packers and movers in Khar West and East who also unpack: kitchen working and beds made on move-in day, empty cartons taken away. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Khar West · Khar East",
  h1: "Packers and Movers in Khar Road Who Unpack and Set Up the Same Day",
  intro:
    "The move is not over when the truck is empty. Sixty cartons in a new Khar flat can take a family two weeks to clear. Sarika Care can unpack for you on move-in day: kitchen first, beds made by night, clothes on hangers, and every empty carton and roll of wrap taken away with the crew.",
  primaryKeyword: "packers and movers in khar",
  secondaryKeywords: [
    "packers and movers in khar road",
    "movers and packers in khar west",
    "packers and movers in khar east",
    "unpacking service mumbai",
    "house shifting in khar",
    "packers and movers with unpacking",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1617909517054-64d4958be1c9", 1200),
    alt: "Labelled cartons stacked room by room, ready to be unpacked in a new home",
  },
  glance: [
    { label: "Covers", value: "Khar West and East, Khar Danda, Linking Road side" },
    { label: "From our office", value: "≈ 33 km, 60 – 100 min" },
    { label: "Unpacking", value: "Same day, by the packing crew" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves homes in Khar and, if you ask, unpacks them the same day. The crew sets up the kitchen first, makes the beds and fills the wardrobes, then takes away every empty carton. Unpacking a 2 BHK usually adds **₹2,000 to ₹4,500** to the moving charge.",
  place: {
    name: "Khar Road",
    alternateNames: ["Khar", "Khar West", "Khar East", "Khar Road Station"],
    localities: ["Khar Danda", "Linking Road", "14th Road", "Pali Village edge", "Khar East Golibar"],
    postalCodes: ["400052"],
    geo: { lat: 19.0697, lng: 72.8400 },
  },

  sections: [
    {
      id: "unpacking-order",
      title: "The Order We Unpack In",
      toc: "Unpacking order",
      tone: "panel",
      body: [
        "Every carton we pack in the old home is marked with a room and a number, and the same crew unpacks it. That way, the person who wrapped your glasses is the one who opens them. We work in the order a family needs things, not the order the cartons came off the truck.",
      ],
      steps: [
        {
          title: "Kitchen and water",
          text: "Gas stove connected by your gas agency, utensils on shelves, fridge placed and left to settle before it is switched on.",
          time: "First 1 – 2 hours",
        },
        {
          title: "Beds and bathrooms",
          text: "Beds fitted and made with the bedding you packed separately, towels and toiletries out.",
          time: "Next hour",
        },
        {
          title: "Wardrobes and clothes",
          text: "Hanging clothes go straight from wardrobe cartons onto rails; folded clothes into the shelves you point out.",
          time: "1 – 2 hours",
        },
        {
          title: "Living room and books",
          text: "Sofa, TV, crockery unit and bookshelves set up; decor and frames placed where you want them.",
          time: "1 – 2 hours",
        },
        {
          title: "Clean-up",
          text: "Empty cartons, paper and bubble wrap collected and taken away, so the flat is clear by evening.",
          time: "Last 30 minutes",
        },
      ],
      after: [
        "Things you would rather sort yourself, like papers, jewellery and the puja shelf, we leave packed and stacked in the room they belong to. See our [packing and unpacking services](/packing-and-unpacking-services) for what each option covers.",
      ],
    },
    {
      id: "towers",
      title: "New Towers in Khar West",
      toc: "Towers",
      body: [
        "Many old Khar bungalows and small buildings have been rebuilt as towers in the last ten years. Most of them have a service lift, fixed move-in hours and a refundable deposit, and some ask for the mover's details a few days ahead. We send the crew list and vehicle number to the society office, book the lift, and cover its walls with sheets so the deposit comes back.",
        "Khar East, around Golibar, has smaller lanes and older buildings, where we use a tempo and carry by hand for the last stretch.",
      ],
    },
    {
      id: "nearby",
      title: "Moving Within Khar or to the Next Suburb",
      toc: "Nearby",
      body: [
        "Short moves, from one Khar lane to another or up to Santacruz, usually finish by early afternoon, leaving the rest of the day for unpacking. For homes just south, see our page on [Bandra packers who dismantle and refit wardrobes](/packers-and-movers-in-bandra); for the next station north, see [Santacruz movers who shift your car or bike with the household](/packers-and-movers-in-santacruz).",
      ],
    },
  ],

  faqTitle: "Khar Shifting Questions, Answered",
  faqs: [
    {
      q: "Do packers and movers in Khar unpack at the new home?",
      a: "Yes, if you ask for it on the quote. The same crew that packed your home unpacks it, starting with the kitchen, then beds, bathrooms and wardrobes. Empty cartons and wrapping are taken away the same day. You can also choose to unpack only the kitchen and beds.",
    },
    {
      q: "How much does unpacking cost?",
      a: "For a 2 BHK, full unpacking usually adds ₹2,000 to ₹4,500, depending on how many cartons there are. Unpacking only the kitchen and beds costs less. The figure is shown as its own line on the written quote, next to the packing and transport charges.",
    },
    {
      q: "Can you finish the move and unpacking in one day?",
      a: "For a 1 BHK or a small 2 BHK moving within the western suburbs, usually yes: packing the day before, then loading, transport and unpacking on the move day. A large 3 BHK may need a second half-day for books, decor and the loft.",
    },
    {
      q: "Do you take away the empty cartons?",
      a: "Yes. When we unpack, the crew collects every empty carton, roll of bubble wrap and sheet of paper and takes them with them. If you unpack yourself, we can come back within a week to pick up the empty cartons for a small charge.",
    },
    {
      q: "Who connects the gas stove after the move?",
      a: "We place the stove and the cylinder, but the gas pipe and regulator should be connected or checked by your gas agency. For piped gas, call your gas company to reconnect. We set up everything else in the kitchen while you wait for them.",
    },
    {
      q: "Do Khar societies need anything from the movers?",
      a: "Many new towers in Khar West ask for the crew's names, ID copies and the vehicle number a few days ahead, and take a refundable lift deposit. We send these to the society office, book the service lift and protect its walls on the day.",
    },
  ],
  nearby: [
    {
      slug: "/packers-and-movers-in-bandra",
      anchor: "Bandra packers with a carpenter for modular wardrobes",
      text: "Dismantling, refitting and hill lanes.",
    },
    {
      slug: "/packers-and-movers-in-santacruz",
      anchor: "Car and bike transport with a Santacruz house move",
      text: "Vehicles moved with the household.",
    },
    {
      slug: "/packers-and-movers-in-vile-parle",
      anchor: "Vile Parle movers for a move on a tight budget",
      text: "How to cut the moving bill.",
    },
    {
      slug: "/packers-and-movers-in-andheri",
      anchor: "Two-day pack-and-move plans in Andheri",
      text: "Video surveys and weekday plans.",
    },
    {
      slug: "/packers-and-movers-in-mahim",
      anchor: "Shifting a dog or cat from Mahim",
      text: "Pets, plants and aquariums.",
    },
    {
      slug: "/packers-and-movers-in-matunga",
      anchor: "Packing books and instruments in Matunga",
      text: "Parents' moves and downsizing.",
    },
    {
      slug: "/packers-and-movers-in-dadar",
      anchor: "Dadar movers who plan around crowd days",
      text: "Early loading and small moves.",
    },
    {
      slug: "/packers-and-movers-in-prabhadevi",
      anchor: "Designer sofa and glass-top moves in Prabhadevi",
      text: "Delicate pieces in sea-facing towers.",
    },
    {
      slug: "/packers-and-movers-in-lower-parel",
      anchor: "Weekend office moves in Lower Parel's mill compounds",
      text: "Offices and job transfers.",
    },
    {
      slug: "/packers-and-movers-in-mumbai-central",
      anchor: "Long-haul household packing from Mumbai Central",
      text: "Moves to other states.",
    },
    {
      slug: "/packers-and-movers-in-grant-road",
      anchor: "Grant Road packers for TV and AC prep",
      text: "Appliances and tower lifts.",
    },
    {
      slug: "/packers-and-movers-in-charni-road",
      anchor: "Girgaon home shifting from Charni Road",
      text: "Wadi lanes and heavy safes.",
    },
    {
      slug: "/packers-and-movers-in-marine-lines",
      anchor: "Marine Lines moves for joint families going separate ways",
      text: "Two or three addresses, one truck.",
    },
    {
      slug: "/packers-and-movers-in-churchgate",
      anchor: "Churchgate movers for insured art and antiques",
      text: "Crating and insurance.",
    },
    {
      slug: "/packers-and-movers-in-csmt",
      anchor: "Ballard Estate office moves near CSMT",
      text: "Fort offices and old buildings.",
    },
    {
      slug: "/packers-and-movers-in-masjid-bunder",
      anchor: "Early-morning stock shifting in Masjid Bunder",
      text: "Market lanes and godowns.",
    },
    {
      slug: "/packers-and-movers-in-sandhurst-road",
      anchor: "Dongri building redevelopment moves",
      text: "Transit flats and storage.",
    },
    {
      slug: "/packers-and-movers-in-byculla",
      anchor: "Moving elderly parents within Byculla",
      text: "Move-in rules and Mazgaon homes.",
    },
    {
      slug: "/packers-and-movers-in-chinchpokli",
      anchor: "Chinchpokli monsoon-season shifting tips",
      text: "Month-by-month moving calendar.",
    },
    {
      slug: "/packers-and-movers-in-goregaon",
      anchor: "Oberoi and Film City side shifting in Goregaon",
      text: "Home offices and electronics.",
    },
    {
      slug: "/packers-and-movers-in-malad",
      anchor: "Children's room set-up on Malad moves",
      text: "Moving with children.",
    },
  ],
  related: ["/packing-and-unpacking-services", "/home-shifting-services", "/office-relocation-services"],
  updated: "2026-12-01",
};
