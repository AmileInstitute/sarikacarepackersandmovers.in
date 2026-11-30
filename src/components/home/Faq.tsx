import Link from "next/link";
import { ArrowRight, Phone, Plus } from "lucide-react";
import { faqs } from "@/content/home";
import { isLive } from "@/content/pages";
import { site, whatsappLink } from "@/content/site";
import { WhatsappIcon } from "@/components/ui/icons";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="wrap pb-20 md:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-reveal className="eyebrow">
            FAQ
          </p>
          <h2 id="faq-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
            Questions About Packers and Movers in Mumbai
          </h2>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-4 text-[15px] leading-relaxed">
            Quick answers to what people ask before booking. For anything else, talk to a real person on call or
            WhatsApp.
          </p>
          <div data-reveal style={{ ["--d" as string]: "240ms" }} className="mt-8 rounded-[18px] bg-panel p-6">
            <p className="font-medium text-heading">Still have a question?</p>
            <p className="mt-1 text-sm text-body">{site.hours}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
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
        </div>

        <div>
          <ul className="space-y-3">
            {faqs.map((f, i) => (
              <li key={f.q} data-reveal style={{ ["--d" as string]: `${Math.min(i, 5) * 70}ms` }}>
                <details
                  name="home-faq"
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
          {isLive("/faq") ? (
            <Link href="/faq" data-reveal className="link-arrow mt-8 text-sm">
              See all FAQs <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link href="/contact-us" data-reveal className="link-arrow mt-8 text-sm">
              More questions? Contact us <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
