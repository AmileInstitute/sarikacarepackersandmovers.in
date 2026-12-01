/**
 * All locality pages ("packers and movers in X"): Central line stations from the
 * terminus, then Western line stations from Churchgate. pages.ts and llms.ts read
 * this list, so a page added here and in `app/` shows up in the sitemap, llms.txt
 * and llms-full.txt automatically.
 */
import { andheri } from "./andheri";
import { bandra } from "./bandra";
import { byculla } from "./byculla";
import { charniRoad } from "./charni-road";
import { chinchpokli } from "./chinchpokli";
import { churchgate } from "./churchgate";
import { csmt } from "./csmt";
import { dadar } from "./dadar";
import { grantRoad } from "./grant-road";
import { kharRoad } from "./khar-road";
import { lowerParel } from "./lower-parel";
import { mahim } from "./mahim";
import { marineLines } from "./marine-lines";
import { masjidBunder } from "./masjid-bunder";
import { matunga } from "./matunga";
import { mumbaiCentral } from "./mumbai-central";
import { prabhadevi } from "./prabhadevi";
import { sandhurstRoad } from "./sandhurst-road";
import { santacruz } from "./santacruz";
import { vileParle } from "./vile-parle";
import { goregaon } from "./goregaon";
import { malad } from "./malad";
import { kandivali } from "./kandivali";
import { borivali } from "./borivali";
import { curreyRoad } from "./currey-road";
import { gtbNagar } from "./gtb-nagar";
import { cottonGreen } from "./cotton-green";
import { kingsCircle } from "./kings-circle";
import { sion } from "./sion";
import { kurla } from "./kurla";
import { vidyavihar } from "./vidyavihar";
import type { AreaPageContent } from "./types";

export const areaPages: AreaPageContent[] = [
  csmt,
  masjidBunder,
  sandhurstRoad,
  byculla,
  chinchpokli,
  churchgate,
  marineLines,
  charniRoad,
  grantRoad,
  mumbaiCentral,
  lowerParel,
  prabhadevi,
  dadar,
  matunga,
  mahim,
  bandra,
  kharRoad,
  santacruz,
  vileParle,
  andheri,
  goregaon,
  malad,
  kandivali,
  borivali,
  curreyRoad,
  gtbNagar,
  cottonGreen,
  kingsCircle,
  sion,
  kurla,
  vidyavihar,
];
