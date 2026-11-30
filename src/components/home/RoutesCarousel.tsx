"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RouteCard } from "@/content/home";

type Card = RouteCard & { href: string };

export function RoutesCarousel({ routes, more }: { routes: Card[]; more: { href: string; label: string } }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 24), behavior: "smooth" });
  };

  return (
    <>
      <ul
        ref={track}
        className="no-scrollbar -mx-2 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-2 pb-6 pt-2"
        aria-label="Popular moving routes from Mumbai"
      >
        {routes.map((r, i) => (
          <li
            key={r.slug}
            data-reveal
            style={{ ["--d" as string]: `${Math.min(i, 4) * 90}ms` }}
            className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]"
          >
            <Link
              href={r.href}
              {...(r.href.startsWith("http")
                ? { target: "_blank", rel: "noopener", "aria-label": `Get a WhatsApp quote for a move from Mumbai to ${r.city}` }
                : {})}
              className="group relative block aspect-[3/4] overflow-hidden rounded-[18px] bg-ink shadow-[0_14px_30px_-20px_rgb(20_21_24/0.6)] transition-all duration-700 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-24px_rgb(20_21_24/0.55)]"
            >
              <Image
                src={r.image}
                alt={`${r.city} — moving destination from Mumbai`}
                fill
                sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 78vw"
                className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.08]"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.05)_30%,rgb(0_0_0/0.72)_100%)] transition-opacity duration-700 group-hover:opacity-90" />

              <span className="glass-dark absolute right-3 top-3 rounded-full px-3 py-1.5 text-[11px] font-medium">
                <span className="text-white/75">transit </span>
                {r.transit}
              </span>

              <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="block text-[22px] font-medium leading-tight">
                  <span className="sr-only">Mumbai to </span>
                  {r.city}
                </span>
                <span className="mt-1.5 flex items-center gap-2 text-[13px] text-white/85">
                  {r.via}
                  <span className="h-3 w-px bg-white/50" />
                  {r.km}
                </span>
                <span className="mt-1.5 flex items-center gap-1.5 text-[13px] text-white/85">
                  <MapPin className="size-4 fill-accent text-white" strokeWidth={1.5} />
                  {r.state}
                </span>
              </span>

              <span className="absolute right-4 bottom-5 grid size-10 translate-y-3 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center gap-6">
        <Link href={more.href} className="btn btn-ink h-10 px-5 text-[13px]">
          {more.label} <ArrowRight className="size-4" />
        </Link>
        <div className="relative hidden h-[3px] flex-1 overflow-hidden rounded-full bg-[#d9d9df] sm:block" aria-hidden>
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-ink transition-[width] duration-300"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <div className="ml-auto flex gap-2.5 sm:ml-0">
          <button type="button" className="icon-btn" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous routes">
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" className="icon-btn" onClick={() => step(1)} disabled={edge.end} aria-label="Next routes">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </>
  );
}
