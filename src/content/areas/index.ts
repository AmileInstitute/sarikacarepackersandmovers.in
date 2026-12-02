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
import { jogeshwari } from "./jogeshwari";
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
import { ghatkopar } from "./ghatkopar";
import { vikhroli } from "./vikhroli";
import { kanjurmarg } from "./kanjurmarg";
import { bhandup } from "./bhandup";
import { nahur } from "./nahur";
import { mulund } from "./mulund";
import { thane } from "./thane";
import { chembur } from "./chembur";
import { govandi } from "./govandi";
import { mankhurd } from "./mankhurd";
import { wadala } from "./wadala";
import { kalamboli } from "./kalamboli";
import { vashi } from "./vashi";
import { airoli } from "./airoli";
import { ghansoli } from "./ghansoli";
import { koparKhairane } from "./kopar-khairane";
import { juinagar } from "./juinagar";
import { nerul } from "./nerul";
import { seawoods } from "./seawoods";
import { belapur } from "./belapur";
import { kharghar } from "./kharghar";
import { kamothe } from "./kamothe";
import { mansarovar } from "./mansarovar";
import { khandeshwar } from "./khandeshwar";
import { panvel } from "./panvel";
import { ulwe } from "./ulwe";
import { karjat } from "./karjat";
import { khopoli } from "./khopoli";
import { kalyan } from "./kalyan";
import { kalyanWest } from "./kalyan-west";
import { kalyanEast } from "./kalyan-east";
import { dombivli } from "./dombivli";
import { badlapur } from "./badlapur";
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
  jogeshwari,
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
  ghatkopar,
  vikhroli,
  kanjurmarg,
  bhandup,
  nahur,
  mulund,
  thane,
  chembur,
  govandi,
  mankhurd,
  wadala,
  kalamboli,
  vashi,
  airoli,
  ghansoli,
  koparKhairane,
  juinagar,
  nerul,
  seawoods,
  belapur,
  kharghar,
  kamothe,
  mansarovar,
  khandeshwar,
  panvel,
  ulwe,
  karjat,
  khopoli,
  kalyan,
  kalyanWest,
  kalyanEast,
  dombivli,
  badlapur,
];
