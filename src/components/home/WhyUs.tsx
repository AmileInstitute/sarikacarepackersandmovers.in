import Image from "next/image";
import Link from "next/link";
import { why } from "@/content/home";
import { site } from "@/content/site";
import { CountUp } from "@/components/ui/CountUp";
import { FacebookIcon, Icon, InstagramIcon, XIcon, YoutubeIcon } from "@/components/ui/icons";

// Only profiles with a real URL in site.ts are shown.
const socials = [
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "X", href: site.socials.x, Icon: XIcon },
  { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: site.socials.youtube, Icon: YoutubeIcon },
].filter((s): s is typeof s & { href: string } => Boolean(s.href));

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="wrap py-20 md:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_1fr] lg:gap-20">
        <div>
          <p data-reveal className="eyebrow">
            {why.eyebrow}
          </p>
          <h2 id="why-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-4 max-w-[34rem]">
            {why.title}
          </h2>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-5 max-w-[34rem] text-[15.5px] leading-relaxed">
            {why.intro}
          </p>

          {socials.length > 0 && (
          <ul data-reveal style={{ ["--d" as string]: "240ms" }} className="mt-7 flex items-center gap-2">
            {socials.map(({ label, href, Icon: S }) => (
              <li key={label}>
                <Link
                  href={href}
                  aria-label={`Sarika Care on ${label}`}
                  target="_blank"
                  rel="noopener"
                  className="grid size-10 place-items-center rounded-full text-ink transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:bg-ink hover:text-white"
                >
                  <S className="size-5" />
                </Link>
              </li>
            ))}
          </ul>
          )}

          <ul className="mt-12 grid max-w-[34rem] grid-cols-3 gap-4 md:mt-16">
            {why.stats.map((s, i) => (
              <li
                key={s.label}
                data-reveal
                style={{ ["--d" as string]: `${300 + i * 110}ms` }}
                className="group flex flex-col items-center text-center"
              >
                <span className="relative grid size-14 place-items-center rounded-full bg-ink text-white transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:rotate-[8deg]">
                  <Icon name={s.icon} className="size-6" strokeWidth={1.75} />
                  <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </span>
                <p className="mt-4 text-[22px] font-medium text-heading">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 max-w-[11rem] text-xs leading-snug text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Feature cards: frosted slate glass over a soft backdrop */}
        <div className="relative">
          <div aria-hidden className="absolute -inset-10 -z-10">
            <div className="absolute right-6 top-4 size-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute bottom-0 left-4 size-72 rounded-full bg-slate/25 blur-3xl" />
          </div>
          <ul className="space-y-4">
            {why.features.map((f, i) => (
              <li
                key={f.title}
                data-reveal="right"
                style={{ ["--d" as string]: `${120 + i * 120}ms` }}
                className="group relative flex min-h-[150px] gap-5 overflow-hidden rounded-[18px] border border-white/20 bg-slate/90 p-3 pr-6 text-white shadow-[0_18px_40px_-24px_rgb(20_21_24/0.5)] backdrop-blur-md transition-all duration-700 ease-out-expo hover:-translate-x-1.5 hover:bg-slate-2"
              >
                <span className="relative w-[104px] shrink-0 overflow-hidden rounded-[13px] bg-panel sm:w-[128px]">
                  <Image
                    src={f.image}
                    alt={f.alt}
                    fill
                    sizes="(min-width: 640px) 128px, 104px"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.08]"
                  />
                  <span className="absolute bottom-2 left-2 grid size-8 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur">
                    <Icon name={f.icon} className="size-4" strokeWidth={1.9} />
                  </span>
                </span>
                <span className="self-center py-3">
                  <span className="block text-lg font-medium">{f.title}</span>
                  <span className="mt-1.5 block text-[13.5px] leading-relaxed text-white/85">{f.text}</span>
                </span>
                {/* glass sheen */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-1000 ease-out-expo group-hover:left-[120%] group-hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
