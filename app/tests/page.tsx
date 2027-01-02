import GuideShelf from '@/components/hubs/GuideShelf';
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
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import { BeAccordion } from '@/components/motion/BeAccordion';
import { BeScrollReveal } from '@/components/motion/BeScrollReveal';
import TestsHubInteractive from '@/components/hubs/TestsHubInteractive';
import { getActivePartnersBySlot } from '@/config/partners';
import { breadcrumbListSchema, faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const path = '/tests';
const title = 'Best Longevity Blood Test & Biological Age Tests (2026 US Guide)';
const description =
  'Side-by-side US comparison of routine PhenoAge blood panels at Quest and Labcorp versus Function Health, InsideTracker, Superpower, and TruDiagnostic DNA methylation tests.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'best longevity blood test',
    'longevity blood test',
    'biological age test',
    'function health review',
    'superpower blood test',
    'trudiagnostic review',
    'biological age test comparison',
    'PhenoAge blood test',
    'Function Health vs InsideTracker',
    'TruDiagnostic DNA methylation',
    'Quest Labcorp longevity panel',
  ],
});

const faqItems = [
  {
    question: 'What are the most important blood tests to check for longevity?',
    answer:
      'Start with three standard clinical orders available at Quest Diagnostics or Labcorp: a Comprehensive Metabolic Panel (CMP) for liver, kidney, albumin, and fasting glucose; a Complete Blood Count (CBC) with differential for white blood cells, lymphocytes, MCV, and RDW-CV; and high-sensitivity C-reactive protein (hs-CRP) for systemic inflammation. Together they cover all nine Clinical PhenoAge inputs.',
  },
  {
    question: 'What at-home tests can check biological age?',
    answer:
      'At-home biological age kits generally fall into two groups: capillary finger-prick blood spot panels and DNA methylation kits (such as TruDiagnostic) that analyze epigenetic CpG patterns. While convenient, finger-prick kits cost more per marker than a standard venous blood draw at Quest or Labcorp and cannot forecast individual lifespan.',
  },
  {
    question: 'Do you need an expensive longevity membership to calculate PhenoAge?',
    answer:
      'No. Clinical PhenoAge (Levine et al., 2018) uses nine standard blood markers available through a routine Comprehensive Metabolic Panel (CMP), a Complete Blood Count (CBC) with differential, and high-sensitivity C-reactive protein (hs-CRP). Many US adults already have most of these values from an annual physical.',
  },
  {
    question: 'What is the difference between routine blood tests and DNA methylation tests?',
    answer:
      'Routine blood panels measure current physiological markers such as glucose, albumin, creatinine, white blood cells, and inflammation. DNA methylation tests measure chemical tags on DNA used to estimate epigenetic age or pace of aging. Blood markers are cheaper and easier to repeat; methylation kits track slower-moving patterns and typically cost more per test.',
  },
  {
    question: 'Does any biological age test prove how long you will live?',
    answer:
      'No. Both clinical blood-based scores and DNA methylation clocks are statistical models built on group data. While they correlate with population health risks, no single commercial test can forecast personal lifespan, diagnose disease, or prove that a supplement extends human life.',
  },
  {
    question: 'Are US lab test prices in this table exact?',
    answer:
      'No. Dollar figures are approximate US list prices and membership ranges observed during editorial review. Lab promotions, state ordering rules, phlebotomy fees, and insurance coverage for preventive panels change frequently. Always confirm exact pricing and included biomarkers directly with the provider before purchasing.',
  },
];

const structuredData = [
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    reviewerId: 'andrei-ilnitski',
  }),
  faqPageSchema(faqItems),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Lab Tests', path },
  ]),
];

export default function TestsHubPage() {
  const hasActiveBloodPartner = getActivePartnersBySlot('blood_panel').length > 0;
  const hasActiveEpigeneticPartner =
    getActivePartnersBySlot('epigenetic_test').length > 0;

  const breadcrumb = (
    <Breadcrumb className="page-breadcrumbs">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Lab Tests</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );

  return (
    <main id="main" className="inner-page tests-hub-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <TestsHubInteractive breadcrumb={breadcrumb} />

      {/* Consolidated Next-Step Section: NO stacked redundant fallback boxes */}
      <GuideShelf silo="tests" />

      <section className="th-section th-section-divider" aria-label="Next steps">
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-next-step">
              <InlineToolCTA silo="tests" />
              {hasActiveBloodPartner ? (
                <PartnerSpotlight
                  slot="blood_panel"
                  silo="tests"
                  sourcePath="/tests"
                  fallbackToLeadMagnet={false}
                />
              ) : null}
              {hasActiveEpigeneticPartner ? (
                <PartnerSpotlight
                  slot="epigenetic_test"
                  silo="tests"
                  sourcePath="/tests"
                  fallbackToLeadMagnet={false}
                />
              ) : null}
              <EmailLeadMagnet silo="tests" sourcePath="/tests" />
            </div>
          </BeScrollReveal>
        </div>
      </section>

      {/* Spring BeAccordion FAQ */}
      <section
        id="faq"
        className="th-section th-section-divider"
        aria-labelledby="tests-faq-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">FAQ</p>
              <h2 id="tests-faq-heading" className="th-h2">
                Frequently asked questions
              </h2>
            </div>
          </BeScrollReveal>

          <div className="th-faq-wrap">
            <BeAccordion
              items={faqItems.map((item, idx) => ({
                id: `tests-faq-${idx}`,
                title: item.question,
                content: <p>{item.answer}</p>,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Next steps</p>
          <div>
            <Link href="/tests/function-health-vs-superpower">
              <span>Compare memberships</span>
              <strong>Function Health vs. Superpower</strong>
            </Link>
            <Link href="/tests/function-health-review">
              <span>Blood testing</span>
              <strong>What Function Health includes</strong>
            </Link>
            <Link href="/tests/superpower-blood-test-review">
              <span>Blood testing</span>
              <strong>What to check before ordering Superpower</strong>
            </Link>
            <Link href="/tests/trudiagnostic-review">
              <span>DNA methylation</span>
              <strong>What a TruDiagnostic result can tell you</strong>
            </Link>
            <Link href="/tests/phenoage-blood-test-panel">
              <span>Ordering guide</span>
              <strong>PhenoAge blood test panel (Quest &amp; Labcorp)</strong>
            </Link>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Interactive tool</span>
              <strong>Free PhenoAge Calculator</strong>
            </Link>
            <Link href="/articles/phenoage-biological-age">
              <span>Evidence review</span>
              <strong>What PhenoAge can really tell you</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
