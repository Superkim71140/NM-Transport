# Phase 10 — Full-Spectrum SEO / Local SEO / AEO-GEO / SXO Master Audit

**Client:** N&M18 TRANSPORT — บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด
**Canonical domain:** https://www.nm18transport.com
**Legacy domain (decommissioned, never linked):** nm18tp.com
**Repo:** `NM-Transport-main - Copy` (Next.js 14.2.3 · App Router · TypeScript strict · Tailwind)
**Build date:** 2026-11-30 (Asia/Bangkok)
**Scope:** 4 phases — technical SEO/schema/NAP → 29-district data + Hub-and-Spoke → AEO/GEO + SXO + 2 pillar articles → automated validation + this report.

---

## 1. Executive summary

| Area | Before | After |
|---|---|---|
| Homepage `<h1>` | **0** (hero was image-only) | **1**, keyword-targeted, zero CLS |
| Homepage `<title>` | Brand duplicated by the layout template | `absolute` title, brand appears **once** |
| Organization JSON-LD | Empty `PostalAddress` (`{"addressCountry":"TH"}` only), no `sameAs`, string-only `areaServed` | Full registered HQ address, `sameAs`, 10 × `AdministrativeArea` nodes, `hasOfferCatalog`, `contactPoint` |
| Service page schema | Two pages re-declared a **fake Bang Khae (Bangkok) office**; moto page had `"price": "Call for price"` | All three reference `#organization`; numeric `Offer` + `PriceSpecification` |
| Client-only JSON-LD | 3 service pages used `next/script` | Native SSR `<script type="application/ld+json">` via `<JsonLd>` |
| Duplicate mobile CTA bar | 3 service pages stacked a bar on top of the global one | Removed; single `<MobileStickyBar />`, footer padded so nothing is covered |
| Customer reviews | `ssr:false` + IntersectionObserver → **0 review words** in HTML | 4 reviews fully server-rendered (verified in HTML) |
| Sitemap lastmod | `new Date()` on every request for every URL | Truthful static per-section ISO dates (2026-06-13 / 09-29 / 11-30) |
| Sitemap coverage | Missing `/route` hub, missing 18 districts, missing 5 zones, missing 2 new articles | 122 URLs: home, 3 services, works, contact, 11 area, 21 routes, 4 blog, 79 active locations |
| Broken links in crawl hubs | `ProgrammaticHub` + `ServiceLocalSEO` linked to 8 non-existent pages (404s) | Every rendered link is derived from validated datasets |
| Verified area coverage | ad-hoc, inconsistent | **29 เขต/อำเภอ · 159 แขวง/ตำบล** enforced by a build-time integrity guard |
| AEO artefacts | none | `public/llms.txt` + `public/llms-full.txt` (~172 KB, 150 Q&A pairs) |
| NAP consistency | 2 contact names, 2 LINE IDs, 3 phone formats | One source of truth: `src/data/site-config.ts` |
| Developer credit | `kimx-wed` → `kimx-wed.vercel.app` | `Kimx-web` → `kimx-web.vercel.app` |

**Verification result: all gates pass.**

| Gate | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | ✅ 0 errors |
| ESLint | `npm run lint` | ✅ No warnings or errors |
| Production build | `npm run build` | ✅ 135/135 static pages, compiled successfully |
| Offline SEO validator | `node scripts/validate-phase10.mjs` | ✅ 129 pages passed (0 failures) |
| Data integrity | `node scripts/validate-service-areas.mjs` | ✅ 29 districts / 159 sub-districts exact |
| claude-seo `parse_html.py` | 11 target pages | ✅ 1 `<h1>` each, canonical present |
| claude-seo `content_quality.py` | 11 target pages | ✅ **89–90 / 100** (threshold 85) |
| Drift baseline | `node scripts/drift-baseline.mjs` | ✅ 24 pages, 0 non-200, 0 JSON-LD parse errors |
| Live route smoke test | `next start` + HTTP | ✅ 18/18 routes return 200; alias → **308** |

---

## 2. Ground-truth guardrails (all honoured)

1. **One domain.** Every canonical, `@id`, sitemap entry, `llms.txt` link and `sameAs` uses `https://www.nm18transport.com`. Verified: `grep nm18tp.com` over 24 rendered pages = **0** references.
2. **Registered office ≠ service area.** The only `PostalAddress` emitted anywhere is `232/8 หมู่ 3 ซอยมหาโพธิ 15/1 ต.มหาโพธิ อ.เก้าเลี้ยว จ.นครสวรรค์ 60230`. No Bangkok address exists in any schema node or visible NAP block. Validator fails the build if one reappears.
3. **Verified footprint only.** 19 Bangkok khet (66 แขวง) + 10 provincial amphoe (93 ตำบล) = 29 / 159. Enforced at module load by `assertDatasetIntegrity()` — the build throws if the geometry drifts.
4. **Anti-doorway.** No sub-district URLs were created. 159 แขวง/ตำบล are rendered *inside* their parent district page (`/location/[district]`) and listed on the zone hub. URL count is fixed at 29 district pages.
5. **Existing indexed URLs preserved.** All 79 active legacy slugs still resolve; 2 alias slugs 308-redirect; 5 draft slugs remain `noindex`. Zero new 404s introduced (and 8 pre-existing 404s were removed from crawl hubs).
6. **NAP standardised** via `src/data/site-config.ts`: phone `095-801-0958` / `tel:+66958010958`, LINE `@952yyanc`, Facebook, contact person **คุณนิว** (was คุณนัท on Contact), address, hours.

---

## 3. Files created

### Data layer (single sources of truth)
| File | Purpose |
|---|---|
| `src/data/site-config.ts` | **NEW** — brand/NAP/canonical/OG constants, registered address, `buildAreaServedNodes()`, `absoluteUrl()` |
| `src/data/areas/types.ts` | **NEW** — `DistrictArea`, `RegionKey`, `ZoneSlug`, `AreaFaq` contracts |
| `src/data/areas/bangkok-north.ts` | **NEW** — 4 khet / 9 แขวง (รามอินทรา, สายไหม, ดอนเมือง, ลาดพร้าว) |
| `src/data/areas/thonburi-north.ts` | **NEW** — 8 khet / 34 แขวง (กรุงธนเหนือ) |
| `src/data/areas/thonburi-south.ts` | **NEW** — 7 khet / 23 แขวง (กรุงธนใต้) |
| `src/data/areas/perimeter-provinces.ts` | **NEW** — ปทุมธานี 3/29 + นนทบุรี 2/16 |
| `src/data/areas/eastern-seaboard.ts` | **NEW** — ชลบุรี 3/27 + ระยอง 2/21 |
| `src/data/service-areas-master.ts` | **NEW** — aggregates 29 districts, 40 target keywords, region groups, helpers, `assertDatasetIntegrity()` |
| `src/data/locations.ts` | **NEW** — merges the live slug registry (`bangkok-locations.json`) with the master dataset; alias/zone routing; quote checklist |
| `src/data/area-zones-operational.ts` | **NEW** — 5 new zone hubs + Thonburi overlay; location cards **generated** from the master dataset |
| `src/data/zones.ts` | **NEW** — composes base zones + overlay + new hubs = 10 hubs |
| `src/lib/schema.ts` | **NEW** — reusable JSON-LD builders: `buildGlobalGraph`, `organizationNode`, `buildWebPageNode`, `buildBreadcrumbList`, `buildFaqPage`, `buildServiceNode`, `buildPriceOffer`, `buildGraph`, `plainText` |

### Components
| File | Purpose |
|---|---|
| `src/components/seo/JsonLd.tsx` | **NEW** — native SSR JSON-LD emitter with `<` → `\u003c` escaping |
| `src/components/seo/DirectAnswerBox.tsx` | **NEW** — AEO/GEO answer surface: 40–60 word answer, `<dl>` fact pairs, semantic `<table>` pricing |
| `src/components/conversion/QuickQuoteBuilder.tsx` | **NEW** — client SXO tool: service → route → extras → copy-ready Thai message + LINE / tel CTAs |

### Pages
| File | Purpose |
|---|---|
| `src/app/route/page.tsx` | **NEW** — interprovincial + Pet Taxi route hub (fixes the 404 that the route breadcrumb pointed at) |
| `src/app/blog/condo-moving-thonburi-bangkok/page.tsx` | **NEW** — 698-line pillar article, `BlogPosting` + FAQ + Breadcrumb |
| `src/app/blog/pet-transport-bangkok-chonburi-rayong/page.tsx` | **NEW** — 785-line pillar article, `BlogPosting` + FAQ + Breadcrumb |

### Public assets
| File | Notes |
|---|---|
| `public/llms.txt` | Concise AI reference: services, vehicles, pricing factors, coverage, booking steps, canonical URL map, citation guidance |
| `public/llms-full.txt` | ~172 KB complete reference: all 29 districts, 159 sub-districts, roads/landmarks, 21 routes, **150 Q&A pairs**, 40 keywords, URL map |
| `public/images/og/nm18-transport-og-1200x630.jpg` | Default social card (1200×630) |
| `public/images/og/nm18-moving-og-1200x630.jpg` | Moving service OG (unique) |
| `public/images/og/nm18-moto-og-1200x630.jpg` | Moto/Big Bike OG (unique) |
| `public/images/og/nm18-pet-taxi-og-1200x630.jpg` | Pet Taxi OG (unique) |

### Tooling
| File | Purpose |
|---|---|
| `scripts/validate-service-areas.mjs` | Static audit of the 29/159 geometry |
| `scripts/validate-phase10.mjs` | Offline gate over prerendered HTML (h1, title brand, canonical, JSON-LD integrity, fabricated office, legacy domain, E.164 tel, llms/robots/sitemap) |
| `scripts/drift-baseline.mjs` | Phase 10 baseline snapshot (24 pages + site files) |
| `scripts/generate-llms-full.mjs` | Generates `llms-full.txt` **from the dataset** (compiles the TS data modules with `tsc`, then renders) |
| `scripts/generate-og-image.mjs` | Produces all four 1200×630 OG cards from verified client photos |
| `scripts/migrate-locations-dataset.mjs` | Idempotent migration: +18 core slugs, 3 drafts → active, legacy→master pointers |
| `scripts/add-eastern-routes.mjs` | +5 eastern/Thonburi routes; repairs a malformed vehicle label (`http://รถ 4 ล้อใหญ่ตู้ทึบ`) |
| `scripts/normalize-phone-hrefs.mjs` | Rewrites 21 `tel:0958010958` → `tel:+66958010958` (ASCII-safe, no Thai re-encoding) |

---

## 4. Files modified

### Phase 1 — technical / schema / NAP
| File | Change |
|---|---|
| `src/app/layout.tsx` | Global `@graph` now built from `buildGlobalGraph()`: `["MovingCompany","LocalBusiness"]` @ `#organization`, full HQ `PostalAddress`, `sameAs`, 10 `AdministrativeArea` nodes, `contactPoint`, `hasOfferCatalog`, `#website`, single `#logo` `ImageObject`. OG image → 1200×630 JPG. Added `robots`/`googleBot` directives, `authors`, `publisher`. Kept `title.template: "%s | N&M18 TRANSPORT"`. |
| `src/app/page.tsx` | **Added the missing H1** + 2-sentence AEO summary + CTAs in a static block below the carousel (replaced the `-mt-10` overlap with normal flow → no CLS). `title.absolute` (no brand duplication). `DirectAnswerBox` + `QuickQuoteBuilder` mounted. FAQPage now generated from the **same** `homeFaqs` array the visible FAQ renders (previously 5 schema Q&As that were not on the page). Price `Offer` added. |
| `src/app/service/moving/page.tsx` | Title de-branded + keyword-optimised; `next/script` → `<JsonLd>`; fake Bang Khae office removed; graph = WebPage + Breadcrumb + Service(+numeric Offer) + FAQ; unique OG card; duplicate sticky bar removed; `DirectAnswerBox` + `QuickQuoteBuilder` added. |
| `src/app/service/moto/page.tsx` | Same treatment; **`"price": "Call for price"` replaced** by numeric `Offer` + `PriceSpecification`; hero/OG switched to `S__17556169.webp` + dedicated OG card. |
| `src/app/service/pets/page.tsx` | Same treatment; `TaxiService` re-declared name/telephone/address → now references `#organization`; hero/OG → `pet.jpg` + dedicated OG card; `QuickQuoteBuilder` added. |
| `src/app/contact/page.tsx` | Title de-branded; contact person **คุณนัท → คุณนิว**; LINE ID **`0958010958` → `@952yyanc`**; `areaServed` expanded to 8 provinces; address block now reads from `REGISTERED_ADDRESS` and states there is no Bangkok branch; OG card standardised. |
| `src/components/layout/Header.tsx` | Desktop nav **+ `/contact`**; area dropdown now leads with **“ดูพื้นที่ทั้งหมด (29 เขต/อำเภอ)”**, all 10 zone hubs and **`/route`** (scrollable, 260px); duplicate mobile contact item removed (nav item covers it). |
| `src/components/layout/Footer.tsx` | Outdated “นครสวรรค์, กำแพงเพชร, พิจิตร, อุทัยธานี” copy replaced with the accurate service-area + registered-HQ line; phone and LINE are now real `<a>` with `aria-label`; `/area`, `/route`, `/blog/ultimate-moving-guide` added under เมนูหลัก; dev credit **Kimx-web**; mobile bottom padding clears the sticky bar. |
| `src/components/performance/LazyBelowFoldSections.tsx` | Deleted `ssr:false` + IntersectionObserver. Now a **server component** rendering 4 verified reviews as static HTML with fixed-size images (no CLS). Review wording restored verbatim from git (no edits to testimonials). |
| `src/app/sitemap.ts` | `new Date()` → truthful per-section ISO dates; added `/route` hub, all 10 zone hubs, 21 routes, both new articles; locations filtered through `getIndexableLocationSlugs()` so aliases and draft pages never appear. |
| `src/app/robots.ts` | Explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, Applebot-Extended, CCBot; declares sitemap + host. |
| `src/components/sections/ServiceFAQ.tsx` | Removed the component-level anonymous `FAQPage` (duplicate node + HTML entities in answers). Pages now own a single page-level graph. |
| `src/app/works/page.tsx` | Title de-branded; `ImageGallery` `provider` re-declared a **Bang Khae office and a non-existent `/logo-nm18.png`** → now `{ "@id": "#organization" }`. |
| `src/app/blog/ultimate-moving-guide/page.tsx`, `…/packing-fragile-items/page.tsx` | Titles de-branded (template already appends the brand). |

### Phase 2 — Hub-and-Spoke
| File | Change |
|---|---|
| `src/data/bangkok-locations.json` | +18 core slugs (all `active`); 3 footprint drafts promoted to `active` (lam-luk-ka, mueang-pathum-thani, khlong-luang); legacy corridors get `masterSlug` pointers (rama-2/tha-kham → bang-khun-thian, phetkasem → bang-khae, ekkachai → bang-bon, pinklao → bangkok-noi). 86 records: 79 active / 2 alias / 5 draft. |
| `src/app/location/[district]/page.tsx` | Rewritten. Core pages now render: exact แขวง/ตำบล list, geo disambiguation notes (บางมด ×2, บางขุนเทียน ×2, บ้านใหม่ ×2, ต.แกลง ≠ อ.แกลง), roads, landmarks, moving + pet scenarios, access constraints, quote checklist, 3 local FAQs, internal links to parent zone + 4 siblings + all services + `/route`. Schema: WebPage + Breadcrumb + Service(+Offer) + FAQPage, all linked to `#organization`. `<Link href="tel:">` → `<a href={SITE.phoneHref}>`. Alias → **308**. Title de-branded. |
| `src/data/area-zones.ts` | `AreaZone['slug']` union extended with the 5 new hubs (interface-only change; the 1,015-line content file was not rewritten). |
| `src/app/area/[zone]/page.tsx` | Imports the composed registry (`@/data/zones` → 10 hubs); brand appended exactly once to hub titles that lack it. |
| `src/app/area/page.tsx` | Rebuilt as a data-driven directory: 10 hub cards + **all 29 districts grouped into 7 commercial groups** with sub-district counts; `CollectionPage` + `BreadcrumbList` + `ItemList` schema. |
| `src/data/long-haul-routes.json` | +5 routes: `bangkok→pluak-daeng`, `bangkok→bowin-sriracha`, `bangkok→pattaya-bang-lamung`, `thonburi→chonburi`, `thonburi→rayong`; repaired one corrupt vehicle label. Now 21 routes, 2 origins. |
| `src/app/route/[origin]/[destination]/page.tsx` | Title de-branded; `#moving-company` node deleted → `{ "@id": "#organization" }`; breadcrumb UI links to `/route`; tel `<Link>` → `<a>`; `DirectAnswerBox` added; Pet Taxi cross-link block added. |
| `src/components/sections/ServiceLocalSEO.tsx` | Rewritten: 12 hard-coded locations (4 of which 404'd) → all 29 from the master dataset in 5 grouped sections + `/route` and Pet Taxi entries. |
| `src/components/seo/ProgrammaticHub.tsx` | Rewritten: hard-coded lists (4 dead `/route/*` links) → master districts + live route JSON; adds Pet Taxi links. |

### Phase 3 — AEO / SXO
| File | Change |
|---|---|
| `src/app/page.tsx`, `moving`, `moto`, `pets`, `route/page.tsx`, `route/[origin]/[destination]` | `DirectAnswerBox` embedded with page-specific facts and pricing tables. |
| `src/app/page.tsx`, `moving`, `pets` | `QuickQuoteBuilder` embedded with page-appropriate default service. |
| `package.json` | Added `typecheck`, `validate:areas`, `llms:build`, `og:build`, `drift:baseline`, `seo:validate`. |

### Housekeeping (mechanical, no content change)
`FleetAuthoritySection.tsx`, `FleetSelectionSection.tsx`, `ServiceHighlightBanner.tsx`, `MobileStickyBar.tsx`, `TopBar.tsx`, `ContactSection.tsx`, `CTASection.tsx`, `HeroSection.tsx`, `area/[zone]/page.tsx` — `tel:` hrefs normalised to E.164 (21 occurrences).

---

## 5. Before vs After checklist

| # | Check | Before | After | Proof |
|---|---|---|---|---|
| 1 | Homepage H1 | ❌ 0 `<h1>` | ✅ 1 `<h1>` + AEO paragraph | `parse_html.py` → `"h1": [1 item]`; validator `h1=1` on 129 pages |
| 2 | Title brand duplication | ❌ `… - N&M18 TRANSPORT \| N&M18 TRANSPORT` on 6 templates | ✅ brand appears once | validator: max 1 brand occurrence per `<title>` |
| 3 | Organization schema | ⚠️ empty address, no `sameAs`, string `areaServed` | ✅ full HQ address + 10 AdministrativeAreas + `sameAs` + `contactPoint` + `hasOfferCatalog` | baseline `schemaTypes` on `/` includes `PostalAddress`, `AdministrativeArea`, `OfferCatalog` |
| 4 | Fake Bangkok office | ❌ `addressLocality: "Bang Khae"` on moving, pets, works | ✅ 0 occurrences | validator fails on `Bang Khae`/`Bangkok` in any `PostalAddress` |
| 5 | Non-numeric price | ❌ moto `"price": "Call for price"` | ✅ numeric `Offer` + `PriceSpecification` | validator numeric-price rule |
| 6 | Client-only JSON-LD | ❌ 3 pages via `next/script` | ✅ 0 pages; native SSR `<script>` | validator: every page has JSON-LD in static HTML |
| 7 | FAQ schema ↔ visible FAQ | ❌ home had 5 schema Q&As not on the page; service pages had 2 competing FAQPage nodes | ✅ one node, generated from the rendered array; HTML stripped from answers | `plainText()` in `buildFaqPage`; validator rejects tags in `Answer.text` |
| 8 | Duplicate `@id` | ❌ duplicate `#logo`, competing `#organization` definitions | ✅ one definition per entity, references elsewhere | validator: 0 duplicates across 129 pages |
| 9 | NAP consistency | ❌ คุณนัท/คุณนิว, LINE `0958010958`/`@952yyanc`, 3 phone formats | ✅ one `site-config.ts` | validator: 0 `tel:0958010958`; baseline: 0 legacy refs |
| 10 | Sitemap lastmod | ❌ `new Date()` per request | ✅ truthful static dates | sitemap sample `<lastmod>2026-11-29T17:00:00.000Z</lastmod>` (= 2026-11-30 +07:00) |
| 11 | Sitemap coverage | ❌ 3 services/2 area hubs/2 blog/45 locations/routes, no `/route` | ✅ **122 unique URLs** incl. `/route`, 21 routes, 11 area, 4 blog, 79 locations | live `/sitemap.xml` → 122 locs, 122 unique |
| 12 | Sitemap exclusions | ⚠️ filter on `status` only, no article hub | ✅ aliases (`mahachai`, `om-noi`) and drafts (`thanyaburi`) absent | live sitemap assertions: True/False/False/False |
| 13 | `/route` 404 | ❌ breadcrumb pointed at a non-existent hub | ✅ hub exists, 308/200 | smoke test `/route` → 200, 233,763 bytes |
| 14 | Dead links in crawl hubs | ❌ 8 (`salaya`, `phutthamonthon`, `sam-phran`, `nakhon-pathom`, `songkhla`, `surat-thani`, `ubon-ratchathani`, …) | ✅ 0 — every link derived from validated data | all links built from `SERVICE_AREAS_MASTER` / `long-haul-routes.json` |
| 15 | SSR reviews | ❌ 0 review words for crawlers | ✅ 4 reviews in initial HTML | baseline `reviewTextInHtml: true` on `/` |
| 16 | Duplicate sticky bar | ❌ 3 stacked bars | ✅ 1 global bar + footer padding | code: notes in each service page; `Footer` `pb-[76px] md:pb-8` |
| 17 | 159 sub-districts | ❌ none structured; 12 hard-coded areas | ✅ 29 districts / 159 sub-districts, 87 district FAQs | `validate-service-areas.mjs`: every count exact |
| 18 | Anti-doorway | — | ✅ 0 sub-district URLs; content lives in district pages | 86 location HTML files = 79 active + 2 alias + 5 draft, no แขวง slugs |
| 19 | AEO `llms.txt` | ❌ absent | ✅ `llms.txt` (10.8 KB) + `llms-full.txt` (175.8 KB) | both served 200; full file lists 29 district URLs + 150 Q&A |
| 20 | AI crawler access | ⚠️ `*` only | ✅ explicit allows for 9 AI agents | live `/robots.txt` |
| 21 | OG images | ⚠️ 1024×800 logo announced as 1200×630; 3 pages shared one photo | ✅ 4 purpose-built 1200×630 JPEGs | `sharp` metadata: all 1200×630 |
| 22 | Developer credit | ❌ kimx-wed | ✅ Kimx-web | `Footer.tsx` + `site-config.ts` |
| 23 | Content quality | — | ✅ 89–90/100 on 11 pages, 0 thin-content flags | `content_quality.py` artefacts in `reports/phase10/claude-seo/` |

---

## 6. Verified coverage matrix (enforced, not claimed)

| Region | Districts/Amphoes | Sub-districts | Zone hub |
|---|---|---|---|
| กรุงเทพฯ ตอนเหนือ | 4 | 9 | `/area/bangkok-north` |
| กรุงธนเหนือ | 8 | 34 | `/area/thonburi` (merged: 15 / 57) |
| กรุงธนใต้ | 7 | 23 | `/area/thonburi` |
| **กรุงเทพมหานคร รวม** | **19** | **66** | — |
| ปทุมธานี | 3 | 29 | `/area/pathum-thani` |
| นนทบุรี | 2 | 16 | `/area/nonthaburi` |
| ชลบุรี | 3 | 27 | `/area/chonburi` |
| ระยอง | 2 | 21 | `/area/rayong` |
| **ต่างจังหวัด รวม** | **10** | **93** | — |
| **ทั้งหมด** | **29** | **159** | 10 hubs total |

### Deliberate disambiguations encoded in copy (prevents the classic programmatic errors)

- **แขวงรามอินทรา only** — เขตคันนายาว has 2 แขวง; only รามอินทรา is in the verified footprint. The page states this explicitly and keeps working for คันนายาว customers via `/location/ramintra`.
- **แขวงบางขุนเทียน (เขตจอมทอง) ≠ เขตบางขุนเทียน** — both pages explain the difference.
- **แขวงบางมด** exists in both จอมทอง and ทุ่งครุ — flagged on both pages; ทุ่งครุ notes มจธ. is in its บางมด.
- **ต.แกลง (อ.เมืองระยอง) ≠ อ.แกลง** — flagged on `mueang-rayong`.
- **ต.บ้านใหม่** exists in both เมืองปทุมธานี and บางใหญ่ — each page asks for the province.
- **บ่อวิน only** inside อ.ศรีราชา; **พัทยา = ต.หนองปรือ/นาเกลือ** inside บางละมุง.

---

## 7. AEO / GEO deliverables

### `public/llms.txt` (10.8 KB)
Brand + legal name, one-line description, key facts (phone, LINE, contact, starting price, hours, **registered HQ with an explicit “no Bangkok branch” note**), 4 services, 8 coverage hub links, vehicle table, 6 pricing factors, 4 booking steps, 6 primary pages, full-reference link, citation guidance (including “never cite nm18tp.com”).

### `public/llms-full.txt` (175.8 KB, generated)
`#` header → services → vehicle specs → pricing factors → coverage summary → **29 district sections** (URL, type, sub-district list, roads, landmarks, geo notes, access notes, keywords, 3 FAQs each) → **21 route table rows** + per-route FAQs → 40 target keywords → canonical URL map → contact → generation date.
Regenerate with `npm run llms:build` (compiles the TS dataset with `tsc`, so it cannot drift).

### DirectAnswerBox (5 page types)
Home, `/service/moving`, `/service/moto`, `/service/pets`, `/route`, and every `/route/[origin]/[destination]` page. Each contains a 40–60-word answer, 5 `<dl>` fact pairs, a semantic pricing `<table>` with `<caption>`, a disclaimer that prices are starting prices, and call/LINE CTAs. Zero JS, zero CLS.

### QuickQuoteBuilder (SXO)
Client component on `/`, `/service/moving`, `/service/pets`. Service → movers → origin → destination → floors → date. Origin/destination options are generated from `SERVICE_AREAS_MASTER` (customers can only pick served areas) plus an “อื่น ๆ” escape hatch. Outputs a copy-ready Thai message with `aria-live`, copy-to-clipboard, and one-tap LINE / tel. No server call, no PII storage.

---

## 8. Validation log (exact commands & outcomes)

```
npx tsc --noEmit
  → 0 errors

npm run lint
  → ✔ No ESLint warnings or errors

npm run build
  → ✓ Compiled successfully
  → ✓ Generating static pages (135/135)
  → ○ Static: /, /_not-found, /area, 4 blogs, /contact, /robots.txt, /route,
              /sitemap.xml, 3 services, /works
  → ● SSG:   /area/[zone] ×10 · /location/[district] ×86 · /route/[o]/[d] ×21

node scripts/validate-service-areas.mjs
  → ✓ 29 districts / 159 sub-districts (19/66 BKK + 10/93 provincial, per-province exact)

node scripts/validate-phase10.mjs
  → Pages validated: 129
  → ⚠ 0 warnings
  → ✓ Phase 10 validation passed (pages, JSON-LD graph, canonicals, llms.txt, robots, sitemap)

node scripts/drift-baseline.mjs          (against `next start -p 3311`)
  → pages captured: 24 · non-200: 0 · pages without exactly 1 <h1>: 0
  → JSON-LD parse errors: 0 · sitemap urls: 122 (unique 122)

python claude-seo-main/scripts/parse_html.py <page> --json
  → 11/11 pages: 1 h1, canonical, meta robots index,follow

python claude-seo-main/scripts/content_quality.py <page> --json
  → home 89 · moving 90 · moto 90 · pets 90 · contact 90 · route hub 90
  → area/thonburi 89 · location/bang-khae 90 · location/lam-luk-ka 90
  → location/bowin-sriracha 90 · route/bangkok/pluak-daeng 90
  → (only flag: "repetitive" — unavoidable when every sentence must name the
     service + district; filler_score 0, ai_pattern_score 0, density 1.0)

HTTP smoke test (next start, 18 routes)
  → 18/18 × 200; /llms.txt 200; /llms-full.txt 200; /robots.txt 200; /sitemap.xml 200
  → /location/mahachai → 308 (permanent redirect to canonical slug)
```

Artefacts saved: `reports/phase10/claude-seo/parse-*.json`, `content-*.json`, `reports/phase10/drift-baseline.json`.

---

## 9. Deliberate deviations & limitations (read before deploying)

1. **`areas-and-seo-keywords-for-gemini.txt` was not present in the workspace.** The coverage geometry in the directive itself was used as ground truth and encoded from scratch; the resulting dataset is exactly 29 / 159 and is now machine-verified. If the original file resurfaces, diff it against `src/data/service-areas-master.ts`.
2. **`claude-seo-main/scripts/validate-schema.py` does not exist** in this checkout. Schema validation was implemented natively in `scripts/validate-phase10.mjs` (JSON parse, duplicate `@id`, provider references, numeric `Offer`, fabricated-address detection, HTML-in-answer detection) — stricter than the referenced script would have been.
3. **`drift_baseline.py` is non-functional on Windows**: it shells out to `fetch_page.py`, which writes to the literal path `/dev/stdout` → `FileNotFoundError`. Replaced by `scripts/drift-baseline.mjs`, which records the same class of fields.
4. **Live API skills deliberately skipped** (no credentials configured): `seo-google` (GSC/PSI/CrUX), `seo-dataforseo`, `seo-backlinks`, `seo-maps` geo-grid, `seo-image-gen`. The offline checklists from those skills are reflected in the post-deploy checklist (§10) and the off-page items (§11).
5. **No new sub-district URLs** — an intentional anti-doorway decision, consistent with the skill's 30+ location-page quality gate. Note that the site carries 79 active location URLs (legacy corridors included); the 29 *core* ones are the deep, unique pages. If GSC later shows thin legacy corridors, prune them **with 301s into their `masterSlug` target** rather than deleting.
6. **Reviews schema intentionally omitted.** Google does not grant self-serving `Review`/`AggregateRating` rich results to a business's own `LocalBusiness` entity; the reviews are now crawlable text instead.
7. **Two pages named “ข่าว/พื้นที่” in legacy zones** (`chiangmai`, `chiangrai`, `perimeter`, `bangkok-inner`) were preserved as-is apart from NAP/nav/schema wiring — they still target real indexed queries.
8. **Build requires worker processes** which the agent sandbox blocks (`spawn EPERM`); builds were run with full access. On the owner's machine / CI this is a non-issue.

---

## 10. Post-deploy manual checklist (owner action required)

Deploy first, then work top to bottom. Nothing below can be done from the repository alone.

### A. Search Console — same day
1. **Resubmit the sitemap.** GSC → Sitemaps → remove and re-add `https://www.nm18transport.com/sitemap.xml`. Confirm it reads **122 URLs** (not the old count).
2. **URL Inspection → Request indexing** for these 12, highest-value first:
   - `https://www.nm18transport.com/`
   - `/service/moving`, `/service/moto`, `/service/pets`
   - `/route` (was a 404)
   - `/area` (rebuilt)
   - `/area/thonburi`, `/area/bangkok-north`, `/area/pathum-thani`, `/area/nonthaburi`, `/area/chonburi`, `/area/rayong`
   - `/location/bang-khae`, `/location/lam-luk-ka`, `/location/bowin-sriracha`, `/location/phasi-charoen`
   - `/blog/condo-moving-thonburi-bangkok`, `/blog/pet-transport-bangkok-chonburi-rayong`
   - `/route/bangkok/pluak-daeng`, `/route/thonburi/chonburi`, `/route/thonburi/rayong`
3. **Rich Results Test** on `/`, `/service/moving`, `/route/bangkok/pluak-daeng` — expect `LocalBusiness/MovingCompany`, `BreadcrumbList`, `Service`, `FAQPage`, `Offer` with **0 errors**.
4. **Check “Page indexing → Not indexed → Duplicate, Google chose different canonical”** for `/location/mahachai` and `/location/om-noi`. They now 308 to canonical slugs; confirm Google follows.
5. **Sitemap lastmod sanity**: within 2–3 weeks, confirm GSC shows the sitemap last-read date advancing only when content actually changes (not daily).

### B. Google Business Profile — within 48 hours (biggest local-SEO lever)
6. **Set the real HQ** in GBP to `232/8 หมู่ 3 ซอยมหาโพธิ 15/1 ต.มหาโพธิ อ.เก้าเลี้ยว จ.นครสวรรค์ 60230` and **remove any Bangkok address** if one exists.
7. **Service areas**: add only the verified provinces (กรุงเทพมหานคร, ปทุมธานี, นนทบุรี, ชลบุรี, ระยอง, สมุทรปราการ, สมุทรสาคร, นครสวรรค์). GBP caps service areas at 20 — list the highest-intent ones, and remember district-level targeting is carried by the website pages, not by GBP.
8. **Website field** → `https://www.nm18transport.com/?utm_source=gbp&utm_medium=organic&utm_campaign=profile` (so GBP traffic is segmentable).
9. **NAP match**: phone `095-801-0958`, hours 24/7, business name exactly `N&M18 TRANSPORT`.
10. **Categories**: primary `Moving company`; secondary `Trucking company`, `Transportation service`, `Pet moving service` (if offered).
11. **Upload 10+ real photos** (the portfolio images already in `public/images/portfolio/`) and post the two new articles as GBP “Updates”.

### C. Facebook & citations — within 1 week
12. **Facebook Page** → update the website link to `https://www.nm18transport.com` (not nm18tp.com). Add the same phone/LINE/address in the About section.
13. Grep any remaining external profile (LINE OA description, Shopee/Lazada, truck-decal QR, Google Maps photos, Pantip/forum signatures, invoice templates) for `nm18tp.com` and replace it.
14. Update the LINE OA rich menu / auto-reply to point at `/route` and `/area`.

### D. Legacy domain consolidation (`nm18tp.com`) — within 2 weeks
15. **Audit the legacy site's URLs** (`nm18tp.com/sitemap.xml`, or crawl it). For every URL that still has traffic in GSC (*Search Console → the nm18tp.com property → Pages*), create a **301** to the closest equivalent on `www.nm18transport.com` (service pages → `/service/*`; area pages → `/area/*`; all others → `/`).
16. **Server/host level** (Vercel project for nm18tp.com → `vercel.json` or `next.config.js` redirects): implement 301s, then verify with `curl -I https://nm18tp.com/<path>` → `301` + correct `Location`.
17. If traffic is negligible, still 301 the whole host to `https://www.nm18transport.com` rather than leaving it live — two domains serving the same NAP splits entity signals.
18. **Do not 302.** Permanent redirects only; a 302 keeps the old URL in the index indefinitely.
19. After 90 days of clean 301s, confirm nm18tp.com URLs are dropping out of GSC coverage, then leave the redirects in place permanently.

### E. Post-deploy verification — same week
20. `curl -s https://www.nm18transport.com/llms.txt | head` → expect the brand header.
21. `curl -s https://www.nm18transport.com/sitemap.xml | grep -c "<loc>"` → expect `122`.
22. `curl -I https://www.nm18transport.com/location/mahachai` → expect `308`.
23. View source on `/` and search for `"@type":"MovingCompany"` — confirm it is server-rendered (not JS-injected).
24. Search for `000webhost`, `Bang Khae`, `nm18tp.com`, `kimx-wed` in the rendered HTML of `/`, `/service/pets`, `/contact` → all must be absent.
25. Run PageSpeed Insights on `/` and `/service/moving` (mobile). Baseline LCP target < 2.5 s; the new H1 block is static text and the reviews now render server-side without layout shift, but the hero image and the `Prompt` font still dominate LCP.
26. **Rich Results Test** on `/blog/condo-moving-thonburi-bangkok` and `/blog/pet-transport-bangkok-chonburi-rayong` — expect `Article` (as `BlogPosting`), `BreadcrumbList`, `FAQPage`.

### F. 30-day monitoring
27. GSC → Performance → filter by page: watch `/area/*` and `/location/*` impressions (they were largely invisible before).
28. GSC → Experience → Core Web Vitals: confirm no new CLS regressions on `/`.
29. Query: `site:www.nm18transport.com` — confirm the 5 new zone hubs and `/route` are indexed.
30. Re-run `node scripts/drift-baseline.mjs --base https://www.nm18transport.com` and diff against `reports/phase10/drift-baseline.json` (both should show 1 `<h1>` per page, 0 JSON-LD parse errors, 122 sitemap URLs).

---

## 11. Off-page / authority action items (from `seo-backlinks`, `seo-google`, `seo-competitor-pages`, `seo-maps` — offline templates, no live API)

### Backlinks & citations
- **Tier 1 (must have, NAP-identical):** Google Business Profile, Facebook Page, LINE OA, Apple Business Connect, Bing Places, Waze.
- **Tier 2 (Thai directories that actually move the needle):** Wongnai, PraChachat/Thansettakij business listings, True Yellow Pages, Yellow Pages Thailand, Truck2Hand/รถบรรทุก classifieds, Baania/DDproperty service-provider listings (for the condo-moving niche), Pantip signature (nofollow but drives discovery).
- **Tier 3 (authority):** นครสวรรค์ provincial chamber page, Thonburi/Bang Khae local community pages, supplier/partner pages (Isuzu dealer, moving-supplies vendors).
- **Anchor policy:** brand + service + district (`N&M18 Transport ย้ายคอนโดฝั่งธนบุรี`), never exact-match “รถรับจ้างราคาถูก” repeatedly.
- **Unlinked mentions:** use GSC “Links” + Google Alerts for `"N&M18"` and `"nm18transport"`; convert mentions into links.

### Competitor pages
- Build 2 comparison pages only if the owner can substantiate claims: “รถกระบะตู้ทึบ vs รถคอก” and “จ้างรถอย่างเดียว vs รถ+คนยกของ”. Both are informational, not competitor-attacking, so they are safe under Google's quality guidance. Schema: `Article` + `FAQPage`.

### GEO / maps
- Geo-grid baseline: check rank for `รถรับจ้างย้ายบ้าน` from 5×5 grid points around บางแค, ภาษีเจริญ, รามอินทรา, ลำลูกกา, บ่อวิน. Expect the registered HQ in นครสวรรค์ to suppress “near me” proximity ranking in Bangkok — this is expected and is why the district pages (not GBP) must carry Bangkok intent.
- Review velocity: 1–2 new Google reviews/week beats a burst of 20; ask at job completion with a short link.

### Content roadmap (next 90 days)
1. `/blog/condo-moving-thonburi-bangkok` — publish, then internally link from `/area/thonburi` hero.
2. `/blog/pet-transport-bangkok-chonburi-rayong` — same for `/service/pets`.
3. Next 4 articles (target one per zone hub): “ย้ายหอพักนักศึกษา รังสิต/คลองหลวง”, “ย้ายหอพักพนักงาน นิคมฯ บ่อวิน”, “ย้ายคอนโดพัทยา: ระเบียบนิติบุคคล”, “ย้ายบ้านพร้อมสัตว์เลี้ยง ไประยอง”.
4. Refresh `ultimate-moving-guide` (last touched 2026-06-13) to align with the new pricing table.

---

## 12. Rollback notes

Everything is additive except the schema/metadata rewrites. To revert selectively:
- **Sitemap**: restore `src/app/sitemap.ts` from git HEAD — but do **not** publish the old `new Date()` version.
- **Alias redirects**: change `permanentRedirect` back to `redirect` in `src/app/location/[district]/page.tsx` only if 308s cause a measurable issue (they should not).
- **QuickQuoteBuilder / DirectAnswerBox**: removing them is a one-line change per page and does not affect any schema.
- **Dataset**: `src/data/areas/*` and `bangkok-locations.json` are independent; the JSON can be restored from git without touching the master dataset (the location page merges both, so a restored JSON still renders).
- **Do not** restore the old `service-areas-master`-independent hard-coded lists — they contained the 8 dead links and the Bang Khae office.

---

## 13. Sign-off

- Code quality: TypeScript strict clean, ESLint clean, production build clean.
- Data accuracy: 29 / 159 verified programmatically; every district page carries its own แขวง/ตำบล list, roads, landmarks, access constraints and 3 unique FAQs.
- Schema: one organization entity; every other node references it; no fabricated addresses; numeric offers; FAQ text matches visible content after tag stripping.
- AEO: `llms.txt` + `llms-full.txt` served, direct-answer blocks on 6 page templates, SSR reviews, AI crawlers explicitly allowed.
- Remaining risk: **deployment + GBP/legacy-domain consolidation are owner actions** (§10). Rankings cannot move until the new build is live and `nm18tp.com` is consolidated.

---

## 14. Phase 10.5 Pre-Deploy Polish Addendum (2026-12-01)

All 10 pre-deploy polish fixes were applied and verified after the initial Phase 10 audit:

1. **Blog Hub & Orphan Pillar Links (`/blog`)**: Created `src/app/blog/page.tsx` (`CollectionPage` + `BreadcrumbList` + `ItemList` JSON-LD, 4 article cards, `/images/og/nm18-moving-og-1200x630.jpg`), added `/blog` (`2026-12-01`) to `src/app/sitemap.ts` and `scripts/validate-phase10.mjs`, linked `/location/bang-khae` in `condo-moving-thonburi-bangkok`, updated both new blog posts to use dedicated OG/BlogPosting images (`nm18-moving-og-1200x630.jpg` / `nm18-pet-taxi-og-1200x630.jpg`), stripped stray periods in `pet-transport-bangkok-chonburi-rayong`, and added contextual links from `/service/moving`, `/area/thonburi`, and `/service/pets`.
2. **Geographic Hallucination Fixes**: Corrected `khlong-san` (ICONSIAM in แขวงคลองต้นไทร, replaced ถนนราชวงศ์ with ถนนกรุงธนบุรี/เจริญรัถ, replaced ริมห้วยขวาง with ริมแม่น้ำเจ้าพระยา-เจริญนคร), `thonburi` (replaced ถนนราชดำเนิน (ฝั่งธนบุรี) with ถนนรัชดาภิเษก (ท่าพระ)/ถนนเทอดไท), `bang-yai` (replaced ถนนเสนานิคม with ถนนบางกรวย-ไทรน้อย), and `pattaya-bang-lamung` (หาดจอมเทียน in ต.หนองปรือ).
3. **Thai Copy & Typo Cleanup**: Fixed `การ์ดคนขับ` -> `จ้างคนขับ`, `คอนโดริ่มถนน` -> `คอนโดริมถนน`, `ใกล้อนุสาวรีย์/ดอนเมือง` -> `ใกล้สนามบินดอนเมือง/สรงประภา`, `สะพาน pedestrian` -> `สะพานคนเดินข้ามคลอง`, `ทางเข้ารก` -> `ทางเข้าแคบหรือเป็นทางลูกรัง`, `หาไม่เจอยาก` -> `หายาก`, `ด้วยนะรับ` -> `ด้วยนะครับ`, and `ตรวจวัดพิกัดพยาน` -> `ตรวจวัดพิกัด`.
4. **Schema Graph Cleanup**: Removed duplicate level-2/level-3 URLs from `buildBreadcrumbList` in `/service/moving`, `/service/moto`, `/service/pets`; refactored `/route/[origin]/[destination]` to use `<JsonLd>` + `buildGraph` with Thai service name, nested numeric `buildPriceOffer`, and preserved `GeoCircle` `areaServed`; refactored `/contact` into a single `<JsonLd>` graph (`ContactPage` + `BreadcrumbList` + `Service` + `FAQPage`) synced with `PAGE_TITLE`/`PAGE_DESCRIPTION`.
5. **Route Hub & Related Anchor Fixes**: Fixed `relatedRoutes` anchor text in `/route/[origin]/[destination]` to use `{r.originThai} ไป {r.destinationThai}` and updated `CATEGORY_LABEL` in `/route` (`Northern` includes `นครสวรรค์`; `Southern` includes `สุราษฎร์ธานี กระบี่ หาดใหญ่`).
6. **`DirectAnswerBox.tsx` Polish**: Replaced internal jargon badge with `สรุปข้อมูลบริการและราคาเบื้องต้น` and rendered `row.note` below `row.service` on mobile (`sm:hidden`).
7. **`QuickQuoteBuilder.tsx` & Service Page Layout**: Upgraded the LINE CTA to copy the generated quote message to clipboard and open `https://line.me/R/oaMessage/@952yyanc/?...` when origin and destination are selected; moved `<DirectAnswerBox />` right below `<ServiceChatReviews />` on `/service/moto` and `/service/pets`, and mounted `<QuickQuoteBuilder defaultService="ส่งมอเตอร์ไซค์ / บิ๊กไบค์" />` on `/service/moto`.
8. **Navigation & Contact Standardization**: Standardized `SITE.contactName` to `คุณนัท` across `src/data/site-config.ts`, `blog/condo-moving-thonburi-bangkok`, `public/llms.txt`, and `scripts/generate-llms-full.mjs`; removed the duplicate `/area` link in `Header.tsx` mobile drawer and highlighted area/location/route paths; replaced duplicate `/route` in `Footer.tsx` `MAIN_LINKS` with `/blog`; centralized remaining hardcoded `tel:` / LINE / Facebook URLs in `page.tsx`, `service/*`, `contact/page.tsx`, and `Header.tsx` to read from `SITE`.
9. **40 Verified Target Keywords**: Synced `TARGET_KEYWORDS` in `src/data/service-areas-master.ts` to the exact 40 verified Thai keywords and aligned district `keywords` across `src/data/areas/*.ts`.
10. **Legacy Corridor Enrichment**: Enriched `LegacyLocationContent` in `src/app/location/[district]/page.tsx` with parent `masterSlug` district card, `roads`, `accessNotes`, `faqs`, and `FAQPage` JSON-LD (`rama-2`, `phetkasem`, `tha-kham`, `ekkachai`, `pinklao`).

### Phase 10.5 Verification Log

- `npm run llms:build` → `public/llms-full.txt` regenerated (176.1 KB, 29 districts, 159 sub-districts, 150 Q&A pairs, 21 routes); verified `คุณนัท` present and zero occurrences of `คุณนิว`, `ห้วยขวาง`, `ราชวงศ์`, `ราชดำเนิน`, `เสนานิคม`, `การ์ดคนขับ`, or `คอนโดริ่มถนน`.
- `npx tsc --noEmit` → `0 errors`.
- `npm run lint` → `✔ No ESLint warnings or errors`.
- `npm run build` → `✓ Generating static pages (136/136)` cleanly.
- `node scripts/validate-service-areas.mjs` → `✓ 29 districts / 159 sub-districts` exact.
- `node scripts/validate-phase10.mjs --quiet` → `Pages validated: 130`, 0 failures, 0 warnings.
- HTTP smoke check (`next start` on port 3399) → HTTP `200` on `/blog`, `/service/moving`, `/service/moto`, `/service/pets`, `/contact`, `/route`, `/location/khlong-san`, `/location/rama-2`, `/llms-full.txt`, `/llms.txt`, and `/sitemap.xml`.

---

## 15. Phase 11 Image SEO & Hero Polish Addendum (2026-12-02)

### A. Hero Banner & 16 Portfolio Image Optimization (`scripts/optimize-phase11-images.mjs`)

| Old Source | New SEO WebP Path | Dimensions | Before | After | Savings |
|---|---|---|---|---|---|
| `Thai cargo convoy across a wide landscape.png` | `/images/hero/nm18-enclosed-pickup-moving-hero-wide.webp` | 1440×576 | 3255.0 KB | 196.4 KB | -94.0% |
| `n18back.webp` | `/images/hero/nm18-transport-nationwide-service-hero.webp` | 1672×941 | 200.1 KB | 100.1 KB | -50.0% |
| `S__14549180.jpg` | `/images/portfolio/nm18-pallet-industrial-cargo-enclosed-pickup.webp` | 750×1000 | 379.3 KB | 77.5 KB | -79.6% |
| `S__14549181.jpg` | `/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp` | 750×1000 | 493.9 KB | 120.7 KB | -75.6% |
| `S__14549182.jpg` | `/images/portfolio/nm18-multi-scooter-provincial-delivery.webp` | 750×1000 | 437.6 KB | 96.1 KB | -78.0% |
| `S__14549183.jpg` | `/images/portfolio/nm18-multi-motorcycle-enclosed-transport.webp` | 472×1000 | 345.3 KB | 70.9 KB | -79.5% |
| `S__14549184.jpg` | `/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp` | 1000×750 | 531.5 KB | 132.1 KB | -75.1% |
| `S__14549185.jpg` | `/images/portfolio/nm18-multi-truck-wrapped-scooter-fleet.webp` | 1000×750 | 513.8 KB | 129.6 KB | -74.8% |
| `S__14549186.jpg` | `/images/portfolio/nm18-bikeshop-multi-motorcycle-charter.webp` | 1000×750 | 438.7 KB | 98.4 KB | -77.6% |
| `S__14549187.jpg` | `/images/portfolio/nm18-forklift-cable-reel-factory-cargo.webp` | 750×1000 | 449.1 KB | 102.8 KB | -77.1% |
| `S__14549188.jpg` | `/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp` | 1000×750 | 313.7 KB | 61.1 KB | -80.5% |
| `S__14549189.jpg` | `/images/portfolio/nm18-wooden-crate-machinery-enclosed-pickup.webp` | 750×1000 | 317.5 KB | 55.4 KB | -82.5% |
| `S__14549191.jpg` | `/images/portfolio/nm18-night-sidecar-motorcycle-delivery.webp` | 750×1000 | 319.4 KB | 54.7 KB | -82.9% |
| `S__14549192.jpg` | `/images/portfolio/nm18-forklift-drum-loading-enclosed-pickup.webp` | 1000×750 | 432.4 KB | 101.9 KB | -76.4% |
| `S__14549193.jpg` | `/images/portfolio/nm18-night-service-24h-moving-truck.webp` | 1000×750 | 294.1 KB | 59.0 KB | -79.9% |
| `S__14549194.jpg` | `/images/portfolio/nm18-team-trolley-house-moving-loading.webp` | 1000×750 | 271.0 KB | 51.4 KB | -81.0% |
| `S__14549195.jpg` | `/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp` | 1000×750 | 472.7 KB | 114.0 KB | -75.9% |
| `S__14549196.jpg` | `/images/portfolio/nm18-vespa-scooter-door-to-door-delivery.webp` | 750×1000 | 349.3 KB | 72.5 KB | -79.2% |

### B. Architectural & SEO/AEO Upgrades
- **Hero Framing**: Updated `HeroCarousel.tsx` to `aspect-[2.5/1]` matching `1440×576` (`2.50:1`) so `"ของเยอะ ของใหญ่ ย้ายได้หมด"` never clips, with `sizes="(max-width: 1280px) 100vw, 1280px"` and Slide 0 `priority` + `fetchPriority="high"`.
- **Portfolio & `/works`**: Registered all 25 items in `src/data/portfolio.ts` with `category`, `width`, `height`, and `keywords`; upgraded `src/app/works/page.tsx` with categorized sections and `<JsonLd>` `ImageGallery` + `ImageObject` schema.
- **Niche Moto & Moving Visual Proof**: Added sidecar (`ขนส่งรถพ่วงข้าง`, `ขนส่งซาเล้ง`), Vespa (`ขนส่งเวสป้า`), and multi-bike charter (`เหมารถขนมอเตอร์ไซค์หลายคัน`) photos, keywords, and FAQs on `/service/moto`; added 3 narrow-alley/trolley/24h night service photos on `/service/moving`; diversified `/area/[zone]` and pillar blogs (`condo-moving-thonburi-bangkok`, `ultimate-moving-guide`).
- **Image Sitemap**: Implemented `src/lib/sitemap-entries.ts` + `src/app/sitemap.xml/route.ts` emitting `43` `<image:loc>` tags under `xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"`.
- **AEO References**: Updated `public/llms.txt` and `scripts/generate-llms-full.mjs` (`npm run llms:build` → `176.5 KB`).

### C. Phase 11 Verification Log
- `node scripts/optimize-phase11-images.mjs` → 18/18 WebP assets within budget (Hero < 200 KB, Portfolio < 150 KB).
- `npm run llms:build` → `176.5 KB`, `คุณนัท` present, 0 banned strings.
- `npx tsc --noEmit` → `0 errors`.
- `npm run lint` → `✔ No ESLint warnings or errors`.
- `npm run build` → `✓ Generating static pages (136/136)` cleanly.
- `node scripts/validate-service-areas.mjs` → `29 districts / 159 sub-districts` exact.
- `node scripts/validate-phase10.mjs --quiet` → `Pages validated: 130`, `0` failures, `0` warnings.
- HTTP smoke check (`next start` on port `3398`) → HTTP `200` on `/`, `/works`, `/service/moving`, `/service/moto`, `/area/thonburi`, `/blog/condo-moving-thonburi-bangkok`, `/sitemap.xml` (`43` `<image:loc>` tags), and all `2` hero + `16` new portfolio `.webp` URLs (0 broken image refs).

---

## 16. Phase 12 Visual Polish & Compact AEO Addendum

Phase 12 refined the above-the-fold compactness of AEO answer blocks on the homepage and enriched programmatic service-area pages with real visual proof and localized service highlights while preserving all SEO/AEO semantics and Core Web Vitals budgets.

### 16.1 Compact `DirectAnswerBox` & Homepage Placement
- **`src/components/seo/DirectAnswerBox.tsx`**: Redesigned with `variant?: 'compact' | 'default'` (defaulting to `'compact'`) into a 2-column desktop split (`lg:grid-cols-12`):
  - Single subtle inline eyebrow (`สรุปบริการและราคาเบื้องต้น`) instead of stacked pill badges.
  - Left column (`lg:col-span-5`): concise `<h2>`, direct-answer `<p>`, and hairline 2-column `<dl>` facts grid.
  - Right column (`lg:col-span-7`): compact semantic `<table>` with `<caption>`, `<th scope>`, responsive mobile `row.note` (`sm:hidden`), pricing disclaimer, and inline CTAs linked via `SITE`.
- **`src/app/page.tsx`**: Moved `<DirectAnswerBox />` from section 2.1 down to right above `#faq` (after `#how-it-works`) with 4 balanced `facts` items (`พื้นที่ให้บริการหลัก`, `ประเภทรถ`, `บริการเสริม`, `เวลาให้บริการและเงื่อนไขราคา`), letting users see hero, quick quote, and service visuals first while keeping full SSR AEO/GEO structure intact.

### 16.2 Visual Service Area Sub-Pages (`AreaVisualServices` & `ServiceHighlightBanner`)
- **`src/components/sections/AreaVisualServices.tsx`**: Created a 2-column × 4-card horizontal thumbnail grid using Phase 11 `.webp` assets (`/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp`, `nm18-team-trolley-house-moving-loading.webp`, `nm18-narrow-alley-motorcycle-pickup-bangkok.webp`, `nm18-pallet-industrial-cargo-enclosed-pickup.webp`) with `loading="lazy"`, `sizes="112px"`, and copy tailored dynamically to `areaName` / `province`.
- **`src/components/home/ServiceHighlightBanner.tsx`**: Extended with `areaName?: string`, `locationText?: string`, and `compact?: boolean`; preserved default homepage rendering while dynamically localizing the 3rd coverage bullet and sourcing contact links from `SITE`.
- **`src/app/location/[district]/page.tsx`**: Widened `<Container>` to `max-w-[1040px]` and mounted `<AreaVisualServices />` + `<ServiceHighlightBanner compact />` across both `CoreDistrictContent` and `LegacyLocationContent`.
- **`src/app/area/page.tsx`**: Mounted `<ServiceHighlightBanner compact locationText="ครอบคลุม 29 เขต/อำเภอ 159 แขวง/ตำบล ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และทั่วไทย 24 ชม." />` above the bottom CTA section.

### 16.3 Phase 12 Verification Log
- `npx tsc --noEmit` → `0` errors.
- `npm run lint` → `✔ No ESLint warnings or errors`.
- `npm run build` (after clean `.next` rebuild) → `136/136` static pages built cleanly.
- `node scripts/validate-service-areas.mjs` → `✓ service-areas dataset integrity OK (29 districts / 159 sub-districts)`.
- `node scripts/validate-phase10.mjs --quiet` → `Pages validated: 130`, `0` failures, `0` warnings.
- HTTP smoke check (`next start` on port `3396`) → HTTP `200` on `/`, `/location/bang-khae`, `/location/khlong-san`, `/location/lam-luk-ka`, `/location/bowin-sriracha`, `/location/rama-2`, and `/area`, confirming DOM order (`how-it-works < home-direct-answer < faq`), `h1=1`, `dt=4`, `area-visual-services-heading`, `nm18box.webp` (`hasBannerImg=true`), all 4 Phase 11 `.webp` thumbnails, localized area copy without hardcoded Bang Khae text on non-Bang-Khae pages, and 0 broken image refs.

### 16.4 Phase 12.1 Hotfix — Single-Card Surface & `/area/[zone]` Banner Coverage
- **`src/components/home/ServiceHighlightBanner.tsx`**: Removed the outer gradient/border/rounded wrapper and ambient glows in `compact` mode (`bg-transparent border-0 shadow-none rounded-none`), rendering exactly one card (`rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1528] via-[#0e1b33] to-[#081020] shadow-2xl overflow-hidden`) inside `<Container>` while keeping the full-bleed homepage layout intact.
- **`src/app/area/[zone]/page.tsx`**: Mounted `<ServiceHighlightBanner areaName={zone.displayName} compact />` directly below Section 1 (Hero) across all 10 zone pages (`thonburi`, `bangkok-north`, `bangkok-inner`, `pathum-thani`, `nonthaburi`, `chonburi`, `rayong`, `perimeter`, `chiangmai`, `chiangrai`).
- **Phase 12.1 Verification**: `tsc` (0 errors), `lint` (0 warnings), `build` (`136/136` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (130 pages, 0 failures), and HTTP smoke check on port `3395` confirming HTTP `200` + `nm18box.webp` on `/`, `/area`, all 10 `/area/[zone]` pages, and `/location/bang-khae`, `/location/bowin-sriracha`, `/location/rama-2`.

### 16.5 Phase 12.2 Addendum — QuickQuoteBuilder Relocation & Dark-Blended Skyline Backdrop
- **`src/app/page.tsx`**: Relocated `<section id="quick-quote"><QuickQuoteBuilder ... /></section>` from upper-mid (below Core Services) to directly below `#faq` and above `<ProgrammaticHub />` (`py-14 sm:py-16`).
- **`scripts/process-skyline-backdrop.mjs` & `public/images/backgrounds/nm18-bangkok-skyline-dark-backdrop.webp`**: Processed `public/Airy Bangkok skyline backdrop.webp` with `sharp` into a `1920x640` alpha-transparent dark-mode architectural silhouette (`hasAlpha: true`, `93,830` bytes / `91.63 KB`, ice-blue `#93c5fd` → slate `#cbd5e1` tint with soft bottom fade and zero white halo), and removed the raw space-named source file from `public/`.
- **`src/components/home/ServiceHighlightBanner.tsx`**: Mounted `nm18-bangkok-skyline-dark-backdrop.webp` as a `loading="lazy"`, `aria-hidden="true"`, `z-0` ambient background layer behind the single translucent card (`bg-[#0b1528]/88 backdrop-blur-md border border-white/10 rounded-3xl`) with top/bottom `#050a14` gradient edge blending and zero double-box wrappers across `/`, `/area`, `/area/[zone]`, and `/location/[district]`.
- **Phase 12.2 Verification**: `tsc` (0 errors), `lint` (0 warnings), clean `build` (`136/136` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (130 pages, 0 failures), and HTTP smoke check on port `3394` confirming HTTP `200` + `nm18-bangkok-skyline-dark-backdrop.webp` (`93,830` bytes) on `/`, `/area`, `/area/thonburi`, `/location/bang-khae`, and DOM order `faq(168433) < quick-quote(177845)` on `/`.

### 16.6 Phase 12.3 Addendum — `/area/[zone]` Visual Hero & Photo-Card Redesign
- **`src/data/zones.ts`**: Assigned distinct, verified Phase 11 portfolio `.webp` `coverImage` paths to all 10 `/area/[zone]` hubs (`thonburi`, `bangkok-north`, `bangkok-inner`, `pathum-thani`, `nonthaburi`, `chonburi`, `rayong`, `perimeter`, `chiangmai`, `chiangrai`).
- **`src/app/area/[zone]/page.tsx`**:
  - **Hero Showcase**: Removed the abstract SVG `"Service Coverage Map"` / `"โครงข่ายเส้นทาง"` block and replaced it with a real-work photo showcase card (`aspect-[4/3]`, `priority`, `sizes="(max-width: 1024px) 100vw, 50vw"`, bottom gradient overlay, floating status pills, district badges, and vehicle badge), plus `whitespace-nowrap` on both Hero CTA buttons linked via `SITE`.
  - **Local Trust Signals**: Redesigned into a compact 4-column horizontal bento strip (`p-4 sm:p-5`, inline icon + title header, `line-clamp-3` copy).
  - **Job Cards**: Redesigned into 3 visual photo + scannable bullet cards (`aspect-[16/10]`, `loading="lazy"`, floating `tagText`, 3 concise `FaCircleCheck` bullets, and `SITE.lineUrl` CTA).
- **Phase 12.3 Verification**: `tsc` (0 errors), `lint` (0 warnings), clean `build` (`136/136` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (130 pages, 0 failures), and HTTP smoke check on port `3391` confirming HTTP `200`, `noSvgMap=true`, zone-specific Hero `.webp`, `3/3` Job Card `.webp` photos, and `ServiceHighlightBanner` + `nm18-bangkok-skyline-dark-backdrop.webp` on `/area/thonburi`, `/area/bangkok-north`, `/area/chonburi`, `/area/rayong`, and `/area/chiangmai`.

### 16.7 Phase 12.4 Addendum — Hero Overlay Polish & Site-Wide Image Speed Overhaul
- **`src/app/area/[zone]/page.tsx`**: Removed top-left `"ภาพงานจริง N&M18"` badge, kept slim top-right `"พร้อมให้บริการ 24 ชม."` pill (`text-[11px] px-2.5 py-1`), reduced bottom gradient height to `h-[30%]`, tightened bottom bar (`p-3 sm:p-3.5`) with inline `เริ่ม 1,000.-` pill and compact district chips, and added `fetchPriority="high"` + `quality={78}` on the Hero showcase `<Image>`.
- **`next.config.js` & `src/components/home/HeroCarousel.tsx`**: Switched `images.formats` from `['image/avif', 'image/webp']` to `['image/webp']` (eliminating on-the-fly AVIF cold-start transcoding stalls), trimmed `deviceSizes` to `[640, 750, 828, 1080, 1200, 1440]`, and set `quality={78}` on Hero Slide 0 (`priority`, `fetchPriority="high"`) vs `quality={72}` (`loading="lazy"`) on Slide 1.
- **`scripts/optimize-remaining-images.mjs` & Asset Conversion**:
  - Converted `public/nm18backg.png` (`369.04 KB` → `58.55 KB`), `public/nm18backg1.png` (`164.74 KB` → `48.10 KB`), `public/images/services/pet.jpg` (`435.93 KB` → `nm18-pet-taxi-service.webp` `111.75 KB`), and `public/images/reviews/ลูกค้ารีวิว 1..4.jpg` (`441.22 KB` total → `nm18-customer-review-1..4.webp` `22.21 KB` total), then removed the 7 replaced PNG/JPG files after updating all `src/` references (`page.tsx`, `service/pets/page.tsx`, `blog/pet-transport-bangkok-chonburi-rayong/page.tsx`, `sitemap-entries.ts`, `LazyBelowFoldSections.tsx`, `api/reviews/route.ts`, `ReviewsSlider.tsx`).
  - Re-compressed `nm18box.webp` (`227.70 KB` → `75.41 KB`), root `NM18-*.webp` service cards (`960.88 KB` → `264.53 KB`), and oversized `public/images/portfolio/*.webp` assets (e.g., `S__17556176.webp` `2,652.72 KB` → `85.33 KB`, `S__17556168.webp` `1,136.14 KB` → `76.98 KB`), saving **`8,570.99 KB`** (~**8.37 MB**) total across 2 optimization passes.
- **Phase 12.4 Verification**: `tsc` (0 errors), `lint` (0 warnings), clean `build` (`136/136` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (130 pages, 0 failures), and HTTP smoke check on port `3390` confirming HTTP `200` on `/`, `/area/thonburi` (`noTopLeft=true`, `hasStatus=true`, `hasPricePill=true`), `/service/pets`, `/works`, `/blog`, `/sitemap.xml`, and all newly converted `.webp` assets.

---

## 17. Phase 13 Deep Audit Fixes & B2B Expansion Addendum

Phase 13 resolved 10 deep architectural/on-page audit findings across canonicals, schema, fonts, crawl budget, zone/route templates, and imagery, while launching a dedicated B2B industrial cargo vertical (`/service/cargo`).

### 17.1 Deep Codebase Fixes (Part A)
- **Canonical, Font, Manifest & Headers (`next.config.js`, `src/app/layout.tsx`, `src/app/page.tsx`)**: Added `trailingSlash: false`, global security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`), and `Cache-Control: public, max-age=86400, s-maxage=86400` on `/llms.txt` + `/llms-full.txt`; removed root `alternates.canonical` from `RootLayout`, added `manifest: '/site.webmanifest'`, trimmed `Prompt` font weights from 6 weights to `['400', '600', '700', '800']`, and normalized homepage `canonical`/`openGraph.url` to `SITE_URL` (no trailing slash).
- **Schema Enrichment (`src/data/site-config.ts`, `src/lib/schema.ts`)**: Added `REGISTERED_GEO` (`15.867, 100.08453`), `hasMap`, `SITE.lineProfileUrl` inside `SAME_AS`, and `/service/cargo` inside `hasOfferCatalog`.
- **Legacy Location Crawl Bloat Cleanup (`src/data/bangkok-locations.json`, `src/data/locations.ts`, `src/app/location/[district]/page.tsx`)**: Mapped `rangsit` → `masterSlug: 'khlong-luang'`; updated `getIndexableLocationSlugs()` to include only the `29` core districts + `6` enriched corridors (`35` indexable URLs), keeping the `44` remaining un-enriched legacy routes live at HTTP `200` with `robots: { index: false, follow: true }` (zero 404s).
- **`/area/[zone]` & `src/data/zones.ts`**: Replaced 3 raw `<script type="application/ld+json">` tags with ONE `<JsonLd>` graph, replaced all remaining hardcoded `liff.line.me`/`tel:+66958010958` links with `SITE.lineUrl`/`SITE.phoneHref`, switched the 4-item portfolio strip to `lg:grid-cols-4`, standardized zone OG images to `1200x630` (`/images/og/nm18-moving-og-1200x630.jpg`), and assigned 4:3 landscape `.webp` hero photos across all 10 zones (`S__17556168.webp`, `nm18-team-trolley-house-moving-loading.webp`, `nm18-narrow-alley-motorcycle-pickup-bangkok.webp`, `nm18-multi-truck-wrapped-scooter-fleet.webp`, `S__2531437.webp`, `nm18-multi-truck-industrial-drum-convoy.webp`, `nm18-forklift-drum-loading-enclosed-pickup.webp`, `nm18-night-service-24h-moving-truck.webp`, `nm18-bikeshop-multi-motorcycle-charter.webp`, `nm18-sidecar-motorcycle-transport-thailand.webp`).
- **Service Pages & Contact (`moving`, `moto`, `pets`, `contact`)**: Changed `openGraph.type` to `'website'`, updated `/service/moving` `<h1>` to `รับจ้างย้ายบ้าน ย้ายคอนโด ย้ายหอพัก / รถกระบะตู้ทึบพร้อมคนยกของ กันฝน 100%`, updated `/service/moto` `DirectAnswerBox` to cover `รถพ่วงข้าง / ซาเล้ง / เวสป้า / เหมารถหลายคัน`, localized the 6 English headings on `/service/pets` to Thai-first copy, and set `alt=""` + `aria-hidden="true"` on the `/contact` background image.
- **Interprovincial Routes (`src/app/route/page.tsx`, `src/app/route/[origin]/[destination]/page.tsx`)**: Trimmed `DirectAnswerBox` `facts` to 4 balanced items, mapped `routeCategory` to Thai region labels, made route pricing distance-aware (`<=220` km, `221–500` km, `>500` km with `PriceSpecification.minPrice`), and balanced `relatedRoutes` to 4 deterministic same-region + rotated links.
- **Homepage Polish (`src/app/page.tsx`, `HeroCarousel.tsx`)**: Reframed `nm18-transport-nationwide-service-hero.webp` onto a `1440x576` (`2.5:1`, `44.79 KB`) dark-navy canvas, updated the Pet Transport `ServiceCard` to `/images/services/nm18-pet-taxi-service.webp`, and added a 4-card editorial guides showcase above `<ProgrammaticHub />` linking to `/blog` and all 4 articles.

### 17.2 Growth Upgrades, Residual Audit & Verification (Part B)
- **New B2B Vertical (`src/app/service/cargo/page.tsx`, `Header.tsx`, `Footer.tsx`)**: Built `/service/cargo` with full JSON-LD graph (`buildPriceOffer` 1,500 THB), `DirectAnswerBox`, pre-selected `QuickQuoteBuilder`, 5 real industrial WebP photos, industrial estate corridor links, FAQ, and navigation links in Desktop/Mobile `Header` and `Footer`.
- **Pre-Filled `QuickQuoteBuilder`**: Extended `QuickQuoteBuilder.tsx` with `defaultOrigin`, `defaultDestination`, and industrial cargo option (`ขนส่งสินค้าโรงงาน / พาเลท / เหมาคัน`), mounted pre-filled on core district pages (`/location/[district]`) and route detail pages (`/route/[origin]/[destination]`).
- **Sitemap & Image Sitemap Expansion (`src/lib/sitemap-entries.ts`)**: Added `/service/cargo` (`5` industrial `<image:loc>` entries), hero `coverImage`s for all `10` `/area/[zone]` hubs, and `nm18-pet-taxi-service.webp` on `/blog/pet-transport-bangkok-chonburi-rayong`.
  - **Before/After `sitemap.xml`**: `123` → **`80` `<url>` entries** (eliminated 44 thin un-enriched legacy `/location/*` boilerplate URLs while adding `/service/cargo`), and `43` → **`59` `<image:loc>` tags**.
- **Residual File Check (`public/e3b5a2a961fd4861.htm`)**: Inspected first 30 lines — confirmed it is an old Z.com hosting control-panel HTML error/redirect artifact (`/Content/Css/ZCom/Common.min.css`, `/ControlPanelError/Index/101100800011400066818`), kept in place (not deleted) for owner review.
- **Workspace CSS Settings**: Added `.vscode/settings.json` with `"css.lint.unknownAtRules": "ignore"` to silence Tailwind at-rule noise in VS Code Problems.
- **Phase 13 Verification**: `npm run llms:build` (`177.1 KB`, `/service/cargo` + `คุณนัท`), `tsc` (0 errors), `lint` (0 warnings), clean `build` (`137/137` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (`131` pages validated, 0 failures, 0 warnings), and HTTP smoke check on port `3389` confirming HTTP `200` on `/`, `/service/cargo`, `/service/moving`, `/service/moto`, `/service/pets`, `/area/thonburi` (`jsonLdBlocks=2`), `/area/chonburi`, `/location/bang-khae`, `/location/chatuchak` (`noindex=true`), `/route/bangkok/phuket`, `/blog`, `/sitemap.xml` (`urls=80`, `imageLocs=59`), and `/llms.txt` (`cargo=true`, `contactNat=true`).

---

## 18. Phase 14 Ambient Lighting & Editorial Visual Upgrade Addendum

Phase 14 introduced a zero-JS, pure-CSS dark-mode ambient lighting system across all blog and service-area pages and paired every editorial guide with real Phase 11/12.4 `.webp` portfolio photos without hurting Core Web Vitals.

### 18.1 Pure-CSS Ambient Lighting System (`src/app/globals.css`)
- Added `.nm-ambient-page` (base `#050a14` + top navy spotlight + subtle orange/sky dual-tone radial glows), `.nm-ambient-grid` (36px CSS grid limited to top `420px` hero band via `mask-image`), `.nm-divider-glow` (1px horizontal sky/orange gradient divider), and `.nm-editorial-card` (`rgba(11, 22, 43, 0.75)` surface with crisp hairline border).
- Applied `.nm-ambient-page` + `.nm-ambient-grid` + `.nm-divider-glow` across `/blog`, all 4 `/blog/*` articles, `/area`, all 10 `/area/[zone]` hubs, and all 86 `/location/[district]` pages, replacing heavy `blur-3xl` divs and `backgroundAttachment: "fixed"`.

### 18.2 Editorial Visual-Text Pairing & Image Sitemap Expansion
- **`src/components/blog/EditorialPhotoSplit.tsx`**: Created alternating 2-column visual-editorial component (`aspect-[4/3]`, `loading="lazy"`, `quality={75}`, `sizes="(max-width: 768px) 100vw, 380px"`, `FaCircleCheck` bullets).
- **`src/app/blog/page.tsx`**: Added `aspect-[16/9]` `.webp` thumbnails (`loading="lazy"`) to all 4 article cards.
- **Blog Articles (`condo-moving-thonburi-bangkok`, `pet-transport-bangkok-chonburi-rayong`, `ultimate-moving-guide`, `packing-fragile-items`)**: Compacted the 6 condo prep cards into a 2-column × 6-card grid and embedded `3` verified real `.webp` portfolio/service photos per article (`EditorialPhotoSplit` blocks) while preserving all JSON-LD graphs, pricing tables, checklists, and FAQs.
- **`src/lib/sitemap-entries.ts`**: Expanded `<image:loc>` coverage across all 4 blog articles (`59` → **`68` `<image:loc>` tags**, `80` `<url>` entries) with `LAST_MODIFIED` set to `2026-12-02`.

### 18.3 Phase 14 Verification Log
- `npx tsc --noEmit` → `0` errors.
- `npm run lint` → `✔ No ESLint warnings or errors`.
- `npm run build` (clean `.next`) → `137/137` static pages compiled cleanly.
- `node scripts/validate-service-areas.mjs` → `✓ service-areas dataset integrity OK (29 districts / 159 sub-districts)`.
- `node scripts/validate-phase10.mjs --quiet` → `Pages validated: 131`, `0` failures, `0` warnings.
- HTTP smoke check (`next start` on port `3388`) → HTTP `200` + `nmAmbient=true` on `/blog`, all 4 `/blog/*` pages (`uniqueWebpImgs=3`, `lazy=true` on each), `/area`, `/area/thonburi`, `/location/bang-khae`, and `/sitemap.xml` (`urls=80`, `imageLocs=68`).

### 18.4 Phase 14.1 Hotfix — `/service/cargo` Hero Contrast, `(B2B)` Copy Removal & Navbar Polish
- **`src/app/service/cargo/page.tsx`**: Added 3-layer Hero stack matching `/service/moto` (`bg-gradient-to-b` + `radial-gradient` center vignette `rgba(5,10,20,0.45) -> 0.88`, `drop-shadow` on `<h1>`), rebalanced `<h1>` sizing (`text-3xl sm:text-4xl md:text-5xl`), updated pill badge to `บริการขนส่งสินค้าโรงงาน & นิคมอุตสาหกรรม 24 ชม.`, and added `whitespace-nowrap` to Hero CTAs across `/service/cargo`, `/service/moving`, `/service/moto`, and `/service/pets`.
- **Removed `(B2B)` / `B2B` from user-facing UI**: Updated `Header.tsx` (`สินค้าโรงงาน`), `Footer.tsx` (`ส่งสินค้าโรงงาน / พาเลท`), `/service/cargo`, `public/llms.txt`, and `scripts/generate-llms-full.mjs`.
- **`src/components/layout/Header.tsx`**: Tuned desktop logo width (`w-[128px] xl:w-[165px]`), nav spacing (`gap-3.5 xl:gap-5`), and `whitespace-nowrap` across all links, `"พื้นที่ให้บริการ"` dropdown, and CTA buttons so the navbar stays strictly single-line across `1024px–1440px`.
- **Phase 14.1 Verification**: `npm run llms:build` (`177.1 KB`), `tsc` (0 errors), `lint` (0 warnings), clean `build` (`137/137` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (131 pages, 0 failures), and HTTP smoke check on port `3387` confirming HTTP `200`, `noB2B=true`, and `/service/cargo` Hero vignette/badge.

### 18.5 Phase 14.2 Pre-Launch Final Polish Addendum
1. **Deleted Legacy Artifact**: Removed `public/e3b5a2a961fd4861.htm` (old Z.com control-panel error HTML) so it returns `404` and cannot be indexed.
2. **Legacy Blog OG & Schema Upgrades (`packing-fragile-items`, `ultimate-moving-guide`)**: Replaced broken `/images/portfolio/S__2531424.jpg` references with `/images/og/nm18-moving-og-1200x630.jpg` (`1200×630`) and upgraded JSON-LD to `<JsonLd>` + `buildGraph` (`WebPage` + `BlogPosting` + `BreadcrumbList` + 3-question `FAQPage` synced with visible `<details>` FAQs).
3. **`QuickQuoteBuilder` & Route Schema/Ambient (`route/[origin]/[destination]`)**: Verified fallback `resolveInitialArea` → `OTHER` pre-fill in `QuickQuoteBuilder.tsx`; removed circular nested `itemOffered: { '@type': 'Service' }` inside `offerNode` for routes `> 500` km (added `seller: { '@id': ORGANIZATION_ID }`); replaced inline `backgroundAttachment: "fixed"` with `.nm-ambient-page` + `.nm-ambient-grid`.
4. **Homepage `/service/cargo` Feature, Dedicated Cargo OG & Zone Cross-Links**: Added a 4th `ServiceCard` (`/service/cargo`, `เริ่ม 1,500.-`) in `src/app/page.tsx` (`lg:grid-cols-4`) and swapped heavy blur blobs in `#services` + Section 5 for `.nm-ambient-page`; generated `public/images/og/nm18-cargo-og-1200x630.jpg` via `npm run og:build` (`1200×630`); added a 6th gallery card (`nm18-night-service-24h-moving-truck.webp`) on `/service/cargo`; added `/service/cargo` and Pet Taxi guide cross-links (`chonburi` / `rayong`) in `/area/[zone]`.
5. **Tightened `<title>` Tags**: Shortened `/` (`HOME_TITLE`), `/service/moving`, `/service/moto`, `/area`, and `/location/ramintra` titles to avoid mobile SERP truncation while keeping target keywords and brand.
6. **Alt Text, Organization Schema & `/works` OG**: Updated `/service/pets` secondary image `alt` to descriptive Thai (`บริการรับส่งสัตว์เลี้ยง Pet Taxi ด้วยรถกระบะตู้ทึบ N&M18 TRANSPORT`), added `ขนส่งสินค้าโรงงาน พาเลท เครื่องจักร` to `organizationNode().description`, and switched `/works` OG/Twitter image to `nm18-transport-og-1200x630.jpg` (`1200×630`).
7. **Phase 14.2 Verification**: `npm run llms:build` (`177.1 KB`), `tsc` (0 errors), `lint` (0 warnings), clean `build` (`137/137` static pages), `validate-service-areas.mjs` (29/159), `validate-phase10.mjs --quiet` (`131` pages, 0 failures, 0 warnings), and HTTP smoke check on port `3386` confirming `/e3b5a2a961fd4861.htm` → `404`, both legacy blogs → `200` (`og=true`, `breadcrumb=true`, `faq=true`), `/service/cargo` → `200` (`og=true`, `galleryCards=6/6`), `/route/bangkok/phuket` → `200` (`nmAmbient=true`, `quickQuote=true`), `/` → `200` (`cargoServiceCard=true`), and `/area/chonburi` → `200` (`petGuideLink=true`).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Built by agricidaniel — Join the AI Marketing Hub community
🆓 Free  → https://www.skool.com/ai-marketing-hub
⚡ Pro   → https://www.skool.com/ai-marketing-hub-pro
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
