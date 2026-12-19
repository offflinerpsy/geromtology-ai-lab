"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowRightLeft,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  FlaskConical,
  Microscope,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import Link from "@/components/site/research-link";
import { BeAnimatedNumber } from "@/components/motion/BeAnimatedNumber";
import { BeButton } from "@/components/motion/BeButton";
import { BeScrollReveal } from "@/components/motion/BeScrollReveal";
import { BeTabs, type BeTabItem } from "@/components/motion/BeTabs";
import { ThreeHubStage } from "@/components/visuals/ThreeHubStage";
import { EASE_OUT } from "@/lib/motion-tokens";

export interface OrderCardItem {
  id: "cmp" | "cbc" | "crp";
  tag: string;
  name: string;
  note: string;
  highlightAlert?: boolean;
  markers: readonly string[];
}

export interface MarkerChecklistItem {
  id: string;
  group: "cmp" | "cbc" | "crp";
  marker: string;
  order: string;
  usUnit: string;
  check: string;
}

const MARKER_TABS: BeTabItem[] = [
  { value: "all", label: "All 9 Markers" },
  { value: "cmp", label: "CMP", badge: "4" },
  { value: "cbc", label: "CBC w/ Diff", badge: "4" },
  { value: "crp", label: "hs-CRP", badge: "1" },
];

const CRP_PRESETS = [0.5, 1.2, 3.0];

function renderOrderIcon(id: OrderCardItem["id"]) {
  if (id === "cbc") return <Microscope size={20} strokeWidth={1.85} />;
  if (id === "crp") return <Flame size={20} strokeWidth={1.85} />;
  return <FlaskConical size={20} strokeWidth={1.85} />;
}

export interface BloodPanelInteractiveProps {
  breadcrumb?: ReactNode;
  orderCards: readonly OrderCardItem[];
  markerChecklist: readonly MarkerChecklistItem[];
}

export default function BloodPanelInteractive({
  breadcrumb,
  orderCards,
  markerChecklist,
}: BloodPanelInteractiveProps) {
  const [crpInput, setCrpInput] = useState("1.2");
  const [markerFilter, setMarkerFilter] = useState<"all" | "cmp" | "cbc" | "crp">("all");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const parsedMgL = Number.parseFloat(crpInput);
  const validMgL =
    Number.isFinite(parsedMgL) && parsedMgL >= 0 ? Math.min(parsedMgL, 200) : 0;
  const convertedMgDl = validMgL / 10;

  const visibleMarkers =
    markerFilter === "all"
      ? markerChecklist
      : markerChecklist.filter((item) => item.group === markerFilter);

  const toggleChecked = (id: string) => {
    setCheckedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      {/* Split Hero */}
      <section className="th-hero">
        <div className="hub-shell">
          {breadcrumb}
          <div className="th-hero-split">
            <div className="th-hero-copy">
              <span className="hub-eyebrow-pill">
                Quest &amp; Labcorp Ordering Guide · Updated Dec 2026
              </span>
              <h1 className="th-h1">
                How to order all 9 PhenoAge markers without a membership
              </h1>
              <p className="th-lead">
                Three standard US lab orders — CMP, CBC with differential, and
                hs-CRP — cover every input in the Clinical PhenoAge formula.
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
                  Open Free PhenoAge Calculator
                </BeButton>
                <BeButton href="#hs-crp-converter" variant="secondary" size="lg">
                  Jump to hs-CRP Converter
                </BeButton>
              </div>
            </div>

            <div className="th-hero-stage-card">
              <ThreeHubStage
                variant="biomarkers"
                focusGroup="baseline"
                caption="3 Standard US Lab Orders · 9 Markers"
              />
              <p className="th-stage-hint">
                Same routine blood panels ordered across US primary care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — 3 Visual Order Cards */}
      <section
        id="three-orders"
        className="th-section th-section-divider"
        aria-labelledby="three-orders-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">
                <FlaskConical size={15} strokeWidth={2} aria-hidden="true" />
                Step 1 · The 3 standard US lab orders
              </p>
              <h2 id="three-orders-heading" className="th-h2">
                Ask for these three routine panels
              </h2>
              <p className="th-section-lead">
                Whether ordered by your primary care clinician or compared
                cash-pay at Quest Diagnostics or Labcorp, these three tests
                provide every marker required by Levine et al. (2018,{" "}
                <a
                  className="th-inline-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  PMID 29676998
                </a>
                ).
              </p>
            </div>
          </BeScrollReveal>

          <div className="hub-grid-3">
            {orderCards.map((card, index) => (
              <BeScrollReveal key={card.id} delay={index * 0.05}>
                <article
                  className="bp-order-card"
                  data-alert={card.highlightAlert ? "true" : "false"}
                  style={{ height: "100%" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                    }}
                  >
                    <span
                      className="th-cat-pill"
                      data-tone={card.highlightAlert ? "amber" : "brand"}
                    >
                      {card.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{
                        color: card.highlightAlert ? "#825d24" : "#3d5668",
                      }}
                    >
                      {renderOrderIcon(card.id)}
                    </span>
                  </div>
                  <h3>{card.name}</h3>
                  <p className="bp-order-note">{card.note}</p>
                  <ul className="hub-check-list">
                    {card.markers.map((marker) => (
                      <li key={marker}>
                        {card.highlightAlert ? (
                          <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                        ) : (
                          <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
                        )}
                        <span>{marker}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </BeScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2 — Interactive hs-CRP Unit Converter */}
      <section
        id="hs-crp-converter"
        className="th-section th-section-divider"
        aria-labelledby="crp-converter-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">
                <ArrowRightLeft size={15} strokeWidth={2} aria-hidden="true" />
                Step 2 · Quick unit helper
              </p>
              <h2 id="crp-converter-heading" className="th-h2">
                Quest &amp; Labcorp hs-CRP unit converter
              </h2>
              <p className="th-section-lead">
                Most US lab PDFs report hs-CRP in <strong>mg/L</strong>, while
                the raw Levine equation expects <strong>mg/dL</strong>. Type
                your number below to convert instantly.
              </p>
            </div>
          </BeScrollReveal>

          <div className="bp-converter-card">
            <div className="bp-converter-controls">
              <label htmlFor="hscrp-mgl-input" className="bp-converter-label">
                Enter your US lab hs-CRP value (mg/L)
              </label>
              <div className="bp-converter-input-row">
                <input
                  id="hscrp-mgl-input"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={200}
                  step={0.1}
                  value={crpInput}
                  onChange={(event) => setCrpInput(event.target.value)}
                  className="bp-converter-input"
                  aria-describedby="hscrp-formula-note"
                />
                <span className="bp-converter-unit">mg/L</span>
              </div>

              <div className="bp-preset-row" role="group" aria-label="Example hs-CRP values">
                <span className="bp-preset-label">Try example:</span>
                {CRP_PRESETS.map((preset) => {
                  const isActive = Math.abs(validMgL - preset) < 0.001;
                  return (
                    <button
                      key={preset}
                      type="button"
                      className="bp-preset-btn"
                      data-active={isActive ? "true" : "false"}
                      onClick={() => setCrpInput(String(preset))}
                    >
                      {preset.toFixed(1)} mg/L
                    </button>
                  );
                })}
              </div>

              <div className="bp-crp-caution">
                <AlertCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                <span>
                  Request <strong>hs-CRP</strong> rather than standard CRP.
                  Standard CRP reports broad thresholds like &ldquo;&lt;5
                  mg/L&rdquo; or &ldquo;&lt;8 mg/L&rdquo; without the low-end
                  detail PhenoAge needs.
                </span>
              </div>
            </div>

            <div className="bp-converter-result" aria-live="polite">
              <span className="bp-result-kicker">Formula-ready value</span>
              <span className="bp-result-number">
                <BeAnimatedNumber
                  value={convertedMgDl}
                  decimals={2}
                  suffix=" mg/dL"
                />
              </span>
              <span id="hscrp-formula-note" className="bp-result-formula">
                {validMgL.toFixed(1)} mg/L ÷ 10 = {convertedMgDl.toFixed(2)}{" "}
                mg/dL
              </span>
              <p className="bp-result-note">
                Divide mg/L by 10 — or select mg/L directly in our PhenoAge
                Calculator so you never have to convert by hand.
              </p>
              <div style={{ marginTop: 4 }}>
                <BeButton
                  href="/calculators/phenoage-biological-age-calculator"
                  variant="primary"
                  size="md"
                  arrow
                >
                  Enter into PhenoAge Calculator
                </BeButton>
              </div>
            </div>
          </div>

          {/* 2-Card Draw-Prep Reminder */}
          <div className="hub-grid-2">
            <div className="bp-prep-card">
              <span className="bp-prep-icon" aria-hidden="true">
                <Clock size={20} strokeWidth={1.85} />
              </span>
              <div>
                <h3>Fast 8–12 hours beforehand</h3>
                <p>
                  Drink plain water only. Skip coffee with cream, caloric
                  drinks, and breakfast so fasting glucose reflects your true
                  baseline.
                </p>
              </div>
            </div>

            <div className="bp-prep-card">
              <span className="bp-prep-icon" aria-hidden="true">
                <ShieldAlert size={20} strokeWidth={1.85} />
              </span>
              <div>
                <h3>Skip if you have a cold</h3>
                <p>
                  Viral illnesses, fevers, dental procedures, or heavy workouts
                  in the prior 24–48 hours can temporarily raise hs-CRP and WBC.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Interactive 9-Marker Filterable Checklist */}
      <section
        id="marker-checklist"
        className="th-section th-section-divider"
        aria-labelledby="marker-checklist-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">
                <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                Step 3 · Verify your lab PDF
              </p>
              <h2 id="marker-checklist-heading" className="th-h2">
                All 9 PhenoAge markers &amp; US conventional units
              </h2>
              <p className="th-section-lead">
                Filter by lab order and tap any card as you locate it on your
                Quest, Labcorp, or MyChart report. Progress stays only in your
                browser.
              </p>
            </div>
          </BeScrollReveal>

          <div className="bp-checklist-header">
            <BeTabs
              items={MARKER_TABS}
              value={markerFilter}
              onValueChange={(val) =>
                setMarkerFilter(val as "all" | "cmp" | "cbc" | "crp")
              }
              ariaLabel="Filter the 9 PhenoAge markers by lab order"
              variant="segment"
            />

            <span className="bp-progress-pill" aria-live="polite">
              <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
              <span>
                <BeAnimatedNumber value={checkedIds.length} decimals={0} /> of 9
                checked
              </span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={markerFilter}
              role="tabpanel"
              className="hub-grid-2"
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
                  : { duration: 0.22, ease: EASE_OUT }
              }
            >
              {visibleMarkers.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="bp-marker-card"
                    data-checked={isChecked ? "true" : "false"}
                    aria-pressed={isChecked}
                    onClick={() => toggleChecked(item.id)}
                  >
                    <div className="bp-marker-top">
                      <h3 className="bp-marker-name">{item.marker}</h3>
                      <span className="bp-marker-check" aria-hidden="true">
                        <Check size={15} strokeWidth={2.5} />
                      </span>
                    </div>
                    <div className="bp-marker-pills">
                      <span
                        className="th-cat-pill"
                        data-tone={item.group === "crp" ? "amber" : "brand"}
                      >
                        {item.order}
                      </span>
                      <span className="bp-unit-pill">{item.usUnit}</span>
                    </div>
                    <p className="bp-marker-tip">{item.check}</p>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <p className="bp-cross-links">
            Want the scientific background first? Read{" "}
            <Link href="/articles/phenoage-biological-age">
              Biological age: what can PhenoAge really tell you?
            </Link>{" "}
            If you take creatine daily, see{" "}
            <Link href="/articles/creatine-after-60">Creatine after 60</Link>{" "}
            for how supplementation can mildly influence serum creatinine.
          </p>
        </div>
      </section>
    </>
  );
}
