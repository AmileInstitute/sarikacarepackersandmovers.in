import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { CtaBanner } from "@/components/home/CtaBanner";
import { OfficeCard } from "@/components/page/OfficeCard";
import { PageHero } from "@/components/page/PageHero";
import { Icon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { about } from "@/content/company";
import { areaZones, services } from "@/content/home";
import { isLive } from "@/content/pages";
import { breadcrumbNode, businessNode, graph, websiteId } from "@/content/schema";
import { site } from "@/content/site";

const slug = "/about-us";

export const metadata: Metadata = {
  title: { absolute: about.metaTitle },
  description: about.description,
  alternates: { canonical: slug },
  openGraph: { url: slug, title: about.metaTitle, description: about.description },
};

const jsonLd = graph(
  {
    "@type": "AboutPage",
    "@id": `${site.url}${slug}#webpage`,
    url: `${site.url}${slug}`,
    name: about.h1,
    description: about.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": businessNode["@id"] },
  },
  businessNode,
  breadcrumbNode([{ name: "About Us", href: slug }]),
);

/** Areas closest to the Kalamboli office, linked from the "base" section. */
const nearby = ["Kalamboli", "Kamothe", "Kharghar", "Panvel", "Ulwe", "CBD Belapur"];
const navi = areaZones.find((z) => z.id === "navi-mumbai")!;
const nearbyAreas = navi.areas.filter(([name]) => nearby.includes(name));

export default function AboutPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        trail={[{ name: "About Us", href: slug }]}
        eyebrow={about.eyebrow}
        title={about.h1}
        intro={<p>{about.intro}</p>}
        aside={
          <div className="glass rounded-[22px] p-6 md:p-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">At a glance</p>
            <dl className="mt-4 divide-y divide-line text-[14px]">
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-muted">Office</dt>
                <dd className="text-right font-medium text-heading">
                  {site.address.building}, Sector 17
                  <span className="block font-normal text-body">{site.address.short}</span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-muted">Call</dt>
                <dd className="text-right font-medium text-heading">
                  {site.phones.map((p) => (
                    <a key={p.href} href={p.href} className="block transition-colors hover:text-accent">
                      {p.short}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-muted">Experience</dt>
                <dd className="text-right font-medium text-heading">{site.experienceYears} years</dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-muted">Available</dt>
                <dd className="text-right font-medium text-heading">24 hours, 7 days</dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-muted">Local moves</dt>
                <dd className="text-right font-medium text-heading">Navi Mumbai · Mumbai · Thane</dd>
              </div>
              <div className="flex items-start justify-between gap-6 pt-3">
                <dt className="text-muted">Intercity</dt>
                <dd className="text-right font-medium text-heading">23 cities across India</dd>
              </div>
            </dl>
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

      {/* The name */}
      <section aria-labelledby="name-title" className="wrap py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p data-reveal className="eyebrow">
              {about.name.eyebrow}
            </p>
            <h2 id="name-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
              {about.name.title}
            </h2>
            {about.name.paras.map((para, i) => (
              <p
                key={i}
                data-reveal
                style={{ ["--d" as string]: `${160 + i * 80}ms` }}
                className="mt-5 max-w-[34rem] text-[15.5px] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          <ul className="grid gap-4">
            {about.pillars.map((p, i) => (
              <li
                key={p.title}
                data-reveal="right"
                style={{ ["--d" as string]: `${i * 120}ms` }}
                className="card-lift group flex gap-5 rounded-[22px] bg-panel p-6 md:p-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                  <Icon name={p.icon} className="size-[22px]" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-lg font-medium text-heading">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="shell pb-20 md:pb-28">
        <div className="rounded-[22px] bg-ink px-6 py-14 text-white md:rounded-[28px] md:px-12 md:py-20">
          <div className="mx-auto max-w-[1104px]">
            <p data-reveal className="eyebrow text-white/60">
              {about.process.eyebrow}
            </p>
            <h2
              id="process-title"
              data-reveal
              style={{ ["--d" as string]: "80ms" }}
              className="mt-3 max-w-[30rem] text-[clamp(1.625rem,1.1rem+1.3vw,2.125rem)] font-medium leading-[1.22] tracking-[-0.012em]"
            >
              {about.process.title}
            </h2>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {about.process.steps.map((s, i) => (
                <li
                  key={s.title}
                  data-reveal
                  style={{ ["--d" as string]: `${i * 110}ms` }}
                  className="rounded-[20px] border border-white/10 bg-white/[0.04] p-6 transition-colors duration-500 hover:bg-white/[0.08]"
                >
                  <span className="text-[13px] tabular-nums text-white/45">0{i + 1}</span>
                  <h3 className="mt-6 text-[17px] font-medium">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Base */}
      <section aria-labelledby="base-title" className="wrap pb-20 md:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p data-reveal className="eyebrow">
              {about.base.eyebrow}
            </p>
            <h2 id="base-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3 max-w-[34rem]">
              {about.base.title}
            </h2>
            {about.base.paras.map((para, i) => (
              <p
                key={i}
                data-reveal
                style={{ ["--d" as string]: `${160 + i * 80}ms` }}
                className="mt-4 max-w-[36rem] text-[15.5px] leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
          <div data-reveal style={{ ["--d" as string]: "200ms" }}>
            <p className="text-[13px] font-medium text-muted">Closest to our office</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {nearbyAreas.map(([name, href]) => (
                <li key={href}>
                  {isLive(href) ? (
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[13.5px] text-ink transition-colors hover:border-ink"
                    >
                      <MapPin className="size-3.5 text-accent" /> {name}
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[13.5px] text-ink-2">
                      <MapPin className="size-3.5 text-accent" /> {name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <OfficeCard />
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="wrap pb-20 md:pb-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p data-reveal className="eyebrow">
              What we move
            </p>
            <h2 id="services-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
              Services From One Team
            </h2>
          </div>
          <Link data-reveal href="/services" className="link-arrow text-sm">
            All services <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--d" as string]: `${Math.min(i, 5) * 60}ms` }}>
              <Link
                href={s.slug}
                className="group flex h-full gap-4 rounded-[20px] border border-line p-5 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-transparent hover:bg-panel"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-panel text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                  <Icon name={s.icon} className="size-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 font-medium text-heading">
                    {s.title}
                    <ArrowUpRight className="size-4 text-muted opacity-0 transition-all duration-300 group-hover:text-accent group-hover:opacity-100" />
                  </span>
                  <span className="mt-1 block text-[13.5px] leading-relaxed">{s.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-title" className="wrap pb-20 md:pb-28">
        <p data-reveal className="eyebrow">
          Where we shift
        </p>
        <h2 id="areas-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
          Areas We Cover From Kalamboli
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {areaZones.map((z, i) => (
            <div key={z.id} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }} className="rounded-[22px] bg-panel p-6 md:p-7">
              <h3 className="text-lg font-medium text-heading">{z.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[14px]">
                {z.areas.map(([name, href]) => (
                  <li key={href}>
                    {isLive(href) ? (
                      <Link
                        href={href}
                        className="font-medium text-ink underline decoration-line decoration-[1.5px] underline-offset-[3px] transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {name}
                      </Link>
                    ) : (
                      <span className="text-body">{name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link data-reveal href={isLive("/areas-we-serve") ? "/areas-we-serve" : "/#areas"} className="link-arrow mt-8 text-sm">
          See all areas we serve <ArrowRight className="size-4" />
        </Link>
      </section>

      <CtaBanner quoteHref="/contact-us#quote" />
    </>
  );
}
