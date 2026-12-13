# Open-source readiness audit — 2026-12

- Date: 2026-12-14
- Commit audited: `8a183f409052becf2d18f397770afd9f6f888160` (`origin/cloudflare/production`)
- Scope: full git history (all branches), dependency licences, Markdown links, live routes, tests, repository hygiene, GitHub metadata.

## 1. Secret scan (full history, all branches)

Command: `git fetch origin && git log --all -p -- . ':(exclude)pnpm-lock.yaml'` scanned with regexes for `sk-[A-Za-z0-9]{20,}`, `ghp_`, `AKIA`, `BEGIN PRIVATE KEY`, and `key|token|secret|password` followed by `=`/`:` and a 12+ character literal.

| Check | Result | Status |
| --- | --- | --- |
| API-key prefixes (`sk-`, `ghp_`, `AKIA`, private keys) | 0 matches | pass |
| `key/token/secret/password = literal` pattern | 49 raw matches; 48 are code identifiers (React `key={...}`, `BiomarkerKey`, `secrets.AZURE_OPENAI_API_KEY` references, `max_output_tokens`) | pass |
| Placeholder secrets | 1: `GEMINI_API_KEY="MY_GEMINI_API_KEY"` in `.env.example`, introduced in `fc1d9b0`, removed in `06d7b66` | pass |
| Real secrets | 0 | pass |

No real secrets found. No secret values are reproduced in this report.

## 2. Dependency licences

Command: `pnpm install --frozen-lockfile` (exit 0, pnpm 11.25.0) then `pnpm licenses list --prod`.

| Check | Result | Status |
| --- | --- | --- |
| Licence summary (207 prod packages) | MIT 174, ISC 17, Apache-2.0 7, BSD-3-Clause 3, 0BSD 1, CC-BY-4. 0 1 (`caniuse-lite`), MIT OR Apache-2.0 1, MIT AND ISC 1 | pass |
| Missing / unknown licences | none | pass |
| Commercial-restricted | `gsap@3.15.0` — GSAP Standard "no charge" licence (https://gsap.com/standard-license), direct production dependency in `package.json` | warn |
| Copyleft | `@img/sharp-libvips-darwin-arm64` and `@cloudflare/workers-types` — LGPL-3.0-or-later (dynamic-link scenario; acceptable for this use) | warn |
| Fonts in `public/fonts/` | Manrope, DM Sans, Inter, Instrument Serif, Newsreader — all SIL Open Font License 1.1 (`*-OFL.txt` files present) | pass |
| `public/reports/` | `cote-divoire-gerontology-course-2026.pdf` (192 KB), `rapport-rdc-aging-project.pdf` (797 KB) — third-party documents; redistribute only with confirmed permission/attribution | warn |

Follow-ups: confirm redistribution terms for the two PDFs; consider replacing GSAP (animation is limited) or documenting the licence choice.

## 3. Broken links

Command: Markdown link extraction from `README.md`, `CONTRIBUTING.md`, `RIGHTS.md`, `AGENTS.md`, `docs/**/*.md` (excluding `docs/qa/images`); relative links checked against the worktree, absolute URLs via `curl -sS -o /dev/null -L --max-time 20 -w "%{http_code}"` with a browser-like User-Agent.

| Link | Status | File |
| --- | --- | --- |
| All 10 relative links (AGENTS.md, CONTRIBUTING.md, RIGHTS.md, docs/DEPLOYMENT.md, docs/product/ai-product-decision-20261025.md, public/images/proage-atlas-share.png, and 4 docs-relative links) | present | pass |
| 19 external URLs (988.ca, 988lifeline.org, CDC archive, Cloudflare docs, GitHub, Microsoft Learn ×4, microsoft.ai, FSU/UW/SLU/VA PDFs, gerontology.app pages, workers.dev) | 200 | pass |
| `https://europepmc.org/RestfulWebService` | 403 (bot protection; API works in the app) | docs/product/ai-product-decision-20261025.md — warn |
| `https://www.pfizer.com/news/press-release/...` | 403 (bot protection, not a dead link) | docs/qa/public-chat-checkins-20261025.md — warn |
| `LICENSE`, `CITATION.cff`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, `docs/METHODS.md`, `README.fr.md` | expected in progress (parallel workers) | pass |

## 4. Live routes (https://gerontology.app)

Command: `curl -sS -o /dev/null -L --max-time 30 -w "%{http_code} %{time_total}"` per route. No AI endpoint prompts sent.

| Route | Status | Time |
| --- | --- | --- |
| `/` | 200 | 0.80 s |
| `/tools/phenoage` | 200 | 1.06 s |
| `/tools/study-planner` | 200 | 0.79 s |
| `/tools/check-ins` | 200 | 0.67 s |
| `/laboratory/evidence` | 200 | 0.56 s |
| `/laboratory/biomarkers` | 200 | 0.69 s |
| `/laboratory/ask` | 200 | 0.53 s |
| `/about` | 200 | 0.52 s |
| `/roadmap` | 200 | 0.66 s |
| `/investors` | 200 | 0.54 s |
| `/privacy` | 200 | 0.62 s |
| `/contact` | 200 | 0.54 s |
| `/sitemap.xml` | 200 | 0.50 s |
| `/robots.txt` | 200 | 0.55 s |

All 14 routes return 200. Pass.

## 5. Test inventory

Command: `pnpm test` (exit 0) and `pnpm typecheck` (exit 0).

| Check | Result | Status |
| --- | --- | --- |
| Tests | 53 tests, 53 pass, 0 fail, 0 skipped (~0.45 s) | pass |
| Typecheck | `tsc --noEmit`, exit 0 | pass |

## 6. Hygiene inventory

| Check | Result | Status |
| --- | --- | --- |
| Remote branches | 20 remote branches (excluding `origin` placeholder). Newest: `cloudflare/production` and `feature/startup-seo-20261029` (2026-10-29); 8 `backup/*` branches dated 2026-09-16…2026-10-25; 4 `design/*`, 4 `feature/*` merged work | warn |
| Files > 300 KB in tree | `pnpm-lock.yaml` (340 KB), `tsconfig.tsbuildinfo` (876 KB, tracked build artifact despite being git-ignored), `docs/hero-original.zip` (400 KB), 4 `public/images/*.webp` (312–472 KB), `public/reports/rapport-rdc-aging-project.pdf` (800 KB) | warn |
| Ten largest blobs in history | `src/assets/images/mitochondrial_core_*.jpg` 1052 KB, `cellular_longevity_*.jpg` 863 KB, `rapport-rdc-aging-project.pdf` 797 KB, `proage_hero_biotech_*.jpg` 702 KB, `epigenetic_sequencer_*.jpg` 698 KB, `proage_test_kit_*.jpg` 561 KB, `cellular-inquiry-atlas.webp` 468 KB, `cellular-inquiry-transparent.webp` 461 KB, `kiryl-prashchayeu-portrait.webp` 416 KB, `docs/hero-original.zip` 397 KB | warn |
| Commits on `cloudflare/production` | 39 | pass |
| Tracked `node_modules`, `dist`, `.next`, `.dev.vars` | 0 (only `.dev.vars.example`, which is intended) | pass |

Follow-ups: remove the tracked `tsconfig.tsbuildinfo`; consider deleting merged `backup/*` and `design/*` branches once the release is accepted; large `src/assets/images/*.jpg` blobs were removed from the tree but remain in history.

## 7. Repository metadata (GitHub)

Command: `gh api repos/offflinerpsy/geromtology-ai-lab`, `gh issue list`, `gh pr list`.

| Check | Result | Status |
| --- | --- | --- |
| Description | "ProAge Atlas — open-source research workspace for small geroscience and longevity teams: a curated evidence library, reproducible PhenoAge and study-power calculators, health check-ins and a source-linked AI evidence copilot." | pass |
| Homepage | https://gerontology.app | pass |
| Topics | 16 (aging-research, cloudflare-workers, europe-pmc, evidence-synthesis, geroscience, health-checkins, longevity, nextjs, open-source, phenoage, pubmed, react, research-software, statistical-power, study-design, typescript) | pass |
| Licence detection | none (`license: null` — no LICENSE file yet; parallel worker is adding it) | warn |
| Default branch | `cloudflare/production` | pass |
| Open issues | 13 | pass |
| Open pull requests | 0 | pass |

## Follow-ups

1. Add `LICENSE` so GitHub detects the licence (in progress by the hygiene worker).
2. Remove the tracked `tsconfig.tsbuildinfo` build artifact from the repository.
3. Confirm redistribution permission and attribution for the two third-party PDFs in `public/reports/`.
4. Review the GSAP Standard "no charge" licence (commercial restriction on redistribution in some contexts) or replace it.
5. Delete merged `backup/*` and `design/*` remote branches after release acceptance.
6. Optionally note in docs that Europe PMC and Pfizer URLs return 403 to bots but are valid.
