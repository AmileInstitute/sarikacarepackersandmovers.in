import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePage, areaServed, serviceMetadata } from "@/components/service/ServicePage";
import { areasHub as page } from "@/content/areas/hub";
import { areaPages } from "@/content/areas";
import { areaZones } from "@/content/home";
import { isLive } from "@/content/pages";
import { breadcrumbNode, businessNode, faqNode, graph, websiteId } from "@/content/schema";
import { richToPlain } from "@/content/services/rich";
import { site } from "@/content/site";

export const metadata = serviceMetadata(page);

function areasHubJsonLd() {
  const url = `${site.url}${page.slug}`;
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      primaryImageOfPage: page.image.src,
      dateModified: page.updated,
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#list` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#list`,
      name: "Sarika Care packers and movers service locations",
      numberOfItems: areaPages.length,
      itemListElement: areaPages.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: a.h1,
        url: `${site.url}${a.slug}`,
      })),
    },
    {
      ...businessNode,
      areaServed,
    },
    { ...breadcrumbNode([{ name: page.name, href: page.slug }]), "@id": `${url}#breadcrumb` },
    faqNode(page.faqs.map((f) => ({ q: f.q, a: richToPlain(f.a) }))),
  );
}

/** Directory of every Mumbai, Navi Mumbai, Thane & Kalyan locality guide grouped by zone. */
function AreasDirectory() {
  return (
    <section aria-labelledby="all-areas-title" className="wrap pt-12 md:pt-16">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p data-reveal className="eyebrow">
            {areaPages.length} location guides · 3 zones
          </p>
          <h2 id="all-areas-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
            Every Locality We Cover Across the Mumbai Region
          </h2>
        </div>
        <p data-reveal style={{ ["--d" as string]: "160ms" }} className="max-w-[28rem] text-[14.5px] leading-relaxed">
          Open any locality guide below for access rules, walk-up or lift checks, truck restrictions, indicative charges,
          and local corridor transit windows.
        </p>
      </div>

      <div className="mt-9 space-y-6">
        {areaZones.map((zone) => {
          const liveAreas = zone.areas.filter(([, href]) => isLive(href));
          return (
            <div
              key={zone.id}
              data-reveal
              className="rounded-[22px] border border-line bg-white p-6 md:rounded-[28px] md:p-8"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-line pb-5 md:flex-row md:items-end">
                <div>
                  <p className="eyebrow">{liveAreas.length} local guides</p>
                  <h3 className="mt-2 text-[clamp(1.25rem,1rem+0.7vw,1.625rem)] font-medium text-heading">
                    {zone.label}
                  </h3>
                </div>
                <p className="max-w-[36rem] text-[14px] leading-relaxed text-body">{zone.text}</p>
              </div>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {liveAreas.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="card-lift group flex items-center justify-between rounded-[14px] bg-panel px-4 py-3 text-[14.5px] font-medium text-heading transition-colors hover:bg-ink hover:text-white"
                    >
                      <span>{label}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-white" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <ServicePage
      p={page}
      trail={[{ name: page.name, href: page.slug }]}
      jsonLd={areasHubJsonLd()}
      lead={<AreasDirectory />}
    />
  );
}
