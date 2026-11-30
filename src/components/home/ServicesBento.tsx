import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/content/home";
import { Icon } from "@/components/ui/icons";

function ImageCard({ s, tall = false, delay = 0 }: { s: Service; tall?: boolean; delay?: number }) {
  return (
    <Link
      href={s.slug}
      data-reveal
      style={{ ["--d" as string]: `${delay}ms` }}
      className={`group relative isolate flex flex-col justify-between overflow-hidden rounded-[18px] bg-ink p-5 text-white shadow-[0_14px_30px_-22px_rgb(20_21_24/0.7)] transition-all duration-700 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-24px_rgb(20_21_24/0.55)] ${
        tall ? "min-h-[400px]" : "min-h-[300px]"
      }`}
    >
      {s.image && (
        <Image
          src={s.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="-z-20 object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.08]"
        />
      )}
      <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(0_0_0/0.25)_0%,rgb(0_0_0/0.05)_35%,rgb(0_0_0/0.75)_100%)]" />

      <span className="glass-dark grid size-11 place-items-center rounded-full transition-transform duration-700 ease-out-expo group-hover:rotate-[-8deg] group-hover:scale-110">
        <Icon name={s.icon} className="size-5" strokeWidth={1.8} />
      </span>

      <span>
        <span className="block text-xl font-medium leading-tight">{s.title}</span>
        <span className="mt-2 block text-[13px] leading-relaxed text-white/85">{s.text}</span>
        <span className="mt-3 flex h-0 items-center gap-1.5 overflow-hidden text-[13px] font-medium opacity-0 transition-all duration-500 ease-out-expo group-hover:h-5 group-hover:opacity-100">
          Learn more <ArrowRight className="size-3.5" />
        </span>
      </span>
    </Link>
  );
}

export function ServicesBento() {
  const [home, office, ...rest] = services.filter((s) => s.image);
  const compact = services.filter((s) => !s.image);

  return (
    <section id="services" aria-labelledby="services-title" className="wrap py-20 md:py-28">
      {/* Row 1 — mirrors the reference "Tour Packages" row */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr]">
        <div
          data-reveal
          className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[18px] bg-slate p-7 text-white md:col-span-2 lg:col-span-1 lg:p-9"
        >
          <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="absolute -bottom-32 -right-20 size-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative">
            <p className="text-[13px] font-medium text-white/70">What we do</p>
            <h2 id="services-title" className="mt-2 text-[clamp(1.6rem,1.2rem+1vw,2rem)] font-medium leading-tight">
              Packing &amp; Moving Services
            </h2>
            <p className="mt-3 max-w-[26rem] text-[14.5px] leading-relaxed text-white/85">
              Homes, offices, vehicles and storage. Everything a move in the Mumbai region needs, handled by one team
              you can reach any day of the week.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-4">
            <Link href="/services" className="btn btn-ink h-10 px-5 text-[13px]">
              Browse all services <ArrowRight className="size-4" />
            </Link>
            <span className="text-[13px] text-white/70">9 services · one crew</span>
          </div>
        </div>
        <ImageCard s={home} tall delay={100} />
        <ImageCard s={office} tall delay={200} />
      </div>

      {/* Row 2 */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((s, i) => (
          <ImageCard key={s.slug} s={s} delay={i * 90} />
        ))}
      </div>

      {/* Row 3 — goods transport, compact */}
      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {compact.map((s, i) => (
          <li key={s.slug} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
            <Link
              href={s.slug}
              className="group flex h-full items-center gap-4 rounded-[18px] bg-panel p-4 pr-5 transition-all duration-500 ease-out-expo hover:bg-ink hover:text-white"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-[14px] bg-white text-ink transition-transform duration-700 ease-out-expo group-hover:scale-105 group-hover:rotate-[-6deg]">
                <Icon name={s.icon} className="size-6" strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="block font-medium text-heading transition-colors group-hover:text-white">{s.title}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-body transition-colors group-hover:text-white/75">
                  {s.text}
                </span>
              </span>
              <ArrowUpRight className="ml-auto size-5 shrink-0 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
