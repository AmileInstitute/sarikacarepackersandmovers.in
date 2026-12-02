import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePage, areaServed, serviceMetadata } from "@/components/service/ServicePage";
import { Rich } from "@/components/service/Rich";
import type { AreaPageContent } from "@/content/areas/types";
import { isLive } from "@/content/pages";
import { breadcrumbNode, businessNode, faqNode, graph, websiteId } from "@/content/schema";
import { richToPlain } from "@/content/services/rich";
import { site } from "@/content/site";

export const areaMetadata = (p: AreaPageContent) => serviceMetadata(p);

const areaTrail = (p: AreaPageContent) =>
  isLive("/areas-we-serve")
    ? [{ name: "Areas we serve", href: "/areas-we-serve" }, { name: p.name, href: p.slug }]
    : [{ name: p.name, href: p.slug }];

/** WebPage + Service (areaServed = this place) + Place + business + breadcrumb + FAQ. */
function areaJsonLd(p: AreaPageContent) {
  const url = `${site.url}${p.slug}`;
  const placeId = `${url}#place`;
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
      "@type": "Place",
      "@id": placeId,
      name: p.place.name,
      alternateName: p.place.alternateNames,
      geo: { "@type": "GeoCoordinates", latitude: p.place.geo.lat, longitude: p.place.geo.lng },
      address: {
        "@type": "PostalAddress",
        addressLocality: p.place.name,
        addressRegion: "Maharashtra",
        postalCode: p.place.postalCodes[0],
        addressCountry: "IN",
      },
      containedInPlace: { "@type": "City", name: "Mumbai" },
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
      areaServed: [{ "@id": placeId }, ...p.place.localities.map((name) => ({ "@type": "Place", name })), ...areaServed.slice(0, 1)],
      availableChannel: {
        "@type": "ServiceChannel",
        servicePhone: site.phones[0].display,
        serviceLocation: { "@id": businessNode["@id"] },
      },
    },
    businessNode,
    { ...breadcrumbNode(areaTrail(p)), "@id": `${url}#breadcrumb` },
    faqNode(p.faqs.map((f) => ({ q: f.q, a: richToPlain(f.a) }))),
  );
}

/** Neighbouring locality pages, linked with long-tail anchors. */
function Nearby({ p }: { p: AreaPageContent }) {
  const items = p.nearby.filter((n) => isLive(n.slug));
  if (!items.length) return null;
  return (
    <section aria-labelledby="nearby-title" className="shell pb-6 md:pb-8">
      <div className="rounded-[22px] border border-line bg-white px-5 py-12 sm:px-8 md:rounded-[28px] md:py-16">
        <div className="mx-auto max-w-[1104px]">
          <p data-reveal className="eyebrow">
            Nearby areas
          </p>
          <h2 id="nearby-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
            Packers and Movers Near {p.place.name}
          </h2>
          <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-4 max-w-[46rem] text-[15px] leading-relaxed">
            The same crew covers {p.place.name} and the neighbourhoods around it in South and central Mumbai.
            Each page below deals with the buildings, lanes and timings of that neighbourhood.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map((n, i) => (
              <li key={n.slug} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                <Link href={n.slug} className="card-lift group flex h-full flex-col rounded-[20px] bg-panel p-5 sm:p-6">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-medium leading-snug text-heading">{n.anchor}</span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                  </span>
                  <span className="mt-2 block text-[13.5px] leading-relaxed">
                    <Rich text={n.text} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AreaPage({ p }: { p: AreaPageContent }) {
  return (
    <ServicePage
      p={p}
      trail={areaTrail(p)}
      jsonLd={areaJsonLd(p)}
      beforeRelated={<Nearby p={p} />}
    />
  );
}
