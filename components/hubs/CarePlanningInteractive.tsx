"use client";

import HomeWalk, { printHomeChecklist } from "./HomeWalk";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Compass,
  HeartHandshake,
  Home,
  RotateCcw,
  Stethoscope,
  Users,
  Wallet,
} from "lucide-react";
import Link from "@/components/site/research-link";
import { BeButton } from "@/components/motion/BeButton";
import { BeSwitch } from "@/components/motion/BeSwitch";
import { BeTabs, type BeTabItem } from "@/components/motion/BeTabs";
import { ThreeHubStage } from "@/components/visuals/ThreeHubStage";
import { EASE_OUT, SPRING_GENTLE } from "@/lib/motion-tokens";

export interface CareFormatItem {
  id: string;
  tabLabel: string;
  format: string;
  subtitle: string;
  independence: string;
  costStructure: string;
  medicare: string;
  bestFit: string;
}

export interface ReadinessChecklistItem {
  title: string;
  detail: string;
}

export interface CarePlanningInteractiveProps {
  careFormats: readonly CareFormatItem[];
  readinessChecklist: readonly ReadinessChecklistItem[];
  lastUpdated: string;
}

export default function CarePlanningInteractive({
  careFormats,
  readinessChecklist,
  lastUpdated,
}: CarePlanningInteractiveProps) {
  const [activeFormatId, setActiveFormatId] = useState<string>(
    careFormats[0]?.id ?? "aging-in-place",
  );
  const [showAllSideBySide, setShowAllSideBySide] = useState(false);
  const [checkedTitles, setCheckedTitles] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const tabItems: BeTabItem[] = useMemo(
    () =>
      careFormats.map((item) => ({
        value: item.id,
        label: item.tabLabel,
      })),
    [careFormats],
  );

  const selectedFormat = useMemo(
    () =>
      careFormats.find((item) => item.id === activeFormatId) ?? careFormats[0],
    [activeFormatId, careFormats],
  );

  const toggleChecklistItem = (title: string) => {
    setCheckedTitles((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    );
  };

  const reviewedCount = checkedTitles.length;
  const totalCount = readinessChecklist.length;
  const progressRatio = totalCount > 0 ? reviewedCount / totalCount : 0;

  return (
    <>
      <section className="cp-hero">
        <div className="hub-shell cp-shell">
          <nav className="cp-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Care Planning</span>
          </nav>

          <div className="hub-hero-split cp-hero-grid">
            <div className="cp-hero-copy">
              <span className="hub-eyebrow-pill">
                <Compass size={14} strokeWidth={1.9} aria-hidden="true" />
                Family care planning
              </span>
              <h1>Aging in place checklist, room by room</h1>
              <p className="cp-hero-lead">
                Start where you spend the most time. Can you reach the lamp from bed? Is the hallway clear all the way to the bathroom? Walk through six areas together, mark what needs fixing and choose one job to do first. Print the list to take along.
              </p>

              <div className="cp-meta-strip" aria-label="Update and disclosure information">
                <span>Updated {lastUpdated}</span>
                <span className="cp-meta-dot" aria-hidden="true">·</span>
                <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
              </div>

              <div className="cp-hero-actions">
                <BeButton
                  href="#home-walk"
                  variant="primary"
                  size="lg"
                  arrow
                >
                  Walk through the rooms
                </BeButton>
                <BeButton
                  href="#format-comparison"
                  variant="secondary"
                  size="lg"
                >
                  Compare five care options
                </BeButton>
              </div>
              <div className="walk-shortcuts">
                <button type="button" onClick={printHomeChecklist}>Print or save as PDF</button>
                <a href="#readiness-checklist">Five family questions</a>
              </div>
            </div>

            <div className="cp-hero-visual">
              <ThreeHubStage
                variant="compass"
                caption="Interactive 3D · Proactive Care Planning"
              />
            </div>
          </div>
        </div>
      </section>

      <HomeWalk />
      <section
        id="readiness-checklist"
        className="hub-section cp-checklist-section"
        aria-labelledby="readiness-checklist-heading"
      >
        <div className="hub-shell cp-shell">
          <div className="cp-checklist-head">
            <div>
              <h2 id="readiness-checklist-heading">
                Five questions for the family
              </h2>
              <p>
                These check marks track your conversation separately from the printed home checklist. They clear on reload.
              </p>
            </div>
            <div className="cp-progress-card" aria-live="polite">
              <div className="cp-progress-top">
                <span className="cp-progress-label">
                  <strong>{reviewedCount}</strong> of {totalCount} topics reviewed
                </span>
                {reviewedCount > 0 && (
                  <button
                    type="button"
                    className="cp-reset-btn"
                    onClick={() => setCheckedTitles([])}
                  >
                    <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
              <div
                className="cp-progress-track"
                role="progressbar"
                aria-valuenow={reviewedCount}
                aria-valuemin={0}
                aria-valuemax={totalCount}
                aria-label="Family readiness topics reviewed"
              >
                <motion.div
                  className="cp-progress-fill"
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.35, ease: EASE_OUT }
                  }
                />
              </div>
            </div>
          </div>

          <ul className="cp-checklist">
            {readinessChecklist.map((item, idx) => {
              const isChecked = checkedTitles.includes(item.title);
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    aria-pressed={isChecked}
                    data-checked={isChecked ? "true" : "false"}
                    className="cp-check-item"
                    onClick={() => toggleChecklistItem(item.title)}
                  >
                    <span className="cp-check-circle" aria-hidden="true">
                      <AnimatePresence initial={false}>
                        {isChecked ? (
                          <motion.span
                            key="check"
                            initial={
                              prefersReducedMotion
                                ? { scale: 1, opacity: 1 }
                                : { scale: 0.5, opacity: 0 }
                            }
                            animate={{ scale: 1, opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { scale: 0.6, opacity: 0 }
                            }
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : SPRING_GENTLE
                            }
                            className="cp-check-icon"
                          >
                            <Check size={16} strokeWidth={2.6} />
                          </motion.span>
                        ) : (
                          <span className="cp-check-num">{idx + 1}</span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span className="cp-check-copy">
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="family-next">
            <p>For a closer look at daily routines, the <Link href="/check-ins/aging-in-place">private home check-in</Link> asks eight questions about getting around, medications and support.</p>
          </div>
        </div>
      </section>

      <section
        id="format-comparison"
        className="hub-section cp-section"
        aria-labelledby="format-comparison-heading"
      >
        <div className="hub-shell cp-shell">
          <div className="cp-section-header">
            <h2 id="format-comparison-heading">
              Explore 5 US care and living formats
            </h2>
            <p>
              Actual pricing varies sharply by state, metro area, contract type, and weekly care hours. Always confirm current fee schedules directly with local providers.
            </p>
          </div>

          <div className="cp-explorer-controls">
            {!showAllSideBySide ? (
              <BeTabs
                items={tabItems}
                value={activeFormatId}
                onValueChange={setActiveFormatId}
                ariaLabel="Select a US senior care or living format"
                variant="segment"
                className="cp-tabs"
              />
            ) : (
              <span className="cp-compare-hint">
                Showing all 5 US care formats for side-by-side review
              </span>
            )}

            <BeSwitch
              checked={showAllSideBySide}
              onCheckedChange={setShowAllSideBySide}
              label="Show all 5 formats side-by-side"
              className="cp-switch"
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {!showAllSideBySide && selectedFormat ? (
              <motion.div
                key={selectedFormat.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, transition: { duration: 0.16 } }
                }
                transition={
                  prefersReducedMotion ? { duration: 0 } : SPRING_GENTLE
                }
                className="cp-spotlight-card"
                role="tabpanel"
                aria-label={selectedFormat.format}
              >
                <div className="cp-spotlight-head">
                  <div>
                    <span className="hub-badge">{selectedFormat.tabLabel}</span>
                    <h3>{selectedFormat.format}</h3>
                    <p>{selectedFormat.subtitle}</p>
                  </div>
                </div>

                <div className="cp-spotlight-grid">
                  <div className="cp-detail-tile">
                    <span className="cp-tile-icon" aria-hidden="true">
                      <Home size={19} strokeWidth={1.85} />
                    </span>
                    <div>
                      <h4>Independence Level</h4>
                      <p>{selectedFormat.independence}</p>
                    </div>
                  </div>

                  <div className="cp-detail-tile">
                    <span className="cp-tile-icon" aria-hidden="true">
                      <Wallet size={19} strokeWidth={1.85} />
                    </span>
                    <div>
                      <h4>Typical US Cost Model</h4>
                      <p>{selectedFormat.costStructure}</p>
                    </div>
                  </div>

                  <div className="cp-detail-tile">
                    <span className="cp-tile-icon" aria-hidden="true">
                      <Stethoscope size={19} strokeWidth={1.85} />
                    </span>
                    <div>
                      <h4>What Medicare Covers</h4>
                      <p>{selectedFormat.medicare}</p>
                    </div>
                  </div>

                  <div className="cp-detail-tile">
                    <span className="cp-tile-icon" aria-hidden="true">
                      <Users size={19} strokeWidth={1.85} />
                    </span>
                    <div>
                      <h4>Best-Fit Scenario</h4>
                      <p>{selectedFormat.bestFit}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="all-formats"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, transition: { duration: 0.16 } }
                }
                transition={
                  prefersReducedMotion ? { duration: 0 } : SPRING_GENTLE
                }
                className="cp-all-grid"
              >
                {careFormats.map((item) => (
                  <article key={item.id} className="cp-compare-card">
                    <div className="cp-compare-head">
                      <span className="hub-badge">{item.tabLabel}</span>
                      <h3>{item.format}</h3>
                    </div>
                    <dl className="cp-compare-list">
                      <div>
                        <dt>
                          <Home size={14} strokeWidth={1.9} aria-hidden="true" />
                          Independence Level
                        </dt>
                        <dd>{item.independence}</dd>
                      </div>
                      <div>
                        <dt>
                          <Wallet size={14} strokeWidth={1.9} aria-hidden="true" />
                          Typical US Cost Model
                        </dt>
                        <dd>{item.costStructure}</dd>
                      </div>
                      <div>
                        <dt>
                          <Stethoscope
                            size={14}
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                          What Medicare Covers
                        </dt>
                        <dd>{item.medicare}</dd>
                      </div>
                      <div>
                        <dt>
                          <Users size={14} strokeWidth={1.9} aria-hidden="true" />
                          Best-Fit Scenario
                        </dt>
                        <dd>{item.bestFit}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section
        id="medicare-notes"
        className="hub-section cp-section cp-medicare-section"
        aria-labelledby="medicare-notes-heading"
      >
        <div className="hub-shell cp-shell">
          <div className="cp-callout-card">
            <span className="cp-callout-icon" aria-hidden="true">
              <HeartHandshake size={22} strokeWidth={1.8} />
            </span>
            <div className="cp-callout-body">
              <h2 id="medicare-notes-heading">
                Important note on Medicare, legal planning, and strength
              </h2>
              <p>
                This guide provides educational planning information for US families, not legal, financial, or medical advice. Review CCRC residency agreements with a qualified US elder-law attorney, confirm Medicare Advantage or long-term care policy details with your insurer, and discuss balance or memory changes with a geriatrician or primary care clinician.
              </p>
              <p className="cp-callout-link-row">
                Related family reading:{" "}
                <Link
                  className="cp-inline-link"
                  href="/articles/strength-training-after-80"
                >
                  Strength training after 80: is it too late to get stronger?
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
