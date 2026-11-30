import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/content/home";
import { whatsappLink } from "@/content/site";
import { WhatsappIcon } from "@/components/ui/icons";

/** `quoteHref` points at the quote form: "#quote" on the home page, "/contact-us#quote" elsewhere. */
export function CtaBanner({ quoteHref = "#quote" }: { quoteHref?: string }) {
  return (
    <section aria-labelledby="cta-title" className="shell pb-6">
      <div data-reveal="scale" className="img-zoom relative isolate overflow-clip rounded-[22px] md:rounded-[28px]">
        <Image src={images.cta} alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_55%]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_50%_50%,rgb(0_0_0/0.55),rgb(0_0_0/0.2))]" />

        <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-16 text-center text-white md:min-h-[480px]">
          <p className="glass-dark rounded-full px-4 py-1.5 text-xs font-medium">Available 24 hours, 7 days a week</p>
          <h2
            id="cta-title"
            className="mt-6 max-w-[40rem] text-[clamp(2rem,1.2rem+3vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em]"
          >
            Moving soon? Let&apos;s make it easy.
          </h2>
          <p className="mt-4 max-w-[30rem] text-[15px] leading-relaxed text-white/85">
            Share your date and both addresses. We&apos;ll bring the cartons, the crew and the truck.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={quoteHref} className="btn btn-white">
              Get Free Quote <ArrowRight className="size-4" />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-glass">
              <WhatsappIcon className="size-4" /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
