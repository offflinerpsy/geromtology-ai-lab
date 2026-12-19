# Funnel Map — gerontology.app (US Traffic-to-Revenue Routing)

Every consumer page on `gerontology.app` belongs to a defined silo and routes warm traffic without dead ends. Check `docs/CONTENT_MANIFEST.json` before assigning a new page or campaign CTA.

## Core Routing Architecture

```text
Traffic (Reels / YouTube Shorts / Threads / US Google SEO)
  -> Landing Page, Guide, or Comparison Page
  -> Interactive Tool or Check-In
  -> Email Lead Magnet (PDF Cheat Sheet / Guide)
  -> Contextual US Partner Card (when status === "active")
     OR Zero-Lost-Leads Fallback (when status === "pending")
```

## Silo Routing Matrix

| Silo | Audience | Entry Channels & Routes | Mid-Article Hook (`<InlineToolCTA />`) | End-of-Article Lead Magnet (`<EmailLeadMagnet />`) | Partner Slot (`<PartnerSpotlight />`) |
| --- | --- | --- | --- | --- | --- |
| `longevity` | US adults 35–65 focused on biomarkers & healthy aging | `/`, `/healthy-aging/`, `/articles/*` (longevity), `/calculators/phenoage-biological-age-calculator/`, `/tools/phenoage`, YouTube Shorts, IG Reels | Free PhenoAge Calculator (`/calculators/phenoage-biological-age-calculator/` or live `/tools/phenoage` until Phase 4 alias ships) | **9-Marker PhenoAge Bloodwork Cheat Sheet for Quest & Labcorp (US Units)** (`magnetId: "phenoage-quest-labcorp-pdf"`) | `blood_panel`, `epigenetic_test`, or `supplements` |
| `tests` | High-intent US shoppers comparing lab & epigenetic panels | `/tests/`, `/tests/phenoage-blood-test-panel/`, search queries (`phenoage blood test`, `best longevity blood panel`) | Quick marker checklist / calculator link | **PhenoAge Panel Comparison & Doctor Discussion Sheet (PDF)** (`magnetId: "lab-panel-comparison-pdf"`) | `blood_panel` or `epigenetic_test` |
| `care-planning` | US adult children (45–60) & older adults (70+) | `/care-planning/`, `/check-ins/aging-in-place/`, `/tools/check-ins/muscle-function`, family planning guides | 2-minute Functional Readiness Check-In (`/check-ins/aging-in-place/` or `/tools/check-ins/muscle-function`) | **US Family Guide to Aging in Place vs. Life Plan Communities (CCRC) Costs (PDF)** (`magnetId: "aging-in-place-ccrc-guide-pdf"`) | `senior_living` or `home_safety` |
| `academic-lab` | Researchers, clinicians, educators, grant reviewers | `/research`, `/laboratory/*`, `/tools/study-planner`, `/education`, `/institute`, `/projects/*` | None — keep scientific workspace clean. Optional soft footer/text link to `/tools/phenoage`. | None by default (no aggressive B2C popups). | None (`null`). |

## Zero-Lost-Leads Partner Fallback Rule

All partner entries live in `config/partners.ts` and start with `status: "pending"` until a direct agreement or approved affiliate link is live.

- When `getActivePartnersBySlot(slot)` returns `[]` (`status === "pending"`):
  - `<PartnerSpotlight />` MUST NOT render broken links, fake promo codes, or dead "Coming soon" buttons.
  - Instead, render the silo's `<EmailLeadMagnet />` or link internally to `/tests/` (for longevity/tests) or `/care-planning/` (for care-planning) so 100% of warm traffic stays captured.
- When a partner flips to `status: "active"`:
  - Outbound links MUST include `rel="sponsored noopener noreferrer" target="_blank"`.
  - The host page MUST display `<AffiliateDisclosure />` near the top.

## Monetization & Payout Workflow

1. **Direct US Creator Deals (`dealType: "direct_promo"`):**
   - Negotiated directly with US health/longevity brands (flat fee, hybrid, or per-conversion creator promo code).
   - Settled via monthly B2B invoicing through **Mellow.io** after verified report delivery.
   - Store the official creator code in `promoCode` inside `config/partners.ts` only after written contract approval.
2. **Standard Affiliate Networks (`dealType: "affiliate_network"`):**
   - Impact, CJ, ShareASale, PartnerStack, or brand-hosted programs.
   - Keep tracking URLs solely in `config/partners.ts` — never scatter raw affiliate links inside JSX articles.
3. **Lead Form / Referral Partners (`dealType: "lead_form"`):**
   - Senior living and home safety advisory partners where qualified US family inquiries convert via dedicated landing URL or form handoff.

## Lead Capture Storage (Zero-Migration D1 Design)

- Endpoint: `POST /api/leads` (`app/api/leads/route.ts`, validated by `lib/leads.ts`).
- Accepted JSON payload: `{ email, magnetId, silo, sourcePath, website?: "" }`.
- Storage: existing Cloudflare D1 `contact_enquiries` table with:
  - `type = 'lead_magnet'`
  - `name = 'Lead Magnet Subscriber'`
  - `organization = magnetId`
  - `email = normalized email`
  - `message = "Silo: <silo>\nSource: <sourcePath>\nMagnet: <magnetId>"`
- Protection: exact same-origin check (`validContactOrigin`), honeypot field (`website`), strict input validation, and SHA-256 hourly IP rate limit via `contact_rate_limits` (no raw IP storage).
- Owners view captured leads in the Cloudflare Access-protected `/manage/enquiries` inbox.
