"use client";

import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { useState } from "react";
import { pricing } from "@/content/home";

const tabs = [pricing.homes, pricing.vehicles];

export function Pricing() {
  const [active, setActive] = useState(0);
  const table = tabs[active];

  return (
    <section aria-labelledby="pricing-title" className="shell">
      <div className="rounded-[22px] bg-panel py-14 md:rounded-[28px] md:py-20">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p data-reveal className="eyebrow">
                Pricing
              </p>
              <h2 id="pricing-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
                Packers and Movers Charges in Mumbai
              </h2>
            </div>
            <p data-reveal style={{ ["--d" as string]: "160ms" }} className="max-w-[26rem] text-[14.5px] leading-relaxed">
              Typical ranges with packing material, labour and transport included. Your exact amount comes in a written
              quote once we know what you&apos;re moving.
            </p>
          </div>

          <div className="mt-10 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
            <div data-reveal className="overflow-hidden rounded-[18px] bg-white p-2 shadow-[0_1px_0_rgb(20_21_24/0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 pb-2 sm:p-4">
                <div role="tablist" aria-label="Price tables" className="relative grid grid-cols-2 rounded-full bg-panel p-1">
                  <span
                    aria-hidden
                    className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-500 ease-out-expo"
                    style={{ transform: `translateX(${active * 100}%)` }}
                  />
                  {tabs.map((t, i) => (
                    <button
                      key={t.label}
                      type="button"
                      role="tab"
                      aria-selected={i === active}
                      onClick={() => setActive(i)}
                      className={`relative z-10 h-9 rounded-full px-5 text-[13px] font-medium transition-colors duration-300 ${
                        i === active ? "text-white" : "text-ink-2"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted">{table.caption}</p>
              </div>

              <div className="no-scrollbar overflow-x-auto">
                <table key={active} className="w-full min-w-[560px] border-separate border-spacing-0 text-left text-[14px]">
                  <caption className="sr-only">{table.caption}</caption>
                  <thead>
                    <tr>
                      {table.columns.map((c) => (
                        <th key={c} scope="col" className="px-4 py-3 text-xs font-medium uppercase tracking-[0.08em] text-muted sm:px-5">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, r) => (
                      <tr
                        key={row[0]}
                        className="group animate-[fade-up_0.55s_var(--ease-out-expo)_both] transition-colors"
                        style={{ animationDelay: `${r * 60}ms` }}
                      >
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th
                              key={c}
                              scope="row"
                              className="whitespace-nowrap rounded-l-xl border-t border-line px-4 py-4 font-medium text-heading transition-colors group-hover:border-transparent group-hover:bg-panel-2 sm:px-5"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td
                              key={c}
                              className="whitespace-nowrap border-t border-line px-4 py-4 tabular-nums text-ink-2 transition-colors last:rounded-r-xl group-hover:border-transparent group-hover:bg-panel-2 sm:px-5"
                            >
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="flex gap-2 px-4 pb-4 pt-3 text-xs leading-relaxed text-muted sm:px-5">
                <Info className="mt-px size-3.5 shrink-0" />
                {table.note}
              </p>
            </div>

            <div
              data-reveal
              style={{ ["--d" as string]: "120ms" }}
              className="relative flex flex-col overflow-hidden rounded-[18px] bg-slate p-7 text-white"
            >
              <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10 blur-2xl" />
              <h3 className="relative text-xl font-medium">What decides your price</h3>
              <ol className="relative mt-5 space-y-4">
                {pricing.factors.map((f, i) => (
                  <li key={f} className="flex gap-3.5 text-[14.5px] leading-snug text-white/90">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/35 text-xs font-medium">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{f}</span>
                  </li>
                ))}
              </ol>
              <Link href="#quote" className="btn btn-white relative mt-8 self-start xl:mt-auto">
                Get my exact price <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
