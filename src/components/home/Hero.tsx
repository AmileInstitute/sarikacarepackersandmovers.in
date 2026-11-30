import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { hero, images } from "@/content/home";
import { site } from "@/content/site";

export function Hero() {
  const letters = hero.word.split("");

  return (
    <section aria-labelledby="hero-title" className="px-2.5 pt-1">
      <div className="relative isolate h-[min(84svh,690px)] min-h-[560px] overflow-clip rounded-[22px] bg-[#26231f] md:rounded-[28px]">
        {/* Photo: zooms in on load, drifts on scroll where scroll-driven animations exist */}
        <div className="hero-parallax absolute inset-0 -z-20">
          <Image
            src={images.hero}
            alt="A closed container truck carrying household goods along a coastal highway at sunset"
            fill
            priority
            sizes="100vw"
            className="hero-img object-cover object-[78%_60%] md:object-[50%_60%]"
          />
        </div>
        {/*
          Readability scrim. Mobile: text sits at the bottom, so darken bottom-up.
          Desktop: text sits on the left, so darken left-to-right and keep the truck visible.
          Together these keep white body text well above WCAG AA contrast on any photo.
        */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_10_12/0.30)_0%,rgb(10_10_12/0.12)_22%,rgb(10_10_12/0.55)_48%,rgb(10_10_12/0.86)_72%,rgb(10_10_12/0.94)_100%)] md:bg-[linear-gradient(90deg,rgb(10_10_12/0.88)_0%,rgb(10_10_12/0.74)_32%,rgb(10_10_12/0.40)_58%,rgb(10_10_12/0.08)_82%,transparent_100%)]" />
        <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(180deg,rgb(10_10_12/0.30)_0%,transparent_22%,transparent_70%,rgb(10_10_12/0.45)_100%)] md:block" />

        <div className="flex h-full flex-col justify-end px-6 pb-10 sm:px-10 md:justify-center md:pb-0 lg:pl-[16%]">
          {/* Big wordmark (decorative — the real H1 sits below it) */}
          <div aria-hidden className="relative w-fit select-none text-white">
            <p className="-ml-[0.045em] flex overflow-hidden pb-[0.04em] text-[clamp(4rem,12vw,10.5rem)] font-bold leading-[0.84] tracking-[-0.025em] drop-shadow-[0_6px_30px_rgb(0_0_0/0.18)]">
              {letters.map((l, i) => (
                <span key={i} className="hero-letter" style={{ ["--i" as string]: i }}>
                  {l}
                </span>
              ))}
            </p>
            <span
              className="hero-fade absolute -right-1 bottom-[0.6em] translate-x-full pl-2 text-[clamp(0.75rem,1.1vw,1rem)] font-semibold uppercase tracking-[0.08em] text-white sm:bottom-[1.1em]"
              style={{ ["--d" as string]: "900ms" }}
            >
              {hero.tag}
              <span className="ml-0.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
            </span>
          </div>

          <div className="mt-5 md:mt-7">
            <h1
              id="hero-title"
              className="hero-fade text-balance text-[clamp(1.6rem,0.8rem+2.2vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white [text-shadow:0_2px_18px_rgb(0_0_0/0.5)]"
              style={{ ["--d" as string]: "750ms" }}
            >
              <span className="sm:block">{hero.h1[0]}</span> <span className="sm:block">{hero.h1[1]}</span>
            </h1>
            <p
              className="hero-fade mt-4 max-w-[34rem] text-[15.5px] leading-relaxed text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.45)] md:mt-5 md:text-[16.5px]"
              style={{ ["--d" as string]: "850ms" }}
            >
              {hero.intro}
            </p>
            <div className="hero-fade mt-7 flex flex-wrap gap-3" style={{ ["--d" as string]: "1000ms" }}>
              <Link href="#quote" className="btn btn-white">
                Get a Free Quote <ArrowRight className="size-4" />
              </Link>
              <a href={site.phoneHref} className="btn btn-glass">
                <Phone className="size-4" /> Call {site.phones[0].short}
              </a>
            </div>
          </div>
        </div>

        {/* Floating glass promise card */}
        <div
          className="hero-fade absolute bottom-8 right-8 hidden w-[270px] md:block"
          style={{ ["--d" as string]: "1250ms" }}
        >
          <div className="glass-dark float-y rounded-2xl p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Our promise</p>
            <ul className="mt-3 space-y-2.5">
              {hero.promises.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-white">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white text-ink">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#why"
          aria-label="Scroll to next section"
          className="hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
          style={{ ["--d" as string]: "1400ms" }}
        >
          <span className="flex h-11 w-7 justify-center rounded-full border border-white/60 pt-2">
            <span className="h-2 w-0.5 animate-bounce rounded-full bg-white" />
          </span>
        </a>
      </div>
    </section>
  );
}
