/**
 * Legal pages: privacy policy, terms, cancellation & refund, disclaimer.
 *
 * TODO(before launch): the numbers in `policy` below are sensible defaults,
 * not Sarika Care's confirmed terms. Confirm each one with Sarika Care (and
 * ideally a lawyer) before the site goes live. Change them here only; every
 * page reads from this object.
 */
import { site } from "./site";

export const policy = {
  quoteValidityDays: 15,
  claimNoticeHours: 48,
  rescheduleNoticeHours: 48,
  fullRefundHours: 72,
  partialDeductionPercent: 25,
  refundWorkingDays: 7,
  storageNoticeDays: 7,
  enquiryRetentionMonths: 12,
};

export const lastUpdated = { iso: "2026-11-29", label: "29 November 2026" };

export type Block = string | { list: string[] } | { p: string; link: { label: string; href: string }; after?: string };
export type LegalSection = { id: string; title: string; body: Block[] };
export type LegalDoc = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  sections: LegalSection[];
};

const [p1, p2] = site.phones;
const phones = `${p1.short} or ${p2.short}`;

/** Closing section shared by every legal page. */
const contactSection = (title = "How to reach us"): LegalSection => ({
  id: "contact",
  title,
  body: [
    `${site.legalName}`,
    {
      list: [`Office: ${site.address.full}`, `Phone: ${p1.display} (office telephone and WhatsApp)`, `Phone: ${p2.display}`],
    },
  ],
});

/* ───────────────────────── Privacy policy ───────────────────────── */

const privacy: LegalDoc = {
  slug: "/privacy-policy",
  title: "Privacy Policy",
  metaTitle: "Privacy Policy",
  description: `How ${site.legalName} collects, uses and protects your personal data under the Digital Personal Data Protection Act, 2023.`,
  intro:
    "What personal data we collect when you ask for a quote or book a move, why we need it, who sees it, and the choices you have.",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `This website is run by ${site.legalName} (“Sarika Care”, “we”, “us”), a packing and moving business with its office at ${site.address.full}. You can reach us on ${phones}.`,
        "This policy covers personal data we collect through sarikacarepackersandmovers.in, over the phone, on WhatsApp and while carrying out a move. We handle that data in line with the Digital Personal Data Protection Act, 2023 and the rules made under it.",
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: [
        "We ask only for what we need to quote and carry out your move:",
        {
          list: [
            "Contact details: your name and mobile number.",
            "Move details: pickup and delivery addresses, floor and lift details, your moving date, and the item list, photos or video you share.",
            "Booking documents: an ID proof where a transporter or check post needs one, and the RC and insurance copy when we move a car or bike.",
            "Payment records: the amount, date and mode of each payment. We never ask for card PINs, OTPs or banking passwords.",
            "Messages and notes from calls about your move.",
          ],
        },
      ],
    },
    {
      id: "how-we-collect",
      title: "How we collect it",
      body: [
        {
          list: [
            "The quote form on this website. It does not send your details to our server. When you press the button, it opens WhatsApp with your details typed into a message, and nothing reaches us until you send that message yourself.",
            "Calls and WhatsApp messages to our numbers.",
            "Our crew, at your home or office, while preparing the item list and paperwork.",
          ],
        },
      ],
    },
    {
      id: "how-we-use",
      title: "Why we use it",
      body: [
        {
          list: [
            "To prepare your quote and schedule your move.",
            "To arrange the crew, vehicle and any building or society permissions.",
            "To prepare the lorry receipt, item list and invoice.",
            "To arrange transit insurance, if you ask for it, and to handle any claim.",
            "To keep you updated while your goods are on the road.",
            "To answer complaints and meet our tax, accounting and legal duties.",
          ],
        },
        "We don't sell your data, and we don't send you promotional messages unless you have agreed to receive them.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: [
        "Only the people who need it to complete your move:",
        {
          list: [
            "Our crew and drivers, who need your addresses and phone number on moving day.",
            "A transport partner, where a move uses one (for example a car carrier or a shared part-load truck), limited to the details needed to deliver your goods.",
            "An insurance company, if you choose transit insurance or make a claim.",
            "Government authorities, police or courts, when the law requires it.",
          ],
        },
        "Calls and WhatsApp messages you send us are carried by your telecom provider and by WhatsApp (Meta), under their own privacy policies.",
      ],
    },
    {
      id: "website",
      title: "This website, cookies and outside services",
      body: [
        "This website does not set advertising or tracking cookies of its own and does not run an analytics tool at present. A few parts load content from other services:",
        {
          list: [
            "Google Maps, on pages that show our office location. Google may set its own cookies when the map loads.",
            "Photos served from Unsplash's image servers.",
            "Links to WhatsApp, which open WhatsApp's own app or website.",
          ],
        },
        "Our hosting provider keeps standard server logs, such as IP address, browser type and pages requested, to keep the site secure and running. If we add analytics or advertising tools later, we will update this policy first.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        {
          list: [
            `Enquiries that don't turn into a booking: up to ${policy.enquiryRetentionMonths} months, then deleted.`,
            "Booking records, invoices and lorry receipts: as long as GST and accounting laws require.",
            "Copies of ID and vehicle documents: deleted once the move and any claim are closed.",
          ],
        },
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      body: [
        "Access is limited to the people handling your move. Paper documents stay at our office, and digital copies are kept on password-protected phones and accounts.",
        "No system is perfectly secure. If a breach affects your data, we will inform you and the Data Protection Board of India as the law requires.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "Under the Digital Personal Data Protection Act, 2023, you can:",
        {
          list: [
            "Ask for a summary of the personal data we hold about you and who we have shared it with.",
            "Ask us to correct, complete or update it.",
            "Ask us to erase it, unless we must keep it by law (for example, invoices).",
            "Withdraw your consent at any time. This doesn't affect anything done before you withdrew it, but we may not be able to complete a move without the details it needs.",
            "Nominate someone to use these rights for you in case of death or incapacity.",
            "Raise a grievance with us, and then with the Data Protection Board of India if you are not satisfied.",
          ],
        },
        `To use any of these rights, call or WhatsApp us on ${phones}, or write to us at our office. We will confirm it's you before acting on the request.`,
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "Bookings must be made by an adult. We don't knowingly collect personal data from children, apart from what a parent shares with us for a family move.",
      ],
    },
    contactSection("Grievance contact"),
    {
      id: "changes",
      title: "Changes to this policy",
      body: ["If we change this policy, we will post the new version on this page and update the date at the top."],
    },
  ],
};

/* ───────────────────────── Terms ───────────────────────── */

const terms: LegalDoc = {
  slug: "/terms-and-conditions",
  title: "Terms and Conditions",
  metaTitle: "Terms and Conditions",
  description: `Booking terms for ${site.legalName}: quotes, payment, what we carry, insurance, liability and claims.`,
  intro:
    "The terms that apply when you book a move with us: how quotes work, what we ask of you, what we can't carry, and what happens if something goes wrong.",
  sections: [
    {
      id: "about",
      title: "About these terms",
      body: [
        `These terms apply when you book a packing, moving, transport or storage service with ${site.legalName}, ${site.address.short}. By confirming a booking, you agree to them along with anything written on your quote.`,
        "If your written quote says something different from these terms, the quote applies.",
      ],
    },
    {
      id: "quotes",
      title: "Quotes",
      body: [
        {
          list: [
            "Every quote is based on the items, addresses, floors, lift access and date you give us.",
            "If more items turn up on moving day, or access is harder than described (no working lift, a long carry, a restricted gate), we will tell you the extra cost before doing the extra work.",
            `Quotes are valid for ${policy.quoteValidityDays} days unless the quote says otherwise.`,
            "GST, tolls, society charges, parking or entry fees and transit insurance are extra unless the quote includes them.",
          ],
        },
      ],
    },
    {
      id: "booking-payment",
      title: "Booking and payment",
      body: [
        "A booking is confirmed once you accept the quote and we confirm the date. The advance, the balance and when each is due are written on your quote.",
        "Please pay only to the account details on your quote or invoice, and keep the receipt for every payment.",
      ],
    },
    {
      id: "your-part",
      title: "What we ask of you",
      body: [
        {
          list: [
            "Give us an accurate item list, and tell us about anything heavy, fragile or high-value.",
            "Arrange building or society permission, the goods lift and space for the truck at both addresses.",
            "Be present, or send someone you trust, at pickup and delivery to check the item list and sign it.",
            "Keep cash, jewellery, documents, medicines and other valuables with you.",
            "Empty, defrost and dry the fridge, and drain the washing machine, the day before.",
            "Have your own technician disconnect and reconnect the AC, geyser, gas and inverter.",
          ],
        },
      ],
    },
    {
      id: "not-carried",
      title: "Items we don't carry",
      body: [
        "For everyone's safety, and because the law requires it, we don't load:",
        {
          list: [
            "Filled gas cylinders, petrol, diesel, kerosene, firecrackers, acids, paints or other flammable and corrosive items.",
            "Anything illegal, or anything that needs a licence you don't hold.",
            "Perishable food and live animals. Pets travel with you.",
            "Cash, jewellery, bullion and important documents.",
          ],
        },
        "If we find such items while packing, we may leave them out. Plants can travel, but at your own risk.",
      ],
    },
    {
      id: "packing",
      title: "Packing and handling",
      body: [
        {
          list: [
            "Our crew packs with material suited to each item. If you pack cartons yourself, we are responsible for moving the carton safely, not for how its contents were packed.",
            "Dismantling and refitting standard beds and wardrobes is included when you mention it at booking. Electrical, plumbing and gas work is not.",
            "Old, loose or already damaged furniture may not survive being taken apart. We will point this out before we start.",
            "If a large item can't pass through doors, stairs or a lift, hoisting it through a window or balcony is done only with your written consent and at your risk.",
          ],
        },
      ],
    },
    {
      id: "delivery",
      title: "Transit and delivery",
      body: [
        "Transit times we give are estimates. Traffic, heavy-vehicle no-entry hours, weather, road closures, festivals, strikes and checks at state borders can cause delays. We will keep you posted, but we are not liable for losses caused by delays outside our control.",
        "If no one is available to receive the goods at the agreed time, waiting, storage or re-delivery charges may apply.",
      ],
    },
    {
      id: "insurance-liability",
      title: "Insurance and our liability",
      body: [
        "Transit insurance is optional and available on request, at the premium written on your quote. We recommend it for long-distance moves and high-value items.",
        "Without insurance, our liability for loss or damage caused by our crew's negligence is limited to the amount stated on your quote or lorry receipt. We are not liable for:",
        {
          list: [
            "Normal wear, or damage that was there before the move.",
            "The contents of cartons you packed yourself, unless the carton was visibly mishandled.",
            "Electrical or mechanical faults in appliances that were not caused by handling.",
            "Loss from events outside our control, such as fire, flood, riots or natural disasters, except where your insurance covers it.",
          ],
        },
      ],
    },
    {
      id: "claims",
      title: "Damage and claims",
      body: [
        {
          list: [
            "Check your goods as they are unloaded, and note any visible damage or missing cartons on the delivery receipt before the crew leaves.",
            `Report damage you find while unpacking within ${policy.claimNoticeHours} hours of delivery, with photos, on ${phones}.`,
            "We will inspect the item and, where we are responsible, repair it, replace it, pay for it, or take the claim forward with the insurer.",
          ],
        },
      ],
    },
    {
      id: "storage",
      title: "Storage",
      body: [
        "Goods in storage are kept at the rate written on your quote. They are released once storage dues are paid.",
        `To end storage, give us at least ${policy.storageNoticeDays} days' notice so we can plan the delivery.`,
      ],
    },
    {
      id: "vehicles",
      title: "Car and bike transport",
      body: [
        {
          list: [
            "Hand over copies of the RC, insurance and an ID proof.",
            "Leave only a little fuel in the tank, and remove personal belongings and loose accessories.",
            "We note scratches and dents with you at pickup, and check the vehicle against that note at delivery.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "Changing or cancelling a booking",
      body: [
        {
          p: "Date changes, cancellations and refunds are covered by our",
          link: { label: "Cancellation and Refund Policy", href: "/cancellation-refund-policy" },
          after: ".",
        },
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws of India. If a dispute comes up, please talk to us first; most problems are solved on a call. Any dispute we can't settle that way will be handled by the courts at Panvel, Maharashtra.",
      ],
    },
    contactSection(),
  ],
};

/* ───────────────────────── Cancellation & refund ───────────────────────── */

const cancellation: LegalDoc = {
  slug: "/cancellation-refund-policy",
  title: "Cancellation and Refund Policy",
  metaTitle: "Cancellation and Refund Policy",
  description: `How to change your moving date, cancel a booking and get a refund from ${site.legalName}.`,
  intro:
    "Plans change: a possession date slips, a transfer gets pushed. Here is how rescheduling, cancellation and refunds work with us.",
  sections: [
    {
      id: "reschedule",
      title: "Changing your moving date",
      body: [
        `Tell us at least ${policy.rescheduleNoticeHours} hours before your move and we will shift the booking to a new date at no charge, once, as long as a crew and vehicle are free on that day.`,
        "Later changes, or a second change, may carry a charge for the crew and vehicle we had already set aside. We will tell you the amount before you decide.",
      ],
    },
    {
      id: "cancel",
      title: "Cancelling a booking",
      body: [
        {
          list: [
            `More than ${policy.fullRefundHours} hours before the move: full refund of the advance.`,
            `Between 24 and ${policy.fullRefundHours} hours before the move: we keep up to ${policy.partialDeductionPercent}% of the advance to cover booking costs and refund the rest.`,
            "Less than 24 hours before the move, or after the crew has arrived: the advance may be kept to cover the crew, vehicle and material already committed.",
            "After loading has started: charges apply for the work done and the distance already travelled.",
          ],
        },
      ],
    },
    {
      id: "by-us",
      title: "If we have to cancel",
      body: [
        "If we cancel, or can't turn up on the confirmed date for reasons on our side, you get a full refund of everything you have paid, or a new date of your choice.",
      ],
    },
    {
      id: "not-refundable",
      title: "What can't be refunded",
      body: [
        {
          list: [
            "Transit insurance premiums once the policy has been issued.",
            "Packing material already used or delivered to you.",
            "Fees paid to others on your behalf, such as tolls, permits or society charges.",
          ],
        },
      ],
    },
    {
      id: "storage",
      title: "Storage",
      body: [
        `To end storage, give us at least ${policy.storageNoticeDays} days' notice. Storage charges for the current month are not refunded.`,
      ],
    },
    {
      id: "how-refunds",
      title: "How refunds are paid",
      body: [
        `Refunds go back through the mode you paid with, or by bank transfer or UPI to an account in your name, within ${policy.refundWorkingDays} working days of us confirming the refund.`,
        `To cancel or reschedule, call or WhatsApp us on ${phones} and ask for written confirmation of the change.`,
      ],
    },
    contactSection(),
  ],
};

/* ───────────────────────── Disclaimer ───────────────────────── */

const disclaimer: LegalDoc = {
  slug: "/disclaimer",
  title: "Disclaimer",
  metaTitle: "Disclaimer",
  description: `Prices, distances, rules and photos on the ${site.legalName} website: what they mean and their limits.`,
  intro:
    "How to read the prices, distances, rules and photos on this website, and how to make sure you are dealing with the real Sarika Care.",
  sections: [
    {
      id: "general",
      title: "General information",
      body: [
        "The content on this website is general information about our services and about moving in the Mumbai region. We write it with care, but it is not legal, tax or financial advice, and it can't cover every situation.",
      ],
    },
    {
      id: "prices",
      title: "Prices",
      body: [
        "Charges shown on this site, in tables, FAQs or guides, are indicative ranges. Your actual price depends on your items, the distance, floors, access, the date and the services you choose, and is fixed only by your written quote.",
      ],
    },
    {
      id: "distances",
      title: "Distances, routes and transit times",
      body: [
        "Distances and transit times are approximate road figures. Actual times depend on traffic, weather, road works and checks along the way.",
      ],
    },
    {
      id: "rules",
      title: "Traffic and society rules",
      body: [
        "Heavy-vehicle no-entry hours, toll rates, state border paperwork and housing society shifting rules are set by authorities and societies, and they change. Please confirm current rules with your society and local authorities. We will also share what we know when we plan your move.",
      ],
    },
    {
      id: "photos",
      title: "Photos",
      body: [
        "Some photos on this site are representative stock images used to illustrate our services. They are not pictures of our own crew, vehicles or customers' homes.",
      ],
    },
    {
      id: "third-party",
      title: "Outside links and services",
      body: [
        "This site links to and loads content from other services, such as Google Maps and WhatsApp. We don't control those services and aren't responsible for their content or how they handle your data.",
      ],
    },
    {
      id: "impersonation",
      title: "Beware of people using our name",
      body: [
        `${site.legalName} works only from the office and phone numbers on this website: ${site.address.full}, and ${phones}.`,
        "Other businesses may use similar names. We are not connected with anyone who uses our name or logo without our permission. If someone claims to be from Sarika Care and calls or messages from another number, call us back on one of our numbers before you share documents or pay anything.",
      ],
    },
    {
      id: "liability",
      title: "Limits of this disclaimer",
      body: [
        "We are not liable for any loss arising from relying on the general information on this website.",
        {
          p: "Your booking is governed by your written quote and our",
          link: { label: "Terms and Conditions", href: "/terms-and-conditions" },
          after: ".",
        },
      ],
    },
    contactSection(),
  ],
};

export const legalDocs = { privacy, terms, cancellation, disclaimer };
export const legalLinks = [privacy, terms, cancellation, disclaimer].map((d) => ({ label: d.title, href: d.slug }));
