"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "@/components/site/research-link";
import { BeButton } from "@/components/motion/BeButton";
import { BeTabs, type BeTabItem } from "@/components/motion/BeTabs";
import { ThreeHubStage } from "@/components/visuals/ThreeHubStage";
import { EASE_OUT, SPRING_GENTLE } from "@/lib/motion-tokens";

export type HealthyAgingCategory =
  | "all"
  | "biomarkers-fitness"
  | "muscle-strength"
  | "supplements-brain-literacy";

export interface HealthyAgingGuide {
  href: string;
  category: Exclude<HealthyAgingCategory, "all">;
  categoryLabel: string;
  meta: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface HealthyAgingCategoryMeta {
  id: HealthyAgingCategory;
  label: string;
  description: string;
}

export interface HealthyAgingInteractiveProps {
  guides: readonly HealthyAgingGuide[];
  categories: readonly HealthyAgingCategoryMeta[];
  reviewerId: string;
  reviewerName: string;
  lastUpdated: string;
}

export default function HealthyAgingInteractive({
  guides,
  categories,
  reviewerId,
  reviewerName,
  lastUpdated,
}: HealthyAgingInteractiveProps) {
  const [activeCategory, setActiveCategory] = useState<HealthyAgingCategory>("all");
  const prefersReducedMotion = useReducedMotion();

  const tabItems: BeTabItem[] = useMemo(() => {
    return categories.map((category) => {
      const count =
        category.id === "all"
          ? guides.length
          : guides.filter((guide) => guide.category === category.id).length;
      return {
        value: category.id,
        label: category.label,
        badge: String(count),
      };
    });
  }, [categories, guides]);

  const activeCategoryMeta = useMemo(
    () => categories.find((cat) => cat.id === activeCategory) ?? categories[0],
    [categories, activeCategory],
  );

  const visibleGuides = useMemo(() => {
    if (activeCategory === "all") return guides;
    return guides.filter((guide) => guide.category === activeCategory);
  }, [activeCategory, guides]);

  return (
    <>
      <section className="ha-hero">
        <div className="hub-shell ha-shell">
          <nav className="ha-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Healthy Aging</span>
          </nav>

          <div className="hub-hero-split ha-hero-grid">
            <div className="ha-hero-copy">
              <span className="hub-eyebrow-pill">
                <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" />
                Evidence Library · {guides.length} Reviews
              </span>
              <h1>Evidence-backed guides for healthy aging</h1>
              <p className="ha-hero-lead">
                Plain-English reviews of human studies on biological age, strength, supplements, and brain health — focused on years lived with mobility and clarity, not hype.
              </p>

              <div className="ha-reviewer-strip" aria-label="Medical review attribution">
                <ShieldCheck size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>
                  Reviewed by{" "}
                  <Link href={`/medical-review-board#${reviewerId}`}>
                    {reviewerName}
                  </Link>
                </span>
                <span className="ha-meta-dot" aria-hidden="true">·</span>
                <span>Updated {lastUpdated}</span>
                <span className="ha-meta-dot" aria-hidden="true">·</span>
                <Link href="/medical-disclaimer">Educational only</Link>
              </div>

              <div className="ha-hero-actions">
                <BeButton
                  href="/calculators/phenoage-biological-age-calculator"
                  variant="primary"
                  size="lg"
                  arrow
                >
                  Check Your Bio Age (Free)
                </BeButton>
                <BeButton href="/tests" variant="secondary" size="lg">
                  Compare US Lab Tests
                </BeButton>
              </div>
            </div>

            <div className="ha-hero-visual">
              <ThreeHubStage
                variant="helix"
                caption="Interactive 3D · Human Evidence Library"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="hub-section ha-library-section"
        aria-labelledby="guide-library-heading"
      >
        <div className="hub-shell ha-shell">
          <div className="ha-library-header">
            <div>
              <h2 id="guide-library-heading">Browse by topic</h2>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={activeCategoryMeta?.id}
                  className="ha-library-intro"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: EASE_OUT }
                  }
                >
                  {activeCategoryMeta?.description}
                </motion.p>
              </AnimatePresence>
            </div>
            <BeTabs
              items={tabItems}
              value={activeCategory}
              onValueChange={(next) =>
                setActiveCategory(next as HealthyAgingCategory)
              }
              ariaLabel="Filter healthy aging guides by topic"
              variant="pill"
              className="ha-tabs"
            />
          </div>

          <motion.div
            layout={!prefersReducedMotion}
            className="ha-guide-grid"
            aria-live="polite"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleGuides.map((guide) => (
                <motion.div
                  key={guide.href}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97, transition: { duration: 0.16 } }
                  }
                  transition={
                    prefersReducedMotion ? { duration: 0 } : SPRING_GENTLE
                  }
                  className="ha-guide-item"
                >
                  <Link href={guide.href} className="ha-guide-card">
                    <div className="ha-guide-media">
                      <img
                        src={guide.image}
                        alt={guide.imageAlt}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="ha-guide-body">
                      <div className="ha-guide-meta-row">
                        <span className="ha-guide-pill">{guide.categoryLabel}</span>
                        <span className="ha-guide-source">{guide.meta}</span>
                      </div>
                      <h3>{guide.title}</h3>
                      <p>{guide.summary}</p>
                      <span className="ha-guide-footer">
                        <span>Read evidence review</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={1.9}
                          className="ha-guide-arrow"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
