"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Dna,
  Droplets,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import Link from "@/components/site/research-link";
import { BeAnimatedNumber } from "@/components/motion/BeAnimatedNumber";
import { BeButton } from "@/components/motion/BeButton";
import { BeScrollReveal } from "@/components/motion/BeScrollReveal";
import { BeSwitch } from "@/components/motion/BeSwitch";
import { BeTabs, type BeTabItem } from "@/components/motion/BeTabs";
import {
  ThreeHubStage,
  type BiomarkerFocusGroup,
} from "@/components/visuals/ThreeHubStage";
import { EASE_OUT } from "@/lib/motion-tokens";

export interface TestComparisonRow {
  id: string;
  categoryLabel: string;
  categoryTone: "sage" | "brand" | "stone" | "amber";
  group: Exclude<BiomarkerFocusGroup, "all">;
  featured?: boolean;
  option: string;
  type: string;
  priceHeadline: string;
  priceSublabel: string;
  priceUs: string;
  frequency: string;
  biologicalAge: string;
  bestFor: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export const US_TEST_OPTIONS: readonly TestComparisonRow[] = [
  {
    id: "routine-phenoage",
    categoryLabel: "Best First Step",
    categoryTone: "sage",
    group: "baseline",
    featured: true,
    option: "Routine PCP / Quest / Labcorp PhenoAge Panel",
    type: "Standard clinical bloodwork (CMP + CBC w/ diff + hs-CRP)",
    priceHeadline: "~$60–$120",
    priceSublabel: "cash-pay (or lower with preventive insurance)",
    priceUs: "~$60–$120 cash-pay (or lower with preventive insurance coverage)",
    frequency: "Annual physical or as ordered by clinician",
    biologicalAge:
      "Covers all 9 markers for the free Clinical PhenoAge Calculator",
    bestFor:
      "First-time baseline testing at the lowest US out-of-pocket cost",
    primaryHref: "/tests/phenoage-blood-test-panel",
    primaryLabel: "See exact 9-marker Quest/Labcorp order guide",
    secondaryHref: "/calculators/phenoage-biological-age-calculator",
    secondaryLabel: "Already have labs? Open free calculator",
  },
  {
    id: "function-health",
    categoryLabel: "Broad Preventive Panel",
    categoryTone: "brand",
    group: "membership",
    option: "Function Health",
    type: "Membership bloodwork via Quest Diagnostics (100+ markers)",
    priceHeadline: "~$365–$499",
    priceSublabel: "per year (verify state availability)",
    priceUs: "~$365–$499/year (verify current pricing and state availability)",
    frequency: "Initial two-visit baseline plus mid-year retest",
    biologicalAge:
      "Includes PhenoAge inputs plus extended metabolic, lipid, and thyroid markers",
    bestFor:
      "Adults wanting broad preventive bloodwork and digital trend tracking",
    primaryHref: "/tests/function-health-review",
    primaryLabel: "Read Function Health review",
  },
  {
    id: "insidetracker",
    categoryLabel: "Active / Sports",
    categoryTone: "brand",
    group: "membership",
    option: "InsideTracker",
    type: "Blood biomarker platform + optional DNA / InnerAge analysis",
    priceHeadline: "Varies by tier",
    priceSublabel: "verify current US pricing & lab coverage",
    priceUs: "Varies by panel tier (verify current US pricing and lab coverage)",
    frequency: "Single panel or multi-draw annual plans",
    biologicalAge: "Offers proprietary InnerAge estimate alongside blood trends",
    bestFor:
      "Active adults tracking training recovery, hs-CRP, and metabolic markers",
  },
  {
    id: "superpower",
    categoryLabel: "Lower-Cost Membership",
    categoryTone: "brand",
    group: "membership",
    option: "Superpower",
    type: "Preventive bloodwork membership with digital biomarker review",
    priceHeadline: "~$199",
    priceSublabel: "per year membership (verify included tests)",
    priceUs: "~$199/year membership (verify current fee and included tests)",
    frequency: "Annual core panel with optional add-on testing",
    biologicalAge:
      "Broad blood panel with summary portal; confirm hs-CRP & differential included",
    bestFor: "Readers comparing lower-cost annual lab memberships",
    primaryHref: "/tests/superpower-blood-test-review",
    primaryLabel: "Read Superpower review",
  },
  {
    id: "trudiagnostic",
    categoryLabel: "Epigenetic Clock",
    categoryTone: "stone",
    group: "methylation",
    option: "TruDiagnostic",
    type: "At-home DNA methylation / epigenetic aging test kit",
    priceHeadline: "~$399–$849",
    priceSublabel: "per kit depending on tier",
    priceUs: "~$399–$849 per kit depending on tier (verify current pricing)",
    frequency: "Typically once or twice per year",
    biologicalAge:
      "Reports epigenetic clocks (including pace-of-aging metrics such as DunedinPACE)",
    bestFor: "Comparing methylation pace metrics alongside routine bloodwork",
    primaryHref: "/tests/trudiagnostic-review",
    primaryLabel: "Read TruDiagnostic review",
  },
];

const FINDER_TABS: BeTabItem[] = [
  { value: "baseline", label: "Best Value (~$60–$120)", badge: "Start here" },
  { value: "membership", label: "Blood Memberships", badge: "3 options" },
  { value: "methylation", label: "DNA Methylation", badge: "1 kit" },
  { value: "all", label: "All 5 Side-by-Side" },
];

const HERO_CAPTIONS: Record<BiomarkerFocusGroup, string> = {
  baseline: "Interactive 3D · 9 Core Biomarkers",
  membership: "Interactive 3D · Broad Blood Memberships",
  methylation: "Interactive 3D · Epigenetic Clock View",
  all: "Interactive 3D · All 5 US Test Options",
};

interface TabSummaryMetrics {
  costLow: number;
  costHigh: number;
  costSuffix: string;
  costNote: string;
  costBarPct: number;
  scopeNumber: number;
  scopePrefix: string;
  scopeSuffix: string;
  scopeNote: string;
  scopeBarPct: number;
  phenoLabel: string;
  phenoNote: string;
  barTone: "sage" | "brand" | "stone";
}

const TAB_METRICS: Record<BiomarkerFocusGroup, TabSummaryMetrics> = {
  baseline: {
    costLow: 60,
    costHigh: 120,
    costSuffix: "",
    costNote: "One-time cash-pay range (often less with insurance)",
    costBarPct: 16,
    scopeNumber: 9,
    scopePrefix: "",
    scopeSuffix: " clinical markers",
    scopeNote: "CMP + CBC with differential + hs-CRP",
    scopeBarPct: 26,
    phenoLabel: "Yes — all 9 markers",
    phenoNote: "Built for our free Clinical PhenoAge Calculator",
    barTone: "sage",
  },
  membership: {
    costLow: 199,
    costHigh: 499,
    costSuffix: "/yr",
    costNote: "Typical annual membership range (varies by tier)",
    costBarPct: 58,
    scopeNumber: 100,
    scopePrefix: "",
    scopeSuffix: "+ markers",
    scopeNote: "Extended lipids, thyroid, metabolic & trends",
    scopeBarPct: 92,
    phenoLabel: "Confirm hs-CRP & diff",
    phenoNote: "Verify every PhenoAge input before ordering",
    barTone: "brand",
  },
  methylation: {
    costLow: 399,
    costHigh: 849,
    costSuffix: "",
    costNote: "Per at-home DNA methylation test kit",
    costBarPct: 96,
    scopeNumber: 1,
    scopePrefix: "",
    scopeSuffix: " epigenetic panel",
    scopeNote: "Measures chemical CpG tags across blood-cell DNA",
    scopeBarPct: 72,
    phenoLabel: "Separate clock type",
    phenoNote: "Reports DNA methylation clocks, not blood PhenoAge",
    barTone: "stone",
  },
  all: {
    costLow: 60,
    costHigh: 849,
    costSuffix: "",
    costNote: "Full US spread from routine bloodwork to DNA kits",
    costBarPct: 84,
    scopeNumber: 5,
    scopePrefix: "",
    scopeSuffix: " US options",
    scopeNote: "Compare 9-marker baseline, 3 memberships & 1 DNA kit",
    scopeBarPct: 100,
    phenoLabel: "Best match: Routine Panel",
    phenoNote: "Lowest out-of-pocket entry for PhenoAge",
    barTone: "brand",
  },
};

function OptionCard({
  row,
  wide = false,
}: {
  row: TestComparisonRow;
  wide?: boolean;
}) {
  const actions =
    row.primaryHref && row.primaryLabel ? (
      <div className="th-card-actions">
        <BeButton
          href={row.primaryHref}
          variant={row.featured ? "primary" : "secondary"}
          size="md"
          arrow
        >
          {row.primaryLabel}
        </BeButton>
        {row.secondaryHref && row.secondaryLabel ? (
          <Link className="th-inline-link" href={row.secondaryHref}>
            {row.secondaryLabel}
          </Link>
        ) : null}
      </div>
    ) : null;

  const details = (
    <>
      <div className="th-option-card-top">
        <span className="th-cat-pill" data-tone={row.categoryTone}>
          {row.featured ? <Sparkles size={13} strokeWidth={2} /> : null}
          {row.categoryLabel}
        </span>
      </div>
      <div>
        <h3 className="th-option-name">{row.option}</h3>
        <p className="th-option-type">{row.type}</p>
      </div>
      <div className="th-price-block">
        <span className="th-price-main">{row.priceHeadline}</span>
        <span className="th-price-sub">{row.priceSublabel}</span>
      </div>
      {wide ? actions : null}
    </>
  );

  const specs = (
    <ul className="th-spec-list">
      <li className="th-spec-row">
        <span className="th-spec-icon" aria-hidden="true">
          <Calendar size={15} strokeWidth={1.9} />
        </span>
        <span className="th-spec-copy">
          <strong>Frequency</strong>
          {row.frequency}
        </span>
      </li>
      <li className="th-spec-row">
        <span className="th-spec-icon" aria-hidden="true">
          <CheckCircle2 size={15} strokeWidth={1.9} />
        </span>
        <span className="th-spec-copy">
          <strong>Biological age output</strong>
          {row.biologicalAge}
        </span>
      </li>
      <li className="th-spec-row">
        <span className="th-spec-icon" aria-hidden="true">
          <UserCheck size={15} strokeWidth={1.9} />
        </span>
        <span className="th-spec-copy">
          <strong>Best fit</strong>
          {row.bestFor}
        </span>
      </li>
    </ul>
  );

  return (
    <article
      className="th-option-card"
      data-featured={row.featured ? "true" : "false"}
    >
      {wide ? (
        <div className="th-option-card-feature-layout">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {details}
          </div>
          {specs}
        </div>
      ) : (
        <>
          {details}
          {specs}
          {actions}
        </>
      )}
    </article>
  );
}

export interface TestsHubInteractiveProps {
  breadcrumb?: ReactNode;
}

export default function TestsHubInteractive({
  breadcrumb,
}: TestsHubInteractiveProps) {
  const [activeTab, setActiveTab] = useState<BiomarkerFocusGroup>("baseline");
  const [showMatrix, setShowMatrix] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const metrics = TAB_METRICS[activeTab];
  const visibleRows =
    activeTab === "all"
      ? US_TEST_OPTIONS
      : US_TEST_OPTIONS.filter((row) => row.group === activeTab);

  const routineRow = visibleRows.find((r) => r.featured);
  const otherRows = visibleRows.filter((r) => !r.featured);

  return (
    <>
      {/* Split Hero — sized to fit cleanly on 14-inch laptops */}
      <section className="th-hero">
        <div className="hub-shell">
          {breadcrumb}
          <div className="th-hero-split">
            <div className="th-hero-copy">
              <span className="hub-eyebrow-pill">
                US Lab Comparison Guide · Updated Dec 2026
              </span>
              <h1 className="th-h1">
                Which longevity test is actually worth paying for?
              </h1>
              <p className="th-lead">
                Start with 9 routine blood markers at Quest or Labcorp
                (~$60–$120) before paying $365+ for a longevity membership or
                DNA kit.
              </p>
              <div className="th-trust-strip">
                <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
                <p>
                  Medically reviewed by{" "}
                  <Link href="/medical-review-board#andrei-ilnitski">
                    Prof. Andrei Ilnitski, MD, PhD
                  </Link>
                  {" · "}
                  Reader-supported (
                  <Link href="/affiliate-disclosure">FTC disclosure</Link>)
                </p>
              </div>
              <div className="th-hero-actions">
                <BeButton
                  href="/calculators/phenoage-biological-age-calculator"
                  variant="primary"
                  size="lg"
                  arrow
                >
                  Have Lab Results? Calculate Bio Age
                </BeButton>
                <BeButton href="#test-finder" variant="secondary" size="lg">
                  Compare 5 US Options
                </BeButton>
              </div>
            </div>

            <div className="th-hero-stage-card">
              <ThreeHubStage
                variant="biomarkers"
                focusGroup={activeTab}
                caption={HERO_CAPTIONS[activeTab]}
              />
              <p className="th-stage-hint">
                Visual shifts live as you pick a test category below
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Interactive US Test Finder */}
      <section
        id="test-finder"
        className="th-section th-section-divider"
        aria-labelledby="test-finder-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">
                <FlaskConical size={15} strokeWidth={2} aria-hidden="true" />
                Step 1 · Pick your starting point
              </p>
              <h2 id="test-finder-heading" className="th-h2">
                Compare US options without the spreadsheet wall
              </h2>
              <p className="th-section-lead">
                Click a tab to compare cost, markers, and who each option fits
                best.
              </p>
            </div>
          </BeScrollReveal>

          <div className="th-tabs-bar">
            <BeTabs
              items={FINDER_TABS}
              value={activeTab}
              onValueChange={(val) => setActiveTab(val as BiomarkerFocusGroup)}
              ariaLabel="Filter US longevity lab test options"
              variant="segment"
            />
          </div>

          {/* Animated Visual Cost & Depth Bar */}
          <div className="th-metrics-strip" aria-live="polite">
            <div className="th-metric-item">
              <span className="th-metric-label">Typical US Cost</span>
              <span className="th-metric-value">
                <BeAnimatedNumber
                  value={metrics.costLow}
                  prefix="$"
                  decimals={0}
                />
                <span>–</span>
                <BeAnimatedNumber
                  value={metrics.costHigh}
                  prefix="$"
                  suffix={metrics.costSuffix}
                  decimals={0}
                />
              </span>
              <div className="th-bar-track" aria-hidden="true">
                <motion.div
                  className="th-bar-fill"
                  data-tone={metrics.barTone}
                  initial={false}
                  animate={{ scaleX: metrics.costBarPct / 100 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.45, ease: EASE_OUT }
                  }
                />
              </div>
              <span className="th-metric-note">{metrics.costNote}</span>
            </div>

            <div className="th-metric-item">
              <span className="th-metric-label">Marker Scope</span>
              <span className="th-metric-value">
                <BeAnimatedNumber
                  value={metrics.scopeNumber}
                  prefix={metrics.scopePrefix}
                  suffix={metrics.scopeSuffix}
                  decimals={0}
                />
              </span>
              <div className="th-bar-track" aria-hidden="true">
                <motion.div
                  className="th-bar-fill"
                  data-tone={metrics.barTone}
                  initial={false}
                  animate={{ scaleX: metrics.scopeBarPct / 100 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.45, ease: EASE_OUT }
                  }
                />
              </div>
              <span className="th-metric-note">{metrics.scopeNote}</span>
            </div>

            <div className="th-metric-item">
              <span className="th-metric-label">
                Works with Free PhenoAge Calculator
              </span>
              <span className="th-metric-value">
                <CheckCircle2
                  size={18}
                  strokeWidth={2}
                  style={{
                    color:
                      activeTab === "baseline"
                        ? "#3f6143"
                        : activeTab === "methylation"
                          ? "#7a6f5f"
                          : "#3d5668",
                  }}
                  aria-hidden="true"
                />
                <span>{metrics.phenoLabel}</span>
              </span>
              <span className="th-metric-note">{metrics.phenoNote}</span>
            </div>
          </div>

          {/* Filtered Option Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              className="th-cards-stack"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: EASE_OUT }
              }
            >
              {routineRow ? <OptionCard row={routineRow} wide /> : null}

              {otherRows.length === 1 ? (
                <OptionCard row={otherRows[0]} wide />
              ) : otherRows.length === 3 ? (
                <div className="hub-grid-3">
                  {otherRows.map((row) => (
                    <OptionCard key={row.id} row={row} />
                  ))}
                </div>
              ) : otherRows.length > 1 ? (
                <div className="hub-grid-2">
                  {otherRows.map((row) => (
                    <OptionCard key={row.id} row={row} />
                  ))}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <p className="th-option-footnote">
            List prices change frequently — verify current pricing, included
            biomarkers, and state eligibility directly with each provider before
            purchasing. No test forecasts personal lifespan.
          </p>

          {/* Optional Full Matrix Switch (OFF by default) */}
          <div className="th-matrix-toggle-bar">
            <BeSwitch
              checked={showMatrix}
              onCheckedChange={setShowMatrix}
              label="Show compact full comparison matrix"
              description="Optional side-by-side table of all 5 US testing options."
            />
          </div>

          <AnimatePresence initial={false}>
            {showMatrix ? (
              <motion.div
                className="th-matrix-wrap"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, height: "auto" }
                    : { opacity: 0, height: 0 }
                }
                animate={{ opacity: 1, height: "auto" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, height: 0 }
                    : { opacity: 0, height: 0 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.3, ease: EASE_OUT }
                }
              >
                <div
                  className="th-matrix-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="US longevity blood test and DNA methylation comparison table"
                >
                  <table className="th-matrix-table">
                    <thead>
                      <tr>
                        <th scope="col">Option / Category</th>
                        <th scope="col">Test type</th>
                        <th scope="col">Approx. US price</th>
                        <th scope="col">Frequency</th>
                        <th scope="col">Biological age output</th>
                        <th scope="col">Best fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {US_TEST_OPTIONS.map((row) => (
                        <tr key={row.id}>
                          <th scope="row">
                            {row.primaryHref ? (
                              <Link
                                className="th-inline-link"
                                href={row.primaryHref}
                              >
                                {row.option}
                              </Link>
                            ) : (
                              row.option
                            )}
                          </th>
                          <td>{row.type}</td>
                          <td>{row.priceUs}</td>
                          <td>{row.frequency}</td>
                          <td>{row.biologicalAge}</td>
                          <td>{row.bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </section>

      {/* Section 2 — Visual Side-by-Side: Blood Panel vs. DNA Methylation */}
      <section
        id="blood-vs-epigenetic"
        className="th-section th-section-divider"
        aria-labelledby="blood-vs-dna-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">Step 2 · Understand the two test types</p>
              <h2 id="blood-vs-dna-heading" className="th-h2">
                Routine blood panels vs. DNA methylation clocks
              </h2>
              <p className="th-section-lead">
                Commercial longevity tests fall into two groups with very
                different costs and day-to-day variability.
              </p>
            </div>
          </BeScrollReveal>

          <div className="hub-grid-2">
            <BeScrollReveal delay={0.04}>
              <article className="th-compare-card" style={{ height: "100%" }}>
                <span
                  className="th-compare-icon"
                  data-tone="sage"
                  aria-hidden="true"
                >
                  <Droplets size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>Routine blood biomarkers</h3>
                  <p className="th-compare-sub">e.g., Clinical PhenoAge</p>
                </div>
                <p className="th-compare-label">What it measures</p>
                <ul className="hub-check-list">
                  <li>
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      style={{ color: "#3f6143", marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>
                      Circulating proteins, fasting glucose, liver, and kidney
                      markers
                    </span>
                  </li>
                  <li>
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      style={{ color: "#3f6143", marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>
                      White blood cell counts and systemic inflammation (hs-CRP)
                    </span>
                  </li>
                  <li>
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      style={{ color: "#3f6143", marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>
                      Accredited lab values your US physician already uses for
                      care
                    </span>
                  </li>
                </ul>
                <div className="th-limitation-box">
                  <AlertCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    <strong>Key limitation:</strong> Acute colds, poor sleep,
                    dehydration, or heavy workouts right before a draw can
                    temporarily distort results.
                  </span>
                </div>
              </article>
            </BeScrollReveal>

            <BeScrollReveal delay={0.08}>
              <article className="th-compare-card" style={{ height: "100%" }}>
                <span className="th-compare-icon" aria-hidden="true">
                  <Dna size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>DNA methylation clocks</h3>
                  <p className="th-compare-sub">
                    e.g., DunedinPACE, DNAm PhenoAge
                  </p>
                </div>
                <p className="th-compare-label">What it measures</p>
                <ul className="hub-check-list">
                  <li>
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      style={{ color: "#3d5668", marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>
                      Chemical methylation tags at specific CpG sites across
                      blood-cell DNA
                    </span>
                  </li>
                  <li>
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      style={{ color: "#3d5668", marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>
                      Slower biological patterns and pace-of-aging estimates
                    </span>
                  </li>
                  <li>
                    <CheckCircle2
                      size={17}
                      strokeWidth={2}
                      style={{ color: "#3d5668", marginTop: 3 }}
                      aria-hidden="true"
                    />
                    <span>
                      Published population-level associations across age groups
                    </span>
                  </li>
                </ul>
                <div className="th-limitation-box">
                  <AlertCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    <strong>Key limitation:</strong> Kits cost substantially
                    more, cell-type shifts add noise, and lowering a score is
                    not proven to extend individual lifespan.
                  </span>
                </div>
              </article>
            </BeScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 3 — 3 Quick Checks Before You Buy */}
      <section
        id="how-to-choose"
        className="th-section th-section-divider"
        aria-labelledby="how-to-choose-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">Step 3 · Quick checks before you buy</p>
              <h2 id="how-to-choose-heading" className="th-h2">
                Three steps that save money and guesswork
              </h2>
            </div>
          </BeScrollReveal>

          <div className="hub-grid-3">
            <BeScrollReveal delay={0.02}>
              <article className="th-check-card" style={{ height: "100%" }}>
                <span className="th-step-num">01</span>
                <h3>Check MyChart first</h3>
                <p>
                  Log into MyChart, Quest, or Labcorp from your last annual
                  physical. You may already have 8 of the 9 Clinical PhenoAge
                  markers and only need an inexpensive add-on hs-CRP test.
                </p>
              </article>
            </BeScrollReveal>

            <BeScrollReveal delay={0.06}>
              <article className="th-check-card" style={{ height: "100%" }}>
                <span className="th-step-num">02</span>
                <h3>Demand published math</h3>
                <p>
                  Prefer scores tied to peer-reviewed formulas such as Levine et
                  al., 2018 (
                  <a
                    href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 29676998
                  </a>
                  ) rather than opaque proprietary scores with undisclosed
                  weights.
                </p>
              </article>
            </BeScrollReveal>

            <BeScrollReveal delay={0.1}>
              <article className="th-check-card" style={{ height: "100%" }}>
                <span className="th-step-num">03</span>
                <h3>Keep your primary doctor in the loop</h3>
                <p>
                  Direct-to-consumer platforms do not replace primary care.
                  Discuss persistently elevated glucose, hs-CRP, liver enzymes,
                  kidney markers, or blood count flags with a licensed US
                  physician.
                </p>
              </article>
            </BeScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
