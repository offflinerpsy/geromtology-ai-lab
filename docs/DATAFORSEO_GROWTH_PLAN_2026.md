# DataForSEO US Growth Plan (2026-12-19)

Live US keyword, People-Also-Ask (PAA), and SERP snapshot collected via DataForSEO (`location_code: 2840`, United States, English) on `2026-12-19`. All metrics below record the exact figures returned in that session.

## 1. Top Measured US Keywords

| Keyword | US Monthly Volume | KD | CPC (USD) | Current Coverage / Target |
| --- | ---: | ---: | ---: | --- |
| `function health review` | 9,900 | 5 | $4.11 | Added to `/tests` keywords; planned standalone review page |
| `hs-crp blood test` | 8,100 | 20 | $2.13 | Added to `/tests/phenoage-blood-test-panel` title & keywords; planned dedicated guide |
| `superpower blood test` | 6,600 | 13 | $4.82 | Added to `/tests` keywords; planned standalone review page |
| `biological age test` | 3,600 | 27 | $4.53 | Targeted on `/tests` and `/calculators/phenoage-biological-age-calculator` |
| `biological age calculator` | 1,900 | N/R | $1.29 | Primary title head term on `/calculators/phenoage-biological-age-calculator` |
| `biological vs chronological age` | 1,600 | 10 | $1.34 | Added to calculator keywords & FAQ; planned dedicated explainer |
| `creatine for seniors` | 1,600 | 27 | $1.55 | Added to `/articles/creatine-after-60` title & keywords |
| `rapamycin longevity` | 720 | 27 | $4.16 | Future evidence review opportunity (longevity silo) |
| `phenoage calculator` | 320 | 1 | $0.88 | Exact match on `/calculators/phenoage-biological-age-calculator` |
| `aging in place checklist` | 320 | 10 | $3.29 | Primary title head term on `/care-planning` |
| `longevity blood test` | 170 | 1 | $10.38 | Targeted on `/tests` title & keywords |
| `trudiagnostic review` | 90 | N/R | $66.29 | Added to `/tests` keywords; planned bottom-funnel review page |

Notes: `N/R` indicates Keyword Difficulty was not returned in the snapshot summary. No missing values are estimated or filled in.

## 2. Live SERP & AI Overview Snapshot

Target SERPs reviewed on `2026-12-19` (`location_code: 2840`):

- **`phenoage calculator` (320/mo, KD 1, CPC $0.88):** Low-competition tool intent. Updated calculator title leads with `Biological Age Calculator: Free Levine PhenoAge Blood Test (US Units)` to capture both the higher-volume calculator head term and exact PhenoAge queries, while retaining US conventional unit conversion guidance and Levine et al. (2018; PMID 29676998) provenance.
- **`best longevity blood test`:** Commercial comparison intent spanning routine venous panels (Quest Diagnostics, Labcorp) versus membership testing and DNA methylation kits. `/tests` title updated to lead with `Best Longevity Blood Test & Biological Age Tests (2026 US Guide)` alongside real PAA answers distinguishing routine clinical panels from at-home kits.
- **`aging in place checklist` (320/mo, KD 10, CPC $3.29):** Practical US family planning intent covering home safety, tradeoffs, and out-of-pocket costs. `/care-planning` title updated to `Aging in Place Checklist & US Senior Care Planning Guide (2026)` with cost and downside PAA answers added directly to visible FAQs and `FAQPage` JSON-LD.

### Real US People-Also-Ask (PAA) Questions Integrated

1. `/calculators/phenoage-biological-age-calculator`:
   - *What is the difference between biological age and chronological age?*
2. `/tests`:
   - *What are the most important blood tests to check for longevity?*
   - *What at-home tests can check biological age?*
3. `/care-planning`:
   - *What are the downsides of aging in place?*
   - *How much does aging in place cost in the US?*

All five added Q&A entries feed both the visible accordion component on each page and its `FAQPage` JSON-LD structured data.

## 3. Upgrades Applied to Existing Pages (2026-12-19)

No URL slugs, routes, JSON-LD types, medical reviewer badges, or PubMed citations were altered.

1. `/calculators/phenoage-biological-age-calculator`
   - Title updated to `Biological Age Calculator: Free Levine PhenoAge Blood Test (US Units)`
   - Keywords updated with `biological age calculator`, `phenoage calculator`, `levine phenoage calculator`, `biological age test`, `biological vs chronological age`
   - Added 1 FAQ item on biological vs. chronological age
2. `/tests`
   - Title updated to `Best Longevity Blood Test & Biological Age Tests (2026 US Guide)`
   - Keywords updated with `best longevity blood test`, `longevity blood test`, `biological age test`, `function health review`, `superpower blood test`, `trudiagnostic review`
   - Added 2 US PAA FAQ items covering core longevity blood tests and at-home biological age kits
3. `/tests/phenoage-blood-test-panel`
   - Title updated to `PhenoAge Blood Test & hs-CRP Blood Test Guide (Quest & Labcorp)`
   - Keywords updated with `hs-crp blood test`, `phenoage blood test`, `Quest phenoage markers`, `Labcorp phenoage panel`
4. `/articles/creatine-after-60`
   - Title updated to `Creatine for Seniors (After 60): Does It Help Build Muscle? — ProAge Atlas`
   - Keywords updated with `creatine for seniors` ahead of `creatine after 60`
5. `/care-planning`
   - Title updated to `Aging in Place Checklist & US Senior Care Planning Guide (2026)`
   - Keywords updated with `aging in place checklist`, `aging in place vs assisted living`, `life plan community cost`, `does medicare cover aging in place`
   - Added 2 US PAA FAQ items covering downsides and US costs of aging in place

## 4. Next 5 New Pages to Build

Prioritized using `US Volume / KD x CPC` (higher score indicates stronger traffic-and-value leverage per unit of ranking difficulty):

| Priority | Proposed Route | Primary Keyword | US Vol / mo | KD | CPC | Opportunity Score (`Vol / KD x CPC`) | Silo |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 1 | `/tests/function-health-review` | `function health review` | 9,900 | 5 | $4.11 | 8,137.8 | `tests` |
| 2 | `/tests/superpower-blood-test-review` | `superpower blood test` | 6,600 | 13 | $4.82 | 2,447.1 | `tests` |
| 3 | `/articles/hs-crp-blood-test-normal-range` | `hs-crp blood test` | 8,100 | 20 | $2.13 | 862.7 | `longevity` / `tests` |
| 4 | `/articles/biological-vs-chronological-age` | `biological vs chronological age` | 1,600 | 10 | $1.34 | 214.4 | `longevity` |
| 5 | `/tests/trudiagnostic-review` | `trudiagnostic review` | 90 | N/R | $66.29 | High CPC (KD N/R) | `tests` |

### Build Requirements for Each New Page

- Follow `docs/EDITORIAL_RULES.md`: Answer-First summary (40-60 words), US conventional units default, zero banned AI-slop terms, zero prose em-dashes, verified `MedicalReviewerBadge`, FTC `AffiliateDisclosure` where applicable, and primary PubMed PMID/DOI sources.
- Match `docs/FUNNEL_MAP.md` CTA routing (keep `academic-lab` isolated; route commercial test reviews to verified active partners or zero-lost-leads email fallback).
- Add each published URL to `docs/CONTENT_MANIFEST.json` and `app/sitemap.xml/route.ts` so `tests/rebuild-foundation.test.mjs` remains green.
- Include at least two Information Gain elements per page (for example: current US price/biomarker table, Quest/Labcorp unit conversion table, explicit limitations box, or embedded PhenoAge calculator CTA).
