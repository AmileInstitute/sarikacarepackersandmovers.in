import { routes } from "@/content/home";
import { RoutesCarousel } from "./RoutesCarousel";

export function PopularRoutes() {
  return (
    <section id="routes" aria-labelledby="routes-title" className="shell">
      <div className="rounded-[22px] bg-panel py-14 md:rounded-[28px] md:py-20">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p data-reveal className="eyebrow">
                Intercity moves
              </p>
              <h2 id="routes-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
                Popular Routes from Mumbai
              </h2>
            </div>
            <p data-reveal style={{ ["--d" as string]: "160ms" }} className="max-w-[24rem] text-[14.5px] leading-relaxed">
              From a quick run down the Expressway to a week-long drive across India, a dedicated truck takes your home
              door to door.
            </p>
          </div>
          <RoutesCarousel routes={routes} />
        </div>
      </div>
    </section>
  );
}
