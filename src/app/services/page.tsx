import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { Icon } from "@/components/ui/icons";
import { services } from "@/content/home";
import { servicesHub as page } from "@/content/services/hub";

export const metadata = serviceMetadata(page);

/** Every service as a card; the client's four "best" services lead with photos. */
function ServicesGrid() {
  return (
    <section aria-labelledby="all-services-title" className="wrap pt-12 md:pt-16">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p data-reveal className="eyebrow">
            {services.length} services · one crew
          </p>
          <h2 id="all-services-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
            Every Moving Service We Offer
          </h2>
        </div>
        <p data-reveal style={{ ["--d" as string]: "160ms" }} className="max-w-[26rem] text-[14.5px] leading-relaxed">
          Open any service for what it includes, how it is priced, how long it takes and the questions people ask
          before booking.
        </p>
      </div>

      <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li key={s.slug} data-reveal style={{ ["--d" as string]: `${Math.min(i, 7) * 60}ms` }} className={s.image ? "" : "lg:col-span-1"}>
            <Link
              href={s.slug}
              className="card-lift img-zoom group flex h-full flex-col overflow-clip rounded-[22px] border border-line bg-white"
            >
              {s.image ? (
                <span className="relative block aspect-[16/10] bg-panel">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  {s.best && (
                    <span className="glass absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium text-ink">
                      <span className="size-1.5 rounded-full bg-accent" /> Best service
                    </span>
                  )}
                </span>
              ) : null}
              <span className="flex flex-1 flex-col p-5">
                <span className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-panel text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                    <Icon name={s.icon} className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                </span>
                <span className="mt-5 block text-[17px] font-medium text-heading">{s.title}</span>
                <span className="mt-1.5 block text-[13.5px] leading-relaxed">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Page() {
  return <ServicePage p={page} lead={<ServicesGrid />} />;
}
