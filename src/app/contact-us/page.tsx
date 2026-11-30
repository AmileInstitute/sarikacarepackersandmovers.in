import type { Metadata } from "next";
import { ArrowUpRight, Check, MapPin, Phone, Plus } from "lucide-react";
import { QuoteForm } from "@/components/home/QuoteForm";
import { OfficeCard } from "@/components/page/OfficeCard";
import { PageHero } from "@/components/page/PageHero";
import { WhatsappIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { contact } from "@/content/company";
import { breadcrumbNode, businessNode, faqNode, graph, websiteId } from "@/content/schema";
import { site, whatsappLink } from "@/content/site";

const slug = "/contact-us";

export const metadata: Metadata = {
  title: { absolute: contact.metaTitle },
  description: contact.description,
  alternates: { canonical: slug },
  openGraph: { url: slug, title: contact.metaTitle, description: contact.description },
};

const jsonLd = graph(
  {
    "@type": "ContactPage",
    "@id": `${site.url}${slug}#webpage`,
    url: `${site.url}${slug}`,
    name: contact.h1,
    description: contact.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": businessNode["@id"] },
  },
  businessNode,
  breadcrumbNode([{ name: "Contact Us", href: slug }]),
  faqNode(contact.faqs),
);

const tiles = [
  {
    label: "Call the office",
    value: site.phones[0].display,
    hint: "Office telephone, also on WhatsApp",
    href: site.phones[0].href,
    Icon: Phone,
  },
  { label: "Alternate number", value: site.phones[1].display, hint: "If the office line is busy", href: site.phones[1].href, Icon: Phone },
  {
    label: "WhatsApp",
    value: site.phones[0].short,
    hint: "Send photos or an item list",
    href: whatsappLink(),
    Icon: WhatsappIcon,
    external: true,
  },
  {
    label: "Visit us",
    value: `${site.address.building}, Sector 17`,
    hint: site.address.short,
    href: site.map.link,
    Icon: MapPin,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        trail={[{ name: "Contact Us", href: slug }]}
        eyebrow={contact.eyebrow}
        title={contact.h1}
        intro={<p>{contact.intro}</p>}
      >
        {site.phones.map((p, i) => (
          <a key={p.href} href={p.href} className={`btn ${i === 0 ? "btn-ink" : "btn-line"}`}>
            <Phone className="size-4" /> {p.display}
          </a>
        ))}
        <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-line">
          <WhatsappIcon className="size-4" /> WhatsApp
        </a>
      </PageHero>

      {/* Ways to reach us */}
      <section aria-label="Ways to reach us" className="wrap pt-12 md:pt-16">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map(({ label, value, hint, href, Icon, external }, i) => (
            <li key={label} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener" } : {})}
                className="card-lift group flex h-full flex-col rounded-[22px] border border-line bg-white p-6"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-panel text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                </span>
                <span className="mt-8 block text-[12px] uppercase tracking-[0.12em] text-muted">{label}</span>
                <span className="mt-1 block text-[17px] font-medium text-heading">{value}</span>
                <span className="mt-1 block text-[13.5px]">{hint}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Quote form + checklist */}
      <section id="quote" aria-labelledby="quote-title" className="shell py-16 md:py-24">
        <div className="relative isolate overflow-clip rounded-[22px] bg-ink md:rounded-[28px]">
          <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-white/[0.06] blur-3xl" />
          <div aria-hidden className="absolute -bottom-40 -left-24 -z-10 size-[26rem] rounded-full bg-accent/10 blur-3xl" />
          <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="min-w-0 text-white">
              <p data-reveal className="eyebrow text-white/60">
                Free quote · No obligation
              </p>
              <h2
                id="quote-title"
                data-reveal
                style={{ ["--d" as string]: "80ms" }}
                className="mt-4 text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.015em]"
              >
                {contact.checklist.title}
              </h2>
              <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-4 max-w-[30rem] text-[15px] leading-relaxed text-white/75">
                {contact.checklist.intro}
              </p>
              <ul className="mt-8 space-y-4">
                {contact.checklist.items.map((it, i) => (
                  <li key={it.title} data-reveal="left" style={{ ["--d" as string]: `${200 + i * 80}ms` }} className="flex gap-3.5">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white text-ink">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block font-medium">{it.title}</span>
                      <span className="block text-[14px] leading-relaxed text-white/70">{it.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal="scale" style={{ ["--d" as string]: "150ms" }} className="glass-dark min-w-0 self-start rounded-[22px] p-5 sm:p-8">
              <p className="mb-5 text-lg font-medium text-white">Send your moving details</p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Office + map */}
      <section aria-label="Office location" className="wrap pb-20 md:pb-28">
        <OfficeCard />
      </section>

      {/* FAQ */}
      <section aria-labelledby="contact-faq-title" className="wrap pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div>
            <p data-reveal className="eyebrow">
              FAQ
            </p>
            <h2 id="contact-faq-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
              Before You Get in Touch
            </h2>
          </div>
          <ul className="space-y-3">
            {contact.faqs.map((f, i) => (
              <li key={f.q} data-reveal style={{ ["--d" as string]: `${Math.min(i, 5) * 70}ms` }}>
                <details
                  name="contact-faq"
                  open={i === 0}
                  className="faq-item group rounded-[18px] border border-line bg-white transition-colors duration-500 open:border-transparent open:bg-panel hover:border-[#cfd0d6]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[16.5px] font-medium text-heading [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-all duration-500 ease-out-expo group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="max-w-[44rem] px-6 pb-6 text-[14.5px] leading-relaxed text-body">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
