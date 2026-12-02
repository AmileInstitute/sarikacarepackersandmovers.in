/**
 * Builds /llms.txt (short guide + links) and /llms-full.txt (the full text of
 * every live page) from the same content files the pages render, so they
 * never fall out of step with the site. Only pages in `pages.ts` are linked.
 */
import { about, contact } from "./company";
import { faqs, guide, hero, pricing, routes, services, steps, why, areaZones } from "./home";
import { type Block, type LegalDoc, legalDocs } from "./legal";
import { absoluteUrl, isLive, livePages, type PageSection, siteUpdated } from "./pages";
import { areaPages } from "./areas";
import { areasHub } from "./areas/hub";
import { formatDuration, gallery, galleryPhotos, galleryVideos } from "./gallery";
import { servicePages } from "./services";
import { richToMarkdown } from "./services/rich";
import type { ServicePageContent } from "./services/types";
import { site } from "./site";

const link = (label: string, path: string) => (isLive(path) ? `[${label}](${absoluteUrl(path)})` : label);

const summary =
  `${site.name} is a packing and moving company based in Roadpali, Kalamboli, Navi Mumbai, Maharashtra, India. ` +
  "It shifts homes, offices, cars and bikes across Navi Mumbai, Mumbai and Thane, and moves household goods from Mumbai to cities across India. " +
  "Every move is priced with a written quote before booking.";

const facts = [
  `Business name: ${site.name} (legal name: ${site.legalName})`,
  `Office: ${site.address.full} (${site.address.landmark})`,
  `Phone: ${site.phones[0].display} (office telephone and WhatsApp), ${site.phones[1].display}`,
  `Availability: ${site.hours} (call or WhatsApp)`,
  `Experience: ${site.experienceYears} years of packing and moving`,
  `Google Maps: ${site.map.link}`,
  `Website: ${site.url}`,
  "Service area: Navi Mumbai, Mumbai, Thane, Kalyan, Dombivli and Badlapur for local moves; intercity moves from Mumbai across India",
  `Services: ${services.map((s) => s.title).join(", ")}`,
];

const sectionTitles: Record<PageSection, string> = {
  core: "Main pages",
  service: "Services",
  area: "Areas we serve",
  route: "Intercity routes",
  blog: "Moving guides",
  legal: "Policies",
};

/* ───────────────────────── llms.txt ───────────────────────── */

export function buildLlmsTxt() {
  const out: string[] = [`# ${site.name}`, "", `> ${summary}`, ""];

  out.push("## Key facts", "", ...facts.map((f) => `- ${f}`), "");
  out.push(
    "## How to cite us",
    "",
    "- Prices on this site are indicative ranges; the final price is always the written quote for that move.",
    `- Sarika Care's only phone numbers are ${site.phones[0].short} and ${site.phones[1].short}. Calls from any other number claiming to be Sarika Care are not from us.`,
    "",
  );

  for (const section of Object.keys(sectionTitles) as PageSection[]) {
    const items = livePages.filter((p) => p.section === section);
    if (!items.length) continue;
    // Policies are useful but secondary, so they go under "Optional" per the llms.txt spec.
    out.push(`## ${section === "legal" ? "Optional" : sectionTitles[section]}`, "");
    for (const p of items) out.push(`- [${p.title}](${absoluteUrl(p.path)}): ${p.summary}`);
    out.push("");
  }

  out.push(
    "## Full text",
    "",
    `- [llms-full.txt](${site.url}/llms-full.txt): every page above as plain text in one file`,
    `- [Sitemap](${site.url}/sitemap.xml)`,
    "",
    `Last updated: ${siteUpdated}`,
    "",
  );
  return out.join("\n");
}

/* ───────────────────────── llms-full.txt ───────────────────────── */

const blockText = (b: Block) => {
  if (typeof b === "string") return b;
  if ("list" in b) return b.list.map((li) => `- ${li}`).join("\n");
  return `${b.p} ${b.link.label} (${absoluteUrl(b.link.href)})${b.after ?? ""}`;
};

const pageHeader = (title: string, path: string) => {
  const page = livePages.find((p) => p.path === path)!;
  return [`# ${title}`, "", `URL: ${absoluteUrl(path)}`, `Last updated: ${page.updated}`, ""];
};

const table = (columns: readonly string[], rows: readonly (readonly string[])[]) => [
  `| ${columns.join(" | ")} |`,
  `| ${columns.map(() => "---").join(" | ")} |`,
  ...rows.map((r) => `| ${r.join(" | ")} |`),
];

const qa = (items: readonly { q: string; a: string }[]) => items.flatMap((f) => [`### ${f.q}`, "", f.a, ""]);

function homeText() {
  return [
    ...pageHeader(`${site.name}: ${hero.h1.join(" ")}`, "/"),
    hero.intro,
    "",
    ...hero.promises.map((p) => `- ${p}`),
    "",
    `## ${why.title}`,
    "",
    why.intro,
    "",
    ...why.features.map((f) => `- **${f.title}:** ${f.text}`),
    "",
    "## Services",
    "",
    ...services.map((s) => `- **${link(s.title, s.slug)}:** ${s.text}`),
    "",
    "## How a move works",
    "",
    ...steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`),
    "",
    "## Areas we serve",
    "",
    ...areaZones.flatMap((z) => [
      `### ${z.label}`,
      "",
      z.text,
      "",
      z.areas.map(([name, href]) => link(name, href)).join(", "),
      "",
    ]),
    "## Popular intercity routes from Mumbai",
    "",
    ...table(
      ["Route", "State", "Road", "Distance", "Transit"],
      routes.map((r) => [link(`Mumbai to ${r.city}`, r.slug), r.state, r.via, r.km, r.transit]),
    ),
    "",
    "## Indicative charges",
    "",
    `### ${pricing.homes.caption}`,
    "",
    ...table(pricing.homes.columns, pricing.homes.rows),
    "",
    pricing.homes.note,
    "",
    `### ${pricing.vehicles.caption}`,
    "",
    ...table(pricing.vehicles.columns, pricing.vehicles.rows),
    "",
    pricing.vehicles.note,
    "",
    "What changes the price:",
    "",
    ...pricing.factors.map((f) => `- ${f}`),
    "",
    "These are indicative ranges. The final price is the written quote for your move.",
    "",
    `## ${guide.title}`,
    "",
    guide.intro,
    "",
    ...guide.cards.flatMap((c) => [`### ${c.title}`, "", ...c.items.map((i) => `- ${i}`), ""]),
    "## Frequently asked questions",
    "",
    ...qa(faqs),
  ];
}

function aboutText() {
  return [
    ...pageHeader(about.h1, "/about-us"),
    about.intro,
    "",
    `## ${about.name.title}`,
    "",
    ...about.name.paras.flatMap((p) => [p, ""]),
    ...about.pillars.map((p) => `- **${p.title}:** ${p.text}`),
    "",
    `## ${about.process.title}`,
    "",
    ...about.process.steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`),
    "",
    `## ${about.base.title}`,
    "",
    ...about.base.paras.flatMap((p) => [p, ""]),
  ];
}

function contactText() {
  return [
    ...pageHeader(contact.h1, "/contact-us"),
    contact.intro,
    "",
    "## Office and phone numbers",
    "",
    `- Address: ${site.address.full}`,
    `- Landmark: ${site.address.landmark}`,
    ...site.phones.map((p) => `- ${p.label}: ${p.display}`),
    `- WhatsApp: ${site.phones[0].display}`,
    `- Availability: ${site.hours}`,
    `- Google Maps: ${site.map.link}`,
    "",
    `## ${contact.checklist.title}`,
    "",
    contact.checklist.intro,
    "",
    ...contact.checklist.items.map((i) => `- **${i.title}:** ${i.text}`),
    "",
    "## Frequently asked questions",
    "",
    ...qa(contact.faqs),
  ];
}

function galleryText() {
  return [
    ...pageHeader(gallery.h1, gallery.slug),
    gallery.intro,
    "",
    "## Photos",
    "",
    ...galleryPhotos.flatMap((p) => [`### ${p.title}`, "", `${p.caption} (${p.category}. Photo: ${absoluteUrl(p.image.src)})`, ""]),
    `## Videos: ${gallery.videos.title}`,
    "",
    ...galleryVideos.flatMap((v) => [
      `### ${v.title}`,
      "",
      `${v.caption} (${v.category}, ${formatDuration(v.duration)}. Video: ${absoluteUrl(v.src)})`,
      "",
    ]),
    `## ${gallery.layers.title}`,
    "",
    gallery.layers.intro,
    "",
    ...gallery.layers.steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`),
    "",
  ];
}

function serviceText(p: ServicePageContent) {
  const md = (t: string) => richToMarkdown(t, isLive, absoluteUrl);
  const paras = (items?: string[]) => (items ?? []).flatMap((t) => [md(t), ""]);
  return [
    ...pageHeader(p.h1, p.slug),
    md(p.intro),
    "",
    ...p.glance.map((g) => `- ${g.label}: ${g.value}`),
    "",
    `In short: ${md(p.summary)}`,
    "",
    ...p.sections.flatMap((s) => [
      `## ${s.title}`,
      "",
      ...paras(s.body),
      ...(s.subsections ?? []).flatMap((sub) => [`### ${sub.title}`, "", ...paras(sub.body)]),
      ...(s.list ? [...s.list.items.map((i) => `- ${md(i)}`), ""] : []),
      ...(s.cards ? [...s.cards.map((c) => `- **${c.title}${c.meta ? ` (${c.meta})` : ""}:** ${md(c.text)}`), ""] : []),
      ...(s.steps ? [...s.steps.map((st, i) => `${i + 1}. **${st.time ? `${st.time}, ` : ""}${st.title}:** ${md(st.text)}`), ""] : []),
      ...(s.table ? [`${s.table.caption}:`, "", ...table(s.table.columns, s.table.rows.map((r) => r.map(md))), "", ...(s.table.note ? [md(s.table.note), ""] : [])] : []),
      ...(s.chart
        ? [
            `${s.chart.title}:`,
            "",
            ...(s.chart.kind === "bars"
              ? s.chart.bars.map((b) => `- ${b.label}: ${b.display ?? `${b.value}${s.chart?.kind === "bars" ? (s.chart.unit ?? "") : ""}`}`)
              : s.chart.parts.map((pt) => `- ${pt.label}: ${pt.value}%`)),
            "",
            ...(s.chart.note ? [s.chart.note, ""] : []),
          ]
        : []),
      ...(s.callout ? [`**${s.callout.title}** ${md(s.callout.text)}`, ""] : []),
      ...paras(s.after),
    ]),
    "## Frequently asked questions",
    "",
    ...qa(p.faqs.map((f) => ({ q: f.q, a: md(f.a) }))),
  ];
}

const legalText = (doc: LegalDoc) => [
  ...pageHeader(doc.title, doc.slug),
  doc.intro,
  "",
  ...doc.sections.flatMap((s, i) => [`## ${i + 1}. ${s.title}`, "", ...s.body.flatMap((b) => [blockText(b), ""])]),
];

export function buildLlmsFullTxt() {
  const pages = [
    homeText(),
    aboutText(),
    contactText(),
    galleryText(),
    ...servicePages.map(serviceText),
    serviceText(areasHub),
    ...areaPages.map(serviceText),
    ...Object.values(legalDocs).map(legalText),
  ];
  return [
    `# ${site.name}: full site content`,
    "",
    `> ${summary}`,
    "",
    `Source: ${site.url} · Last updated: ${siteUpdated}`,
    "",
    ...pages.flatMap((p) => ["---", "", ...p]),
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}
