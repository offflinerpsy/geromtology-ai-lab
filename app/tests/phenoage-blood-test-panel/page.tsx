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
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import { BeAccordion } from '@/components/motion/BeAccordion';
import { BeScrollReveal } from '@/components/motion/BeScrollReveal';
import BloodPanelInteractive, {
  type MarkerChecklistItem,
  type OrderCardItem,
} from '@/components/hubs/BloodPanelInteractive';
import { getActivePartnersBySlot } from '@/config/partners';
import { breadcrumbListSchema, faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/tests/phenoage-blood-test-panel';
const title = 'PhenoAge Blood Test & hs-CRP Blood Test Guide (Quest & Labcorp)';
const description =
  'The exact 3 standard US lab orders — CMP, CBC with differential, and hs-CRP — that cover all 9 Clinical PhenoAge markers at Quest Diagnostics or Labcorp, plus US unit conversion checks.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'hs-crp blood test',
    'phenoage blood test',
    'Quest phenoage markers',
    'Labcorp phenoage panel',
    'phenoage blood test panel',
    'hs-CRP mg/L to mg/dL',
    'CMP CBC differential hs-CRP',
  ],
});

const orderCards: readonly OrderCardItem[] = [
  {
    id: 'cmp',
    tag: 'Order 1 · Usually in annual physical',
    name: 'Comprehensive Metabolic Panel (CMP)',
    note: 'Standard fasting chemistry panel ordered routinely in US primary care.',
    markers: [
      'Albumin (g/dL)',
      'Creatinine (mg/dL)',
      'Fasting Glucose (mg/dL)',
      'Alkaline Phosphatase / ALP (U/L)',
    ],
  },
  {
    id: 'cbc',
    tag: 'Order 2 · Confirm "with Differential"',
    name: 'Complete Blood Count (CBC) with Differential',
    note: 'Make sure the order includes the differential so lymphocyte % is reported.',
    markers: [
      'Lymphocyte % (percentage, not absolute)',
      'Mean Cell Volume / MCV (fL)',
      'Red Cell Distribution Width / RDW-CV (%)',
      'White Blood Cell Count / WBC (10³/µL)',
    ],
  },
  {
    id: 'crp',
    tag: 'Order 3 · Most often missing',
    name: 'High-Sensitivity C-Reactive Protein (hs-CRP)',
    note: 'The single PhenoAge marker most commonly left off routine annual physical orders.',
    highlightAlert: true,
    markers: [
      'hs-CRP (reported in mg/L at most US labs)',
      'Must be converted to mg/dL (÷ 10) for raw formula',
      'Avoid testing during acute colds or infections',
    ],
  },
];

const markerChecklist: readonly MarkerChecklistItem[] = [
  {
    id: 'albumin',
    group: 'cmp',
    marker: 'Albumin',
    order: 'CMP',
    usUnit: 'g/dL',
    check: 'Standard US output. Calculator converts g/dL to g/L (× 10) if using SI.',
  },
  {
    id: 'creatinine',
    group: 'cmp',
    marker: 'Creatinine',
    order: 'CMP',
    usUnit: 'mg/dL',
    check: 'Note creatine supplements can mildly raise serum creatinine on bloodwork.',
  },
  {
    id: 'glucose',
    group: 'cmp',
    marker: 'Fasting Glucose',
    order: 'CMP',
    usUnit: 'mg/dL',
    check: 'Fast 8–12 hours with plain water only for a consistent baseline.',
  },
  {
    id: 'alp',
    group: 'cmp',
    marker: 'Alkaline Phosphatase (ALP)',
    order: 'CMP',
    usUnit: 'U/L',
    check: 'Same numeric value in both US conventional and SI reporting.',
  },
  {
    id: 'lymphocyte',
    group: 'cbc',
    marker: 'Lymphocyte %',
    order: 'CBC with differential',
    usUnit: '%',
    check: 'Use relative percentage (e.g., 28.5%), not absolute lymphocyte count.',
  },
  {
    id: 'mcv',
    group: 'cbc',
    marker: 'Mean Cell Volume (MCV)',
    order: 'CBC with differential',
    usUnit: 'fL',
    check: 'Same unit across US and international laboratory reports.',
  },
  {
    id: 'rdw',
    group: 'cbc',
    marker: 'RDW-CV',
    order: 'CBC with differential',
    usUnit: '%',
    check: 'Use RDW-CV (%), not RDW-SD (reported in fL).',
  },
  {
    id: 'wbc',
    group: 'cbc',
    marker: 'White Blood Cell Count (WBC)',
    order: 'CBC with differential',
    usUnit: '10³/µL',
    check: 'Numeric value matches 10⁹/L (e.g., 5.8).',
  },
  {
    id: 'hscrp',
    group: 'crp',
    marker: 'hs-CRP',
    order: 'Standalone hs-CRP',
    usUnit: 'mg/L (÷ 10 to mg/dL)',
    check: 'Most US Quest/Labcorp reports list mg/L; the Levine formula expects ln(mg/dL).',
  },
];

const faqItems = [
  {
    question: 'Which single marker is usually missing from a US annual physical?',
    answer:
      'High-sensitivity C-reactive protein (hs-CRP) is the one PhenoAge marker most commonly omitted from standard preventive bloodwork. Ask your clinician whether adding hs-CRP is appropriate, or compare standalone cash-pay lab options.',
  },
  {
    question: 'How do I convert Quest or Labcorp hs-CRP from mg/L to mg/dL?',
    answer:
      'Divide the mg/L value by 10. For example, an hs-CRP of 1.2 mg/L equals 0.12 mg/dL, and 0.8 mg/L equals 0.08 mg/dL. Entering mg/L directly into a raw mg/dL equation produces an inflated biological age estimate.',
  },
  {
    question: 'Should I use a standard CRP test or a high-sensitivity CRP (hs-CRP) test?',
    answer:
      'Use high-sensitivity CRP (hs-CRP) whenever available. Standard CRP assays designed for acute infection often report broad thresholds such as "<5 mg/L" or "<8 mg/L," which lack the low-end resolution needed for Clinical PhenoAge.',
  },
  {
    question: 'How should I prepare before drawing blood for a PhenoAge baseline?',
    answer:
      'Fast for 8–12 hours with plain water, avoid heavy resistance or endurance training for 24–48 hours beforehand, and postpone elective draws if you have a cold, fever, dental procedure, or recent acute injury that can temporarily spike hs-CRP and WBC.',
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
    { name: 'Lab Tests', path: '/tests' },
    { name: title, path },
  ]),
];

export default function PhenoAgeBloodTestPanelPage() {
  const hasActiveBloodPartner = getActivePartnersBySlot('blood_panel').length > 0;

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
          <BreadcrumbLink asChild>
            <Link href="/tests">Lab Tests</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>PhenoAge Blood Test Panel</BreadcrumbPage>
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

      <BloodPanelInteractive
        breadcrumb={breadcrumb}
        orderCards={orderCards}
        markerChecklist={markerChecklist}
      />

      {/* Consolidated Next-Step Section */}
      <section className="th-section th-section-divider" aria-label="Next steps">
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-next-step">
              <InlineToolCTA silo="tests" />
              {hasActiveBloodPartner ? (
                <PartnerSpotlight
                  slot="blood_panel"
                  silo="tests"
                  sourcePath="/tests/phenoage-blood-test-panel"
                  fallbackToLeadMagnet={false}
                />
              ) : null}
              <EmailLeadMagnet
                silo="tests"
                sourcePath="/tests/phenoage-blood-test-panel"
              />
            </div>
          </BeScrollReveal>
        </div>
      </section>

      {/* Spring BeAccordion FAQ */}
      <section
        id="faq"
        className="th-section th-section-divider"
        aria-labelledby="panel-faq-heading"
      >
        <div className="hub-shell">
          <BeScrollReveal>
            <div className="th-section-head">
              <p className="th-step-label">FAQ</p>
              <h2 id="panel-faq-heading" className="th-h2">
                Frequently asked questions
              </h2>
            </div>
          </BeScrollReveal>

          <div className="th-faq-wrap">
            <BeAccordion
              items={faqItems.map((item, idx) => ({
                id: `panel-faq-${idx}`,
                title: item.question,
                content: <p>{item.answer}</p>,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <div>
            <Link href="/tests">
              <span>Full comparison</span>
              <strong>Compare longevity lab &amp; DNA tests</strong>
            </Link>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Interactive calculator</span>
              <strong>Calculate your Clinical PhenoAge</strong>
            </Link>
            <Link href="/healthy-aging">
              <span>Guide directory</span>
              <strong>Healthy aging &amp; longevity guides</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
