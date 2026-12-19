"use client";

import { Activity, BookOpen, Home } from "lucide-react";
import {
  BeAccordion,
  type BeAccordionItem,
} from "@/components/motion/BeAccordion";
import { BeButton } from "@/components/motion/BeButton";

const evidenceItems: BeAccordionItem[] = [
  {
    id: "blood-markers",
    title: "Understand your blood markers",
    subtitle: "Routine CBC & CMP values from Quest or Labcorp",
    icon: <Activity size={18} strokeWidth={1.85} />,
    content: (
      <div className="home-evidence-body">
        <p>
          Most people already have the routine CBC and CMP values needed for
          clinical PhenoAge. Check which US lab units apply before paying for an
          expanded longevity panel.
        </p>
        <div className="home-evidence-actions">
          <BeButton
            href="/calculators/phenoage-biological-age-calculator"
            variant="secondary"
            arrow
          >
            Open PhenoAge Calculator
          </BeButton>
          <BeButton href="/tests/phenoage-blood-test-panel" variant="ghost">
            Quest &amp; Labcorp panel guide
          </BeButton>
        </div>
      </div>
    ),
  },
  {
    id: "aging-guides",
    title: "Evidence-backed healthy aging guides",
    subtitle: "Human randomized trials with PubMed links attached",
    icon: <BookOpen size={18} strokeWidth={1.85} />,
    content: (
      <div className="home-evidence-body">
        <p>
          Read plain-English summaries of human randomized trials on muscle,
          strength, and supplements—with sample sizes, limitations, and primary
          PubMed links attached.
        </p>
        <div className="home-evidence-actions">
          <BeButton href="/healthy-aging" variant="secondary" arrow>
            Healthy aging guides
          </BeButton>
          <BeButton href="/articles/creatine-after-60" variant="ghost">
            Creatine after 60
          </BeButton>
          <BeButton href="/articles/strength-training-after-80" variant="ghost">
            Strength training after 80
          </BeButton>
        </div>
      </div>
    ),
  },
  {
    id: "care-planning",
    title: "Proactive care planning for families",
    subtitle: "Aging in Place, CCRC options & home-safety readiness",
    icon: <Home size={18} strokeWidth={1.85} />,
    content: (
      <div className="home-evidence-body">
        <p>
          Evaluate Aging in Place modifications, Life Plan Communities (CCRC),
          and home-safety readiness during calm family conversations rather than
          urgent transitions.
        </p>
        <div className="home-evidence-actions">
          <BeButton href="/care-planning" variant="secondary" arrow>
            Explore care planning
          </BeButton>
          <BeButton href="/check-ins/aging-in-place" variant="ghost">
            Take the 2-minute check-in
          </BeButton>
        </div>
      </div>
    ),
  },
];

export default function HomeEvidenceAccordion() {
  return (
    <BeAccordion
      items={evidenceItems}
      defaultOpenId="blood-markers"
      className="home-evidence-accordion"
    />
  );
}
