import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-currey-road (MEMORY.md §5.3B row B20). Short-format
 * page (~700 main words). Angle: "will it fit?": measuring sofas, beds and
 * wardrobes against lift cars, doors and corridors in the new mill-land
 * towers around Currey Road and Lalbaug; what to do when it does not.
 */
export const curreyRoad: AreaPageContent = {
  slug: "/packers-and-movers-in-currey-road",
  name: "Packers and Movers in Currey Road",
  metaTitle: "Packers and Movers in Currey Road, Will It Fit? | Sarika Care",
  description: `Packers and movers in Currey Road who measure your sofa, bed and wardrobe against the new tower's lift and doors before moving day. Call ${site.phones[0].short}.`,
  eyebrow: "Central Mumbai · Currey Road · Lalbaug edge",
  h1: "Packers and Movers in Currey Road Who Measure Before They Move",
  intro:
    "The tall towers that replaced the old mills around Currey Road have fast lifts, but not always big ones. A three-seater sofa or a king-size bed that came out of a chawl with no trouble can get stuck at a lift door forty floors up. Sarika Care measures the big pieces against the new building during the survey, so there are no surprises on the day.",
  primaryKeyword: "packers and movers in currey road",
  secondaryKeywords: [
    "packers and movers currey road",
    "movers and packers lalbaug parel",
    "sofa does not fit in lift",
    "house shifting in currey road",
    "high rise shifting mumbai",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1714647211902-bb711d643a17", 1200),
    alt: "Movers carrying a wrapped sofa into a high-rise flat",
  },
  glance: [
    { label: "Covers", value: "Currey Road, Lalbaug edge, Parel Village side, mill-land towers" },
    { label: "From our office", value: "≈ 30 km, 55 – 90 min" },
    { label: "Survey", value: "Lift and doors measured" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care measures the largest furniture against the lift, doors and corridor of your new Currey Road tower before moving day. Pieces that will not fit are taken apart, carried by stairs for a few floors, or left behind by choice. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Currey Road",
    alternateNames: ["Currey Rd", "Curry Road", "Currey Road Station"],
    localities: ["Lalbaug edge", "Parel Village side", "Sitaram Mill Compound", "NM Joshi Marg", "Bharat Mata"],
    postalCodes: ["400012", "400013"],
    geo: { lat: 18.9944, lng: 72.8336 },
  },

  sections: [
    {
      id: "measure",
      title: "What We Measure, and Why",
      toc: "Measuring",
      tone: "panel",
      body: [
        "A piece fits only if it fits every point on the way: the building gate, the lift car, the lift door, the corridor turn and the flat door. The lift door is usually the tightest. Diagonal depth matters too, because a sofa is often tilted on its end to go in. Ceiling height in the lift counts for tall almirahs.",
      ],
      table: {
        caption: "Typical sizes we check (in feet)",
        columns: ["Point", "Common size", "What gets stuck"],
        rows: [
          ["Passenger lift door", "2.6 – 3 wide", "Three-seater sofas, king beds"],
          ["Service lift door", "3.5 – 4 wide", "Rarely a problem"],
          ["Lift car depth", "4.5 – 6", "Long wardrobes, dining tables"],
          ["Flat main door", "3 – 3.5 wide", "L-shaped sofas"],
          ["Corridor turn", "4 – 5", "Tall almirahs"],
        ],
        note: "Rough ranges from towers we have worked in. Every building is different, which is why we measure yours.",
      },
    },
    {
      id: "no-fit",
      title: "When a Piece Will Not Fit",
      toc: "If it won't fit",
      body: [
        "Most pieces can be made to fit. Sofa legs and backs come off, beds and wardrobes open into panels, and tables lose their tops. If the lift is still too small, the crew can carry the piece up a few floors by stairs, or down to a floor with a bigger lift. Many towers do not allow ropes or pulleys outside the building, so we do not plan on hoisting.",
        "For a very large old piece, sometimes the honest advice is to sell it and buy one that suits the new flat. We tell you during the survey, not on the day.",
      ],
    },
    {
      id: "nearby",
      title: "Currey Road, Lalbaug and Nearby",
      toc: "Nearby",
      body: [
        "Old chawls and new towers stand side by side here, and the Lalbaug lanes fill up during Ganeshotsav. Neighbours can read about [Chinchpokli shifting planned around the festival months](/packers-and-movers-in-chinchpokli) and [Lower Parel relocations billed to the employer](/packers-and-movers-in-lower-parel).",
      ],
    },
  ],

  faqTitle: "Currey Road Shifting Questions, Answered",
  faqs: [
    {
      q: "What if my sofa does not fit in the lift?",
      a: "We take off the legs and back cushions first, which solves most cases. If it still will not fit, the crew carries it a few floors by stairs, or uses a service lift if the building has one. We measure during the survey, so you know before the moving day.",
    },
    {
      q: "Do you measure the new building before the move?",
      a: "Yes. During the survey we note the size of your largest pieces and check them against the new building's lift door, lift depth, corridor and flat door. If you have the new building's lift size from the society, share it with us to save a visit.",
    },
    {
      q: "Can furniture be lifted with ropes outside a tower?",
      a: "Many high-rise societies around Currey Road do not allow rope hoisting from outside, for safety. We plan on dismantling, stairs or a service lift instead. In low buildings where the society allows it, hoisting to a balcony is possible and priced separately.",
    },
    {
      q: "How much do packers and movers in Currey Road charge?",
      a: "Within Mumbai, a 1 BHK move usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. Extra stair carrying, dismantling, GST and building charges are separate lines on the written quote.",
    },
    {
      q: "Is moving into a 40-floor tower slower?",
      a: "Slightly, because each lift trip takes longer and many towers give movers only the service lift in fixed hours. We bring an extra loader for high floors, so the move still finishes within the society's slot. Book the lift early for the timing you want.",
    },
    {
      q: "Do you move from chawls in Lalbaug to new towers?",
      a: "Yes, often. Chawl rooms have narrow wooden stairs, so heavy pieces go down by hand on straps, and then up by lift in the new tower. We check both ends in the survey, so the crew size and timing suit the stairs on one side and the lift rules on the other.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-chinchpokli", anchor: "Chinchpokli moves outside Ganpati week", text: "Festival and monsoon planning." },
    { slug: "/packers-and-movers-in-byculla", anchor: "Byculla tower move-ins with the society's rules", text: "Society rules and pianos." },
    { slug: "/packers-and-movers-in-lower-parel", anchor: "Lower Parel weekend relocations", text: "Job transfers and offices." },
    { slug: "/packers-and-movers-in-prabhadevi", anchor: "Prabhadevi packing for glass dining tables", text: "Glass, marble and chandeliers." },
    { slug: "/packers-and-movers-in-dadar", anchor: "Dadar East and West morning moves", text: "Timing and small moves." },
    { slug: "/packers-and-movers-in-cotton-green", anchor: "Cotton Green quarters vacated on a fixed date", text: "Staff and port quarters." },
    { slug: "/packers-and-movers-in-sion", anchor: "Sion packers for next-day moves", text: "Urgent moves." },
    { slug: "/packers-and-movers-in-kings-circle", anchor: "Kings Circle moves with sewing machines and tuition desks", text: "Home businesses." },
    { slug: "/packers-and-movers-in-matunga", anchor: "Matunga flats packed for parents", text: "Parents' moves." },
    { slug: "/packers-and-movers-in-sandhurst-road", anchor: "Sandhurst Road redevelopment storage", text: "Transit flats and storage." },
    { slug: "/packers-and-movers-in-vidyavihar", anchor: "Neelkanth Kingdom and Kirol Road shifting", text: "Townships and shared flats." },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/warehouse-and-storage"],
  updated: "2026-12-01",
};
