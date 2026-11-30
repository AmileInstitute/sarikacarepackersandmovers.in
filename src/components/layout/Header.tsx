"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { SearchItem } from "@/content/nav";
import { site, whatsappLink, type NavItem } from "@/content/site";
import { WhatsappIcon } from "@/components/ui/icons";
import { SearchBox } from "./SearchBox";

/** `mainNav` and `searchIndex` come from the layout (server), since content/nav.ts is server-only. */
export function Header({ mainNav, searchIndex }: { mainNav: NavItem[]; searchIndex: SearchItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
    {/* Contact strip: scrolls away, the sticky header below stays */}
    <div className="hidden border-b border-line/70 bg-white md:block">
      <div className="flex h-9 items-center justify-between gap-6 px-2.5 text-[12.5px] text-muted">
        <a
          href={site.map.link}
          target="_blank"
          rel="noopener"
          className="group flex min-w-0 items-center gap-1.5 transition-colors hover:text-ink"
        >
          <MapPin className="size-3.5 shrink-0 text-accent" />
          <span className="truncate">
            {site.address.unit}, {site.address.building}, Sector 17, {site.address.short}
          </span>
        </a>
        <div className="flex shrink-0 items-center gap-5">
          <span className="hidden items-center gap-1.5 xl:flex">
            <Clock className="size-3.5" /> {site.hours}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone className="size-3.5" />
            {site.phones.map((p, i) => (
              <span key={p.href}>
                {i > 0 && <span className="mr-1.5 text-line">/</span>}
                <a href={p.href} className="font-medium text-ink-2 transition-colors hover:text-accent">
                  {p.short}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
    {/* Full hero width at the top; squeezes into a floating glass bar on scroll (styles: .site-header in globals.css) */}
    <header data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-50">
      <div className="site-header-bar flex items-center gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0 transition-opacity hover:opacity-80">
          <Image
            src="/brand/logo.png"
            alt={site.name}
            width={190}
            height={48}
            priority
            className={`w-auto transition-[height] duration-700 ease-out-expo ${scrolled ? "h-9" : "h-10 md:h-11"}`}
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="ml-2 hidden shrink-0 lg:block xl:ml-4">
          <ul className="flex items-center gap-6 xl:gap-7">
            {mainNav.map((item) => {
              const current = item.href === pathname || Boolean(item.children?.some((c) => c.href === pathname));
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className="nav-link flex items-center gap-1 whitespace-nowrap py-2"
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="size-3.5 transition-transform duration-500 group-hover:rotate-180" />
                    )}
                  </Link>

                  {item.children && (
                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-out group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div
                        className={`glass grid gap-1 rounded-2xl p-2 ${
                          item.children.length > 4 ? "w-[560px] grid-cols-2" : "w-[340px]"
                        }`}
                      >
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            className="group/item flex items-start justify-between gap-3 rounded-xl px-3.5 py-3 transition-colors duration-300 hover:bg-white"
                          >
                            <span>
                              <span className="block text-sm font-medium text-ink">{c.label}</span>
                              {c.note && <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{c.note}</span>}
                            </span>
                            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted opacity-0 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:text-accent group-hover/item:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-3">
          <SearchBox items={searchIndex} className="hidden min-w-[200px] max-w-[380px] flex-1 xl:block" />
          <Link href="/#quote" className="btn btn-ink hidden shrink-0 sm:inline-flex">
            Get a Quote
          </Link>
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.shortName} on ${site.phone}`}
            className="grid size-11 place-items-center rounded-full bg-panel text-ink transition-colors hover:bg-ink hover:text-white lg:hidden"
          >
            <Phone className="size-[18px]" />
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full bg-panel text-ink transition-colors hover:bg-ink hover:text-white lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — kept outside <header> so its backdrop-filter doesn't trap `position: fixed` */}
      <div
        className={`fixed inset-0 z-40 overflow-y-auto bg-white/85 pt-[84px] backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="shell flex min-h-full flex-col gap-6 pb-8 pt-2">
          <SearchBox items={searchIndex} onNavigate={() => setMenuOpen(false)} />
          <ul className="divide-y divide-line">
            {mainNav.map((item, i) => (
              <li
                key={item.label}
                style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms" }}
                className={`transition-all duration-500 ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
              >
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-2xl font-medium text-ink"
                >
                  {item.label}
                  <ArrowRight className="size-5 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3">
            <Link href="/#quote" onClick={() => setMenuOpen(false)} className="btn btn-ink h-12">
              Get a Free Quote <ArrowRight className="size-4" />
            </Link>
            <div className="grid grid-cols-2 gap-3">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="btn btn-line h-12 px-3">
                  <Phone className="size-4" /> {p.short}
                </a>
              ))}
            </div>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-line h-12">
              <WhatsappIcon className="size-4" /> WhatsApp us
            </a>
            <a
              href={site.map.link}
              target="_blank"
              rel="noopener"
              className="mt-1 flex items-start gap-2.5 rounded-2xl bg-panel p-4 text-[13px] leading-snug text-body"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>
                <span className="block font-medium text-ink">Our office</span>
                {site.address.full}
              </span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
