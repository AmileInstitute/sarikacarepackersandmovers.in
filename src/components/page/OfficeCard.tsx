import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { WhatsappIcon } from "@/components/ui/icons";

/** Office address, phone numbers and a live Google map. Used on About and Contact. */
export function OfficeCard({ title = "Visit Our Office in Roadpali, Kalamboli" }: { title?: string }) {
  return (
    <div
      data-reveal="scale"
      className="grid overflow-clip rounded-[22px] border border-line bg-white shadow-soft lg:grid-cols-[1fr_1.3fr] md:rounded-[28px]"
    >
      <div className="flex flex-col p-7 md:p-10">
        <p className="eyebrow">Our office</p>
        <h2 className="h-section mt-3">{title}</h2>

        <address className="mt-6 flex items-start gap-3 text-[15px] not-italic leading-relaxed text-body">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-panel text-ink">
            <MapPin className="size-[18px]" />
          </span>
          <span>
            <span className="block font-medium text-heading">{site.legalName}</span>
            {site.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <span className="mt-1 block text-[13.5px] text-muted">Landmark: {site.address.landmark}</span>
          </span>
        </address>

        <ul className="mt-5 space-y-3">
          {site.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="group flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-panel text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                  <Phone className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-[12px] text-muted">{p.label}</span>
                  <span className="block text-[15.5px] font-medium text-heading transition-colors group-hover:text-accent">
                    {p.display}
                  </span>
                </span>
              </a>
            </li>
          ))}
          <li className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-panel text-ink">
              <Clock className="size-[18px]" />
            </span>
            <span className="text-[14.5px]">{site.hours}</span>
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
          <a href={site.map.link} target="_blank" rel="noopener" className="btn btn-ink">
            Get directions <ArrowUpRight className="size-4" />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-line">
            <WhatsappIcon className="size-4" /> WhatsApp
          </a>
        </div>
      </div>

      <div className="relative min-h-[340px] bg-panel lg:min-h-full">
        <iframe
          src={site.map.embed}
          title={`Map showing ${site.name}, ${site.address.building}, ${site.address.short}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[0.35]"
        />
      </div>
    </div>
  );
}
