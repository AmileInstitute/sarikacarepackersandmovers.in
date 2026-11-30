import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { images } from "@/content/home";
import { site, whatsappLink } from "@/content/site";
import { WhatsappIcon } from "@/components/ui/icons";
import { QuoteForm } from "./QuoteForm";

export function QuoteSection() {
  const contacts = [
    ...site.phones.map((p, i) => ({
      label: i === 0 ? "Call us" : "Or call",
      value: p.display,
      href: p.href,
      Icon: Phone,
      external: false,
    })),
    { label: "WhatsApp", value: "Chat with our team", href: whatsappLink(), Icon: WhatsappIcon, external: true },
    {
      label: "Visit our office",
      value: `${site.address.building}, ${site.address.short}`,
      href: site.map.link,
      Icon: MapPin,
      external: true,
    },
  ];

  return (
    <section id="quote" aria-labelledby="quote-title" className="shell py-20 md:py-28">
      <div className="relative isolate overflow-clip rounded-[22px] md:rounded-[28px]">
        <Image src={images.quote} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgb(14_15_18/0.88)_0%,rgb(14_15_18/0.7)_45%,rgb(14_15_18/0.45)_100%)]" />

        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="min-w-0 text-white">
            <p data-reveal className="eyebrow text-white/70">
              Free quote · No obligation
            </p>
            <h2
              id="quote-title"
              data-reveal
              style={{ ["--d" as string]: "80ms" }}
              className="mt-4 text-[clamp(1.9rem,1.3rem+1.8vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.015em]"
            >
              Get a Free Moving Quote in 2 Minutes
            </h2>
            <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-4 max-w-[28rem] text-[15px] leading-relaxed text-white/80">
              Tell us what you&apos;re moving and where. We&apos;ll come back with a clear price in writing, with no
              hidden extras.
            </p>
            <ul className="mt-8 grid gap-3 sm:max-w-[26rem]">
              {contacts.map(({ label, value, href, Icon, external }, i) => (
                <li key={label} data-reveal="left" style={{ ["--d" as string]: `${220 + i * 90}ms` }}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                    className="glass-dark group flex items-center gap-4 rounded-2xl p-3 pr-5 transition-all duration-500 ease-out-expo hover:translate-x-1 hover:bg-white/20"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-ink transition-transform duration-500 group-hover:rotate-[-8deg]">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] text-white/65">{label}</span>
                      <span className="block truncate text-[15px] font-medium">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="scale" style={{ ["--d" as string]: "150ms" }} className="glass-dark min-w-0 rounded-[22px] p-5 sm:p-8">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
