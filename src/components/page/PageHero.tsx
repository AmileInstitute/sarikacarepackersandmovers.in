import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export type Crumb = { name: string; href: string };

/**
 * Hero for inner pages: an inset grey panel (same language as the home hero,
 * without the photo) with breadcrumbs, eyebrow, H1, intro and optional aside.
 */
export function PageHero({
  trail,
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  trail: Crumb[];
  eyebrow: string;
  title: string;
  intro: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="shell pt-1">
      <div className="relative isolate overflow-clip rounded-[22px] bg-panel md:rounded-[28px]">
        <div aria-hidden className="absolute -right-24 -top-32 -z-10 size-[30rem] rounded-full bg-white/80 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 left-1/3 -z-10 size-[22rem] rounded-full bg-white/50 blur-3xl" />
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.18em] right-4 -z-10 select-none whitespace-nowrap text-[clamp(5rem,14vw,12rem)] font-semibold leading-none tracking-[-0.04em] text-white/70"
        >
          care
        </p>

        <div
          className={`wrap grid gap-10 py-10 md:py-16 ${aside ? "lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" : ""}`}
        >
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="hero-fade" style={{ ["--d" as string]: "100ms" }}>
              <ol className="flex flex-wrap items-center gap-1 text-[13px] text-muted">
                {[{ name: "Home", href: "/" }, ...trail].map((c, i, all) => {
                  const last = i === all.length - 1;
                  return (
                    <li key={c.href} className="flex items-center gap-1">
                      {last ? (
                        <span aria-current="page" className="text-ink-2">
                          {c.name}
                        </span>
                      ) : (
                        <>
                          <Link href={c.href} className="transition-colors hover:text-ink">
                            {c.name}
                          </Link>
                          <ChevronRight className="size-3.5" />
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            <p className="eyebrow hero-fade mt-8 md:mt-10" style={{ ["--d" as string]: "180ms" }}>
              {eyebrow}
            </p>
            <h1
              id="page-title"
              className="hero-fade mt-4 max-w-[46rem] text-[clamp(2.1rem,1.35rem+2.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-heading"
              style={{ ["--d" as string]: "260ms" }}
            >
              {title}
            </h1>
            <div
              className="hero-fade mt-5 max-w-[40rem] text-[16px] leading-relaxed text-body"
              style={{ ["--d" as string]: "340ms" }}
            >
              {intro}
            </div>
            {children && (
              <div className="hero-fade mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "420ms" }}>
                {children}
              </div>
            )}
          </div>

          {aside && (
            <div className="hero-fade min-w-0" style={{ ["--d" as string]: "480ms" }}>
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
