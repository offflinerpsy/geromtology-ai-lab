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
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import { faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/tests/phenoage-blood-test-panel';
const title = 'PhenoAge Blood Test Panel: How to Order All 9 Markers at Quest or Labcorp';
const description =
  'The exact 3 standard US lab orders — CMP, CBC with differential, and hs-CRP — that cover all 9 Clinical PhenoAge markers at Quest Diagnostics or Labcorp, plus US unit conversion checks.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'phenoage blood test panel',
    'Quest phenoage markers',
    'Labcorp phenoage panel',
    'hs-CRP mg/L to mg/dL',
    'CMP CBC differential hs-CRP',
  ],
});

const orderCards = [
  {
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
    tag: 'Order 3 · Often missing from annual labs',
    name: 'High-Sensitivity C-Reactive Protein (hs-CRP)',
    note: 'The single PhenoAge marker most commonly left off routine annual physical orders.',
    markers: [
      'hs-CRP (reported in mg/L at most US labs)',
      'Must be converted to mg/dL (÷ 10) for raw formula',
      'Avoid testing during acute colds or infections',
    ],
  },
];

const markerChecklist = [
  {
    marker: 'Albumin',
    order: 'CMP',
    usUnit: 'g/dL',
    check: 'Standard US output. Calculator converts g/dL to g/L (× 10) if using SI.',
  },
  {
    marker: 'Creatinine',
    order: 'CMP',
    usUnit: 'mg/dL',
    check: 'Note creatine supplements can mildly raise serum creatinine on bloodwork.',
  },
  {
    marker: 'Fasting Glucose',
    order: 'CMP',
    usUnit: 'mg/dL',
    check: 'Fast 8–12 hours with plain water only for a consistent baseline.',
  },
  {
    marker: 'Alkaline Phosphatase (ALP)',
    order: 'CMP',
    usUnit: 'U/L',
    check: 'Same numeric value in both US conventional and SI reporting.',
  },
  {
    marker: 'Lymphocyte %',
    order: 'CBC with differential',
    usUnit: '%',
    check: 'Use relative percentage (e.g., 28.5%), not absolute lymphocyte count.',
  },
  {
    marker: 'Mean Cell Volume (MCV)',
    order: 'CBC with differential',
    usUnit: 'fL',
    check: 'Same unit across US and international laboratory reports.',
  },
  {
    marker: 'RDW-CV',
    order: 'CBC with differential',
    usUnit: '%',
    check: 'Use RDW-CV (%), not RDW-SD (reported in fL).',
  },
  {
    marker: 'White Blood Cell Count (WBC)',
    order: 'CBC with differential',
    usUnit: '10³/µL',
    check: 'Numeric value matches 10⁹/L (e.g., 5.8).',
  },
  {
    marker: 'hs-CRP',
    order: 'Standalone hs-CRP',
    usUnit: 'mg/L (convert ÷ 10 to mg/dL)',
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
];

const toc = [
  { id: 'three-orders', label: 'The 3 standard lab orders' },
  { id: 'unit-callout', label: 'Quest/Labcorp unit checks' },
  { id: 'marker-table', label: 'All 9 markers & US units' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function PhenoAgeBloodTestPanelPage() {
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

          <div className="hub-hero-single">
            <h1>PhenoAge blood test panel: how to order all 9 markers at Quest or Labcorp</h1>
            <AffiliateDisclosure compact />
            <MedicalReviewerBadge
              reviewerId="andrei-ilnitski"
              lastUpdated="December 19, 2026"
            />
            <p className="hub-answer-summary">
              You do not need a specialty longevity panel to gather the nine blood markers used in Clinical PhenoAge. Three standard US lab orders cover every input: a Comprehensive Metabolic Panel (CMP), a Complete Blood Count (CBC) with differential, and high-sensitivity C-reactive protein (hs-CRP) — the one test usually missing from annual physicals.
            </p>
          </div>
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <aside className="article-nav">
            <nav aria-label="Page contents">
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
              Run the PhenoAge Calculator
              <small>US conventional units default</small>
            </Link>
            <Link className="aside-resource" href="/tests">
              Compare all US lab options
              <small>Cash-pay vs. memberships</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="three-orders" className="article-section">
              <h2>The 3 standard US lab orders that cover all 9 markers</h2>
              <p>
                Whether you ask your primary care clinician during an annual preventive visit or compare self-pay options through Quest Diagnostics or Labcorp, these three standard panels contain every biomarker required by the published Levine et al. (2018) equation (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  PMID 29676998
                </a>
                ).
              </p>

              <div className="order-card-grid">
                {orderCards.map((card) => (
                  <article key={card.name} className="order-card">
                    <p className="order-card-tag">{card.tag}</p>
                    <h3>{card.name}</h3>
                    <p>{card.note}</p>
                    <ul>
                      {card.markers.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section id="unit-callout" className="article-section">
              <h2>US Quest &amp; Labcorp unit conversion and draw-prep callout</h2>
              <div className="unit-callout">
                <h3>Check these three details before entering your PDF</h3>
                <ul>
                  <li>
                    <strong>hs-CRP unit trap (mg/L vs. mg/dL ÷ 10):</strong> Most US Quest and Labcorp reports display <code>hs-CRP</code> in <code>mg/L</code> (for example, <code>1.2 mg/L</code>). The original Levine formula takes the natural log of CRP in <code>mg/dL</code> — divide <code>mg/L</code> by 10 (<code>0.12 mg/dL</code>), or select <code>mg/L</code> directly inside our calculator.
                  </li>
                  <li>
                    <strong>Fast 8–12 hours beforehand:</strong> Drink plain water and skip coffee with cream, caloric beverages, and breakfast so fasting glucose accurately reflects your baseline.
                  </li>
                  <li>
                    <strong>Avoid draws during acute colds or infections:</strong> Viral illnesses, fevers, recent vaccinations, poor sleep, or hard workouts in the prior 24–48 hours can temporarily elevate hs-CRP and WBC, skewing a single-day PhenoAge snapshot upward.
                  </li>
                </ul>
              </div>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="marker-table" className="article-section">
              <h2>Exact 9-marker checklist with US conventional units</h2>
              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="9 PhenoAge markers and US Quest or Labcorp unit checks"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">PhenoAge marker</th>
                        <th scope="col">Standard US order</th>
                        <th scope="col">US lab unit</th>
                        <th scope="col">What to double-check on your report</th>
                      </tr>
                    </thead>
                    <tbody>
                      {markerChecklist.map((row) => (
                        <tr key={row.marker}>
                          <th scope="row">{row.marker}</th>
                          <td>{row.order}</td>
                          <td>{row.usUnit}</td>
                          <td>{row.check}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                Prefer reading the scientific background first? See{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  Biological age: what can PhenoAge really tell you?
                </Link>{' '}
                If you take creatine daily, also review{' '}
                <Link className="text-link" href="/articles/creatine-after-60">
                  Creatine after 60
                </Link>{' '}
                for how supplementation can mildly influence serum creatinine.
              </p>
            </section>

            <div className="hub-stack">
              <EmailLeadMagnet silo="tests" sourcePath="/tests/phenoage-blood-test-panel" />
              <PartnerSpotlight
                slot="blood_panel"
                silo="tests"
                sourcePath="/tests/phenoage-blood-test-panel"
                fallbackToLeadMagnet={false}
              />
            </div>

            <section id="faq" className="article-section">
              <h2>Frequently asked questions</h2>
              <div className="article-question-cards">
                {faqItems.map((item) => (
                  <article key={item.question}>
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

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
