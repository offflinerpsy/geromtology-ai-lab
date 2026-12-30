# Editorial Rules — gerontology.app (US Consumer Edition)

These rules govern every new page, refactored blog post, landing page, calculator explanation, and social video script on `gerontology.app`.

## 1. Audience & Silo Separation

- **Market:** 100% United States, American English, US conventional lab units default, US FTC compliance.
- **Longevity & Biomarkers silo (`longevity`, `tests`):** Adults ages 35–65 interested in biological age, routine bloodwork, lab test comparisons, exercise, nutrition, and evidence-based healthy aging.
- **Care Planning silo (`care-planning`):** Adult children (ages 45–60) and older adults (70+) planning Aging in Place, Independent Living, Life Plan Communities (CCRC), and Concierge Home Care. **Never place "nursing home" language or acute crisis framing beside longevity or biohacking content.**
- **Academic Lab silo (`academic-lab`):** `/research/*`, `/laboratory/*`, `/tools/study-planner`, `/education`, and institute project pages. Isolated from aggressive B2C monetization; link softly to consumer calculators where relevant.

## 2. Hard-Banned AI-Slop Vocabulary

Never use any of the following phrases in headlines, body copy, meta descriptions, or social scripts:

- "delve into"
- "tapestry"
- "navigate the complexities"
- "unlock your potential"
- "revolutionize"
- "game-changer"
- "embark on a journey"
- "in today's fast-paced world"
- "it is important to note"
- "holistic synergy"
- "testament to"
- "cutting-edge"
- "empower your wellness journey"
- "secret to eternal youth"

Also avoid inflated marketing adjectives, stacked filler clauses, and rhetorical questions that delay the answer.

## 3. Voice & Tone

- **Standard:** Calm, grounded, evidence-based American consumer health journalism — Examine.com or Wirecutter rigor backed by academic gerontology professors.
- **Mechanics:** Short paragraphs (2–4 sentences), active voice, concrete nouns and numbers, zero hype.
- **Scope honesty:** Distinguish human randomized controlled trials, observational cohorts, animal studies, and preliminary methods. Never convert a research finding or calculator score into a medical diagnosis or treatment recommendation.

## 4. GEO / AI Overviews Answer-First Format

Place a direct **40–60 word Answer-First summary** immediately below the H1 (or beneath the primary question H2) on every guide, comparison page, and calculator explanation. State the core answer, key nuance, and study limitation plainly so readers and search engines get the takeaway without scrolling past fluff.

## 5. Information Gain Requirement

Every consumer blog post or guide MUST include **at least two** high-signal elements that generic AI summaries lack:

1. An interactive calculator or check-in embed (e.g., PhenoAge Calculator or SARC-F / functional readiness check-in).
2. A US lab reference range and conventional-units table (with SI conversion notes where helpful).
3. Explicit study limitations (sample size, population, duration, surrogate endpoint vs. clinical outcome, species).
4. A concrete US cost, turnaround, or feature comparison table.

## 6. US Units Default

- Default all lab biomarkers to **US conventional units**:
  - Albumin: `g/dL`
  - Creatinine: `mg/dL`
  - Glucose: `mg/dL`
  - hs-CRP: `mg/L`
  - Lymphocyte %: `%`
  - MCV: `fL`
  - RDW: `%`
  - Alkaline Phosphatase: `U/L`
  - WBC: `10^3/uL`
- Offer a 1-click toggle to SI units on interactive calculators.

## 7. YMYL Attribution & Medical Safety

Every consumer health, lab test, supplement, or care-planning page must display:

- A visible **Last Updated** date matching the latest substantive editorial change.
- Named physician attribution is optional. Use `<MedicalReviewerBadge />` and `reviewedBy` only for a verified, attributable review of the exact page. Leave those fields and `lastReviewed` out without documented details. Never use a default reviewer, infer a review date, or insert an unverified notice about review status.
- A clear **Medical Disclaimer** noting that tools and articles provide educational information, not medical diagnosis or treatment.
- Source links to primary peer-reviewed papers (PMID/DOI), official guidelines, or validated instruments.

## 8. FTC Affiliate Disclosure & Commercial Integrity

- Every monetized or partner-linked page must display `<AffiliateDisclosure />` near the top of the page (FTC requirement).
- All active commercial outbound links MUST include `rel="sponsored noopener noreferrer" target="_blank"`.
- Never invent partner promo codes, fake ratings, fake Scholar/ORCID links, or unverified clinical statistics.
- When a partner in `config/partners.ts` has `status: "pending"`, do not render placeholder buttons or dead outbound links; use the email lead magnet or internal `/tests/` comparison fallback.
