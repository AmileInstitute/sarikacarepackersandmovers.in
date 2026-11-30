import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { steps } from "@/content/home";
import { Icon } from "@/components/ui/icons";

export function Steps() {
  return (
    <section aria-labelledby="steps-title" className="wrap pb-20 md:pb-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 id="steps-title" data-reveal className="h-section">
          Moving made as easy as 1-2-3.
        </h2>
        <Link data-reveal href="#quote" className="link-arrow text-sm">
          Start with step one <ArrowRight className="size-4" />
        </Link>
      </div>

      <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {/* connector line */}
        <span
          aria-hidden
          data-reveal="fade"
          className="absolute left-[3.5rem] right-[calc(33%-1rem)] top-7 hidden h-px bg-[repeating-linear-gradient(90deg,#c9cbd1_0_6px,transparent_6px_12px)] md:block"
        />
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-reveal
            style={{ ["--d" as string]: `${i * 140}ms` }}
            className="group relative flex gap-5 md:flex-col"
          >
            <span className="bracket shrink-0 bg-white">
              <Icon name={s.icon} className="size-6" strokeWidth={1.7} />
            </span>
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-muted">STEP 0{i + 1}</p>
              <h3 className="mt-1.5 text-lg font-medium text-heading">{s.title}</h3>
              <p className="mt-2 max-w-[20rem] text-[14.5px] leading-relaxed">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
