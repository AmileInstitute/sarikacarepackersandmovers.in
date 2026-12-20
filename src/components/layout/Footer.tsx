import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { footerNav, type MaybeLink } from "@/content/nav";
import { site, whatsappLink } from "@/content/site";
import { FacebookIcon, InstagramIcon, WhatsappIcon, XIcon, YoutubeIcon } from "@/components/ui/icons";

const marqueeWords = [
  "Home Shifting",
  "Office Relocation",
  "Packing & Unpacking",
  "Car Transport",
  "Bike Transport",
  "Storage",
  "Intercity Moves",
];

// Same edge-to-edge frame as the home hero (10px side gutter, no max-width), so the
// footer panel reads as wide as the hero on every screen. Content inside stays on a
// generous fluid measure instead of the narrow 1280px .wrap.
const inner = "mx-auto w-full max-w-[1680px] px-6 sm:px-10 lg:px-14 xl:px-20";

// Only profiles with a real URL in site.ts are shown.
const socials = [
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "X", href: site.socials.x, Icon: XIcon },
  { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: site.socials.youtube, Icon: YoutubeIcon },
].filter((s): s is typeof s & { href: string } => Boolean(s.href));

function Column({
  title,
  links,
  more,
}: {
  title: string;
  links: MaybeLink[];
  more?: { label: string; href: string };
}) {
  return (
    <div>
      <h3 className="text-[13px] font-medium uppercase tracking-[0.12em] text-white/45">{title}</h3>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.label} className="text-[14px]">
            {l.href ? (
              <Link
                href={l.href}
                className="group inline-flex items-center gap-1 text-white/75 transition-colors duration-300 hover:text-white"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_1px]">
                  {l.label}
                </span>
              </Link>
            ) : (
              // Page not built yet: plain text, never a dead link.
              <span className="text-white/55">{l.label}</span>
            )}
          </li>
        ))}
        {more && (
          <li className="pt-1 text-[14px]">
            <Link href={more.href} className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-white/80">
              {more.label} <ArrowUpRight className="size-3.5 text-accent" />
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = 2026;
  const contacts = [
    { label: "Call", value: site.phones[0].display, href: site.phones[0].href, Icon: Phone },
    { label: "Alternate", value: site.phones[1].display, href: site.phones[1].href, Icon: Phone },
    { label: "WhatsApp", value: "Chat with us", href: whatsappLink(), Icon: WhatsappIcon, external: true },
    { label: "Directions", value: "Roadpali, Kalamboli", href: site.map.link, Icon: MapPin, external: true },
  ];

  return (
    <footer className="px-2.5 pb-2.5 pt-4" aria-label="Site footer">
      <div className="relative isolate overflow-clip rounded-[22px] bg-ink text-white md:rounded-[28px]">
        <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 -left-20 -z-10 size-[26rem] rounded-full bg-white/5 blur-3xl" />

        {/* Marquee */}
        <div className="marquee overflow-hidden border-b border-white/10 py-6" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {marqueeWords.map((w) => (
                  <span key={w + dup} className="flex items-center">
                    <span className="px-8 text-[clamp(1.75rem,3.4vw,3rem)] font-medium tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.35)] transition-colors duration-500 hover:text-white">
                      {w}
                    </span>
                    <span className="size-2 rounded-full bg-accent" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={`${inner} py-14 md:py-20`}>
          <div className="grid gap-12 xl:grid-cols-[1.2fr_2fr]">
            <div>
              <Link href="/" aria-label={`${site.name} home`} className="inline-block">
                <Image src="/brand/logo-light.png" alt={site.name} width={190} height={48} className="h-12 w-auto" />
              </Link>
              <p className="mt-6 max-w-[22rem] text-[14px] leading-relaxed text-white/65">
                Sarika Care packs and moves homes, offices and vehicles across Mumbai, Navi Mumbai and Thane, and takes
                households to 23 cities across India.
              </p>
              <address className="mt-6 flex max-w-[22rem] items-start gap-2.5 text-[13.5px] not-italic leading-relaxed text-white/75">
                <MapPin className="mt-1 size-4 shrink-0 text-accent" />
                <span>
                  <span className="block font-medium text-white">{site.legalName}</span>
                  {site.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </address>
              {socials.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Sarika Care on ${label}`}
                      className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-white hover:bg-white hover:text-ink"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
              )}
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
              <Column title="Services" links={footerNav.services} />
              <Column title="Areas" links={footerNav.areas.links} more={footerNav.areas.more} />
              <Column title="Routes" links={footerNav.routes.links} more={footerNav.routes.more} />
              <Column title="Company" links={footerNav.company} />
            </div>
          </div>

          {/* Contact tiles */}
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {contacts.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-sm transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition-colors duration-500 group-hover:bg-white group-hover:text-ink">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-white/45">{label}</span>
                    <span className="block truncate text-[14px] text-white/90">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${inner} flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-[13px] text-white/50 md:flex-row`}>
          <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
            <p>
              © {year} {site.name}. All rights reserved.
            </p>
            <p className="text-[12.5px] text-white/45">
              Designed and Developed by{" "}
              <a
                href="https://www.marketingpulse.in/web-design-development"
                target="_blank"
                rel="noopener"
                className="text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Marketing Pulse
              </a>
            </p>
          </div>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
