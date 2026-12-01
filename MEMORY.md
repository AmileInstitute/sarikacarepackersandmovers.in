# MEMORY.md: Sarika Care Packers & Movers

**Site:** sarikacarepackersandmovers.in · **Stack:** Next.js · **Benchmark:** https://nehalogistics.com (audited 2026-11-26)

> यह इस project की master pipeline file है। कोई भी पेज बनाने से पहले यह फाइल पढ़ो, और पेज बनने के बाद उसी row का **Status** और नीचे का **Change log** update करो।

---

## 1. Project rules (हर पेज पर लागू)

1. Neha Logistics पर जितने पेज हैं, उन सबका equivalent Sarika Care पर बनेगा (section 5 की table)।
2. Content **100% unique** होगा। Neha का text copy या paraphrase नहीं होगा। Angle अलग, tone अलग, brand voice अलग, examples और data अलग।
3. Primary keyword वही target होगा (search intent वही है), पर H1, title formula, H2 structure और FAQ अलग होंगे। Neha का section order mirror नहीं करना।
4. हर पेज topical authority के हिसाब से: hub → child pages → blog posts आपस में internally linked।
5. Brand identity (logo `Logo/IMG_2919.PNG`): **red + black on white**, house + "S" ribbon + truck + location pin। Name: "Sarika Care Packers & Movers"। ("Care" शब्द ही brand का hook है।)

## 2. Status legend

⬜ Pending · 🟡 In progress · ✅ Done · ⏸️ On hold

## 3. Progress summary

| Section | Pages | ✅ Done | ⬜ Pending |
|---|---|---|---|
| Core pages | 5 | 2 (Home 🟡) | 3 |
| Services (hub + 9) | 10 | 10 | 0 |
| Areas (hub + 25 localities) | 26 | 6 (Byculla, CSMT, Andheri, Bandra, Santacruz, Goregaon) | 20 |
| Intercity (hub + 12 routes) | 13 | ⏸️ on hold | client ने route pages मना किए (2026-11-30) |
| Blog (index + 1 post) | 2 | 0 | 2 |
| Legal | 4 | 4 | 0 |
| **Total (Neha parity)** | **60** | **22** | **25 (+13 on hold)** |
| Client location pages (§5.3A, Neha से बाहर) | 3 | 3 (Masjid Bunder, Sandhurst Road, Chinchpokli) | 0 |
| Client location list (§5.3B, 2026-12-01) | 47 नए (11 Neha §5.3 rows वाले ही pages हैं) | 25 (B1 – B25: Churchgate → Andheri, फिर Goregaon, Malad, Kandivali, Borivali, Currey Road, GTB Nagar, Cotton Green, Kings Circle, Sion, Kurla) | 22 (अगला batch B26 से: Vidyavihar, Ghatkopar, Vikhroli, Kanjur Marg, Bhandup …; ~700 words format) |
| Extra gap pages (section 6, optional) | 1 service (International Relocation), Gallery, 11 routes, 15+ areas, 12+ blogs | 2 (International, Gallery) | TBD |

---

## 4. Neha Logistics audit snapshot (2026-11-26)

**Page count:** `sitemap.xml` में 60 URLs हैं, सब `index, follow`। सारे internal links crawl करके check किया: sitemap के बाहर कोई पेज नहीं मिला। Blog पर सिर्फ **1 post** है। `/blog/page/2/` और RSS feed दोनों 404 देते हैं।

| Section | Count | Avg words |
|---|---|---|
| Core (home, about, contact, FAQ, HTML sitemap) | 5 | Home ~3,000 · others ~1,600 |
| Services hub + 9 services | 10 | ~1,650 |
| Areas hub + 25 locality pages | 26 | Locality ~3,700 (सबसे भारी पेज) |
| Intercity hub + 12 route pages | 13 | ~1,650 |
| Blog index + 1 post | 2 | Post ~3,150 |
| Legal | 4 | ~1,500 |

**Technical / SEO setup जो Neha पर है (Sarika पर भी parity चाहिए):**
- Static HTML site, dark theme (`#0B0D0C`), fonts Clash Display + Inter, सारी images WebP में।
- `sitemap.xml` में image entries, `robots.txt` में सारे AI bots allowed (GPTBot, ClaudeBot, PerplexityBot वगैरह), `llms.txt` + `llms-full.txt` मौजूद।
- Schema हर पेज पर: `MovingCompany` (+ `OfferCatalog`/`Service`), `BreadcrumbList`, `FAQPage` (लगभग हर पेज), locality पेजों पर `Place`/`AdministrativeArea`, hubs पर `CollectionPage` + `ItemList`, blog पर `BlogPosting`।
- Geo meta: `geo.region IN-MH`, `geo.placename Kalyan`।
- Title formula: `{Primary KW} | Neha Logistics` या `{Primary KW} | {sub-localities}`।

**Neha का brand angle (यह copy नहीं करना):**
- Operator / logistics-facts tone: plain, factual, "we do / we don't"।
- Repeating hooks: "written quote first", Kalyan East base on Malangad Road, "distance from our office", truck no-entry hours, lane के हिसाब से vehicle size, "hour by hour" move timeline, indicative price bands, lorry receipt।
- **Locality template (13 H2s):** Movers and packers in X → What we shift → Getting a truck in/out → Best hours → Vehicle size → Road distances → Charges → Services → Moving to another city → What to send before → Get a quote → FAQ → Packers and movers near X।
- **Route template (8 H2s):** House shifting from Mumbai to X → The drive/route → Distance from your area → Charges → Unloading/season/papers → Get a quote → FAQ → Other moves from Mumbai।
- **Service template (~9–11 H2s):** Problem intro → What it includes → Types/sizes → Charges → Process (hour by hour) → How a move works → Quote → FAQ → Other services।

---

## 5. Page pipeline: master table

Columns: **Primary KW** = title/H1 का main target। **Secondary KW** = meta, H2s और sub-localities से निकले supporting terms। **WC** = Neha का word count। **Sarika URL** = proposed slug (build से पहले final करना)।

### 5.1 Core pages (5)

| # | Neha URL | Primary KW | Secondary / supporting KW | WC | Sarika URL | Status |
|---|---|---|---|---|---|---|
| 1 | `/` | packers and movers in mumbai | packers and movers navi mumbai, movers and packers in mumbai, packing and moving services in mumbai, packers and movers charges in mumbai, home shifting near you, how to choose packers and movers, free moving quote | 2,984 | `/` | 🟡 Design + layout done; copy अभी placeholder है |
| 2 | `/about-us/` | about [brand] packers and movers | packers and movers in kalyan east (Neha's base), how a quote works, what the crew does | 1,598 | `/about-us` | ✅ 2026-11-29 (Roadpali base, care pillars, process, office + map) |
| 3 | `/contact-us/` | [brand] contact number | packers and movers phone / whatsapp, moving quote, office address, what to send for a quote | 1,562 | `/contact-us` | ✅ 2026-11-29 (phones, quote form, map, FAQ) |
| 4 | `/faq/` | packers and movers FAQ | packers and movers charges, shifting questions, society rules, mumbai truck hours, damage, insurance, payment | 1,601 | `/faq` | ⬜ |
| 5 | `/sitemap/` | (HTML sitemap, no KW) | n/a | 310 | `/sitemap` | ⬜ |

### 5.2 Services: hub + 9 (10)

| # | Neha URL | Primary KW | Secondary / supporting KW | WC | Sarika URL | Status |
|---|---|---|---|---|---|---|
| 6 | `/services/` | packers and movers services in mumbai | moving services in mumbai, services compared, home move cost, choosing a service | 1,627 | `/services` | ✅ 2026-11-30 (hub: services grid, match-your-move table, charges + booking-notice chart, CollectionPage + ItemList + OfferCatalog) |
| 7 | `/home-shifting-services/` | home shifting services in mumbai | house shifting, home shifting charges, 1/2/3 BHK shifting, local 2 BHK move, society / goods lift / walk-up buildings, thane / kalyan / navi mumbai | 1,657 | `/home-shifting-services` | ✅ 2026-11-30 |
| 8 | `/office-relocation-services/` | office relocation services in mumbai | office shifting services in mumbai, office move timeline (4 weeks), weekend office move, IT and file packing, shop / clinic shifting | 1,647 | `/office-relocation-services` | ✅ 2026-11-30 |
| 9 | `/packing-and-unpacking-services/` | packing and unpacking services in mumbai | packing material per item, fragile item packing, heavy item packing, packing only service, moving damage | 1,645 | `/packing-and-unpacking-services` | ✅ 2026-11-30 |
| 10 | `/car-transport-services/` | car transport services from mumbai | car shifting, open carrier vs closed container, car transport papers, handover checks, transit days, re-registration in new state | 1,611 | `/car-transport-services` | ✅ 2026-11-30 |
| 11 | `/bike-transport-services/` | bike transport in mumbai | bike transport charges per bike, bike transport mumbai to pune, bike packing, bike by truck vs train (railway parcel) | 1,658 | `/bike-transport-services` | ✅ 2026-11-30 |
| 12 | `/warehouse-and-storage/` | household storage in mumbai | warehouse and storage, household goods storage thane, storage between two homes, what can be stored, monsoon storage packing | 1,639 | `/warehouse-and-storage` | ✅ 2026-11-30 |
| 13 | `/tempo-service-in-mumbai/` | tempo service in mumbai | tempo on rent, tempo hire rates per trip, mini tempo, pickup, truck on hire (14–19 ft), payload, light / heavy vehicle timings | 1,663 | `/tempo-service-in-mumbai` | ✅ 2026-11-30 |
| 14 | `/part-load-transport/` | part load transport from mumbai | part load meaning, part load charges (weight / volume), shared truck, part load vs dedicated truck transit | 1,606 | `/part-load-transport` | ✅ 2026-11-30 |
| 15 | `/full-truck-load-transport/` | full truck load transport from mumbai | FTL vs part load, truck sizes and capacity, full truck load charges, cost per kg, heavy-vehicle hours, tolls, highways | 1,666 | `/full-truck-load-transport` | ✅ 2026-11-30 |

> **Card titles ≠ page names (2026-11-30):** client की "Our best service" list के हिसाब से site के service cards / menu में row 7 का title **"Domestic Relocation"** है, पर URL और page का primary KW वही `/home-shifting-services` / "home shifting services in mumbai" रहेगा (card text "Home shifting for…" से शुरू होता है)। Client की चारों best services (`best: true` in `src/content/home.ts`): Domestic Relocation, International Relocation, Car Transport, Bike Transport। `services` array का order ही home bento, menu, About list और llms.txt का order है।

### 5.3 Areas: hub + 25 localities (26)

**हर locality पेज पर common secondary KW:** movers and packers in X, packers and movers charges in X, home shifting in X, packers and movers near X, shifting from X to another city, best time to shift in X।

| # | Neha URL | Zone | Primary KW | Sub-localities / local LSI (Neha meta से) | WC | Sarika URL | Status |
|---|---|---|---|---|---|---|---|
| 16 | `/areas-we-serve/` | Hub | packers and movers areas we serve | 25 areas in mumbai / navi mumbai / thane / kalyan, distance by zone, truck rules by zone | 1,577 | `/areas-we-serve` | ⬜ |
| 17 | `/packers-and-movers-in-andheri/` | Mumbai | packers and movers in andheri | Andheri East & West, Lokhandwala, Versova, Marol, J B Nagar | 3,702 | `/packers-and-movers-in-andheri` | ✅ 2026-12-01 (§5.3B B15, short format) |
| 18 | `/packers-and-movers-in-bandra/` | Mumbai | packers and movers in bandra | Bandra West, Bandra East, BKC | 3,765 | `/packers-and-movers-in-bandra` | ✅ 2026-12-01 (§5.3B B11, short format) |
| 19 | `/packers-and-movers-in-santacruz/` | Mumbai | packers and movers in santacruz | Santacruz West / East, Kalina, Vakola | 3,764 | `/packers-and-movers-in-santacruz` | ✅ 2026-12-01 (§5.3B B13, short format) |
| 20 | `/packers-and-movers-in-jogeshwari/` | Mumbai | packers and movers in jogeshwari | Jogeshwari East & West, Behram Baug, Oshiwara, Meghwadi, Majas | 3,689 | `/packers-and-movers-in-jogeshwari` | ⬜ |
| 21 | `/packers-and-movers-in-goregaon/` | Mumbai | packers and movers in goregaon | Goregaon East & West, Gokuldham, Dindoshi, Motilal Nagar, Bangur Nagar | 3,727 | `/packers-and-movers-in-goregaon` | ✅ 2026-12-01 (§5.3B B16, short format) |
| 22 | `/packers-and-movers-in-chembur/` | Mumbai | packers and movers in chembur | Tilak Nagar, Chheda Nagar, Diamond Garden, Deonar | 3,761 | `/packers-and-movers-in-chembur` | ⬜ |
| 23 | `/packers-and-movers-in-bhandup/` | Mumbai | packers and movers in bhandup | Bhandup West & East, LBS Marg towers, hill-side lanes, galas | 3,708 | `/packers-and-movers-in-bhandup` | ⬜ |
| 24 | `/packers-and-movers-in-wadala/` | Mumbai | packers and movers in wadala | Wadala East & West, Bhakti Park, Antop Hill | 3,698 | `/packers-and-movers-in-wadala` | ⬜ |
| 25 | `/packers-and-movers-in-byculla/` | Mumbai | packers and movers in byculla | chawls, old buildings, mill-land towers, day & night shifting | 3,751 | `/packers-and-movers-in-byculla` | ✅ 2026-11-30 (§5.3A) |
| 26 | `/packers-and-movers-in-csmt/` | Mumbai | packers and movers in csmt | Fort, Ballard Estate, Colaba, office moves, night trucks | 3,737 | `/packers-and-movers-in-csmt` | ✅ 2026-11-30 (§5.3A) |
| 27 | `/packers-and-movers-in-airoli/` | Navi Mumbai | packers and movers in airoli | sector flats, creek-side towers, IT park offices | 3,720 | `/packers-and-movers-in-airoli` | ⬜ |
| 28 | `/packers-and-movers-in-ghansoli/` | Navi Mumbai | packers and movers in ghansoli | gaon rooms, CIDCO colony, Palm Beach Road towers | 3,668 | `/packers-and-movers-in-ghansoli` | ⬜ |
| 29 | `/packers-and-movers-in-kopar-khairane/` | Navi Mumbai | packers and movers in kopar khairane | row houses, sector flats, shops | 3,685 | `/packers-and-movers-in-kopar-khairane` | ⬜ |
| 30 | `/packers-and-movers-in-nerul/` | Navi Mumbai | packers and movers in nerul | Nerul East & West, Seawoods, hostel rooms, offices | 3,761 | `/packers-and-movers-in-nerul` | ⬜ |
| 31 | `/packers-and-movers-in-belapur/` | Navi Mumbai | packers and movers in cbd belapur | Parsik Hill, sectors 11 & 15 offices | 3,777 | `/packers-and-movers-in-belapur` | ⬜ |
| 32 | `/packers-and-movers-in-kharghar/` | Navi Mumbai | packers and movers in kharghar | sector societies, towers, home & office shifting | 3,750 | `/packers-and-movers-in-kharghar` | ⬜ |
| 33 | `/packers-and-movers-in-kamothe/` | Navi Mumbai | packers and movers in kamothe | Mansarovar, Khandeshwar, flat & house shifting | 3,695 | `/packers-and-movers-in-kamothe` | ⬜ |
| 34 | `/packers-and-movers-in-panvel/` | Navi Mumbai | packers and movers in panvel | Old Panvel, New Panvel, Karanjade, Panvel to Pune / Goa | 3,718 | `/packers-and-movers-in-panvel` | ⬜ |
| 35 | `/packers-and-movers-in-ulwe/` | Navi Mumbai | packers and movers in ulwe | Bamandongri, Kharkopar, new tower move-ins, Atal Setu / Vashi route | 3,734 | `/packers-and-movers-in-ulwe` | ⬜ |
| 36 | `/packers-and-movers-in-thane/` | Thane | packers and movers in thane | Ghodbunder Road, Pokhran Road, Naupada, Wagle Estate | 3,746 | `/packers-and-movers-in-thane` | ⬜ |
| 37 | `/packers-and-movers-in-kalyan/` | Kalyan belt | packers and movers in kalyan | local movers in kalyan, Malangad Road base, home shifting & tempo | 3,684 | `/packers-and-movers-in-kalyan` | ⬜ |
| 38 | `/packers-and-movers-in-kalyan-west/` | Kalyan belt | packers and movers in kalyan west | Khadakpada, Adharwadi, Gandhare, station side | 3,701 | `/packers-and-movers-in-kalyan-west` | ⬜ |
| 39 | `/packers-and-movers-in-kalyan-east/` | Kalyan belt | packers and movers in kalyan east | Kolsewadi, Chakki Naka, Tisgaon, Katemanivali | 3,727 | `/packers-and-movers-in-kalyan-east` | ⬜ |
| 40 | `/packers-and-movers-in-dombivli/` | Kalyan belt | packers and movers in dombivli | Dombivli East & West, Thakurli, Palava, townships | 3,700 | `/packers-and-movers-in-dombivli` | ⬜ |
| 41 | `/packers-and-movers-in-badlapur/` | Kalyan belt | packers and movers in badlapur | Badlapur East & West, Katrap, Kulgaon, Belavali | 3,681 | `/packers-and-movers-in-badlapur` | ⬜ |

### 5.3A Client के location pages (2026-11-30 से)

Client ने (WhatsApp screenshot, 2026-11-30) बताया: **route pages ("Mumbai to X") नहीं चाहिए, सिर्फ़ simple location pages चाहिए।** पहला batch Central line के 5 stations (CSMT → Masjid → Sandhurst Road → Byculla → Chinchpokli) है; client बाकी locations बाद में भेजेगा। हर नया location page इसी तरीके से बनेगा।

**Location page rules (हर नए area page पर):**
- **Words:** 1,800 – 2,000 **"main"** words (FAQ समेत; tables/charts और "Packers and Movers Near X" block के बाहर)। गिनो: `node --experimental-strip-types --no-warnings --import ./scripts/ts-resolve.mjs scripts/wordcount.ts` (services + areas दोनों; columns: total, prose, main)। 2026-12-01 से "main" गिनते हैं क्योंकि Nearby block हर नए page के साथ बढ़ता है (पहले batch में "prose" में nearby शामिल था)।
- **Uniqueness + links check (2026-12-01):** हर batch के बाद 5-word shingle overlap, हर page से बाकी हर area page का body + nearby link, और duplicate anchors check करो (script दोबारा लिखना पड़े तो: areaPages से text निकालो, nearby skip करो, pairwise overlap; anchors `[text](/packers-and-movers-in-…)` + `nearby[].anchor`)। दूसरे batch तक max overlap 4.4%।
- **Short format (2026-12-01, client: "next 5 aur banao 800 words me"):** B6 से pages ~800 "main" words के हैं (790 – 870): 3 – 4 sections, 1 table और/या 1 chart या steps, **6 FAQs** (40 – 60 words)। बाकी rules (angle, uniqueness, schema, long-tail anchors) वही। पुराने 10 pages 1,800+ के ही रहेंगे जब तक client न बोले। **2026-12-01 (client: "10 next with 700 words"):** B16 से pages ~700 "main" words (690 – 710): 3 sections (तीसरा "Nearby" वाला छोटा), 1 table / chart / steps, 6 FAQs।
- **Scaling note / linking (2026-12-01 से बदला):** 15 pages पर "हर page body में बाकी सबको link करे" छोड़ दिया (800 words में 14 body links spam लगते)। अब: **Nearby cards में हर page बाकी सारे area pages को** (site-wide unique anchors), और **body में सिर्फ़ 2 – 3 पास वाले pages**। **2026-12-01 से (30 pages पर) Nearby cards भी बदले:** नए pages (B16 से) पर सिर्फ़ ~10 सबसे पास वाले area pages के cards (same line + पास की line), और पुराने pages में नए page का card सिर्फ़ वहाँ जोड़ा जहाँ वो पास है (हर नए page को 7 – 13 inbound links)। पुराने 20 pages के मौजूदा all-to-all cards नहीं हटाए। Zone hub page बनने पर उसका card भी जोड़ना।
- **Uniqueness:** हर area page बाकी area pages से कम से कम 80% unique (5-word shingles से check किया: पहले batch में max 3.5% overlap)। हर page का अपना **angle**, अपना H2 order, अपनी tables/charts; सिर्फ़ नाम बदलकर copy नहीं।
- **Snippet answers:** "In short" box और हर FAQ answer 40 – 60 words में सीधा जवाब। FAQ 7 – 8, local queries पर (spelling variants भी: "Masjid Bandra", "Chinchpokhli")।
- **Internal linking:** हर page बाकी सारे area pages को कम से कम 2 बार link करता है (body में 1 contextual link + नीचे "Packers and Movers Near X" card), हर बार **अलग long-tail anchor** ("packers and movers in Byculla for society tower move-ins", कभी bare "Byculla" या "click here" नहीं)। Service pages को भी long-tail anchors से link करो। Route pages का link नहीं।
- **Data:** price bands `pricing.homes` (home.ts) / service pages वाले ही (indicative), area-specific tables (building types, lane carry, festival calendar, transit + storage वगैरह) और 1 – 2 charts। Distances "≈" के साथ। जो बात confirm नहीं है वो claim मत करो।
- **Schema:** WebPage + Place (geo, postal code, alternateName) + Service (areaServed) + MovingCompany + BreadcrumbList + FAQPage।
- **Code:** content `src/content/areas/<slug>.ts` (type `AreaPageContent` = service model + `place` + `nearby`), registry `src/content/areas/index.ts`, route `src/app/packers-and-movers-in-<slug>/page.tsx` (`AreaPage`), component `src/components/area/AreaPage.tsx` (ServicePage को `trail`, `jsonLd`, `beforeRelated` props से reuse करता है)। `pages.ts` और `llms.ts` `areaPages` से अपने-आप भरते हैं। Home के Areas zone (`areaZones`, home.ts) में भी entry जोड़ो, तो menu search, footer और home chips में link आ जाता है।

| # | Location | Primary KW | Angle (हर page अलग) | Secondary KW | URL | Status |
|---|---|---|---|---|---|---|
| A1 | Mumbai CST | packers and movers in csmt | Fort heritage / cage-lift buildings, Ballard Estate office moves, night loading, transfer moves | packers and movers in mumbai cst, movers and packers in fort mumbai, ballard estate, office shifting near csmt, near cst station | `/packers-and-movers-in-csmt` | ✅ 2026-11-30 (1,992 words) |
| A2 | Masjid Bunder (client ने "Masjid Bandra" लिखा) | packers and movers in masjid bunder | market lanes, shop/godown stock, handcart relay, early-morning loading, stock to Navi Mumbai | packers and movers in masjid bandra, shop shifting, godown shifting, near masjid station, mandvi, pydhonie | `/packers-and-movers-in-masjid-bunder` | ✅ 2026-11-30 (1,810 words) |
| A3 | Sandhurst Road | packers and movers in sandhurst road | redevelopment / transit-flat moves + storage, Dongri old buildings & lofts, Chor Bazaar single items | dongri, bhendi bazaar, umarkhadi, redevelopment shifting, transit flat shifting | `/packers-and-movers-in-sandhurst-road` | ✅ 2026-11-30 (1,812 words) |
| A4 | Byculla | packers and movers in byculla | chawl → tower moves, society move-in rules, moving elderly parents, Mazgaon heavy furniture | byculla east/west, mazgaon, agripada, society shifting rules, home shifting in byculla | `/packers-and-movers-in-byculla` | ✅ 2026-11-30 (1,850 words) |
| A5 | Chinchpokli (client ने "Chinchpokhli" लिखा) | packers and movers in chinchpokli | Ganeshotsav / month-by-month moving calendar, monsoon moves, mill chawls, moves to Thane / Navi Mumbai / Kalyan | chinchpokhli, lalbaug, kalachowki, best time to shift, chinchpokli to thane | `/packers-and-movers-in-chinchpokli` | ✅ 2026-11-30 (1,815 words) |

### 5.3B Client की location list: future pages (2026-12-01)

Client ने 2026-12-01 को 3 screenshots भेजे ("Service By Locations" list)। **अभी सिर्फ़ list save की है, कोई page नहीं बना।** हर page §5.3A के rules से बनेगा (1,800 – 2,000 words, हर page का अपना angle, ≥ 80% unique, long-tail internal links, वही schema)।

**पहले से बने (2026-11-30, §5.3A):** ✅ CSMT `/packers-and-movers-in-csmt` · ✅ Masjid Bunder `/packers-and-movers-in-masjid-bunder` · ✅ Sandhurst Road `/packers-and-movers-in-sandhurst-road` · ✅ Byculla `/packers-and-movers-in-byculla` · ✅ Chinchpokli `/packers-and-movers-in-chinchpokli`। इनको दोबारा नहीं बनाना।

**ध्यान:**
- Screenshots में Borivali और Chinchpokhli के बीच का हिस्सा नहीं आया। उस बीच और locations हो सकती हैं (जैसे CSMT, Masjid, Sandhurst Road, Byculla, जो बन चुके हैं); client से बाकी list माँगनी है।
- **Neha overlap** column = यही page §5.3 की Neha table में भी है। वो एक ही page है, दो बार नहीं बनाना। बनने पर दोनों rows में ✅ करना।
- Client की spelling अलग थी: "Santracruz" → Santacruz, "Cottan Green" → Cotton Green, "Chinchpokhli" → Chinchpokli, "Seawood" → Seawoods। Variants FAQ / secondary KW में डालने हैं।
- Mansarovar और Khandeshwar Neha की Kamothe page (#33) के sub-localities हैं; client ने इन्हें अलग pages माँगा है, Kamothe client की list में नहीं है।

| # | Location | Line / zone | Primary KW | Neha overlap | Proposed URL | Status |
|---|---|---|---|---|---|---|
| B1 | Churchgate | Western | packers and movers in churchgate | — | `/packers-and-movers-in-churchgate` | ✅ 2026-12-01 (1,866 words; angle: art/antiques crating, photo inventory + insurance, leased-flat handover) |
| B2 | Marine Lines | Western | packers and movers in marine lines | — | `/packers-and-movers-in-marine-lines` | ✅ 2026-12-01 (1,892 words; angle: joint family split into 2 – 3 addresses, colour labels, pagdi buildings, furnished rentals) |
| B3 | Charni Road | Western | packers and movers in charni road | — | `/packers-and-movers-in-charni-road` | ✅ 2026-12-01 (1,804 words; angle: Girgaon wadi shuttle loading, safes by weight, Opera House jewellery offices, devghar) |
| B4 | Grant Road | Western | packers and movers in grant road | — | `/packers-and-movers-in-grant-road` | ✅ 2026-12-01 (1,821 words; angle: fridge/AC/washing machine/TV prep, Tardeo tower lifts, Lamington Road shops) |
| B5 | Mumbai Central | Western | packers and movers in mumbai central | — | `/packers-and-movers-in-mumbai-central` | ✅ 2026-12-01 (1,809 words; angle: out-of-state, full truck vs part load vs rail, long-haul packing, papers) |
| B6 | Prabhadevi | Western | packers and movers in prabhadevi | — | `/packers-and-movers-in-prabhadevi` | ✅ 2026-12-01 (short, 791 words; angle: glass/marble tops, chandeliers, designer sofas in sea-facing towers, Tuesday Siddhivinayak crowd) |
| B7 | Lower Parel | Western | packers and movers in lower parel | — | `/packers-and-movers-in-lower-parel` | ✅ 2026-12-01 (short, 818 words; angle: company-paid job transfers, itemised GST invoice, weekend moves, mill-compound offices) |
| B8 | Matunga | Western / Central | packers and movers in matunga | — | `/packers-and-movers-in-matunga` | ✅ 2026-12-01 (short, 829 words; angle: elderly parents' moves, downsizing a 3 BHK, books and instruments) |
| B9 | Dadar | Western / Central | packers and movers in dadar | — | `/packers-and-movers-in-dadar` | ✅ 2026-12-01 (short, 867 words; angle: loading hours around markets/station, crowd days (6 Dec, Shivaji Park), 1 RK / PG tempo moves) |
| B10 | Mahim | Western | packers and movers in mahim | — | `/packers-and-movers-in-mahim` | ✅ 2026-12-01 (short, 871 words; angle: pets, potted plants, aquariums, short moves to Bandra) |
| B11 | Bandra | Western | packers and movers in bandra | #18 | `/packers-and-movers-in-bandra` | ✅ 2026-12-01 (short, 791 words; angle: carpenter on the crew, modular wardrobes / storage beds / TV mounts taken apart and refitted, Pali Hill / Bandstand hill lanes by tempo shuttle, Mount Mary fair week) |
| B12 | Khar Road | Western | packers and movers in khar | — | `/packers-and-movers-in-khar-road` | ✅ 2026-12-01 (short, 831 words; angle: same-day unpacking in a fixed order (kitchen → beds → wardrobes → living → clean-up), empty cartons taken away, Khar West rebuilt towers and society paperwork) |
| B13 | Santacruz | Western | packers and movers in santacruz | #19 | `/packers-and-movers-in-santacruz` | ✅ 2026-12-01 (short, 799 words; angle: car and bike moved with the household on one quote, condition report and papers, Vakola / Kalina lanes) |
| B14 | Vile Parle | Western | packers and movers in vile parle | — | `/packers-and-movers-in-vile-parle` | ✅ 2026-12-01 (short, 799 words; angle: budget moves: where the money goes (split chart), six ways to pay less, what a very cheap quote leaves out) |
| B15 | Andheri | Western | packers and movers in andheri | #17 | `/packers-and-movers-in-andheri` | ✅ 2026-12-01 (short, 868 words; angle: working households: video-call survey + fixed quote, two-day pack-and-move plan, Andheri East vs West roads) |
| B16 | Goregaon | Western | packers and movers in goregaon | #21 | `/packers-and-movers-in-goregaon` || ✅ 2026-12-01 (short, 691 words; angle: home office and electronics (monitors, desktop tower, printer, router, standing desk), desk set up first) |
| B17 | Malad | Western | packers and movers in malad | §6B gap list | `/packers-and-movers-in-malad` || ✅ 2026-12-01 (short, 692 words; angle: moving with school-going children, season chart, kids' rooms packed last / set up first) |
| B18 | Kandivali | Western | packers and movers in kandivali | §6B gap list | `/packers-and-movers-in-kandivali` || ✅ 2026-12-01 (short, 701 words; angle: packing material guide (5-ply vs 3-ply, bubble, foam, film, corrugated, crates), spotting cheap material) |
| B19 | Borivali | Western | packers and movers in borivali | §6B gap list | `/packers-and-movers-in-borivali` || ✅ 2026-12-01 (short, 708 words; angle: moves north to Mira Road, Bhayander, Vasai, Virar, charges table, Dahisar timing, township rules) |
| B20 | Currey Road | Central | packers and movers in currey road | — | `/packers-and-movers-in-currey-road` || ✅ 2026-12-01 (short, 698 words; angle: "will it fit?" measuring sofas/beds against lift and doors in mill-land towers, no hoisting) |
| B21 | GTB Nagar | Harbour | packers and movers in gtb nagar | — | `/packers-and-movers-in-gtb-nagar` || ✅ 2026-12-01 (short, 698 words; angle: same-colony / same-building moves by crew and trolley, no truck, redevelopment move-backs) |
| B22 | Cotton Green | Harbour | packers and movers in cotton green | — | `/packers-and-movers-in-cotton-green` || ✅ 2026-12-01 (short, 700 words; angle: vacating staff / port quarters by a fixed handover date, countdown steps, fittings that stay) |
| B23 | Kings Circle | Harbour | packers and movers in kings circle | — | `/packers-and-movers-in-kings-circle` || ✅ 2026-12-01 (short, 694 words; angle: homes that run a business (tailoring, tuition, home kitchen, stock), separate inventory) |
| B24 | Sion | Central | packers and movers in sion | — | `/packers-and-movers-in-sion` || ✅ 2026-12-01 (short, 701 words; angle: urgent moves within 24 – 48 hours, notice table, rushed-move checklist) |
| B25 | Kurla | Central / Harbour | packers and movers in kurla | §6B gap list | `/packers-and-movers-in-kurla` || ✅ 2026-12-01 (short, 705 words; angle: trust and security (named crew with ID, numbered sealed cartons, inventory signed twice), spotting fake movers) |
| B26 | Vidyavihar | Central | packers and movers in vidyavihar | — | `/packers-and-movers-in-vidyavihar` | ⬜ |
| B27 | Ghatkopar | Central | packers and movers in ghatkopar | §6B gap list | `/packers-and-movers-in-ghatkopar` | ⬜ |
| B28 | Vikhroli | Central | packers and movers in vikhroli | — | `/packers-and-movers-in-vikhroli` | ⬜ |
| B29 | Kanjur Marg | Central | packers and movers in kanjurmarg | — | `/packers-and-movers-in-kanjurmarg` | ⬜ |
| B30 | Bhandup | Central | packers and movers in bhandup | #23 | `/packers-and-movers-in-bhandup` | ⬜ |
| B31 | Nahur | Central | packers and movers in nahur | — | `/packers-and-movers-in-nahur` | ⬜ |
| B32 | Mulund | Central | packers and movers in mulund | §6B gap list | `/packers-and-movers-in-mulund` | ⬜ |
| B33 | Thane | Central / Thane | packers and movers in thane | #36 | `/packers-and-movers-in-thane` | ⬜ |
| B34 | Chembur | Harbour | packers and movers in chembur | #22 | `/packers-and-movers-in-chembur` | ⬜ |
| B35 | Govandi | Harbour | packers and movers in govandi | — | `/packers-and-movers-in-govandi` | ⬜ |
| B36 | Mankhurd | Harbour | packers and movers in mankhurd | — | `/packers-and-movers-in-mankhurd` | ⬜ |
| B37 | Vashi | Navi Mumbai | packers and movers in vashi | §6B gap list | `/packers-and-movers-in-vashi` | ⬜ |
| B38 | Jui Nagar | Navi Mumbai | packers and movers in juinagar | — | `/packers-and-movers-in-juinagar` | ⬜ |
| B39 | Nerul | Navi Mumbai | packers and movers in nerul | #30 | `/packers-and-movers-in-nerul` | ⬜ |
| B40 | CBD Belapur | Navi Mumbai | packers and movers in cbd belapur | #31 | `/packers-and-movers-in-belapur` | ⬜ |
| B41 | Kharghar | Navi Mumbai | packers and movers in kharghar | #32 | `/packers-and-movers-in-kharghar` | ⬜ |
| B42 | Seawoods (client: "Seawood") | Navi Mumbai | packers and movers in seawoods | Neha की Nerul page में sub-locality | `/packers-and-movers-in-seawoods` | ⬜ |
| B43 | Mansarovar | Navi Mumbai | packers and movers in mansarovar | Neha Kamothe (#33) में sub-locality | `/packers-and-movers-in-mansarovar` | ⬜ |
| B44 | Khandeshwar | Navi Mumbai | packers and movers in khandeshwar | Neha Kamothe (#33) में sub-locality | `/packers-and-movers-in-khandeshwar` | ⬜ |
| B45 | Panvel | Navi Mumbai | packers and movers in panvel | #34 | `/packers-and-movers-in-panvel` | ⬜ |
| B46 | Karjat | Raigad (Central line) | packers and movers in karjat | — | `/packers-and-movers-in-karjat` | ⬜ |
| B47 | Khopoli | Raigad (Central line) | packers and movers in khopoli | — | `/packers-and-movers-in-khopoli` | ⬜ |

### 5.4 Intercity: hub + 12 routes (13)

> ⏸️ **On hold (2026-11-30):** client को route pages नहीं चाहिए। ये rows और section 6A के routes तब तक नहीं बनाने जब तक client खुद न कहे। Home पर "Popular routes" carousel, menu का "Routes" item और footer का Routes column अभी भी हैं (सब `/#routes` पर जाते हैं, कोई 404 नहीं); उन्हें हटाना है या नहीं, client से पूछना है।

**हर route पेज पर common secondary KW:** house shifting from mumbai to X, mumbai to X shifting charges, mumbai to X distance, mumbai to X transit time, household goods / car / bike to X।

| # | Neha URL | Primary KW | Route-specific LSI (Neha meta / H2 से) | WC | Sarika URL | Status |
|---|---|---|---|---|---|---|
| 42 | `/intercity-transport/` | house shifting from mumbai to other cities | intercity packers and movers, 23 cities, dedicated truck vs shared load, long-trip packing, interstate papers, highways | 1,622 | `/intercity-transport` | ⬜ |
| 43 | `/packers-and-movers-mumbai-to-pune/` | packers and movers mumbai to pune | Expressway, same / next day delivery, Pune society unloading | 1,641 | `/packers-and-movers-mumbai-to-pune` | ⬜ |
| 44 | `/packers-and-movers-mumbai-to-nashik/` | packers and movers mumbai to nashik | Kasara ghat, NH160, Kumbh Mela year | 1,650 | `/packers-and-movers-mumbai-to-nashik` | ⬜ |
| 45 | `/packers-and-movers-mumbai-to-alibaug/` | packers and movers mumbai to alibaug | via Pen & Vadkhal, ferry vs truck, bungalows / coastal homes | 1,657 | `/packers-and-movers-mumbai-to-alibaug` | ⬜ |
| 46 | `/packers-and-movers-mumbai-to-pen/` | packers and movers mumbai to pen | Mumbai-Goa highway, Raigad, short-move cost, villages | 1,643 | `/packers-and-movers-mumbai-to-pen` | ⬜ |
| 47 | `/packers-and-movers-mumbai-to-mahad/` | packers and movers mumbai to mahad | NH66, Kolad, Mangaon, monsoon floods, festival dates | 1,649 | `/packers-and-movers-mumbai-to-mahad` | ⬜ |
| 48 | `/packers-and-movers-mumbai-to-goa/` | packers and movers mumbai to goa | Konkan NH66, 2–3 days, Maharashtra to Goa papers | 1,658 | `/packers-and-movers-mumbai-to-goa` | ⬜ |
| 49 | `/packers-and-movers-mumbai-to-amravati/` | packers and movers mumbai to amravati | Samruddhi Mahamarg, 2–3 days, summer moving | 1,657 | `/packers-and-movers-mumbai-to-amravati` | ⬜ |
| 50 | `/packers-and-movers-mumbai-to-hyderabad/` | packers and movers mumbai to hyderabad | NH65 via Pune & Solapur, closed truck, Hyderabad truck hours | 1,650 | `/packers-and-movers-mumbai-to-hyderabad` | ⬜ |
| 51 | `/packers-and-movers-mumbai-to-bangalore/` | packers and movers mumbai to bangalore | NH48 via Kolhapur & Belagavi, 3–4 days, Bangalore truck rules | 1,654 | `/packers-and-movers-mumbai-to-bangalore` | ⬜ |
| 52 | `/packers-and-movers-mumbai-to-chennai/` | packers and movers mumbai to chennai | NH48 via Bangalore, 4–5 days, monsoon timing, Chennai truck hours | 1,639 | `/packers-and-movers-mumbai-to-chennai` | ⬜ |
| 53 | `/packers-and-movers-mumbai-to-kanpur/` | packers and movers mumbai to kanpur | via Nashik, Indore & Jhansi, 4–5 days, winter fog, summer heat | 1,621 | `/packers-and-movers-mumbai-to-kanpur` | ⬜ |
| 54 | `/packers-and-movers-mumbai-to-lucknow/` | packers and movers mumbai to lucknow | via Indore, Sagar & Kanpur, 4–6 days, new expressway, winter fog | 1,635 | `/packers-and-movers-mumbai-to-lucknow` | ⬜ |

### 5.5 Blog (2)

| # | Neha URL | Primary KW | Secondary / supporting KW | WC | Sarika URL | Status |
|---|---|---|---|---|---|---|
| 55 | `/blog/` | moving guides mumbai | shifting tips mumbai, thane, navi mumbai | 140 | `/blog` | ⬜ |
| 56 | `/blog/no-entry-timing-heavy-vehicles-mumbai/` | no entry timing for heavy vehicles in mumbai | heavy vehicle timing thane / kalyan / dombivli / navi mumbai, truck hours for house shifting, toll nakas, 2026 rules | 3,148 | `/blog/no-entry-timing-heavy-vehicles-mumbai` | ⬜ |

### 5.6 Legal (4, no keyword target)

| # | Neha URL | Topic | WC | Sarika URL | Status |
|---|---|---|---|---|---|
| 57 | `/privacy-policy/` | Privacy policy (DPDP Act, quote form, WhatsApp) | 1,609 | `/privacy-policy` | ✅ 2026-11-29 (numbers draft, see §7) |
| 58 | `/terms-and-conditions/` | Booking terms, liability, claims | 1,577 | `/terms-and-conditions` | ✅ 2026-11-29 (numbers draft, see §7) |
| 59 | `/cancellation-refund-policy/` | Reschedule, cancel, refund windows | 1,492 | `/cancellation-refund-policy` | ✅ 2026-11-29 (numbers draft, see §7) |
| 60 | `/disclaimer/` | Price / distance / rules disclaimer | 1,494 | `/disclaimer` | ✅ 2026-11-29 (numbers draft, see §7) |

---

## 6. Gap pages: Neha पर नहीं हैं, Sarika पर बनाकर आगे निकल सकते हैं (optional)

**A. Intercity routes:** ये 11 routes Neha के `/intercity-transport/` table में listed हैं, पर इनका अलग पेज Neha पर नहीं है:

| Route | Proposed Sarika URL | Status |
|---|---|---|
| Mumbai to Surat | `/packers-and-movers-mumbai-to-surat` | ⬜ |
| Mumbai to Ahmedabad (Gujarat) | `/packers-and-movers-mumbai-to-ahmedabad` | ⬜ |
| Mumbai to Indore | `/packers-and-movers-mumbai-to-indore` | ⬜ |
| Mumbai to Bhopal | `/packers-and-movers-mumbai-to-bhopal` | ⬜ |
| Mumbai to Nagpur | `/packers-and-movers-mumbai-to-nagpur` | ⬜ |
| Mumbai to Jabalpur | `/packers-and-movers-mumbai-to-jabalpur` | ⬜ |
| Mumbai to Rewa | `/packers-and-movers-mumbai-to-rewa` | ⬜ |
| Mumbai to Prayagraj | `/packers-and-movers-mumbai-to-prayagraj` | ⬜ |
| Mumbai to Delhi | `/packers-and-movers-mumbai-to-delhi` | ⬜ |
| Mumbai to Gurgaon | `/packers-and-movers-mumbai-to-gurgaon` | ⬜ |
| Mumbai to Kolkata | `/packers-and-movers-mumbai-to-kolkata` | ⬜ |

**A2. Services जो Neha पर नहीं हैं:**

| Service | Proposed Sarika URL | Primary KW (suggested) | Status |
|---|---|---|---|
| International Relocation (client की best service, 2026-11-30) | `/international-relocation-services` | international packers and movers in mumbai | ✅ 2026-11-30 (sea/air, customs, door/port अभी client से confirm करना है, §7) |

**A3. Core pages जो Neha पर नहीं हैं:**

| Page | Sarika URL | Primary KW (suggested) | Status |
|---|---|---|---|
| Gallery (client ने माँगा, 2026-11-30) | `/gallery` | packers and movers gallery / real packing photos | ✅ 2026-11-30, videos 2026-12-01 (2 असली bike-packing photos + 3 असली videos; client और भेजेगा) |

**B. Areas जो Neha cover नहीं करता** (Sarika का actual service area confirm करके ही बनाना): **Kalamboli (Sarika का अपना base, सबसे पहले बनाना: home के Navi Mumbai zone से `/packers-and-movers-in-kalamboli` पहले से linked है)**, Roadpali, Vashi, Sanpada, Powai, Ghatkopar, Mulund, Kurla, Malad, Kandivali, Borivali, Mira Road, Bhayandar, Vasai-Virar, Ulhasnagar, Ambernath, Bhiwandi, Titwala।

**C. Blog cluster ideas (topical authority):** Neha के पास सिर्फ 1 post है, तो यहाँ बड़ा gap है।
- Packers and movers charges in Mumbai: 1 BHK / 2 BHK / 3 BHK cost guide
- House shifting checklist (30 / 15 / 7 / 1 दिन पहले)
- Society NOC and shifting rules in Mumbai housing societies
- Fake packers and movers से कैसे बचें (scam red flags)
- Goods-in-transit insurance explained
- Monsoon shifting tips for Mumbai
- Shifting with elderly parents, kids, pets and plants (यह "Care" angle से fit बैठता है)
- Vehicle re-registration when moving out of Maharashtra (BH series)
- TV, fridge, washing machine and glassware packing guide
- Packers and movers bill / GST invoice for company reimbursement
- Lorry receipt (LR) and item list: क्या check करें
- Local shifting in one day: real timeline

---

## 7. Open questions: content लिखने से पहले Sarika से confirm करना है

- [x] Office address (2026-11-29): Shop No. 4, Ground Floor, Atlaantis Aura, Plot No. 11, Sector 17, Roadpali, Kalamboli, Navi Mumbai 410218। Map pin: https://maps.app.goo.gl/Yrz3KJGLoQ7WZfAR7 । Landmark: Navi Mumbai Police Headquarters। सारी "distance from our office" अब **Roadpali, Kalamboli** से लिखनी हैं।
  - Letterhead पर spelling "ATLAANTIS AURA" है, Google Maps पर "Atlantis Aura"। Site पर letterhead वाली spelling है, map embed में Google वाली।
- [x] Phone (2026-11-29): 80803 45301 (office telephone भी यही) और 98333 04133।
- [ ] WhatsApp number confirm करना: अभी 80803 45301 मान के लगाया है।
- [x] Hours (2026-11-30): 24 घंटे, 7 दिन। Experience: 15 साल।
- [x] International relocation (2026-11-30): हाँ, client की "Our best service" list में है (message में "International relations" लिखा था, site पर "International Relocation")। **अभी confirm करना है:** sea / air दोनों, customs paperwork खुद करते हैं या partner से, किन देशों में ज़्यादा moves, door-to-door या port तक। तब तक card text में सिर्फ़ export-standard packing + shipment arranged from your door लिखा है।
- [ ] Email (अभी site पर कोई email नहीं दिखाया), GST number, team size, social profile links (`site.socials` में URL डालते ही home + footer पर icon दिखेगा; तब तक icons hidden हैं)
- [ ] Legal pages के numbers (`src/content/legal.ts` → `policy`): quote validity 15 दिन, damage report 48 घंटे, reschedule notice 48 घंटे, full refund 72 घंटे पहले, 24–72 घंटे में 25% कटौती, refund 7 working days, storage notice 7 दिन, enquiry data 12 महीने। ये defaults हैं, Sarika से confirm करवाने हैं।
- [ ] **Service pages के numbers / claims (2026-11-30, सब indicative लिखे हैं):** हर service page का price table (car / bike route rates, office per workstation, packing-only, storage per month, part load ₹/kg + minimum, FTL per km), transit days, booking notice chart, cost-split charts। Claims जो confirm करने हैं: storage (minimum ~1 हफ़्ता, 1–2 दिन notice पर access, insurance on request, facility visit, pallets/racks), office (confidential files के लिए अलग locked vehicle, Monday support crew), tempo (loader per person, waiting per hour, mini tempo/pickup open body + tarpaulin, own fleet, payment after delivery, GST bill), car (SUV +10–20%, car closed truck में household के साथ, authority letter से handover, WhatsApp पर condition photos), bike (premium bike crating, multiple bikes पर कम rate, ramp वाली pickup), FTL (FASTag, tolls at actual, GST invoice, storage near office), international (sea + air दोनों, video/in-person survey, wooden crating, split air/sea shipment)।
- [ ] **Location pages batch 2 (2026-12-01) के numbers / claims, सब indicative:** crating per piece (painting ₹800 – ₹3,500, mirror ₹1,500 – ₹4,000, marble ₹2,000 – ₹6,000), extra drop on same truck ₹1,500 – ₹4,000 और split-move bands (Marine Lines), shuttle loading ₹1,500 – ₹3,500 (2 BHK), safe moving by weight (₹2,500 से ₹18,000, + ₹500 – ₹1,500 per floor), AC remove + refit via technician ₹1,200 – ₹2,500 per unit, single appliance by tempo ₹1,500 – ₹3,000, short-stay moves ₹2,500 – ₹9,000। Claims: rope lowering (client के gallery video में है), technician arrange करना, transit insurance, photo inventory on WhatsApp, rail parcel की सलाह।
- [x] **Location pages batch 4 + 5 (B11 – B25) के claims / numbers, client ने confirm किए (2026-12-01):** Kurla: crew कंपनी का अपना staff, ID रखता है, crew leader का नाम / नंबर एक दिन पहले भेजते हैं, booking amount company account में receipt के साथ; Borivali → Mira Road / Bhayander / Vasai / Virar charges; GTB Nagar trolley-move rates; urgent move +10 – 20% और Sion notice table; Currey Road lift / door size ranges; Cotton Green transfer-claim GST invoice; Bandra carpentry 2 BHK ₹1,500 – ₹4,000; Khar unpacking 2 BHK ₹2,000 – ₹4,500; Vile Parle savings % और cost split chart; Andheri 15 मिनट video survey।
- [ ] Service area: Neha वाले 25 areas ही, या अलग / ज़्यादा?
- [ ] Real photos (crew, truck, packing), real customer reviews, price bands
- [ ] Brand tone final: suggested direction section 8 में है
- [ ] Next.js setup: App Router, hosting (Vercel?), trailing slash on/off

## 8. Sarika differentiation direction (suggested, final नहीं)

| Area | Neha (avoid) | Sarika (suggested) |
|---|---|---|
| Voice | Factual operator, logistics data | Warm, "care"-first, family और customer की चिंता को address करने वाला |
| Hook | "Written quote first", truck hours | Care promise: item की care, family की care, time की care |
| Proof | Distances from Kalyan office, vehicle sizes | Real move stories, checklists, before/after photos, reviews |
| Locality pages | 13-H2 logistics template | अलग structure: local life / building types / customer scenarios / care tips / FAQ |
| Route pages | Highway leg-by-leg | Arrival-city settling guide, packing for long trips, family relocation angle |
| Design | Dark theme (#0B0D0C) | Logo colours: red + black on white, light theme |

## 9. Technical parity checklist (Next.js)

- [x] `app/sitemap.ts` (2026-11-30): सिर्फ़ live pages, हर page का असली `lastmod`। Image entries का support है (`images` field), असली Sarika photos आने पर जोड़नी हैं
- [x] `robots.ts` (2026-11-30): सब allowed, search + AI bots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended वगैरह) नाम से listed, sitemap linked
- [x] `llms.txt` + `llms-full.txt` (2026-11-30): content files से build time पर बनते हैं
- **Page registry rule:** `src/content/pages.ts` → `livePages` ही sitemap, llms.txt और llms-full.txt को feed करता है। नया पेज बने तो उसकी entry आज की date के साथ जोड़ो; पेज का content बदले तो उसका `updated` bump करो (सिर्फ़ styling/typo पर नहीं)। नया पेज llms-full.txt में दिखाने के लिए `src/content/llms.ts` → `buildLlmsFullTxt` में उसका text function भी जोड़ो।
- [ ] JSON-LD: MovingCompany, Service, FAQPage, BreadcrumbList, Place (localities), BlogPosting, CollectionPage + ItemList (hubs)
- [ ] Metadata API: title, description, canonical, OG / Twitter, geo meta
- [ ] WebP / AVIF images via `next/image`, preloaded fonts, Core Web Vitals
- [ ] HTML sitemap page + breadcrumbs + hub-to-child internal links (services hub ↔ 10 service pages done 2026-11-30)
- [ ] Quote form + WhatsApp CTA

---

## 9A. Design system (Home पर बना, हर नया पेज इसी को follow करेगा)

- **Reference:** `design-reference/home-reference-wander.webp`। Aesthetic वही रखना है: inset rounded hero, बड़ा white wordmark, pill buttons, grey panel sections, slate cards, glass effects।
- **Font:** Outfit (`next/font/google`)। Reference से render करके match किया गया।
- **Colours** (`src/app/globals.css` → `@theme`):
  - ink `#141518` (logo black): buttons, headings
  - panel `#ECECF0`: reference का panel grey
  - slate `#6E7480`: reference के slate cards, logo के हिसाब से neutral किया
  - accent `#E1061F` (logo red): **सिर्फ़ छोटे touches** के लिए, जैसे dots, pins, underline और hover। पूरी site red/pink नहीं करनी।
- **Utilities:** `shell` (wide inset container), `wrap` (content container), `glass`, `glass-dark`, `glass-ink`, `btn` + `btn-ink` / `btn-white` / `btn-glass` / `btn-line`, `eyebrow`, `h-section`, `nav-link`, `link-arrow`, `icon-btn`, `img-zoom`।
- **Animations:** किसी भी element पर `data-reveal` (`up` / `fade` / `scale` / `left` / `right`) और `--d` delay लगाने से scroll-reveal मिलता है (`RevealObserver`)। Hero में letter-rise है, stats में count-up, footer में marquee। `prefers-reduced-motion` का ध्यान रखा गया है।
- **Content files:** `src/content/site.ts` (brand, phones, address, map: **असली details**, एक ही जगह से पूरी site में जाती हैं), `src/content/schema.ts` (MovingCompany / Breadcrumb / FAQ JSON-LD helpers), `src/content/company.ts` (About + Contact copy), `src/content/legal.ts` (4 legal pages + policy numbers), `src/content/home.ts` (home copy, routes, services, areas, pricing, FAQ), `src/content/nav.ts` (menu, search index, footer links)।
- **Inner page components:** `PageHero` (grey inset panel + breadcrumbs), `OfficeCard` (address + phones + Google map), `LegalPage` (TOC + numbered sections), `JsonLd`। Header में ऊपर dark (`bg-ink`) contact strip (address + दोनों numbers) है, mobile पर call button।
- **Photos:** अभी Unsplash की free placeholder photos हैं (`photo()` helper)। Launch से पहले Sarika की असली photos लगानी हैं।
- **Hero scrim:** photo पर पूरा overlay **नहीं** लगाना। Dark gradient `.hero-copy::before` (`globals.css`) से आता है, जो text block से जुड़ा है: mobile पर नीचे से ऊपर (photo का ऊपरी हिस्सा साफ़), md+ पर बाएँ से, और text खत्म होने के 18rem बाद पूरा transparent (truck वाली side साफ़)। Text की लंबाई / screen बदलने पर scrim अपने-आप साथ चलता है। नए hero (inner pages) पर भी यही pattern।
- **Run:** `npm run dev` (preview config `.claude/launch.json` में है), `npm run build`। **ध्यान:** इस drive पर dev server कभी-कभी `globals.css` के edits नहीं उठाता (पुरानी CSS serve करता रहता है); CSS बदलकर फर्क न दिखे तो dev server restart करो।

## 10. Change log

- **2026-12-01 (6):** **Location pages batch 5 बने (§5.3B B16 – B25), client: "10 next with 700 words":** Goregaon (691), Malad (692), Kandivali (701), Borivali (708), Currey Road (698), GTB Nagar (698), Cotton Green (700), Kings Circle (694), Sion (701), Kurla (705 main words), हर page पर 6 FAQs, 1 table / chart / steps, वही schema; angles rows में। Goregaon Neha #21 भी ✅। **Linking बदला (30 pages):** नए pages पर ~10 पास वाले nearby cards, पुराने 20 pages में नए page का card सिर्फ़ पास वाले pages पर (हर नए page के 7 – 13 inbound)। Home Areas zone में Malad, Kandivali, Borivali, Kurla, Sion, GTB Nagar, Kings Circle, Cotton Green, Currey Road जोड़े। Check: कोई duplicate / broken / self link नहीं; max 5-word overlap 9.9% (Sion ↔ Cotton Green, साझा price FAQ वाक्यों से)। Build ✅। **Client ने confirm किए (2026-12-01, open items में ✅):** Kurla page का claim कि crew कंपनी का अपना staff है और ID रखता है, crew leader का नाम पहले भेजते हैं, booking amount company account में; Borivali → Mira Road / Vasai / Virar charges; GTB Nagar trolley-move rates (1 BHK ₹3,500 – ₹6,500, 2 BHK ₹5,000 – ₹9,000); urgent move +10 – 20% और notice table (Sion); lift / door size ranges (Currey Road); Cotton Green transfer-claim invoice।
- **2026-12-01 (5):** **Location pages batch 4 बने (§5.3B B11 – B15), ~800 words format:** Bandra (791), Khar Road (831), Santacruz (799), Vile Parle (799), Andheri (868 main words), हर page पर 6 FAQs (40 – 60 words), 1 table / chart / steps, वही schema। Angles rows में लिखे हैं। Bandra, Santacruz, Andheri Neha §5.3 rows #18, #19, #17 भी ✅। बाकी 15 area pages के Nearby cards में इन 5 के links जोड़े (हर एक का अलग long-tail anchor), तो अब हर page बाकी 19 को link करता है; body में सिर्फ़ 2 – 3 पास वाले pages। Home Areas zone में Khar Road और Vile Parle जोड़े। Check: नए pages का max 5-word shingle overlap 5.0% (Bandra ↔ Andheri); नए anchors में कोई duplicate नहीं (पहले batch में 10 पुराने repeated anchors हैं, जैसे CSMT body + nearby में एक ही anchor, उन्हें नहीं छेड़ा)। Build ✅। नए indicative numbers: carpentry (wardrobe / TV refit) 2 BHK ₹1,500 – ₹4,000, unpacking 2 BHK ₹2,000 – ₹4,500, Vile Parle savings % table और cost split chart (40 / 30 / 20 / 10), Andheri video survey 15 min। Client ने confirm किए (2026-12-01)।
- **2026-12-01 (4):** **Location pages batch 3 बने (§5.3B B6 – B10), client के कहने पर ~800 words format में:** Prabhadevi (791), Lower Parel (818), Matunga (829), Dadar (867), Mahim (871 main words), हर page पर 6 FAQs (40 – 60 words), 1 – 2 tables / chart / steps, वही schema। Angles rows में लिखे हैं। Routes `src/app/packers-and-movers-in-{prabhadevi,lower-parel,matunga,dadar,mahim}`, registry + home `areaZones` में 5 नए chips। **Linking बदला (§5.3A scaling note):** हर नए page पर 14 Nearby cards (बाकी सारे area pages), body में 2 – 3 पास वाले pages; पुराने 10 pages में 5 नए Nearby cards (body में नहीं)। 120 नए anchors, site-wide कोई duplicate नहीं। Uniqueness: 15 pages में max overlap 4.6%। Checks: lint + build pass (41 static routes), local prod पर 5 pages 200 + full JSON-LD, 36 internal link targets सब 200, home / sitemap / llms.txt में नए pages, 375px पर no horizontal scroll। Hero photos अभी भी दूसरे pages वाले placeholders। Prices वही standard bands जो बाकी area pages पर हैं (1 RK ₹4,000 – 7,000, 2 BHK ₹9,000 – 15,000 वगैरह); कोई नया price नहीं जोड़ा। Mahim title छोटा किया (≤ 60 chars)।

- **2026-12-01 (3):** **Location pages batch 2 बने (§5.3B B1 – B5):** Churchgate, Marine Lines, Charni Road, Grant Road, Mumbai Central। पहले batch जैसा ही template / rules: 1,804 – 1,892 main words, 7 – 8 FAQs (40 – 60 words), 2 – 3 tables + 1 chart, हर page का अलग angle (row में लिखा है), schema WebPage + Place + Service + MovingCompany + BreadcrumbList + FAQPage। Mumbai Central page route page नहीं है (client ने मना किया था): सिर्फ़ truck / part load / rail comparison, कोई per-city section नहीं; rates FTL और part-load pages से match। **Linking:** अब 10 area pages हैं, हर page बाकी 9 को body में 1 बार + Nearby cards में (9 cards) अलग long-tail anchors से link करता है; पुराने 5 pages में 5 नए cards + 1 body paragraph जोड़ा, उनका `updated` 2026-12-01। पहले batch की 4 पुरानी गलतियाँ भी fix कीं: CSMT body में Sandhurst Road का link नहीं था, और 3 pages पर nearby anchor body anchor जैसा ही था। Home `areaZones` (Mumbai) में 5 नए chips। `AreaPage` का Nearby intro अब "Central line" नहीं बोलता (Western line pages के लिए गलत था)। `scripts/wordcount.ts` में "main" column (nearby के बिना)। Uniqueness: 10 pages में max 5-word overlap 4.4%। Checks: lint pass, production build pass (सब 10 area pages static), local prod server पर सारे 10 pages 200, 29 internal link targets सब 200, sitemap / llms.txt / home में नए pages, 375px पर कोई horizontal scroll नहीं। Hero photos अभी भी Unsplash placeholders (दूसरे pages वाली ही), असली photos आने पर बदलनी हैं। Numbers client से confirm करने हैं: §7।

- **2026-12-01 (2):** Client की "Service By Locations" list (3 screenshots) §5.3B में save की: 47 नए location pages (Western: Churchgate → Borivali, Central / Harbour: Currey Road → Thane, Navi Mumbai: Chembur → Panvel, और Karjat, Khopoli), सब ⬜। **कोई page नहीं बना।** पहले से बने 5 (CSMT, Masjid Bunder, Sandhurst Road, Byculla, Chinchpokli) §5.3B के ऊपर ✅ लिखे हैं। 11 pages Neha की §5.3 table वाले ही हैं (overlap column)। Screenshots में Borivali और Chinchpokhli के बीच का हिस्सा missing है, client से पूछना है।

- **2026-12-01:** **Gallery पर client के 3 असली videos लगे** (WhatsApp से मिले): (1) lobby में numbered packed furniture (0:24, Home shifting), (2) पूरा flat packed, truck का इंतज़ार (1:33, Packing), (3) rope से ऊपर की floor पर सामान चढ़ाना (0:30, Loading; video में client का अपना burned-in caption "Rassi Se Saman Chadhana" है)। Videos `public/videos/` में H.264 MP4 + faststart (22.5 MB से 11.5 MB), poster frames `src/content/gallery/video-*.webp`। Photo wall के नीचे नया section "Filmed on the Job by Our Crew" (`GalleryVideos.tsx`): poster + play button, tap करने पर ही `<video>` load होता है (page के साथ कोई video byte नहीं आता), एक बार में एक ही video चलता है; phone पर swipe row, 768px से 3 columns। "Send photos" invite अब videos के नीचे (photos या clips)। Hero chip: "2 photos | 3 videos"। Title / description / intro में videos जोड़े, `gallery.updated` 2026-12-01। Schema: हर video का `VideoObject` (duration, uploadDate, thumbnail, contentUrl) `ImageGallery` में; sitemap में `<video:video>` entries (`LivePage.videos`); llms-full.txt में Videos section। **नया video जोड़ना:** `src/content/gallery/index.ts` के ऊपर steps लिखे हैं। **Client से पूछना:** video 2 (flat) की audio काफ़ी loud है, शायद गाना है; copyrighted गाना हो तो mute करके लगाना है। 375 / 768 / desktop पर check किया (no horizontal scroll), तीनों videos चलते हैं, lint + types pass।

- **2026-11-30 (10):** **Gallery page बना (`/gallery`)**, header menu में "Gallery" (Routes के बाद), footer Company और search में भी। Client की 2 असली photos (दोनों bike packing: wrapped commuter bike, cruiser with foam on fork) लगाईं। Hero: home hero जितना wide, कम height वाला dark "chocolate bar" (`bg-ink` + faint segment grid `.choc-grid`), H1 "Our Packing and Moving Gallery", दाईं तरफ़ photos का छोटा fan + "See the wall"। Body: filter chips (category के हिसाब से, अपने-आप), justified photo wall (हर row एक height, photo का shape नहीं कटता, कितनी भी photos हों), hover पर caption; photo पर click से lightbox (native `<dialog>`, screen के बीच में, page पीछे dim + blur दिखता है, पूरी screen cover नहीं करता; arrows / keyboard ← → / swipe / Esc / बाहर click से बंद)। फिर "Send photos" WhatsApp invite, "Four Layers on Every Bike We Move" (photos में दिख रही packing समझाई), CTA। Schema: ImageGallery + ImageObject + BreadcrumbList; sitemap में image entries; llms.txt / llms-full.txt में page। **नई photo जोड़ना:** `src/content/gallery/` में file रखो, `index.ts` में import + `galleryPhotos` entry, `gallery.updated` bump करो; बाकी सब अपने-आप। 375 / 768 / 1024 / 1366 px पर check किया (no horizontal scroll), lint + build pass।

- **2026-11-30 (9):** Header के ऊपर वाली contact strip (address, hours, दोनों numbers) अब dark है: `bg-ink` (logo black), text `white/65`, numbers white, hover पर white (`Header.tsx`)। Sirf strip बदली, header / बाकी site वही। 1440px पर check किया।
- **2026-11-30 (8):** पूरी site के broken links fix किए। Production build पर सारे 23 pages + header/footer/search data (RSC payload) + llms.txt / llms-full.txt crawl किए: पहले 37 broken internal links + 4 placeholder social links थे, अब **0 broken links, 0 broken anchors**। Rule वही: जिस page का link है वो `pages.ts` में live न हो तो link नहीं बनता। (1) Home Areas chips (`AreasServed`, client component): page server से `live` paths भेजता है; live area = bold chip with link, बाकी plain chip; नीचे "All areas we serve" की जगह (जब तक `/areas-we-serve` नहीं बनता) "Area not listed? Call 80803 45301"। (2) About page: "Closest to our office" chips और zone lists में भी यही; "See all areas" → `/#areas`। (3) Home route cards: route pages नहीं बनेंगे, इसलिए हर card उस route के लिए WhatsApp quote खोलता है ("…move from Mumbai to Pune"), और "View all routes" → "Get an intercity quote" (`#quote`)। Route page कभी live हुआ तो card अपने-आप उस page पर जाएगा (`PopularRoutes`)। (4) Home FAQ "See all FAQs" → (जब तक `/faq` नहीं) "More questions? Contact us"; Moving guide "/blog" link → (जब तक blog नहीं) "How our home shifting works"। (5) Social icons (home Why-us + footer) बिना URL के नहीं दिखते: `site.socials` अब खाली है, असली profile URL डालते ही icon आ जाएगा। (6) Service pages की copy जो "हर route का अपना page" / "intercity house shifting page" बोलती थी (home shifting, part load, FTL, tempo FAQ, car, international, services hub) बदली: अब part load / FTL / quote form / locality pages को link करती है; car और bike की route tables से route links हटाए। Clicks से test किया: zone tabs, pricing toggle, routes carousel arrows, FAQ accordion, header search (Enter → page), mobile menu (open, Areas → `/#areas` scroll), quote form (WhatsApp message सही बनता है; test में भेजा नहीं)।
- **2026-11-30 (7):** Client ने route pages मना किए, सिर्फ़ location pages चाहिए (§5.3A)। पहले 5 location pages बने: **CSMT, Masjid Bunder, Sandhurst Road, Byculla, Chinchpokli** (1,810 – 1,992 prose words each, आपस में ≥ 96% unique, हर page पर 3 – 4 tables + 1 – 2 charts, 7 – 8 FAQs 40 – 60 words में, "Packers and Movers Near X" block)। हर page बाकी 4 को body में + nearby cards में अलग long-tail anchors से link करता है। नया template: `src/content/areas/*`, `src/components/area/AreaPage.tsx`; `ServicePage` में optional `trail` / `jsonLd` / `beforeRelated` props और `faqTitle` field जोड़े (service pages पर कोई फ़र्क नहीं)। Home `areaZones` (Mumbai) में Chinchpokli, Sandhurst Road, Masjid Bunder जोड़े; footer Areas column अब live pages पहले दिखाता है। Sitemap 23 URLs, llms.txt / llms-full.txt में "Areas we serve" section। `scripts/wordcount.ts` अब areas भी गिनता है। Production build पर 5 pages के सारे internal links 200, JSON-LD (WebPage, Place, Service, MovingCompany, BreadcrumbList, FAQPage), 1440 / 375 px check किया। (Home Areas section के 404 links वाली बात अगली entry (8) में fix हो गई।)
- **2026-11-30 (6):** Footer अब home hero जितना wide है (पूरी site पर): `shell` (1440px cap) हटाकर hero वाला ही frame `px-2.5` (10px gutter, कोई max-width नहीं), तो हर screen पर footer panel और hero के किनारे बिल्कुल एक line में हैं। अंदर का content `wrap` (1280px) की जगह fluid `max-w-[1680px]` measure पर। Footer का बड़ा "SARIKA CARE" wordmark client के कहने पर हटा दिया (वापस मत लगाना)। 375 / 1366 / 1800px पर check किया: कोई horizontal scroll नहीं।
- **2026-11-30 (5):** Header menu, footer और search के सारे links अब working हैं (`src/content/nav.ts`)। Rule: जिस page का link है वो `pages.ts` में live है तो असली URL, वरना fallback: Areas → `/#areas`, Routes → `/#routes`, FAQ → `/#faq` (home sections पर `id` जोड़े)। Footer के Areas / Routes columns में नाम plain text दिखते हैं जब तक उनका page नहीं बनता, नीचे "All areas" / "All routes" link। Blog और HTML Sitemap menu / footer से तब तक hidden हैं जब तक `/blog` और `/sitemap` live नहीं होते। Footer Company में "All Services" और "Get a Free Quote" जोड़े। Page बनते ही (pages.ts में entry) menu, footer और search में असली link अपने-आप आ जाता है। `nav.ts` अब `pages.ts` import करता है, इसलिए **server-only** है: layout `mainNav` + `searchIndex` को Header (client) में props से भेजता है (वरना पूरा page content client bundle में चला जाता)। Service pages पर header में "Services" highlighted रहता है। Production build पर header + footer के सारे 23 link targets 200 और anchors check किए।
- **2026-11-30 (4):** **सारे service pages बने (11):** `/services` hub + Home Shifting, International Relocation, Car Transport, Bike Transport, Office Relocation, Packing & Unpacking, Warehouse & Storage, Tempo, Part Load, Full Truck Load। हर पेज ~1,400–1,600 words body text (FAQ समेत) + tables + charts (`node --experimental-strip-types --no-warnings --import ./scripts/ts-resolve.mjs scripts/wordcount.ts` से गिनो: "prose" target 1400–1600)। Structure: hero (H1 = primary KW, photo + glass "At a glance"), "In short" answer box (featured snippet / AI answer), sticky "On this page" TOC (mobile पर collapsible), 6–8 numbered H2 sections (हर page का अपना order; panel + ink sections, tables, bar / split charts, cards, hour-by-hour steps, callouts), 7–8 FAQs (H3), related services, CTA। Schema: WebPage + Service (provider = MovingCompany, areaServed) + BreadcrumbList + FAQPage; hub पर CollectionPage + ItemList + OfferCatalog। Metadata: title ≤ 61 chars, description ~150–160 chars (phone के साथ), canonical, OG/Twitter image। **Code:** content `src/content/services/*.ts` (model `types.ts`, registry `index.ts`), template `src/components/service/` (`ServicePage`, `blocks`, `Rich`)। Content strings में `[anchor](/path)` से internal links: target page live नहीं है तो plain text render होता है (कभी 404 link नहीं), और `pages.ts` में जुड़ते ही अपने-आप link बन जाता है, इसलिए area / route / FAQ pages बनते ही service pages की linking खुद बढ़ेगी। `pages.ts` और `llms.ts` अब `servicePages` से खुद भरते हैं (sitemap 18 URLs)। सब static prerender (SSR HTML में पूरा text, tables, charts, JSON-LD)। Production build पर 1440 / 375 px check किया, no broken internal links, lint + build pass। Charts animate on scroll (`.chart-grow`, `globals.css`)। `.claude/launch.json` में `sarika-prod` (next start, port 3010) जोड़ा, क्योंकि दूसरी session का dev server चल रहा हो तो दूसरा `next dev` start नहीं होता। Prices / कुछ claims client से confirm करने हैं: §7 देखो।
- **2026-11-30 (3):** Home के "What we do" (services bento) को client की "Our best service" list (WhatsApp) के हिसाब से बदला। Cards के titles अब client के शब्दों में: **Domestic Relocation** (पहले "Home Shifting", URL वही `/home-shifting-services`), **International Relocation** (नई service, `/international-relocation-services`, globe icon, container-ship photo Unsplash `1578575437130-527eed3abbec`), **Car Transport**, **Bike Transport**; इन चारों पर छोटा glass "Best service" pill (red dot)। Card titles बड़े (tall 26px, बाकी 22px) और नीचे gradient गहरा, ताकि title हर photo पर साफ़ पढ़े। पहले slate card पर बड़ा **"15 Years of Experience"** (count-up, `site.experienceYears`, ~148px desktop पर), intro में domestic + international, "10 services · one crew" अब `services.length` से। Layout: row 1 = intro + Domestic + International, row 2 = Car, Bike, Office, Packing, row 3 = Warehouse, Tempo, Part Load, FTL (desktop पर 4 columns, stacked cards)। `services` array का order बदलने से menu, About list, llms.txt, OfferCatalog JSON-LD सब में नया order। **Hero:** पुराना full-photo overlay हटाया; अब dark gradient सिर्फ़ text के पीछे (`.hero-copy::before`), बाकी photo पूरी transparent। Mobile पर vertical (नीचे dark, ऊपर sky साफ़), desktop पर बाएँ से (truck side साफ़)। Desktop 1440, tablet 768, mobile 375 पर check किया; lint + build pass। Section 7 में International relocation का सवाल ✅, बाकी details (sea/air, customs) pending।
- **2026-11-30 (2):** Client (WhatsApp) से मिली details लगाईं: **24 घंटे available** (`site.hours`, header, FAQ box, CTA, contact intro/FAQ, JSON-LD `openingHoursSpecification` 24/7), **15 साल का experience** (`site.experienceYears`: hero intro + promise card, Why-us stats, About intro + aside, नया home FAQ), Home Shifting card में "domestic relocation" + door delivery। Home पर नया FAQ "रात / Sunday को call कर सकते हैं?"। Hero पर readability scrim (mobile पर नीचे से, desktop पर बाएँ से dark gradient) और body text पूरा white + text-shadow। Why-us के 3 cards में icon की जगह photos (Unsplash free, small icon badge के साथ)। `pages.ts` में Home / About / Contact का `updated` 2026-11-30। **Pending:** client ने "International relations" भी लिखा था (शायद International relocation), पर final message में सिर्फ़ Domestic + Bike + Car है, इसलिए site पर नहीं जोड़ा: confirm करना है।
- **2026-11-30:** `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt` बने (सब build पर static)। Sitemap में सिर्फ़ 7 live पेज हैं (Home, About, Contact, 4 legal), हर एक की असली last-updated date के साथ; बाकी 53 पेज बनते ही `src/content/pages.ts` में जुड़ेंगे। changefreq/priority जानबूझकर नहीं डाले (Google इन्हें ignore करता है)। robots.txt में सब crawlers allowed (SEO + AEO + GEO)। llms.txt में key facts, citation notes और live page links; llms-full.txt में हर live पेज का पूरा text (~5,400 words), दोनों पर `X-Robots-Tag: noindex` ताकि Google results में asli pages से compete न करें। `next.config.ts`: www → bare domain 301 redirect (live पर www भी 200 दे रहा था, duplicate content), `X-Powered-By` हटाया, basic security headers (nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy)। Build pass, local production server पर headers check किए।
- **2026-11-29 (4):** Home hero copy और sizes ठीक किए। H1 वही primary KW रखा ("Packers and Movers in Mumbai, Navi Mumbai & Thane"), पर अब 2 lines में (`hero.h1` array), 44px (desktop) और SARIKA wordmark 232px से घटाकर 168px किया, ताकि hierarchy wordmark → H1 → intro साफ़ दिखे; H1 की पहली line wordmark जितनी चौड़ी है और दोनों left edge पर aligned हैं। Intro अब brand + services + Kalamboli के साथ ("Sarika Care handles local and intercity home shifting, office relocation, and car and bike transport from our office in Roadpali, Kalamboli…")। Hero का दूसरा button "Explore Services" की जगह "Call 80803 45301"।
- **2026-11-29 (3):** Home hero अब पूरी width पर है (दोनों तरफ़ सिर्फ़ 10px gap)। Header और contact strip भी hero जितने wide हैं; scroll करने पर header smooth तरीके से `shell` width (नीचे के boxed sections जितना) तक squeeze होकर floating glass capsule बन जाता है (`.site-header` CSS, `globals.css`; widths `cqw` में हैं ताकि px में animate हों)। Outer header की height fixed है, इसलिए scroll पर layout shift नहीं होता। Hero photo अब: sunset में coastal highway पर closed container truck (Unsplash `1651928977880-ffb2d963b6b4`, free licence; user ने living-room photo को irrelevant बताया था, hero photo हमेशा packers & movers से related होनी चाहिए: truck, cartons, crew)। Mobile पर crop truck पर focus है (`object-[78%_60%]`)। असली Sarika photos आने पर इसे भी बदलना है।
- **2026-11-29:** Sarika की असली details (letterhead + Google Maps pin) पूरी site पर लगाईं: header (नई contact strip, mobile call button, menu में address), footer (address block + दोनों numbers + directions), home (hero intro में Roadpali, Kalamboli; Navi Mumbai zone में Kalamboli area; "office कहाँ है" FAQ; quote section में email की जगह दोनों phones + office), geo meta `Kalamboli, Navi Mumbai`, MovingCompany JSON-LD में पूरा address, दोनों phones, `hasMap`। Placeholder email हटाया। नए पेज बने: About Us, Contact Us, Privacy Policy, Terms and Conditions, Cancellation and Refund Policy, Disclaimer (सब पर breadcrumb + JSON-LD)। Nav में "Contact" जोड़ा। Build pass। **Pending:** section 7 के open items (WhatsApp, email, hours, socials, legal numbers)।
- **2026-11-26 (2):** Next.js 16 project setup हुआ। Home page header से footer तक बना: Hero, Why us, Popular routes carousel, Services bento, 1-2-3 steps, Areas (zone tabs), Pricing (toggle), Quote form (WhatsApp पर भेजता है), FAQ, Moving guide, CTA, Footer, और floating WhatsApp button। साथ में glassmorphism, scroll / hover animations, MovingCompany + FAQPage JSON-LD। Build pass है। **अभी बाकी:** home copy को final unique बनाना, असली phone / address / photos / prices, और quote form का backend।
- **2026-11-26:** nehalogistics.com audit पूरा हुआ। 60 पेज मिले (1 blog post), हर पेज के primary और secondary keywords map किए। यह MEMORY.md बनाई गई। Sarika का अभी कोई पेज नहीं बना है। Logo है: `Logo/IMG_2919.PNG`।
