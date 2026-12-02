import { photo } from "../home";
import { site } from "../site";
import type { AreaPageContent } from "./types";

/**
 * /packers-and-movers-in-malad (MEMORY.md §5.3B row B17). Short-format page
 * (~700 main words). Angle: moving with children: timing around the school
 * year, kids' rooms packed last and set up first, a "first night" box.
 */
export const malad: AreaPageContent = {
  slug: "/packers-and-movers-in-malad",
  name: "Packers and Movers in Malad",
  metaTitle: "Packers and Movers in Malad, Moving With Kids | Sarika Care",
  description: `Packers and movers in Malad East and West for families with children: moves timed around school, kids' rooms set up first on the new day. Call ${site.phones[0].short}.`,
  eyebrow: "Western Mumbai · Malad East · Malad West",
  h1: "Packers and Movers in Malad for Families With Children",
  intro:
    "For a child, a move means a new room, maybe a new school and a house full of boxes. Sarika Care plans Malad moves so the children's things are packed last, unpacked first, and their room feels like theirs by bedtime on the first night.",
  primaryKeyword: "packers and movers in malad",
  secondaryKeywords: [
    "packers and movers in malad west",
    "packers and movers in malad east",
    "shifting house with kids mumbai",
    "house shifting in malad",
    "movers and packers malad",
  ],
  serviceType: "Household goods moving",
  image: {
    src: photo("1714647211902-bb711d643a17", 1200),
    alt: "Movers carrying packed cartons into a family's new flat",
  },
  glance: [
    { label: "Covers", value: "Malad East and West, Marve Road, Orlem, Kurar, Evershine Nagar" },
    { label: "From our office", value: "≈ 43 km, 75 – 115 min" },
    { label: "Kids' rooms", value: "Packed last, set up first" },
    { label: "Available", value: "24 hours, 7 days" },
  ],
  summary:
    "Sarika Care moves family homes in Malad around the school calendar, with the children's rooms packed last and set up first at the new home. The best time for a family move is usually the summer break or the Diwali holidays. A 2 BHK move within Mumbai usually costs **₹9,000 to ₹15,000**.",
  place: {
    name: "Malad",
    alternateNames: ["Malad West", "Malad East", "Malad Station"],
    localities: ["Orlem", "Marve Road", "Evershine Nagar", "Kurar Village", "Liberty Garden", "Malvani"],
    postalCodes: ["400064", "400095", "400097"],
    geo: { lat: 19.1872, lng: 72.8486 },
  },

  sections: [
    {
      id: "timing",
      title: "When to Move With School-Going Children",
      toc: "Timing",
      tone: "panel",
      body: [
        "If the children are changing school, the easiest time is the summer break in April and May, before the new year starts. If they stay in the same school, a long weekend or the Diwali break works well. Avoid exam weeks, when a house full of cartons is the last thing a child needs.",
      ],
      chart: {
        kind: "bars",
        title: "How easy it is to move a family with school children, by season",
        unit: "",
        bars: [
          { label: "April – May", value: 9, display: "Best", highlight: true },
          { label: "June – Sept", value: 4, display: "Hard" },
          { label: "Oct – Nov", value: 7, display: "Good" },
          { label: "Dec – March", value: 3, display: "Exams" },
        ],
        note: "Our own planning guide, not a survey. Summer slots fill early, so book three to four weeks ahead.",
      },
    },
    {
      id: "kids-rooms",
      title: "Packing the Children's Rooms",
      toc: "Kids' rooms",
      body: [
        "Let each child pack one box of their own favourite things and write their name on it. It travels in the car with you, not in the truck. We pack the rest of the room on the last morning, so beds, toys and school bags are in use until the end.",
        "At the new home, the children's beds are fitted and made first, the night lamp goes in, and their own box is opened before anything else. Keep the old routine for the first few days, with the same meal and bed times, and the new place starts to feel like home quickly.",
      ],
      list: {
        style: "check",
        items: [
          "School uniform, bag and books for the next day in a separate bag",
          "Medicines, water bottles and snacks in your car",
          "Toys with small parts in sealed bags, by set",
          "Cribs and bunk beds taken apart and refitted by our crew",
        ],
      },
    },
    {
      id: "nearby",
      title: "Malad East, West and Nearby Suburbs",
      toc: "Nearby",
      body: [
        "Malad West, from Orlem to Evershine Nagar, has many society towers with move-in rules. Malad East, around Kurar and Dindoshi, has newer complexes off the Western Express Highway. Neighbours can read about [Goregaon moves that get your home office running first](/packers-and-movers-in-goregaon) and [Kandivali packing material explained, carton by carton](/packers-and-movers-in-kandivali).",
      ],
    },
  ],

  faqTitle: "Malad Shifting Questions, Answered",
  faqs: [
    {
      q: "What is the best time to move with children in Malad?",
      a: "The summer break in April and May is best, especially if the children are changing school. A long weekend or the Diwali holidays also work. Avoid exam weeks. Summer is busy for movers too, so book three to four weeks ahead to get the date you want.",
    },
    {
      q: "Can you set up the children's room first?",
      a: "Yes. We pack the children's rooms last on moving morning and unpack them first at the new home. Beds are fitted and made, the night lamp goes in, and toys come out before the rest of the house, so the first night feels normal.",
    },
    {
      q: "Do you dismantle cribs and bunk beds?",
      a: "Yes. Our crew takes apart cribs, bunk beds and study tables, bags and labels the screws, and fits them back at the new home. Check the crib's fittings once yourself before the baby sleeps in it, as every model is a little different.",
    },
    {
      q: "How much do packers and movers in Malad charge?",
      a: "A 1 BHK move within Mumbai usually costs ₹6,000 to ₹10,000, a 2 BHK ₹9,000 to ₹15,000 and a 3 BHK ₹14,000 to ₹22,000. GST, building charges and optional insurance are separate lines on the written quote.",
    },
    {
      q: "Should the children be at home on moving day?",
      a: "Young children are safer at a relative's or a friend's home while cartons and heavy furniture are moving. Older children can help label their own boxes. Either way, keep doors to the stairs shut and the lift area clear while the crew works.",
    },
    {
      q: "Do you cover Malad West and Malad East?",
      a: "Yes, including Orlem, Marve Road, Evershine Nagar, Liberty Garden, Kurar Village and Malvani. We check society move-in hours and lift rules during the survey, so the moving day is booked within the timing the building allows.",
    },
  ],
  nearby: [
    { slug: "/packers-and-movers-in-goregaon", anchor: "Goregaon packers for monitors and desktop PCs", text: "Home offices and electronics." },
    { slug: "/packers-and-movers-in-kandivali", anchor: "Thakur Village shifting with the right cartons", text: "Packing material explained." },
    { slug: "/packers-and-movers-in-borivali", anchor: "Borivali house shifting to Bhayander and Vasai", text: "Moves past the city limits." },
    { slug: "/packers-and-movers-in-andheri", anchor: "Weekend moves for working parents in Andheri", text: "Video surveys and two-day plans." },
    { slug: "/packers-and-movers-in-vile-parle", anchor: "Vile Parle quotes that list every charge", text: "Budget moves." },
    { slug: "/packers-and-movers-in-santacruz", anchor: "Santacruz movers who carry the scooter too", text: "Vehicles with the home." },
    { slug: "/packers-and-movers-in-khar-road", anchor: "Khar movers who set up the kitchen on day one", text: "Same-day unpacking." },
    { slug: "/packers-and-movers-in-bandra", anchor: "Bandra moves with study units refitted", text: "Carpentry and hill lanes." },
    { slug: "/packers-and-movers-in-mahim", anchor: "Mahim moves with the family dog", text: "Pets, plants and fish." },
    { slug: "/packers-and-movers-in-sion", anchor: "Sion movers for a move within 24 hours", text: "Urgent moves." },
    { slug: "/packers-and-movers-in-kanjurmarg", anchor: "Kanjurmarg Karve Nagar and LBS Marg house shifting", text: "New towers and storage." },
    { slug: "/packers-and-movers-in-bhandup", anchor: "Bhandup Usha Nagar and Sonapur shifting", text: "Galas, slopes and towers." },
    { slug: "/packers-and-movers-in-nahur", anchor: "Nahur modular kitchen and crockery packing", text: "Quiet lobbies and kitchens." },
    { slug: "/packers-and-movers-in-mulund", anchor: "Mulund Check Naka and Mithagar family shifting", text: "Bungalows and Check Naka." },
    { slug: "/packers-and-movers-in-thane", anchor: "Thane West Kolshet and Pokhran Road family moves", text: "Townships and Wagle offices." },
    { slug: "/packers-and-movers-in-jogeshwari", anchor: "Jogeshwari Oshiwara towers and Meghwadi lanes from Malad", text: "Two stations south." },
  ],
  related: ["/home-shifting-services", "/packing-and-unpacking-services", "/tempo-service-in-mumbai"],
  updated: "2026-12-01",
};
