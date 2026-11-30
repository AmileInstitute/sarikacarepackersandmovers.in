import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { guide } from "@/content/home";
import { isLive } from "@/content/pages";

export function MovingGuide() {
  return (
    <section aria-labelledby="guide-title" className="wrap pb-20 md:pb-28">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p data-reveal className="eyebrow">
            Moving guide
          </p>
          <h2 id="guide-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3 max-w-[32rem]">
            {guide.title}
          </h2>
        </div>
        <p data-reveal style={{ ["--d" as string]: "160ms" }} className="max-w-[26rem] text-[14.5px] leading-relaxed">
          {guide.intro}
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {guide.cards.map((c, i) => (
          <article
            key={c.title}
            data-reveal
            style={{ ["--d" as string]: `${i * 120}ms` }}
            className="group relative overflow-hidden rounded-[18px] bg-panel p-7 pb-20 transition-all duration-700 ease-out-expo hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_0_0_1px_var(--color-line),0_30px_50px_-30px_rgb(20_21_24/0.35)]"
          >
            <span aria-hidden className="absolute bottom-3 right-5 text-6xl font-semibold text-ink/[0.06] transition-colors duration-700 group-hover:text-accent/15">
              0{i + 1}
            </span>
            <h3 className="text-lg font-medium text-heading">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.items.map((item) => (
                <li key={item} className="flex gap-3 text-[14px] leading-snug text-body">
                  <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {isLive("/blog") ? (
        <Link href="/blog" data-reveal className="link-arrow mt-8 text-sm">
          Read our moving guides <ArrowRight className="size-4" />
        </Link>
      ) : (
        <Link href="/home-shifting-services" data-reveal className="link-arrow mt-8 text-sm">
          How our home shifting works <ArrowRight className="size-4" />
        </Link>
      )}
    </section>
  );
}
