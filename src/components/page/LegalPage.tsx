import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsappIcon } from "@/components/ui/icons";
import { type Block, type LegalDoc, lastUpdated, legalLinks } from "@/content/legal";
import { breadcrumbNode, businessId, graph, websiteId } from "@/content/schema";
import { site, whatsappLink } from "@/content/site";
import { PageHero } from "./PageHero";

export const legalMetadata = (doc: LegalDoc): Metadata => ({
  title: doc.metaTitle,
  description: doc.description,
  alternates: { canonical: doc.slug },
  openGraph: { url: doc.slug, title: `${doc.title} | ${site.name}`, description: doc.description },
});

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("list" in block) {
    return (
      <ul className="space-y-2.5">
        {block.list.map((li) => (
          <li key={li} className="flex gap-3">
            <span aria-hidden className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-ink/35" />
            <span>{li}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      {block.p}{" "}
      <Link href={block.link.href} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
        {block.link.label}
      </Link>
      {block.after}
    </p>
  );
}

function Toc({ doc }: { doc: LegalDoc }) {
  return (
    <ol className="space-y-0.5 border-l border-line">
      {doc.sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[13.5px] text-body transition-colors hover:border-ink hover:text-ink"
          >
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const url = `${site.url}${doc.slug}`;
  const jsonLd = graph(
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: doc.title,
      description: doc.description,
      dateModified: lastUpdated.iso,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      about: { "@id": businessId },
    },
    breadcrumbNode([{ name: doc.title, href: doc.slug }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        trail={[{ name: doc.title, href: doc.slug }]}
        eyebrow="Legal"
        title={doc.title}
        intro={
          <>
            <p>{doc.intro}</p>
            <p className="mt-4 text-[13px] text-muted">
              Last updated: <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
            </p>
          </>
        }
      />

      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[15rem_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <details className="group rounded-2xl bg-panel-2 p-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] font-medium text-ink [&::-webkit-details-marker]:hidden">
              On this page
              <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <div className="mt-4">
              <Toc doc={doc} />
            </div>
          </details>
          <nav aria-label="On this page" className="hidden lg:block">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">On this page</p>
            <div className="mt-4">
              <Toc doc={doc} />
            </div>
          </nav>
        </aside>

        <article className="min-w-0 max-w-[46rem]">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="border-b border-line py-9 first:pt-0">
              <h2 id={`${s.id}-title`} className="flex items-baseline gap-3 text-[1.35rem] font-medium leading-snug text-heading">
                <span className="text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-body">
                {s.body.map((b, j) => (
                  <BlockView key={j} block={b} />
                ))}
              </div>
            </section>
          ))}

          <div className="mt-10 flex flex-col gap-5 rounded-[22px] bg-panel p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-heading">Questions about this page?</p>
              <p className="mt-1 text-sm">Talk to the Sarika Care team in Roadpali, Kalamboli.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {site.phones.map((p, i) => (
                <a key={p.href} href={p.href} className={`btn h-10 px-4 text-[13px] ${i === 0 ? "btn-ink" : "btn-line"}`}>
                  <Phone className="size-4" /> {p.short}
                </a>
              ))}
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-line h-10 px-4 text-[13px]">
                <WhatsappIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Other policies" className="mt-12">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">Other policies</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {legalLinks
                .filter((l) => l.href !== doc.slug)
                .map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3.5 text-[14px] font-medium text-ink transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-ink"
                    >
                      {l.label}
                      <ArrowUpRight className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </article>
      </div>
    </>
  );
}
