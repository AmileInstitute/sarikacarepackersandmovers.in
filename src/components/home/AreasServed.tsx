"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { areaZones, images } from "@/content/home";
import { site } from "@/content/site";

/**
 * `live` = area page paths that exist (from pages.ts, passed in by the server
 * page because this is a client component). Areas without a page yet show as
 * plain chips, so the section never links to a 404.
 */
export function AreasServed({ live, hubHref }: { live: string[]; hubHref?: string }) {
  const [active, setActive] = useState(0);
  const isLive = (href: string) => live.includes(href);
  const zone = areaZones[active];
  const total = areaZones.reduce((n, z) => n + z.areas.length, 0);

  return (
    <section id="areas" aria-labelledby="areas-title" className="wrap pb-20 md:pb-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* Image with glass stats */}
        <div data-reveal="left" className="img-zoom relative min-h-[420px] overflow-hidden rounded-[22px] lg:min-h-[560px]">
          <Image
            src={images.areas}
            alt="Bandra–Worli Sea Link and the Mumbai skyline"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(0_0_0/0.55))]" />
          <div className="glass-dark absolute inset-x-4 bottom-4 grid grid-cols-3 divide-x divide-white/20 rounded-2xl py-4 text-center sm:inset-x-6 sm:bottom-6">
            <p>
              <span className="block text-2xl font-medium">{total}</span>
              <span className="text-[11px] text-white/75">localities</span>
            </p>
            <p>
              <span className="block text-2xl font-medium">3</span>
              <span className="text-[11px] text-white/75">zones</span>
            </p>
            <p>
              <span className="block text-2xl font-medium">7</span>
              <span className="text-[11px] text-white/75">days a week</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col">
          <p data-reveal className="eyebrow">
            Areas we serve
          </p>
          <h2 id="areas-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
            Home Shifting Near You in Mumbai, Navi Mumbai &amp; Thane
          </h2>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-4 max-w-[34rem] text-[15px] leading-relaxed">
            Our crews work across {total} localities of the Mumbai region. Pick your zone to see where we shift, and if
            your area isn&apos;t listed, call us. We most likely cover it.
          </p>

          {/* Zone tabs */}
          <div
            data-reveal
            style={{ ["--d" as string]: "220ms" }}
            role="tablist"
            aria-label="Zones"
            className="relative mt-8 grid w-full max-w-[30rem] grid-cols-3 rounded-full bg-panel p-1"
          >
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 rounded-full bg-ink shadow-[0_6px_16px_-8px_rgb(20_21_24/0.7)] transition-transform duration-500 ease-out-expo"
              style={{ width: "calc((100% - 8px) / 3)", transform: `translateX(${active * 100}%)` }}
            />
            {areaZones.map((z, i) => (
              <button
                key={z.id}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls={`zone-${z.id}`}
                onClick={() => setActive(i)}
                className={`relative z-10 h-10 rounded-full text-[13.5px] font-medium transition-colors duration-300 ${
                  i === active ? "text-white" : "text-ink-2 hover:text-ink"
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>

          <div id={`zone-${zone.id}`} role="tabpanel" key={zone.id} className="mt-7">
            <p className="max-w-[34rem] text-[14.5px] leading-relaxed text-body">{zone.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {zone.areas.map(([name, href], i) => (
                <li
                  key={href}
                  className="animate-[fade-up_0.6s_var(--ease-out-expo)_both]"
                  style={{ animationDelay: `${i * 45}ms` }}
                >
                  {isLive(href) ? (
                    <Link
                      href={href}
                      title={`Packers and movers in ${name}`}
                      className="group flex items-center gap-1.5 rounded-full border border-ink/25 bg-white py-2 pl-3 pr-4 text-[13.5px] font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white"
                    >
                      <MapPin className="size-3.5 text-accent transition-colors group-hover:text-white" />
                      {name}
                      <ArrowUpRight className="size-3.5 text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-white" />
                    </Link>
                  ) : (
                    <span className="flex items-center gap-1.5 rounded-full border border-line bg-white py-2 pl-3 pr-4 text-[13.5px] text-ink-2">
                      <MapPin className="size-3.5 text-accent" />
                      {name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {hubHref ? (
            <Link href={hubHref} className="link-arrow mt-auto pt-8 text-sm">
              All areas we serve <ArrowRight className="size-4" />
            </Link>
          ) : (
            <a href={site.phoneHref} className="link-arrow mt-auto pt-8 text-sm">
              <Phone className="size-4" /> Area not listed? Call {site.phones[0].short}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
