"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchItem } from "@/content/nav";

const popular = ["Home Shifting", "Mumbai to Pune", "Packers and movers in Thane", "Car Transport", "Mumbai to Bangalore"];

export function SearchBox({
  items: searchIndex,
  className = "",
  onNavigate,
}: {
  items: SearchItem[];
  className?: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const listId = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.filter((i) => popular.includes(i.label));
    return searchIndex.filter((i) => i.label.toLowerCase().includes(q)).slice(0, 7);
  }, [query, searchIndex]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(href);
  };

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search services, areas or cities
      </label>
      <div className="group flex h-11 items-center gap-2 rounded-full bg-panel pl-5 pr-2 transition-all duration-500 focus-within:bg-white focus-within:shadow-[0_0_0_1px_var(--color-line),0_8px_24px_-12px_rgb(20_21_24/0.25)] hover:bg-[#e6e6eb]">
        <input
          id={`${listId}-input`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          value={query}
          placeholder="Search a service, area or city…"
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              go(results[active].href);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className="h-full w-full min-w-0 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
        />
        <span className="grid size-8 shrink-0 place-items-center rounded-full text-ink-2 transition-colors duration-300 group-focus-within:bg-ink group-focus-within:text-white">
          <Search className="size-4" strokeWidth={2} />
        </span>
      </div>

      <div
        id={listId}
        role="listbox"
        className={`glass absolute left-0 right-0 top-[calc(100%+10px)] z-50 origin-top rounded-2xl p-2 transition-all duration-300 ease-out ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"
        }`}
      >
        <p className="px-3 pb-1 pt-2 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
          {query ? "Results" : "Popular searches"}
        </p>
        {results.length === 0 ? (
          <p className="px-3 py-3 text-sm text-body">No match. Try “Pune”, “Thane” or “car”.</p>
        ) : (
          results.map((r, i) => (
            <Link
              key={r.href + r.label}
              href={r.href}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={(e) => {
                e.preventDefault();
                go(r.href);
              }}
              className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                i === active ? "bg-ink text-white" : "text-ink-2"
              }`}
            >
              <span className="truncate">{r.label}</span>
              <span className={`flex shrink-0 items-center gap-1 text-[11px] ${i === active ? "text-white/70" : "text-muted"}`}>
                {r.group}
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
