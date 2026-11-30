import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Phone, Plus } from "lucide-react";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHero } from "@/components/page/PageHero";
import { Icon, WhatsappIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/home";
import { breadcrumbNode, businessNode, faqNode, graph, websiteId } from "@/content/schema";
import { richToPlain } from "@/content/services/rich";
import type { ServicePageContent, ServiceSection } from "@/content/services/types";
import { site, whatsappLink } from "@/content/site";
import { Callout, Cards, ChartBlock, DataTable, List, Paras, Steps } from "./blocks";
import { Rich } from "./Rich";

const HUB = { name: "Services", href: "/services" };

export const areaServed = [
  { "@type": "City", name: "Mumbai" },
  { "@type": "City", name: "Navi Mumbai" },
  { "@type": "City", name: "Thane" },
  { "@type": "City", name: "Kalyan-Dombivli" },
  { "@type": "State", name: "Maharashtra" },
];

/** Metadata for a service page: absolute title, canonical, OG/Twitter. */
export function serviceMetadata(p: ServicePageContent): Metadata {
  return {
    title: { absolute: p.metaTitle },
    description: p.description,
    keywords: [p.primaryKeyword, ...p.secondaryKeywords],
    alternates: { canonical: p.slug },
    openGraph: {
      type: "website",
      url: p.slug,
      title: p.metaTitle,
      description: p.description,
      images: [{ url: p.image.src, alt: p.image.alt }],
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.description, images: [p.image.src] },
  };
}

const isHub = (p: ServicePageContent) => p.slug === HUB.href;
const trailFor = (p: ServicePageContent) => (isHub(p) ? [HUB] : [HUB, { name: p.name, href: p.slug }]);

/** Hub: CollectionPage + ItemList of every service page. */
function hubJsonLd(p: ServicePageContent) {
  const url = `${site.url}${p.slug}`;
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: p.metaTitle,
      description: p.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      primaryImageOfPage: p.image.src,
      dateModified: p.updated,
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#list` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#list`,
      name: "Sarika Care packers and movers services",
      numberOfItems: services.length,
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.title,
        url: `${site.url}${s.slug}`,
      })),
    },
    {
      ...businessNode,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Moving services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${s.slug}`, description: s.text, areaServed },
        })),
      },
    },
    { ...breadcrumbNode(trailFor(p)), "@id": `${url}#breadcrumb` },
    faqNode(p.faqs.map((f) => ({ q: f.q, a: richToPlain(f.a) }))),
  );
}

function serviceJsonLd(p: ServicePageContent) {
  const url = `${site.url}${p.slug}`;
  if (isHub(p)) return hubJsonLd(p);
  return graph(
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: p.metaTitle,
      description: p.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      about: { "@id": `${url}#service` },
      primaryImageOfPage: p.image.src,
      dateModified: p.updated,
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: p.h1,
      serviceType: p.serviceType,
      description: richToPlain(p.summary),
      url,
      image: p.image.src,
      provider: { "@id": businessNode["@id"] },
      areaServed,
      availableChannel: {
        "@type": "ServiceChannel",
        servicePhone: site.phones[0].display,
        serviceLocation: { "@id": businessNode["@id"] },
      },
    },
    businessNode,
    { ...breadcrumbNode(trailFor(p)), "@id": `${url}#breadcrumb` },
    faqNode(p.faqs.map((f) => ({ q: f.q, a: richToPlain(f.a) }))),
  );
}

function Section({ s, index }: { s: ServiceSection; index: number }) {
  const tone = s.tone ?? "plain";
  const dark = tone === "ink";
  const inner = (
    <>
      <p className={`text-[12px] font-medium tabular-nums ${dark ? "text-white/45" : "text-muted"}`}>
        {String(index + 1).padStart(2, "0")}
      </p>
      <h2
        id={`${s.id}-title`}
        className={`mt-2 ${
          dark
            ? "text-[clamp(1.625rem,1.1rem+1.3vw,2.125rem)] font-medium leading-[1.22] tracking-[-0.012em] text-white [text-wrap:balance]"
            : "h-section"
        }`}
      >
        {s.title}
      </h2>
      {s.body && <Paras items={s.body} tone={tone} />}
      {s.subsections?.map((sub) => (
        <div key={sub.title} className="mt-8">
          <h3 className={`text-[18px] font-medium ${dark ? "text-white" : "text-heading"}`}>{sub.title}</h3>
          <Paras items={sub.body} tone={tone} />
        </div>
      ))}
      {s.list && <List list={s.list} tone={tone} />}
      {s.cards && <Cards cards={s.cards} tone={tone} />}
      {s.steps && <Steps steps={s.steps} tone={tone} />}
      {s.table && <DataTable table={s.table} tone={tone} />}
      {s.chart && <ChartBlock chart={s.chart} tone={tone} />}
      {s.callout && <Callout {...s.callout} tone={tone} />}
      {s.after && <Paras items={s.after} tone={tone} />}
    </>
  );

  return (
    <section id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
      {tone === "plain" ? (
        <div className="py-2">{inner}</div>
      ) : (
        <div
          className={`rounded-[22px] px-5 py-8 sm:px-8 sm:py-10 md:rounded-[28px] ${dark ? "bg-ink" : "bg-panel"}`}
        >
          {inner}
        </div>
      )}
    </section>
  );
}

function Toc({ p }: { p: ServicePageContent }) {
  const items = [...p.sections.map((s) => ({ id: s.id, label: s.toc ?? s.title })), { id: "faq", label: "FAQ" }];
  return (
    <>
      {/* Mobile: collapsible */}
      <details className="group rounded-[18px] border border-line bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[14px] font-medium text-heading [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <ol className="space-y-1 px-5 pb-5 text-[14px]">
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} className="block py-1 text-body transition-colors hover:text-ink">
                {it.label}
              </a>
            </li>
          ))}
        </ol>
      </details>

      {/* Desktop: sticky rail */}
      <div className="hidden lg:sticky lg:top-28 lg:block">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">On this page</p>
        <ol className="mt-4 space-y-0.5 border-l border-line text-[13.5px]">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className="-ml-px block border-l border-transparent py-1.5 pl-4 leading-snug text-body transition-colors hover:border-ink hover:text-ink"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="mt-8 rounded-[18px] bg-panel p-5">
          <p className="font-medium text-heading">Talk to us</p>
          <p className="mt-1 text-[13px]">{site.hours}</p>
          <div className="mt-4 grid gap-2">
            <a href={site.phoneHref} className="btn btn-ink h-10 text-[13px]">
              <Phone className="size-4" /> {site.phones[0].short}
            </a>
            <a href={whatsappLink(`Hi Sarika Care, I need a quote for ${p.name.toLowerCase()}.`)} target="_blank" rel="noopener" className="btn btn-line h-10 text-[13px]">
              <WhatsappIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function ServicePage({
  p,
  lead,
  trail,
  jsonLd,
  beforeRelated,
}: {
  p: ServicePageContent;
  lead?: ReactNode;
  /** Breadcrumb trail after Home (defaults to Services → page). */
  trail?: { name: string; href: string }[];
  /** JSON-LD graph (defaults to the service / hub graph). */
  jsonLd?: object;
  /** Extra full-width block between the FAQ and the related services. */
  beforeRelated?: ReactNode;
}) {
  const crumbs = trail ?? trailFor(p);
  const related = p.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  return (
    <>
      <JsonLd data={jsonLd ?? serviceJsonLd(p)} />

      <PageHero
        trail={crumbs}
        eyebrow={p.eyebrow}
        title={p.h1}
        intro={
          <p>
            <Rich text={p.intro} />
          </p>
        }
        aside={
          <div className="relative overflow-clip rounded-[22px]">
            <Image
              src={p.image.src}
              alt={p.image.alt}
              width={900}
              height={1000}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]"
            />
            <div className="glass absolute inset-x-3 bottom-3 rounded-[18px] p-4 sm:inset-x-4 sm:bottom-4 sm:p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">At a glance</p>
              <dl className="mt-2 grid grid-cols-2 gap-x-5 gap-y-2.5 text-[13px]">
                {p.glance.map((g) => (
                  <div key={g.label} className="min-w-0">
                    <dt className="text-muted">{g.label}</dt>
                    <dd className="font-medium leading-snug text-heading">{g.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        }
      >
        <Link href="/contact-us#quote" className="btn btn-ink">
          Get a free quote <ArrowRight className="size-4" />
        </Link>
        <a href={site.phoneHref} className="btn btn-line">
          <Phone className="size-4" /> {site.phones[0].short}
        </a>
      </PageHero>

      {/* Quick answer */}
      <section aria-label="Quick answer" className="wrap pt-10 md:pt-14">
        <div data-reveal className="rounded-[22px] border border-line bg-white p-6 shadow-soft md:p-8">
          <p className="eyebrow">In short</p>
          <p className="mt-3 max-w-[60rem] text-[16.5px] leading-relaxed text-ink-2 md:text-[17.5px]">
            <Rich text={p.summary} />
          </p>
        </div>
      </section>

      {lead}

      {/* Body */}
      <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-14 xl:gap-20">
        <aside aria-label="On this page" className="min-w-0">
          <Toc p={p} />
        </aside>

        <div className="min-w-0 max-w-[50rem] space-y-14 md:space-y-16">
          {p.sections.map((s, i) => (
            <Section key={s.id} s={s} index={i} />
          ))}

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="h-section mt-3">
              {p.faqTitle ?? `${p.name} Questions, Answered`}
            </h2>
            <ul className="mt-7 space-y-3">
              {p.faqs.map((f, i) => (
                <li key={f.q}>
                  <details
                    name={`${p.slug}-faq`}
                    open={i === 0}
                    className="faq-item group rounded-[18px] border border-line bg-white transition-colors duration-500 open:border-transparent open:bg-panel hover:border-[#cfd0d6]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 text-[16px] font-medium text-heading sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-medium">{f.q}</h3>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-all duration-500 ease-out-expo group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                        <Plus className="size-4" />
                      </span>
                    </summary>
                    <p className="px-5 pb-6 text-[14.5px] leading-relaxed text-body sm:px-6">
                      <Rich text={f.a} />
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {beforeRelated}

      {/* Related services */}
      {related.length > 0 && (
      <section aria-labelledby="related-title" className="shell pb-16 md:pb-24">
        <div className="rounded-[22px] bg-panel px-5 py-12 sm:px-8 md:rounded-[28px] md:py-16">
          <div className="mx-auto max-w-[1104px]">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p data-reveal className="eyebrow">
                  Often booked together
                </p>
                <h2 id="related-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
                  Related Moving Services
                </h2>
              </div>
              <Link data-reveal href="/services" className="link-arrow text-sm">
                All packers and movers services <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((s, i) => (
                <li key={s.slug} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                  <Link
                    href={s.slug}
                    className="card-lift group flex h-full flex-col rounded-[20px] bg-white p-5"
                  >
                    <span className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-panel text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                        <Icon name={s.icon} className="size-[18px]" strokeWidth={1.75} />
                      </span>
                      <ArrowUpRight className="size-4 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                    </span>
                    <span className="mt-6 block font-medium text-heading">{s.title}</span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed">{s.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      )}

      <CtaBanner quoteHref="/contact-us#quote" />
    </>
  );
}
