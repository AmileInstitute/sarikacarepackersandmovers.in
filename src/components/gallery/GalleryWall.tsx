"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { GalleryCategory, GalleryPhoto } from "@/content/gallery";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The photo wall + lightbox.
 *
 * Wall: a justified layout. Every tile in a row has the same height and its
 * width follows the photo's own shape (flex-grow = aspect ratio), so tall and
 * wide photos sit side by side uncropped, whatever the mix. Rows wrap as the
 * screen narrows.
 *
 * Lightbox: a native <dialog> (focus trap, Esc to close, inert page behind)
 * that takes the middle of the screen, not all of it: the page stays visible,
 * dimmed and blurred, around it. Arrow keys / swipe / buttons step through the
 * photos of the current filter.
 */
export function GalleryWall({ photos, categories }: { photos: GalleryPhoto[]; categories: GalleryCategory[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const shown = filter === "All" ? photos : photos.filter((p) => p.category === filter);
  const current = open === null ? null : shown[open];

  const show = (i: number) => setOpen(i);
  const close = () => dialogRef.current?.close();

  // Open the dialog after its content has rendered, so focus lands on the close button.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open !== null && dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }, [open]);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + shown.length) % shown.length)),
    [shown.length],
  );

  // While the lightbox is open: lock page scroll, arrow keys step through photos.
  useEffect(() => {
    if (open === null) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const chips: { label: GalleryCategory | "All"; count: number }[] = [
    { label: "All", count: photos.length },
    ...categories.map((c) => ({ label: c, count: photos.filter((p) => p.category === c).length })),
  ];

  return (
    <>
      {/* Filter */}
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {chips.map((c) => {
          const active = filter === c.label;
          return (
            <button
              key={c.label}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c.label)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[13.5px] font-medium transition-all duration-500 ease-out-expo ${
                active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:-translate-y-0.5 hover:border-ink"
              }`}
            >
              {c.label}
              <span
                className={`grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] tabular-nums ${
                  active ? "bg-white/15 text-white" : "bg-panel text-muted"
                }`}
              >
                {c.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Wall */}
      <ul key={filter} className="gallery-wall mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4">
        {shown.map((p, i) => {
          const ratio = p.image.width / p.image.height;
          return (
            <li
              key={p.id}
              className="hero-fade min-w-0"
              style={
                {
                  flexGrow: ratio * 100,
                  flexBasis: `calc(${ratio} * var(--row-h))`,
                  ["--d"]: `${Math.min(i, 8) * 90}ms`,
                } as CSSProperties
              }
            >
              <button
                type="button"
                onClick={() => show(i)}
                aria-label={`Open photo ${i + 1} of ${shown.length}: ${p.title}`}
                className="group relative block w-full overflow-clip rounded-[20px] bg-panel text-left md:rounded-[24px]"
                style={{ aspectRatio: `${p.image.width} / ${p.image.height}` }}
              >
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1280px) 760px, (min-width: 768px) 60vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.045]"
                />
                {/* Readability gradient for the caption, strongest on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-black/70 via-black/25 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100"
                />
                <span className="glass-dark absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11.5px] font-medium tabular-nums md:left-4 md:top-4">
                  {pad(i + 1)}
                  <span className="text-white/60"> / {pad(shown.length)}</span>
                </span>
                <span
                  aria-hidden
                  className="glass-dark absolute right-3 top-3 grid size-10 scale-75 place-items-center rounded-full opacity-0 transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 md:right-4 md:top-4"
                >
                  <Expand className="size-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-white md:p-6">
                  <span className="flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white/70">
                    <span className="size-1.5 rounded-full bg-accent" />
                    {p.category}
                  </span>
                  <span className="mt-1.5 block text-[17px] font-medium leading-snug md:text-[20px]">{p.title}</span>
                  <span className="mt-1 line-clamp-2 max-w-[34rem] text-[13px] leading-relaxed text-white/75 transition-all duration-700 ease-out-expo md:max-h-0 md:opacity-0 md:group-hover:max-h-12 md:group-hover:opacity-100">
                    {p.caption}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
        {/* Keeps an unfinished last row at its natural height instead of stretching it,
            once the wall has enough photos to run over several rows. */}
        {shown.length > 4 && <li aria-hidden className="grow-[999]" />}
      </ul>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={current ? current.title : "Photo viewer"}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A click on the dimmed area around the frame lands on the dialog itself.
          if (e.target === e.currentTarget) close();
        }}
        className="lightbox m-auto max-h-none max-w-none overflow-visible bg-transparent p-0"
      >
        {current && (
          <div className="relative flex max-h-[calc(100svh-32px)] w-fit max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-[24px] bg-white p-2.5 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.6)] md:rounded-[28px] md:p-3 lg:flex-row">
            <div
              className="relative grid min-h-0 place-items-center overflow-clip rounded-[18px] bg-panel md:rounded-[20px]"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <Image
                key={current.id}
                src={current.image}
                alt={current.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 820px, 92vw"
                className="lightbox-img lightbox-photo block h-auto"
                style={{ ["--r" as string]: current.image.width / current.image.height }}
              />
            </div>

            <div className="flex w-full min-w-0 shrink-0 flex-col gap-4 px-2 pb-1 pt-4 lg:w-[300px] lg:px-5 lg:py-4">
              <div key={current.id} className="lightbox-img min-w-0">
                <p className="eyebrow">{current.category}</p>
                <h2 className="mt-2 text-[19px] font-medium leading-snug text-heading md:text-[22px]">{current.title}</h2>
                <p className="mt-2 max-w-[36rem] text-[14px] leading-relaxed">{current.caption}</p>
                {current.service && (
                  <Link href={current.service.href} className="link-arrow mt-4 text-[13.5px]">
                    About our {current.service.label.toLowerCase()} <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="text-[13px] tabular-nums text-muted">
                  <span className="font-medium text-ink">{pad((open ?? 0) + 1)}</span> / {pad(shown.length)}
                </span>
                {shown.length > 1 && (
                  <div className="flex gap-2">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="icon-btn">
                      <ArrowLeft className="size-4" />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next photo" className="icon-btn">
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="glass absolute right-5 top-5 grid size-10 place-items-center rounded-full text-ink transition-transform duration-500 ease-out-expo hover:rotate-90 md:right-6 md:top-6"
            >
              <X className="size-[18px]" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
