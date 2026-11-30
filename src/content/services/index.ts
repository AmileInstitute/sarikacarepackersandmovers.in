/**
 * All service pages, hub first, then the same order as `services` in home.ts
 * (the order the client's "best" services appear on the home page and menu).
 * pages.ts and llms.ts read this list, so a page added here and in `app/`
 * shows up in the sitemap, llms.txt and llms-full.txt automatically.
 */
import { bikeTransport } from "./bike-transport";
import { carTransport } from "./car-transport";
import { fullTruckLoad } from "./full-truck-load";
import { homeShifting } from "./home-shifting";
import { servicesHub } from "./hub";
import { internationalRelocation } from "./international-relocation";
import { officeRelocation } from "./office-relocation";
import { packingUnpacking } from "./packing-unpacking";
import { partLoad } from "./part-load";
import { tempoService } from "./tempo-service";
import type { ServicePageContent } from "./types";
import { warehouseStorage } from "./warehouse-storage";

export const servicePages: ServicePageContent[] = [
  servicesHub,
  homeShifting,
  internationalRelocation,
  carTransport,
  bikeTransport,
  officeRelocation,
  packingUnpacking,
  warehouseStorage,
  tempoService,
  partLoad,
  fullTruckLoad,
];
