/**
 * All locality pages ("packers and movers in X"), in Central line order from
 * the terminus. pages.ts and llms.ts read this list, so a page added here and
 * in `app/` shows up in the sitemap, llms.txt and llms-full.txt automatically.
 */
import { byculla } from "./byculla";
import { chinchpokli } from "./chinchpokli";
import { csmt } from "./csmt";
import { masjidBunder } from "./masjid-bunder";
import { sandhurstRoad } from "./sandhurst-road";
import type { AreaPageContent } from "./types";

export const areaPages: AreaPageContent[] = [csmt, masjidBunder, sandhurstRoad, byculla, chinchpokli];
