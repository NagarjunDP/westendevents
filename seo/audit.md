# Phase 0 – SEO Audit: Westend Events
**Site:** https://www.westendevent.com  
**Audit date:** 2026-10-17  
**Prepared by:** Antigravity (Senior SEO/AEO/GEO Review)

---

## 1. Inventory Snapshot

| Layer | Count |
|---|---|
| Static routes (sitemap.ts) | 9 |
| Programmatic SEO pages (`allSEOPages`) | **220** |
| Total URLs in sitemap | **229** |
| Hub pages (`pageType: "hub"`) | 6 |
| Pillar pages (`pageType: "pillar"`) | 16 |
| Spoke pages (`pageType: "spoke"`) | **197** |

### Pages by location (programmatic only)

| Location | Pages |
|---|---|
| Pune | 82 |
| Lonavala | 59 |
| Karjat | 19 |
| Khandala | 18 |
| Mahabaleshwar | 17 |
| Alibaug | 14 |
| Panchgani | 6 |
| Lavasa | 4 |

### Pages by tier / data file

| Tier / File | Pages | Theme |
|---|---|---|
| hubs.ts | 6 | Location hubs (Lonavala, Pune, Karjat, Khandala, Mahabaleshwar, Alibaug) |
| tier1-lonavala | 15 | Core Lonavala wedding/corporate services |
| tier2-pune | 15 | Core Pune wedding/corporate services |
| tier3-khandala | 8 | Khandala destination + services |
| tier4-karjat | 8 | Karjat destination + services |
| tier5-mahabaleshwar | 10 | Mahabaleshwar destination + services |
| tier6-coastal-lake | 8 | Alibaug, Pawna, Lavasa, Kolad |
| tier7-nashik | 5 | Nashik + vineyard weddings |
| tier8-expansion | 7 | Igatpuri, Matheran, Kolad, Mulshi, Tamhini |
| tier9-microservices | 7 | AV, LED, pre-wedding, photography |
| tier10-venue-specific | 15 | Della, Fariyas, Aamby Valley, Marriott, Ritz, Conrad, Sula, Radisson, Le Meridien, etc. |
| tier11-ceremony-micro | 20 | Haldi, Mehendi, Sangeet, Mandap, Reception micro-pages |
| tier12-corporate-verticals | 20 | Corporate offsite, gala, dealer meet, tech conference, product launch |
| tier13-luxury-themes | 20 | Boho, Royal Maratha, Glasshouse, Floral Installation, VIP villa, sunset cocktail |
| tier14-pune-localities | 20 | Koregaon Park, Kalyani Nagar, Baner, Kharadi, Magarpatta, Hadapsar, Viman Nagar, Kothrud, Aundh, Pimple Saudagar, Senapati Bapat Rd, Bavdhan |
| tier15-destination-regional | 20 | Igatpuri, Matheran, Kolad, Mulshi, Pawna, Tamhini, Sangamner, Wai |
| tier16-celebrations | 15 | 50th anniversary, baby shower, naming ceremony, milestone birthday, pool party |

---

## 2. Indexation Status (Estimated – no GSC export provided)

> **You have not yet provided a Google Search Console export.** The following is derived solely from repo analysis, the 30-day performance snapshot described (77 clicks, brand-heavy), and structural red flags.

| Estimate | Count | Basis |
|---|---|---|
| Likely indexed | ~40-70 | Only older, higher-tier pages have had 30 days; tiered rollout suggested but none confirmed |
| Impressions (any) | ~30-50 pages | At 473 impressions for "riverside weddings" with 0 clicks, many pages are surfaced but fail the click test |
| Clicks (non-brand) | <5 pages | Described result: ~77 clicks, almost all brand |
| Average position (overall) | >30 | No ranking on money terms at all yet |

**Action required:** Export from Search Console -> Performance -> Pages -> Full export (CSV). Also export Queries tab. This is needed to populate this file with real position data.

---

## 3. Critical Technical Issues Found (No Code Changes Yet)

### 3.1 `images: { unoptimized: true }` in next.config.ts — CRITICAL

```ts
// next.config.ts
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,   // This disables ALL Next.js image optimisation
  },
};
```

**Impact:** Every `<Image>` component bypasses AVIF/WebP conversion, resizing, lazy loading, and blur-up. With 140+ large JPEG files in /public (many >400 KB, some >1 MB like goacm.png at 1.57 MB, kawaljitsingh.jpeg at 2.1 MB), LCP is likely well over 4-6 seconds on mobile. This single setting is destroying Core Web Vitals.

**Fix (Phase 1):** Remove `unoptimized: true` and add proper `sizes` props to all `<Image>` tags.

---

### 3.2 Robots.txt — Missing AI Crawlers

Current `robots.ts` only has a single catch-all rule:
```
User-agent: *
Allow: /
Disallow: /westendevents-admin-portal, /admin, /api/admin/
```

**Missing:** No explicit rules for GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended, Bingbot

**Fix (Phase 1):** Add explicit allow rules for key AI bots. *Confirm before applying.*

---

### 3.3 Sitemap — All 220 pages included, `lastModified: new Date()` every build

```ts
lastModified: new Date(),  // Regenerates as "today" on every build
```

**Impact:** Google sees lastModified changing on every deploy even when content has not changed. This makes the signal meaningless and wastes crawl budget on unchanged pages.

**Fix (Phase 1):** Use static or content-hash-derived dates per page.

---

### 3.4 Canonical Tags — Self-referencing but domain mismatch risk

Each programmatic page sets canonicalUrl: "https://www.westendevent.com/[slug]"

**Note the domain is westendevent.com (singular), not westendevents.com (plural).** Verify the live domain and that there is no traffic leak to the plural version.

---

### 3.5 `lang="en"` only — no en-IN locale declared

For an India-focused site targeting Indian users, lang="en-IN" is recommended. The Open Graph locale is already en_IN which is correct.

---

### 3.6 `"use client"` on LandingPageLayout — blocks server-side rendering of all 220 pages — CRITICAL

```tsx
"use client";  // Line 1 of LandingPageLayout.tsx
```

**Impact:** Every one of the 220 programmatic landing pages is a Client Component. HTML returned by the server is a shell with no real content. Googlebot must execute JavaScript to see page content, adding latency and reducing crawl budget efficiency. Structured data (JSON-LD) is injected client-side, which Google can miss on first crawl.

**Fix (Phase 1):** Convert LandingPageLayout to a Server Component. Move useState (FAQ accordion, form state) into a child "use client" sub-component.

---

### 3.7 Schema — `LocalBusiness` + `EventVenue` invalid combination

`SchemaMarkup.tsx` uses `@type: ["LocalBusiness", "EventVenue"]` — EventVenue is not a valid subtype of LocalBusiness in Schema.org. Should be `@type: ["LocalBusiness", "EventPlanner"]` or `["LocalBusiness", "ProfessionalService"]`.

---

### 3.8 No `llms.txt` or `llms-full.txt`

Required for GEO (Phase 4). Currently absent.

---

### 3.9 Static pages — `/about` and `/about-us` both exist

Two separate directories exist under src/app. One is likely orphaned or both serve content causing duplicate issues.

---

## 4. Content Quality and Cannibalization Analysis

### 4.1 Template-Stamped Pages — THE #1 PROBLEM

Tiers 11-16 (97 pages total) show clear evidence of programmatic templating with only the location/service name swapped.

**Meta description pattern (Tier 14 – Pune localities):**
```
"Wedding Planner [LOCALITY] in Pune by Westend Events. Turnkey event management, custom floral decor, concert AV setups, and local venue expertise."
```

This is **identical across all 20 Pune locality pages** with only the locality name changed. Google will detect this as thin/duplicate content.

**Empirical Content Similarity Audit (3-shingle Jaccard Similarity across all 219 pages):**
- Total pairs evaluated: **23,871 pairs**
- Pairs exceeding the 60% similarity threshold: **2,722 pairs (11.4% of all pairwise comparisons)**
- Top severe duplicates:
  - `wedding-planner-baner-pune` ↔ `sangeet-planner-baner-pune`: **99.3% identical**
  - `wedding-planner-baner-pune` ↔ `corporate-event-planner-baner-pune`: **99.1% identical**
  - `wedding-planner-koregaon-park-pune` ↔ `wedding-decorator-koregaon-park-pune`: **98.3% identical**
  - `corporate-retreat-mulshi` ↔ `corporate-retreat-mulshi-lake`: **96.5% identical**
  - `jw-marriott-pune-wedding-planner` ↔ `the-conrad-pune-wedding-planner`: **95.7% identical**
  - `wedding-planner-della-resorts-lonavala` ↔ `fariyas-resort-wedding-lonavala`: **95.3% identical**
  - `destination-wedding-matheran-hill` ↔ `destination-wedding-matheran`: **95.1% identical**

This provides concrete proof of why Google was giving 0 clicks for 473 impressions and suppressing the programmatic landing pages: Google algorithms detect near-identical shingle clusters and de-index or suppress the duplicates under "Duplicate without user-selected canonical" or "Crawled - currently not indexed".


---

### 4.2 Keyword Cannibalization Clusters Identified

| Cluster | Cannibalizing Pages | Core Issue |
|---|---|---|
| Wedding Planner Lonavala | wedding-planner-lonavala, luxury-wedding-planner-lonavala, resort-wedding-planner-lonavala, destination-wedding-planner-lonavala | 4 pages, all Lonavala, all "wedding planner" intent |
| Wedding Planner Pune | wedding-planner-pune, luxury-wedding-planner-pune, destination-wedding-planner-pune | 3 pages, same intent |
| Corporate Offsite Lonavala | corporate-offsite-lonavala, corporate-events-lonavala, corporate-event-planner-lonavala, conference-offsite-planner-lonavala, corporate-gala-dinner-lonavala | 5 pages, same intent |
| Corporate Offsite Pune | corporate-event-planner-pune, corporate-offsite-pune, annual-corporate-meet-pune, conference-planner-pune | 4 pages |
| Destination Wedding Mahabaleshwar | destination-wedding-mahabaleshwar, destination-wedding-planner-mahabaleshwar, luxury-wedding-mahabaleshwar, resort-wedding-mahabaleshwar, wedding-planner-mahabaleshwar | 5 pages |
| Destination Wedding Karjat | destination-wedding-planner-karjat, resort-wedding-karjat, farmhouse-wedding-planner-karjat, budget-destination-wedding-karjat, wedding-planner-karjat | 5 pages |
| Haldi/Mehendi/Sangeet micro | Same ceremony type across 4-5 locations | Near-identical ceremony pages |
| Pune localities | 10+ pages with identical template content | No unique local differentiator |
| Corporate retreat micro-locations | corporate-retreat-karjat, -mulshi, -mulshi-lake, -pawna-lake, -tamhini, -igatpuri, -panchgani, -sangamner | 8 near-identical pages |
| Matheran duplicate | destination-wedding-matheran AND destination-wedding-matheran-hill | Same location, same intent |
| Mandap decorator | 7 mandap pages across locations | Fragmented, same intent |

---

### 4.3 Key Missing Pages / Gaps

The following commercially important keywords have NO dedicated page:
- "destination wedding cost Lonavala" / "wedding cost in Lonavala" (cost/informational — high intent)
- "how much does a wedding in Lonavala cost" (question-style, AEO)
- "best time to have a wedding in Lonavala" (seasonal guide)
- "wedding venues near Mumbai" / "destination wedding venues near Mumbai" (high-volume hub)
- "corporate offsite near Mumbai" (near-me intent)
- "Lonavala wedding package all inclusive" (transactional)

---

## 5. Core Web Vitals Risk Assessment

| Metric | Expected Status | Root Cause |
|---|---|---|
| LCP | FAILING (>4s mobile) | images: {unoptimized: true}, large JPEGs (>400KB each), no lazy loading |
| INP | At risk | "use client" on LandingPageLayout — all 220 pages hydrate client-side JS immediately |
| CLS | At risk | Images without explicit width/height or aspect ratios |
| TTFB | Likely OK | Next.js static generation (generateStaticParams exists) — pages pre-rendered |

### Critical image sizes found in /public:
- goacm.png: 1.57 MB
- kawaljitsingh.jpeg: 2.1 MB
- logo.png / favicon.ico / apple-icon.png: ~1.15 MB each
- Most event JPEGs: 200-530 KB unoptimized
- Videos in /public: 7 MB - 30 MB (mobile-hero-trimmed.mp4 at 19.8 MB is extremely large)

---

## 6. Schema Markup Audit

| Schema Type | Status | Notes |
|---|---|---|
| LocalBusiness | Partial | Homepage only; per-page via buildPageSchemas() |
| BreadcrumbList | Present | On every programmatic page |
| FAQPage | Present | On every page with FAQs |
| Service | Present | Via buildPageSchemas() |
| Organization | MISSING | No separate Organization schema |
| WebSite + SearchAction | MISSING | No Sitelinks Searchbox signal |
| AggregateRating | Hardcoded (reviewCount: 124) | Must match real verified review count |
| @type EventVenue | INVALID | Not a valid LocalBusiness subtype |
| ImageObject | MISSING | - |
| sameAs links | Incomplete | Only Instagram + YouTube; GBP, Facebook, WedMeGood missing |

---

## 7. Metadata Quality Spot Check

### Title tag patterns:

| Pattern | Tiers | Issue |
|---|---|---|
| "[Service] [Locality] \| Westend Events" | 11-16 | Missing differentiator, no CTA, too short (~35 chars) |
| "Wedding Planner in Lonavala \| Luxury Production \| Westend Events" | Tier 1 pillar | GOOD — has differentiator |
| "Lonavala Event Hub \| Destination Weddings & Corporate Offsites \| Westend Events" | Hub | GOOD — clear intent |

### Meta description patterns:

| Pattern | Tiers | Issue |
|---|---|---|
| "[Keyword] in [City] by Westend Events. Turnkey event management, custom floral decor, concert AV setups, and local venue expertise." | 14, 11 | IDENTICAL across 40+ pages — direct CTR killer |
| "Top luxury wedding planner in Lonavala. 100% in-house decor, JBL VRX sound & SFX at Della, Fariyas & Dukes Retreat. Plan your dream hill-station wedding today." | Tier 1 pillar | GOOD — specific, has CTA |

**Estimated ~120 pages have templated meta descriptions.**

---

## 8. Priority Findings Summary

| # | Finding | Severity | Phase |
|---|---|---|---|
| 1 | images: {unoptimized: true} — disables all image optimization | CRITICAL | Phase 1 |
| 2 | "use client" on LandingPageLayout — CSR penalty for 220 pages | CRITICAL | Phase 1 |
| 3 | ~120 pages with templated meta descriptions (identical pattern) | CRITICAL | Phase 1/2 |
| 4 | ~97 spoke pages with >75% content similarity across location variants | CRITICAL | Phase 1 |
| 5 | Keyword cannibalization: 4-5 pages per location targeting same intent | CRITICAL | Phase 1 |
| 6 | lastModified: new Date() on all sitemap entries | HIGH | Phase 1 |
| 7 | @type: ["LocalBusiness","EventVenue"] — invalid schema combination | HIGH | Phase 3 |
| 8 | Hardcoded reviewCount: 124 not backed by on-page reviews | HIGH | Phase 3 |
| 9 | Missing llms.txt for GEO | HIGH | Phase 4 |
| 10 | /about and /about-us duplicate routes | HIGH | Phase 1 |
| 11 | AI bot rules absent from robots.txt | MEDIUM | Phase 1 |
| 12 | No WebSite+SearchAction schema | MEDIUM | Phase 3 |
| 13 | Logo/favicon 1.15 MB each — needs compression | MEDIUM | Phase 1 |
| 14 | Tier-16 celebration pages may be orphans (no hub linking to them) | MEDIUM | Phase 1 |
| 15 | Missing cost/guide pages for highest-intent queries | OPPORTUNITY | Phase 4 |

---

## 9. Recommended Page Triage Summary

See /seo/page-triage.csv for the full table.

| Decision | Count | Criteria |
|---|---|---|
| KEEP | ~25 | Hubs + top pillar pages with unique, substantive content |
| REWRITE | ~25 | Right intent, thin content — Tier 1-10 spokes targeting real queries |
| MERGE and 301 | ~100 | Same service, same location, slight variation — consolidate to strongest |
| NOINDEX | ~40 | Pune locality spokes, ceremony micro-pages without unique content |
| REMOVE | ~30 | Very obscure micro-locations, duplicate intents already covered |

**Target: 50 strong indexable pages from the current 220.**

---

## 10. Information Needed Before Phase 1 Code Changes

1. **GSC export** — Performance -> Pages (full CSV) and Performance -> Queries (full CSV)
2. **Domain confirmation** — Is the live site westendevent.com (singular) or westendevents.com (plural)?
3. **About page decision** — Which URL should be canonical: /about or /about-us?
4. **AI bot confirmation** — Approve adding explicit Allow rules for: GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended, Amazonbot, CCBot
5. **Real review data** — How many verified Google/WedMeGood reviews does Westend Events actually have? (Hardcoded 124 must match reality)
6. **Full street address** — For NAP consistency in schema (currently only city-level: "Bhangarwadi, Lonavala, Maharashtra")

*This audit will be updated with real GSC data once the export is provided.*
