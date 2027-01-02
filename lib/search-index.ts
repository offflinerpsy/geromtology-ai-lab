import discovery from "../content/discovery.json" with { type: "json" };
import { calculators } from "./calculators.ts";
import { healthCheckIns } from "./health-checkins.ts";

export type SearchGroup =
  | "Calculators"
  | "Interactive"
  | "Health Check-Ins"
  | "Hubs & Trust"
  | "Guides & Comparisons";

export interface SearchItem {
  href: string;
  title: string;
  summary: string;
  group: SearchGroup;
  keywords?: string;
}

const HUB_ITEMS: SearchItem[] = [
  {
    href: "/healthy-aging",
    title: "Healthy Aging Hub",
    summary: "Evidence-backed guides on biological age, strength, supplements, and brain health.",
    group: "Hubs & Trust",
    keywords: "longevity guides articles hub",
  },
  {
    href: "/tests",
    title: "Compare US Lab Tests",
    summary: "Compare Quest and Labcorp blood panels, Function Health, Superpower, and TruDiagnostic.",
    group: "Hubs & Trust",
    keywords: "blood test panel quest labcorp comparison",
  },
  {
    href: "/care-planning",
    title: "Care Planning & Aging in Place Hub",
    summary: "Room-by-room checklist, Aging in Place vs. CCRC, and home safety planning.",
    group: "Hubs & Trust",
    keywords: "senior living ccrc home safety checklist",
  },
  {
    href: "/tools",
    title: "All Tools & Check-Ins",
    summary: "Browse free calculators, private wellbeing check-ins, and research tools.",
    group: "Hubs & Trust",
    keywords: "directory tools calculators",
  },
  {
    href: "/medical-review-board",
    title: "Medical Review Board",
    summary: "Academic gerontology professors who review ProAge Atlas methods and guides.",
    group: "Hubs & Trust",
    keywords: "reviewers doctors professors trust",
  },
  {
    href: "/editorial-policy",
    title: "Editorial Policy & Sources",
    summary: "Evidence standards, US units, and medical safety policies.",
    group: "Hubs & Trust",
    keywords: "ymyl policy methodology citations",
  },
];

const INTERACTIVE_ITEMS: SearchItem[] = [
  {
    href: "/atlas",
    title: "3D Human Longevity Atlas",
    summary: "Interactive 3D organ explorer linking 6 aging systems to calculators and PubMed guides.",
    group: "Interactive",
    keywords: "3d body anatomy heart brain kidneys liver muscle skin atlas",
  },
  {
    href: "/laboratory/ask",
    title: "Evidence Copilot (Ask AI)",
    summary: "Search up to six PubMed-indexed abstracts or curated notes with attached citations.",
    group: "Interactive",
    keywords: "ai copilot pubmed search research ask question",
  },
  {
    href: "/tools/study-planner",
    title: "Study Planner",
    summary: "Explore effect size, statistical power, and sample size requirements for aging research.",
    group: "Interactive",
    keywords: "power sample size statistics research planner",
  },
];

const CALCULATOR_ITEMS: SearchItem[] = [
  {
    href: "/calculators/phenoage-biological-age-calculator",
    title: "PhenoAge Biological Age Calculator",
    summary: "Calculate Levine et al. (2018) clinical PhenoAge from 9 routine US blood biomarkers.",
    group: "Calculators",
    keywords: "biological age levine 9 markers blood test quest labcorp us si",
  },
  ...Object.values(calculators).map((calc): SearchItem => ({
    href: calc.path,
    title: calc.name,
    summary: calc.summary,
    group: "Calculators",
    keywords: calc.aiQuestion,
  })),
  {
    href: "/tools/phenoage",
    title: "PhenoAge Explorer (Research View)",
    summary: "Compact research workspace for the clinical PhenoAge model with calculation trace.",
    group: "Calculators",
    keywords: "phenoage explorer research gompertz",
  },
];

const CHECKIN_ITEMS: SearchItem[] = [
  {
    href: "/check-ins/aging-in-place",
    title: "Aging in Place Readiness Check-In",
    summary: "2-minute private reflection covering eight home safety and independence factors.",
    group: "Health Check-Ins",
    keywords: "home safety senior care independent living checklist",
  },
  {
    href: "/tools/check-ins",
    title: "Health Check-Ins Directory",
    summary: "All 11 private browser-only wellbeing, strength, and health-change check-ins.",
    group: "Health Check-Ins",
    keywords: "gad-7 phq-9 sarc-f questionnaires check-ins",
  },
  ...healthCheckIns.map((check): SearchItem => ({
    href: `/tools/check-ins/${check.slug}`,
    title: `${check.title} Check-In`,
    summary: check.description,
    group: "Health Check-Ins",
    keywords: `${check.method} ${check.group}`,
  })),
];

function discoveryItems(): SearchItem[] {
  return discovery
    .filter((entry) => entry.path.startsWith("/articles/") || entry.path.startsWith("/tests/"))
    .map((entry): SearchItem => ({
      href: entry.path,
      title: entry.name,
      summary: entry.summary,
      group: "Guides & Comparisons",
      keywords: entry.path.replace(/^\/(articles|tests)\//, "").replace(/-/g, " "),
    }));
}

export function mergeSearchItems(...lists: readonly SearchItem[][]): SearchItem[] {
  const seen = new Set<string>();
  const out: SearchItem[] = [];
  for (const list of lists) {
    for (const item of list) {
      if (seen.has(item.href)) continue;
      seen.add(item.href);
      out.push(item);
    }
  }
  return out;
}

export const STATIC_SEARCH_ITEMS: readonly SearchItem[] = mergeSearchItems(
  CALCULATOR_ITEMS,
  INTERACTIVE_ITEMS,
  CHECKIN_ITEMS,
  HUB_ITEMS,
  discoveryItems(),
);

export const SEARCH_GROUPS: readonly SearchGroup[] = [
  "Calculators",
  "Interactive",
  "Health Check-Ins",
  "Hubs & Trust",
  "Guides & Comparisons",
];
