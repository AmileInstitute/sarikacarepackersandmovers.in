"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { formatDuration, type GalleryVideo } from "@/content/gallery";

/**
 * Video cards for the Gallery.
 *
 * Each card shows the poster frame until it is tapped; only then is the
 * <video> mounted, so no video bytes load with the page. One video plays at a
 * time: starting another unmounts the one that was playing.
 *
 * Phones and small tablets: a swipeable row (scroll-snap) so three tall clips
 * don't stack into three screens of scrolling. From md (768px) up: three columns.
 */
export function GalleryVideos({ videos }: { videos: GalleryVideo[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    // Negative margin = the `wrap` padding, so on phones the row scrolls edge to edge.
    <ul className="no-scrollbar -mx-[clamp(20px,6.5vw,88px)] flex snap-x snap-mandatory scroll-px-[clamp(20px,6.5vw,88px)] gap-3 overflow-x-auto px-[clamp(20px,6.5vw,88px)] pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 lg:gap-5">
      {videos.map((v, i) => {
        const active = playing === v.id;
        return (
          <li
            key={v.id}
            data-reveal
            style={{ ["--d" as string]: `${i * 110}ms` }}
            className="w-[74%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <figure>
              <div
                className="relative overflow-clip rounded-[20px] bg-ink md:rounded-[24px]"
                style={{ aspectRatio: `${v.poster.width} / ${v.poster.height}` }}
              >
                {active ? (
                  <video
                    ref={(el) => el?.focus({ preventScroll: true })}
                    src={v.src}
                    poster={v.poster.src}
                    width={v.poster.width}
                    height={v.poster.height}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    aria-label={v.title}
                    onEnded={() => setPlaying(null)}
                    className="absolute inset-0 size-full bg-black object-contain outline-none"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(v.id)}
                    aria-label={`Play video: ${v.title} (${formatDuration(v.duration)})`}
                    className="group absolute inset-0 block size-full text-left"
                  >
                    <Image
                      src={v.poster}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1280px) 360px, (min-width: 768px) 30vw, 74vw"
                      className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.045]"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-black/55 via-black/5 to-black/20 transition-opacity duration-700 group-hover:opacity-80"
                    />
                    <span className="glass-dark absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium tabular-nums md:left-4 md:top-4">
                      <Play className="size-3 fill-current" />
                      {formatDuration(v.duration)}
                    </span>
                    <span
                      aria-hidden
                      className="glass-dark absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-110 group-focus-visible:scale-110 md:size-[72px]"
                    >
                      <Play className="ml-0.5 size-6 fill-current" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 p-4 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white/80 md:p-5">
                      <span className="size-1.5 rounded-full bg-accent" />
                      {v.category}
                    </span>
                  </button>
                )}
              </div>
              <figcaption className="px-1 pt-4">
                <h3 className="text-[17px] font-medium leading-snug text-heading md:text-[18px]">{v.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed">{v.caption}</p>
                {v.service && (
                  <Link href={v.service.href} className="link-arrow mt-3 text-[13.5px]">
                    About our {v.service.label.toLowerCase()} <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
