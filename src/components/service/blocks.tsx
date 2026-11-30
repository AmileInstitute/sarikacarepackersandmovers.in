import { Check, Info, Minus, X } from "lucide-react";
import { Icon } from "@/components/ui/icons";
import type { Card, Chart, ServiceSection, Step, Table } from "@/content/services/types";
import { Rich } from "./Rich";

/* Building blocks for service pages. All server components: every word,
   table and chart is in the initial HTML. */

type Tone = NonNullable<ServiceSection["tone"]>;

export function Paras({ items, tone = "plain" }: { items: string[]; tone?: Tone }) {
  return (
    <>
      {items.map((t, i) => (
        <p key={i} className={`mt-4 text-[15.5px] leading-[1.75] ${tone === "ink" ? "text-white/75" : "text-body"}`}>
          <Rich text={t} />
        </p>
      ))}
    </>
  );
}

export function List({ list, tone = "plain" }: { list: NonNullable<ServiceSection["list"]>; tone?: Tone }) {
  const style = list.style ?? "check";
  const Mark = style === "check" ? Check : style === "cross" ? X : Minus;
  const dark = tone === "ink";
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {list.items.map((t, i) => (
        <li
          key={i}
          className={`flex gap-3 rounded-2xl p-4 text-[14.5px] leading-relaxed ${
            dark ? "bg-white/[0.05] text-white/80" : tone === "panel" ? "bg-white" : "bg-panel-2"
          }`}
        >
          <span
            className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${
              style === "cross"
                ? "bg-accent-soft text-accent"
                : dark
                  ? "bg-white text-ink"
                  : "bg-ink text-white"
            }`}
          >
            <Mark className="size-3.5" strokeWidth={3} />
          </span>
          <span>
            <Rich text={t} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function DataTable({ table, tone = "plain" }: { table: Table; tone?: Tone }) {
  return (
    <figure className={`mt-7 overflow-hidden rounded-[18px] p-2 ${tone === "panel" ? "bg-white" : "border border-line bg-white"}`}>
      <figcaption className="px-3 pb-1 pt-3 text-[13px] font-medium text-heading sm:px-4">{table.caption}</figcaption>
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[520px] border-separate border-spacing-0 text-left text-[14px]">
          <thead>
            <tr>
              {table.columns.map((c) => (
                <th key={c} scope="col" className="px-3 py-3 text-[11.5px] font-medium uppercase tracking-[0.08em] text-muted sm:px-4">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} className="group">
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th
                      key={c}
                      scope="row"
                      className="rounded-l-xl border-t border-line px-3 py-3.5 align-top font-medium text-heading transition-colors group-hover:border-transparent group-hover:bg-panel-2 sm:px-4"
                    >
                      <Rich text={cell} />
                    </th>
                  ) : (
                    <td
                      key={c}
                      className="border-t border-line px-3 py-3.5 align-top tabular-nums text-ink-2 transition-colors last:rounded-r-xl group-hover:border-transparent group-hover:bg-panel-2 sm:px-4"
                    >
                      <Rich text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="flex gap-2 px-3 pb-3 pt-3 text-xs leading-relaxed text-muted sm:px-4">
          <Info className="mt-px size-3.5 shrink-0" />
          <span>
            <Rich text={table.note} />
          </span>
        </p>
      )}
    </figure>
  );
}

/** Greys from dark to light, so a split bar reads without leaning on the red accent. */
const SPLIT_SHADES = ["#141518", "#4a4e57", "#6e7480", "#9a9fa8", "#c4c7ce", "#dcdde2"];

export function ChartBlock({ chart, tone = "plain" }: { chart: Chart; tone?: Tone }) {
  const frame = tone === "panel" ? "bg-white" : "border border-line bg-white";

  if (chart.kind === "split") {
    return (
      <figure data-reveal className={`chart mt-7 rounded-[18px] p-5 sm:p-6 ${frame}`}>
        <figcaption className="text-[13px] font-medium text-heading">{chart.title}</figcaption>
        <div className="mt-5 h-4 w-full overflow-hidden rounded-full bg-panel" aria-hidden>
          <div className="chart-grow flex h-full w-full gap-[2px]">
            {chart.parts.map((p, i) => (
              <span key={p.label} className="h-full" style={{ width: `${p.value}%`, background: SPLIT_SHADES[i % SPLIT_SHADES.length] }} />
            ))}
          </div>
        </div>
        <ul className="mt-5 grid gap-x-6 gap-y-2.5 text-[13.5px] sm:grid-cols-2">
          {chart.parts.map((p, i) => (
            <li key={p.label} className="flex items-center gap-2.5">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: SPLIT_SHADES[i % SPLIT_SHADES.length] }} />
              <span className="text-body">{p.label}</span>
              <span className="ml-auto font-medium tabular-nums text-heading">{p.value}%</span>
            </li>
          ))}
        </ul>
        {chart.note && <p className="mt-4 text-xs leading-relaxed text-muted">{chart.note}</p>}
      </figure>
    );
  }

  const max = Math.max(...chart.bars.map((b) => b.value));
  return (
    <figure data-reveal className={`chart mt-7 rounded-[18px] p-5 sm:p-6 ${frame}`}>
      <figcaption className="text-[13px] font-medium text-heading">{chart.title}</figcaption>
      <ul className="mt-5 space-y-3.5">
        {chart.bars.map((b, i) => (
          <li key={b.label} className="grid grid-cols-[minmax(6.5rem,9.5rem)_1fr] items-center gap-3 text-[13.5px] sm:gap-4">
            <span className="leading-snug text-body">{b.label}</span>
            <span className="flex items-center gap-3">
              <span className="relative h-3 flex-1 overflow-hidden rounded-full bg-panel">
                <span
                  className={`chart-grow absolute inset-y-0 left-0 rounded-full ${b.highlight ? "bg-ink" : "bg-slate"}`}
                  style={{ width: `${Math.max(4, (b.value / max) * 100)}%`, ["--i" as string]: i }}
                />
              </span>
              <span className="min-w-[4.5rem] text-right font-medium tabular-nums text-heading">
                {b.display ?? `${b.value}${chart.unit ?? ""}`}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {chart.note && <p className="mt-5 text-xs leading-relaxed text-muted">{chart.note}</p>}
    </figure>
  );
}

export function Cards({ cards, tone = "plain" }: { cards: Card[]; tone?: Tone }) {
  const dark = tone === "ink";
  return (
    <ul className={`mt-7 grid gap-3 ${cards.length % 3 === 0 ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2"}`}>
      {cards.map((c, i) => (
        <li
          key={c.title}
          data-reveal
          style={{ ["--d" as string]: `${Math.min(i, 5) * 70}ms` }}
          className={`group flex flex-col rounded-[20px] p-5 transition-colors duration-500 sm:p-6 ${
            dark
              ? "border border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"
              : tone === "panel"
                ? "bg-white"
                : "border border-line bg-white hover:border-transparent hover:bg-panel-2"
          }`}
        >
          <span className="flex items-start justify-between gap-3">
            {c.icon ? (
              <span
                className={`grid size-10 place-items-center rounded-xl transition-colors duration-500 ${
                  dark ? "bg-white/10 text-white" : "bg-panel text-ink group-hover:bg-ink group-hover:text-white"
                }`}
              >
                <Icon name={c.icon} className="size-[18px]" strokeWidth={1.75} />
              </span>
            ) : (
              <span className={`text-[12px] tabular-nums ${dark ? "text-white/45" : "text-muted"}`}>0{i + 1}</span>
            )}
            {c.meta && (
              <span
                className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${dark ? "bg-white/10 text-white/80" : "bg-panel text-ink-2"}`}
              >
                {c.meta}
              </span>
            )}
          </span>
          <h3 className={`mt-5 text-[16.5px] font-medium ${dark ? "text-white" : "text-heading"}`}>{c.title}</h3>
          <p className={`mt-2 text-[14px] leading-relaxed ${dark ? "text-white/70" : "text-body"}`}>
            <Rich text={c.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ steps, tone = "plain" }: { steps: Step[]; tone?: Tone }) {
  const dark = tone === "ink";
  return (
    <ol className="relative mt-8 space-y-3">
      {steps.map((s, i) => (
        <li
          key={s.title}
          data-reveal="left"
          style={{ ["--d" as string]: `${Math.min(i, 6) * 80}ms` }}
          className={`grid grid-cols-[2.5rem_1fr] gap-4 rounded-[20px] p-4 sm:grid-cols-[3rem_1fr] sm:p-5 ${
            dark ? "bg-white/[0.04]" : tone === "panel" ? "bg-white" : "bg-panel-2"
          }`}
        >
          <span
            className={`grid size-10 place-items-center rounded-full text-[13px] font-medium tabular-nums sm:size-11 ${
              dark ? "bg-white text-ink" : "bg-ink text-white"
            }`}
          >
            {i + 1}
          </span>
          <div className="min-w-0 pt-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className={`text-[16px] font-medium ${dark ? "text-white" : "text-heading"}`}>{s.title}</h3>
              {s.time && <span className={`text-[12.5px] tabular-nums ${dark ? "text-white/50" : "text-muted"}`}>{s.time}</span>}
            </div>
            <p className={`mt-1.5 text-[14px] leading-relaxed ${dark ? "text-white/70" : "text-body"}`}>
              <Rich text={s.text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Callout({ title, text, tone = "plain" }: { title: string; text: string; tone?: Tone }) {
  const dark = tone === "ink";
  return (
    <aside
      className={`mt-7 flex gap-4 rounded-[20px] border-l-[3px] border-accent p-5 sm:p-6 ${
        dark ? "bg-white/[0.06]" : tone === "panel" ? "bg-white" : "bg-panel"
      }`}
    >
      <div>
        <p className={`font-medium ${dark ? "text-white" : "text-heading"}`}>{title}</p>
        <p className={`mt-1.5 text-[14.5px] leading-relaxed ${dark ? "text-white/75" : "text-body"}`}>
          <Rich text={text} />
        </p>
      </div>
    </aside>
  );
}
