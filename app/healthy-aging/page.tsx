import GuideShelf from '@/components/hubs/GuideShelf';
import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import HealthyAgingInteractive, {
  type HealthyAgingCategoryMeta,
  type HealthyAgingGuide,
} from '@/components/hubs/HealthyAgingInteractive';
import { getActivePartnersBySlot } from '@/config/partners';
import { getReviewer } from '@/config/reviewers';
import { breadcrumbListSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const path = '/healthy-aging';
const title = 'Healthy Aging & Longevity Guides — Evidence-Backed US Hub';
const description =
  'Browse all ProAge Atlas evidence reviews on biological vs. chronological age, hs-CRP, VO2 max, creatine, strength training after 80, NMN, rapamycin, brain aging, and verifying AI longevity advice.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'evidence based healthy aging',
    'longevity guides US',
    'healthspan vs lifespan',
    'biological age guides',
    'healthy aging research reviews',
  ],
});

const categories: readonly HealthyAgingCategoryMeta[] = [
  {
    id: 'all',
    label: 'All Guides',
    description:
      'Every ProAge Atlas review cites primary PubMed-indexed studies, separates human randomized trials from mouse models, and notes practical limits.',
  },
  {
    id: 'biomarkers-fitness',
    label: 'Biomarkers & Fitness',
    description:
      'Understand what routine US blood panels and wearable fitness scores actually measure, including calibration limits and error margins.',
  },
  {
    id: 'muscle-strength',
    label: 'Muscle & Strength',
    description:
      'Human randomized trials on preserving strength, muscle function, and physical independence across midlife and older adulthood.',
  },
  {
    id: 'supplements-brain-literacy',
    label: 'Supplements & Brain',
    description:
      'Separate lab-marker shifts from real clinical outcomes, distinguish mouse research from human therapy, and verify chatbot health claims.',
  },
];

const guides: readonly HealthyAgingGuide[] = [
  {
    href: '/articles/phenoage-biological-age',
    category: 'biomarkers-fitness',
    categoryLabel: 'Biomarkers',
    meta: 'PMID 29676998',
    title: 'Biological age: what can PhenoAge really tell you?',
    summary:
      'How the Levine et al. (2018) Clinical PhenoAge equation combines chronological age with 9 routine blood markers, and what it cannot prove.',
    image: '/images/phenoage-biomarkers.webp',
    imageAlt: 'Illustration of the nine routine clinical blood biomarkers used in the PhenoAge model',
  },
  {
    href: '/articles/hs-crp-blood-test-normal-range',
    category: 'biomarkers-fitness',
    categoryLabel: 'Biomarkers',
    meta: 'PMID 12551878',
    title: 'hs-CRP blood test normal range: Quest/Labcorp units & PhenoAge',
    summary:
      'AHA/CDC risk bands for high-sensitivity CRP, converting Quest or Labcorp mg/L values to mg/dL for PhenoAge, and common causes of temporary spikes.',
    image: '/images/phenoage-signals.webp',
    imageAlt: 'Illustration of systemic inflammation and blood biomarker signals used in PhenoAge',
  },
  {
    href: '/articles/high-alkaline-phosphatase-blood-test',
    category: 'biomarkers-fitness',
    categoryLabel: 'Biomarkers',
    meta: 'PMID 29676998',
    title: 'High alkaline phosphatase (ALP): normal range & causes',
    summary:
      'US adult ALP reference ranges (~44 to 147 U/L), how clinicians use GGT to separate liver vs. bone sources, and ALP weight in Clinical PhenoAge.',
    image: '/images/phenoage-biomarkers.webp',
    imageAlt: 'Illustration of routine clinical blood biomarkers including alkaline phosphatase in PhenoAge',
  },
  {
    href: '/articles/high-rdw-blood-test-meaning',
    category: 'biomarkers-fitness',
    categoryLabel: 'Biomarkers',
    meta: 'PMID 29676998',
    title: 'High RDW on a blood test: normal range, causes & biological age',
    summary:
      'Compare RDW-CV (%) vs. RDW-SD (fL), read the MCV + RDW pattern grid for anemia clues, and see why RDW-CV strongly shifts Clinical PhenoAge.',
    image: '/images/phenoage-signals.webp',
    imageAlt: 'Illustration of red blood cell size variation and PhenoAge biomarker signals',
  },
  {
    href: '/articles/biological-vs-chronological-age',
    category: 'biomarkers-fitness',
    categoryLabel: 'Biological Age',
    meta: 'PMID 29676998 · 35029144',
    title: 'Biological vs. chronological age: how each is measured',
    summary:
      'Compare clinical blood models like PhenoAge against DNA methylation clocks (GrimAge, DunedinPACE) and physical function tests, plus key limitations.',
    image: '/images/phenoage-variation.webp',
    imageAlt: 'Illustration comparing biological age variation against chronological age',
  },
  {
    href: '/articles/vo2-max-smartwatch-accuracy',
    category: 'biomarkers-fitness',
    categoryLabel: 'Cardio Fitness',
    meta: 'Wearables vs. lab',
    title: "VO2 max: how accurate is your watch's fitness score?",
    summary:
      'How smartwatch VO2 max estimates compare against lab calorimetry, why individual error bars matter, and how to read multi-month trends.',
    image: '/images/vo2max-oxygen-cells.webp',
    imageAlt: 'Illustration of oxygen delivery from blood vessels into muscle cells during aerobic fitness',
  },
  {
    href: '/articles/grip-strength-test',
    category: 'muscle-strength',
    categoryLabel: 'Muscle & Strength',
    meta: 'Film & guide',
    title: 'Is opening a jar a grip strength test?',
    summary: 'Watch Sunday Jam, compare two grip readings and learn which everyday changes are worth discussing with a doctor.',
    image: '/media/grip/grip-strength-test.jpg',
    imageAlt: 'A father and daughter exchange a glance over a jam jar at breakfast.',
  },
  {
    href: '/articles/creatine-after-60',
    category: 'muscle-strength',
    categoryLabel: 'Muscle & Strength',
    meta: 'Human RCTs',
    title: 'Creatine after 60: does it help build muscle?',
    summary:
      'What human trials show when creatine is paired with resistance training in older adults, including kidney-lab creatinine context.',
    image: '/images/creatine-muscle-atp.webp',
    imageAlt: 'Illustration of creatine supporting ATP energy buffering inside skeletal muscle fibers',
  },
  {
    href: '/articles/strength-training-after-80',
    category: 'muscle-strength',
    categoryLabel: 'Muscle & Strength',
    meta: 'PMID 8190152',
    title: 'Strength training after 80: is it too late to get stronger?',
    summary:
      'Evidence review of progressive resistance training in adults in their 80s and 90s, starting with the landmark Fiatarone 1994 trial.',
    image: '/images/strength-80-muscle.webp',
    imageAlt: 'Illustration of skeletal muscle fibers adapting to progressive strength training later in life',
  },
  {
    href: '/articles/nmn-nad-human-trial',
    category: 'supplements-brain-literacy',
    categoryLabel: 'Supplements',
    meta: 'Human trial',
    title: 'NMN and NAD+: what did the human trial actually show?',
    summary:
      'Review of the Okabe et al. (2022) NMN trial and related RCTs: blood NAD+ marker shifts versus what remains unproven clinically.',
    image: '/images/nmn-nad-pathway.webp',
    imageAlt: 'Diagram illustrating the NMN to NAD+ cellular metabolism pathway',
  },
  {
    href: '/articles/rapamycin-muscle-strength-human-trial',
    category: 'supplements-brain-literacy',
    categoryLabel: 'Supplements',
    meta: 'PMID 41985884',
    title: 'Rapamycin and muscle strength: what did the human trial find?',
    summary:
      'What the RAPA-EX-01 trial and human rapamycin studies found on muscle strength, dosing tradeoffs, and open safety questions.',
    image: '/images/rapamycin-mtor-pathway.webp',
    imageAlt: 'Illustration of mTOR signaling pathway involved in rapamycin longevity research',
  },
  {
    href: '/articles/partial-reprogramming-memory-mice',
    category: 'supplements-brain-literacy',
    categoryLabel: 'Brain Research',
    meta: 'Mouse study · PMID 41672073',
    title: 'Partial reprogramming and memory: what happened in mice?',
    summary:
      'Plain-English review of the 2026 Neuron study on cellular reprogramming in aged mouse models, and the gap before human trials.',
    image: '/images/reprogramming-neurons.webp',
    imageAlt: 'Illustration of aging and rejuvenated neural cells from mouse memory research',
  },
  {
    href: '/articles/superagers-memory-brain-scans',
    category: 'supplements-brain-literacy',
    categoryLabel: 'Brain Health',
    meta: 'Brain imaging cohort',
    title: 'SuperAgers and memory: what do brain scans reveal?',
    summary:
      'Findings from the Vallecas Project and structural MRI studies comparing exceptional memory performers against typical aging.',
    image: '/images/superagers-brain-cortex.webp',
    imageAlt: 'Illustration of brain cortical thickness observed in SuperAger MRI studies',
  },
  {
    href: '/articles/ai-longevity-advice-verification',
    category: 'supplements-brain-literacy',
    categoryLabel: 'Research Literacy',
    meta: 'Verification checklist',
    title: 'AI longevity advice: can you trust the answer?',
    summary:
      'A step-by-step workflow for checking chatbot health claims, spotting fabricated citations, and verifying human trials on PubMed.',
    image: '/images/ai-evidence-pyramid.webp',
    imageAlt: 'Illustration of the medical evidence pyramid used to verify AI longevity claims',
  },
];

const reviewer = getReviewer('andrei-ilnitski');

const structuredData = [
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-19',
    dateModified: '2026-12-20',
    reviewerId: 'andrei-ilnitski',
  }),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Healthy Aging', path },
  ]),
];

export default function HealthyAgingHubPage() {
  const hasActiveSupplementsPartner =
    getActivePartnersBySlot('supplements').length > 0;

  return (
    <main id="main" className="inner-page ha-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <HealthyAgingInteractive
        guides={guides}
        categories={categories}
        reviewerId={reviewer.id}
        reviewerName={reviewer.fullName}
        lastUpdated="December 20, 2026"
      />

      <GuideShelf silo="longevity" />

      <section className="ha-bottom-section" aria-label="Checklist and partners">
        <div className="hub-shell ha-shell">
          <div className="hub-stack">
            <EmailLeadMagnet silo="longevity" sourcePath="/healthy-aging" />
            {hasActiveSupplementsPartner && (
              <PartnerSpotlight
                slot="supplements"
                silo="longevity"
                sourcePath="/healthy-aging"
                fallbackToLeadMagnet={false}
              />
            )}
          </div>
        </div>
      </section>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Tools &amp; oversight</p>
          <div>
            <Link href="/tests">
              <span>Lab comparisons</span>
              <strong>Compare longevity lab &amp; DNA tests</strong>
            </Link>
            <Link href="/editorial-policy">
              <span>Standards</span>
              <strong>How we review medical studies</strong>
            </Link>
            <Link href="/medical-review-board">
              <span>Reviewers</span>
              <strong>Medical review board</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
