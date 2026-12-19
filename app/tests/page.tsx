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
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import { faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/tests';
const title = 'Compare Longevity Lab Tests & Biological Age Tests (US Guide)';
const description =
  'Side-by-side US comparison of routine PhenoAge blood panels at Quest and Labcorp versus Function Health, InsideTracker, Superpower, and TruDiagnostic DNA methylation tests.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'best longevity blood test',
    'biological age test comparison',
    'PhenoAge blood test',
    'Function Health vs InsideTracker',
    'TruDiagnostic DNA methylation',
    'Quest Labcorp longevity panel',
  ],
});

const comparisonRows = [
  {
    option: 'Routine PCP / Quest / Labcorp PhenoAge Panel',
    type: 'Standard clinical bloodwork (CMP + CBC w/ diff + hs-CRP)',
    priceUs: '~$60–$120 cash-pay (or lower with preventive insurance coverage)',
    frequency: 'Annual physical or as ordered by clinician',
    biologicalAge: 'Covers all 9 markers for the free Clinical PhenoAge Calculator',
    bestFor: 'First-time baseline testing at the lowest US out-of-pocket cost',
  },
  {
    option: 'Function Health',
    type: 'Membership bloodwork via Quest Diagnostics (100+ markers)',
    priceUs: '~$365–$499/year (verify current pricing and state availability)',
    frequency: 'Initial two-visit baseline plus mid-year retest',
    biologicalAge: 'Includes PhenoAge inputs plus extended metabolic, lipid, and thyroid markers',
    bestFor: 'Adults wanting broad preventive bloodwork and digital trend tracking',
  },
  {
    option: 'InsideTracker',
    type: 'Blood biomarker platform + optional DNA / InnerAge analysis',
    priceUs: 'Varies by panel tier (verify current US pricing and lab coverage)',
    frequency: 'Single panel or multi-draw annual plans',
    biologicalAge: 'Offers proprietary InnerAge estimate alongside blood trends',
    bestFor: 'Active adults tracking training recovery, hs-CRP, and metabolic markers',
  },
  {
    option: 'Superpower',
    type: 'Preventive bloodwork membership with digital biomarker review',
    priceUs: '~$199/year membership (verify current fee and included tests)',
    frequency: 'Annual core panel with optional add-on testing',
    biologicalAge: 'Broad blood panel with summary portal; confirm hs-CRP & differential included',
    bestFor: 'Readers comparing lower-cost annual lab memberships',
  },
  {
    option: 'TruDiagnostic',
    type: 'At-home DNA methylation / epigenetic aging test kit',
    priceUs: '~$399–$849 per kit depending on tier (verify current pricing)',
    frequency: 'Typically once or twice per year',
    biologicalAge: 'Reports epigenetic clocks (including pace-of-aging metrics such as DunedinPACE)',
    bestFor: 'Comparing methylation pace metrics alongside routine bloodwork',
  },
];

const faqItems = [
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
];

const toc = [
  { id: 'comparison-table', label: 'US lab test comparison' },
  { id: 'blood-vs-epigenetic', label: 'Blood panels vs. DNA methylation' },
  { id: 'how-to-choose', label: 'How to choose a panel' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function TestsHubPage() {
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
                <BreadcrumbPage>Lab Tests</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Compare longevity lab tests and biological age tests</h1>
            <AffiliateDisclosure />
            <MedicalReviewerBadge
              reviewerId="andrei-ilnitski"
              lastUpdated="December 19, 2026"
            />
            <p className="hub-answer-summary">
              For most US adults starting out, a routine CMP, CBC with differential, and hs-CRP at Quest or Labcorp delivers all nine markers needed for Clinical PhenoAge at the lowest cost. Expanded lab memberships add broader cardiometabolic tracking, while DNA methylation kits measure slower epigenetic patterns. No test forecasts personal lifespan.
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
            <Link className="aside-resource" href="/tests/phenoage-blood-test-panel">
              How to order the 9 markers
              <small>Quest &amp; Labcorp checklist</small>
            </Link>
            <Link
              className="aside-resource"
              href="/calculators/phenoage-biological-age-calculator"
            >
              Free PhenoAge Calculator
              <small>Browser-only · US conventional units</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="comparison-table" className="article-section">
              <h2>US longevity test comparison table</h2>
              <p>
                Before subscribing to an annual biomarker membership or buying an at-home methylation kit, compare what each US testing option actually measures, how often it repeats draws, and how pricing typically compares to standard preventive bloodwork. List prices change frequently — verify current pricing, included markers, and state eligibility directly with each provider.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="US longevity blood test and DNA methylation comparison table"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Option / Category</th>
                        <th scope="col">Test type</th>
                        <th scope="col">Approx. US price</th>
                        <th scope="col">Frequency</th>
                        <th scope="col">Biological age output</th>
                        <th scope="col">Best fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row) => (
                        <tr key={row.option}>
                          <th scope="row">{row.option}</th>
                          <td>{row.type}</td>
                          <td>{row.priceUs}</td>
                          <td>{row.frequency}</td>
                          <td>{row.biologicalAge}</td>
                          <td>{row.bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Want to start with standard clinical orders before paying for a membership? Read our exact breakdown:{' '}
                <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                  PhenoAge Blood Test Panel: How to Order All 9 Markers at Quest or Labcorp
                </Link>
                .
              </p>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="blood-vs-epigenetic" className="article-section">
              <h2>Routine blood biomarkers vs. DNA methylation clocks</h2>
              <p>
                Commercial longevity tests generally fall into two categories. Understanding how their biology and day-to-day variability differ prevents over-interpreting a single report.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Routine blood biomarkers (e.g., Clinical PhenoAge)</h3>
                  <p>
                    Measure circulating proteins, glucose, blood cells, liver and kidney markers, and systemic inflammation (hs-CRP). Values come from accredited clinical laboratories and inform routine medical decisions. Limitation: acute colds, poor sleep, dehydration, or heavy workouts right before a draw can temporarily distort results.
                  </p>
                </article>
                <article>
                  <h3>DNA methylation clocks (e.g., DunedinPACE, DNAm PhenoAge)</h3>
                  <p>
                    Analyze chemical methylation patterns at specific CpG sites across blood-cell DNA using published algorithms. They capture slower biological signals and population aging associations. Limitation: kits cost substantially more, cell-type shifts can add noise, and reducing a methylation number has not been proven to extend individual human lifespan.
                  </p>
                </article>
              </div>
            </section>

            <section id="how-to-choose" className="article-section">
              <h2>Practical limits to check before buying any test</h2>
              <div className="article-limitations-box">
                <ul className="editorial-points">
                  <li>
                    <strong>Check your existing portal first:</strong> Log into MyChart, Quest, or Labcorp from your last annual physical. You may already have 8 of the 9 Clinical PhenoAge markers and only need an inexpensive add-on hs-CRP test.
                  </li>
                  <li>
                    <strong>Ask for published methods:</strong> Prefer scores tied to peer-reviewed formulas (such as Levine et al., 2018,{' '}
                    <a
                      className="text-link"
                      href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      PMID 29676998
                    </a>
                    ) rather than opaque proprietary scores with undisclosed weights.
                  </li>
                  <li>
                    <strong>Remember clinical follow-up:</strong> Direct-to-consumer platforms do not replace primary care. Discuss persistently elevated glucose, hs-CRP, liver enzymes, kidney markers, or blood count flags with a licensed US physician.
                  </li>
                </ul>
              </div>
            </section>

            <div className="hub-stack">
              <PartnerSpotlight
                slot="blood_panel"
                silo="tests"
                sourcePath="/tests"
                fallbackToLeadMagnet={false}
              />
              <PartnerSpotlight
                slot="epigenetic_test"
                silo="tests"
                sourcePath="/tests"
                fallbackToLeadMagnet={false}
              />
              <EmailLeadMagnet silo="tests" sourcePath="/tests" />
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
          <p className="eyebrow">Next steps</p>
          <div>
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
