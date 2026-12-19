import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import { medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/healthy-aging';
const title = 'Healthy Aging & Longevity Guides — Evidence-Backed US Hub';
const description =
  'Browse all ProAge Atlas evidence reviews on biological age, VO2 max, creatine, strength training after 80, NMN, rapamycin, brain aging, and verifying AI longevity advice.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'evidence based healthy aging',
    'longevity guides US',
    'healthspan vs lifespan',
    'biological age guides',
    'healthy aging research reviews',
  ],
});

const guideThemes = [
  {
    id: 'biomarkers-fitness',
    heading: 'Biomarkers & fitness',
    intro:
      'Understand what routine blood panels and consumer wearables actually measure, where their calibration comes from, and how error margins affect interpretation.',
    guides: [
      {
        href: '/articles/phenoage-biological-age',
        meta: 'Blood biomarkers · PMID 29676998',
        title: 'Biological age: what can PhenoAge really tell you?',
        summary:
          'How the Levine et al. (2018) Clinical PhenoAge equation combines chronological age with 9 routine blood markers — and what the score cannot prove.',
      },
      {
        href: '/articles/vo2-max-smartwatch-accuracy',
        meta: 'Wearables & cardio fitness',
        title: "VO2 max: how accurate is your watch's fitness score?",
        summary:
          'How smartwatch VO2 max estimates compare against laboratory indirect calorimetry, why individual error bars matter, and how to read multi-month trends.',
      },
    ],
  },
  {
    id: 'muscle-strength',
    heading: 'Muscle & strength',
    intro:
      'Human randomized controlled trials on preserving strength, muscle function, and physical independence across midlife and older adulthood.',
    guides: [
      {
        href: '/articles/creatine-after-60',
        meta: 'Supplements & resistance training',
        title: 'Creatine after 60: does it help build muscle?',
        summary:
          'What human trials show when creatine supplementation is paired with resistance training in older adults, including kidney-lab creatinine context.',
      },
      {
        href: '/articles/strength-training-after-80',
        meta: 'Geriatric exercise · PMID 8000516',
        title: 'Strength training after 80: is it too late to get stronger?',
        summary:
          'Evidence review of progressive resistance training in adults in their 80s and 90s, starting with the landmark Fiatarone 1994 randomized trial.',
      },
    ],
  },
  {
    id: 'supplements-brain-literacy',
    heading: 'Supplements, brain & research literacy',
    intro:
      'Distinguish biomarker shifts from clinical outcomes, separate mouse discoveries from human therapies, and audit chatbot health claims against primary citations.',
    guides: [
      {
        href: '/articles/nmn-nad-human-trial',
        meta: 'Human trial · NAD+ metabolism',
        title: 'NMN and NAD+: what did the human trial actually show?',
        summary:
          'Review of the Okabe et al. (2022) NMN human trial and related RCTs: what changed in blood NAD+ markers versus what remains unproven clinically.',
      },
      {
        href: '/articles/rapamycin-muscle-strength-human-trial',
        meta: 'Human trial · PMID 41985884',
        title: 'Rapamycin and muscle strength: what did the human trial find?',
        summary:
          'What the RAPA-EX-01 trial and complementary human rapamycin studies found on muscle strength, dosing tradeoffs, and open safety questions.',
      },
      {
        href: '/articles/partial-reprogramming-memory-mice',
        meta: 'Mouse study · PMID 41672073',
        title: 'Partial reprogramming and memory: what happened in mice?',
        summary:
          'Plain-English review of the 2026 Neuron study on partial cellular reprogramming in aged and Alzheimer’s mouse models — and the gap before human trials.',
      },
      {
        href: '/articles/superagers-memory-brain-scans',
        meta: 'Longitudinal brain imaging',
        title: 'SuperAgers and memory: what do brain scans reveal?',
        summary:
          'Findings from the Vallecas Project cognitive cohort and structural MRI studies comparing exceptional memory performers against typical aging.',
      },
      {
        href: '/articles/ai-longevity-advice-verification',
        meta: 'Evidence literacy checklist',
        title: 'AI longevity advice: can you trust the answer?',
        summary:
          'A manual verification workflow for checking chatbot health claims, spotting fabricated medical citations, and confirming human trial endpoints on PubMed.',
      },
    ],
  },
];

const structuredData = medicalWebPageSchema({
  title,
  description,
  path,
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  reviewerId: 'andrei-ilnitski',
});

const toc = [
  { id: 'biomarkers-fitness', label: 'Biomarkers & fitness' },
  { id: 'muscle-strength', label: 'Muscle & strength' },
  { id: 'supplements-brain-literacy', label: 'Supplements, brain & literacy' },
];

export default function HealthyAgingHubPage() {
  return (
    <main id="main" className="inner-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <section className="page-hero compact-hero">
        <div className="container">
          <Breadcrumb className="page-breadcrumbs">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Healthy Aging</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Healthy aging and longevity guides</h1>
            <MedicalReviewerBadge
              reviewerId="andrei-ilnitski"
              lastUpdated="December 19, 2026"
            />
            <p className="hub-answer-summary">
              Healthy aging focuses on healthspan — years lived with strength, mobility, clear cognition, and metabolic resilience — not simply extending total lifespan. Every guide below cites primary PubMed-indexed studies, separates human randomized trials from animal models, and explains practical limits without supplement hype or miracle promises.
            </p>
          </div>
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <aside className="article-nav">
            <nav aria-label="Guide themes">
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <Link
              className="aside-resource"
              href="/calculators/phenoage-biological-age-calculator"
            >
              Free PhenoAge Calculator
              <small>9 routine US blood markers</small>
            </Link>
            <Link className="aside-resource" href="/tests">
              Compare US lab tests
              <small>Routine panels vs. memberships</small>
            </Link>
          </aside>

          <div className="article-copy">
            {guideThemes.map((theme) => (
              <section key={theme.id} id={theme.id} className="article-section">
                <h2>{theme.heading}</h2>
                <p>{theme.intro}</p>
                <div className="guide-grid">
                  {theme.guides.map((guide) => (
                    <Link key={guide.href} href={guide.href} className="guide-card">
                      <p className="guide-card-meta">{guide.meta}</p>
                      <h3>{guide.title}</h3>
                      <p>{guide.summary}</p>
                      <span className="guide-card-link">Read evidence review</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}

            <div className="hub-stack">
              <InlineToolCTA silo="longevity" />
              <EmailLeadMagnet silo="longevity" sourcePath="/healthy-aging" />
              <PartnerSpotlight
                slot="supplements"
                silo="longevity"
                sourcePath="/healthy-aging"
                fallbackToLeadMagnet={false}
              />
            </div>
          </div>
        </div>
      </div>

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
