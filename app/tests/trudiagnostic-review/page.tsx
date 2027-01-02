import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import ScientificScene from '@/components/science/scientific-scene';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleTakeawayBox from '@/components/editorial/ArticleTakeawayBox';
import ArticleToc from '@/components/editorial/ArticleToc';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import BeButton from '@/components/motion/BeButton';
import { getActivePartnersBySlot } from '@/config/partners';
import { breadcrumbListSchema, faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/tests/trudiagnostic-review';
const title = 'TruDiagnostic Review (2026): TruAge, DunedinPACE & Blood Test Value';
const description =
  'Evidence-based US review of TruDiagnostic (2026): TruAge vs. DunedinPACE epigenetic clocks, ~$399 to $849 kit pricing, scientific limitations, and comparison to a routine Clinical PhenoAge blood panel.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'trudiagnostic review',
    'dunedinpace test',
    'epigenetic biological age test',
    'truage test review',
    'dna methylation vs phenoage',
  ],
});

const comparisonRows = [
  {
    factor: 'Sample type',
    trudiagnostic: 'At-home capillary finger-prick dried blood spot mailed to the lab',
    phenoage: 'Standard venous blood draw at Quest Diagnostics, Labcorp, or clinic',
    takeaway: 'Venous draws provide broader clinical lab outputs; finger-prick kits maximize convenience.',
  },
  {
    factor: 'What it measures',
    trudiagnostic: 'Chemical DNA methylation tags at CpG sites across blood-cell DNA',
    phenoage: '9 routine blood chemistry, immune & inflammation markers + chronological age',
    takeaway: 'Methylation clocks and Clinical PhenoAge capture related but different biological layers.',
  },
  {
    factor: 'Approximate US cost',
    trudiagnostic: '~$399 to $849 per kit depending on tier (verify live pricing)',
    phenoage: '~$60 to $120 cash-pay (often less with preventive insurance coverage)',
    takeaway: 'A single methylation kit typically costs 3x to 10x more than a routine PhenoAge baseline.',
  },
  {
    factor: 'Repeatability & retest cost',
    trudiagnostic: 'Usually repeated every 6 to 12 months; high cost per retest plus cell-mix noise',
    phenoage: 'Easy and inexpensive to repeat at annual physicals; sensitive to acute illness',
    takeaway: 'Routine blood panels are much easier to trend consistently over multiple years.',
  },
  {
    factor: 'Clinical actionability',
    trudiagnostic: 'Research-informed wellness signal; physicians rarely adjust prescriptions from it',
    phenoage: 'Uses accredited markers doctors already interpret (glucose, CRP, albumin, CBC)',
    takeaway: 'Blood markers map directly to established clinical guidelines and preventive care.',
  },
  {
    factor: 'Key scientific limits',
    trudiagnostic: 'No proof lowering a commercial epigenetic score extends personal lifespan',
    phenoage: 'Population-risk model from NHANES data; single-draw snapshot only',
    takeaway: 'Neither test diagnoses disease or forecasts how many years an individual will live.',
  },
];

const faqItems = [
  {
    question: 'What is the difference between TruAge and DunedinPACE?',
    answer:
      'Cumulative epigenetic age clocks (such as the headline TruAge estimates) output an age in years meant to represent accumulated biological wear compared against a reference population. DunedinPACE is a pace-of-aging algorithm trained on longitudinal organ changes across 20 years of follow-up in the Dunedin Study, estimating how fast aging-linked markers appear to be moving per chronological year (for example, 0.90 vs. 1.05 years per year).',
  },
  {
    question: 'How accurate are DNA methylation tests, and why can scores bounce around?',
    answer:
      'Even validated methylation algorithms show test-retest variation. Shifts in white blood cell proportions (for instance after a mild cold, poor sleep, or heavy workout), technical array noise, and differences between finger-prick samples and venous blood can move results from one kit to the next. Treat small changes of a year or two cautiously rather than as proof that a habit worked or failed.',
  },
  {
    question: 'Should I buy TruDiagnostic instead of routine bloodwork?',
    answer:
      'For most adults, no. Routine bloodwork covering a Comprehensive Metabolic Panel (CMP), Complete Blood Count (CBC) with differential, and high-sensitivity CRP (hs-CRP) costs roughly $60 to $120 cash-pay in the US, powers our free Clinical PhenoAge Calculator, and gives your doctor clinically actionable data. Epigenetic kits work better as an optional secondary curiosity after routine labs and cardiovascular basics are covered.',
  },
  {
    question: 'What sample does TruDiagnostic use, and how long do results take?',
    answer:
      'TruDiagnostic kits use a small dried blood spot collected at home via a finger prick and mailed back to the laboratory. Processing typically takes several weeks after the lab receives the card because samples undergo DNA extraction and methylation array analysis. Verify current turnaround windows and state shipping availability directly with TruDiagnostic before ordering.',
  },
  {
    question: 'Can an epigenetic biological age test diagnose disease?',
    answer:
      'No. Commercial DNA methylation reports are wellness and research-oriented tools, not FDA-cleared diagnostic tests for cancer, heart disease, dementia, or metabolic disorders. Never delay standard US preventive screenings or medical evaluation because of a reassuring epigenetic score.',
  },
];

const toc = [
  { id: 'what-trudiagnostic-measures', label: 'TruAge & DunedinPACE' },
  { id: 'comparison-table', label: 'DNA methylation vs. PhenoAge' },
  { id: 'strengths-and-limits', label: 'Strengths & scientific limits' },
  { id: 'when-it-makes-sense', label: 'When to buy or skip' },
  { id: 'faq', label: 'Frequently asked questions' },
];

const structuredData = [
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    reviewerId: 'andrei-ilnitski',
  }),
  faqPageSchema(faqItems),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Lab Tests', path: '/tests' },
    { name: title, path },
  ]),
];

export default function TruDiagnosticReviewPage() {
  const hasActiveEpigeneticPartner =
    getActivePartnersBySlot('epigenetic_test').length > 0;

  return (
    <main id="main" className="inner-page article-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <ArticleReadingProgress />

      <section className="page-hero article-hero-compact">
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
                <BreadcrumbPage>TruDiagnostic Review</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Epigenetic Test Review · Updated Dec 2026</p>
              <h1>TruDiagnostic Review (2026): TruAge, DunedinPACE &amp; Blood Test Value</h1>
              <p className="page-lead">
                What TruDiagnostic&apos;s DNA methylation kits measure, how DunedinPACE differs from cumulative age clocks, and why most US adults still get more practical health value from a routine PhenoAge blood panel first.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/phenoage-biological-age-calculator" variant="primary" size="md" arrow>
                  Try Free PhenoAge Calculator
                </BeButton>
                <BeButton href="/laboratory/biomarkers" variant="secondary" size="md">
                  Compare Aging Biomarkers
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <ScientificScene variant="molecule" />
            </div>
          </div>

          <MedicalReviewerBadge reviewerId="andrei-ilnitski" lastUpdated="December 20, 2026" />
          <AffiliateDisclosure compact />
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <ArticleToc
            items={toc}
            resources={
              <>
                <Link className="aside-resource" href="/articles/phenoage-biological-age">
                  What PhenoAge Really Tells You
                  <small>Clinical vs. DNAm PhenoAge</small>
                </Link>
                <Link className="aside-resource" href="/laboratory/biomarkers">
                  Measurement Methods Overview
                  <small>Blood chemistry vs. methylation</small>
                </Link>
              </>
            }
          />

          <div className="article-copy">
            <ArticleTakeawayBox>
              <p>
                TruDiagnostic is one of the best-known US at-home DNA methylation kits (~$399 to $849 per kit depending on tier; approximate US list pricing; verify current pricing and state availability directly with the provider), reporting published epigenetic algorithms including DunedinPACE (pace of aging). Because methylation kits cost far more than routine bloodwork and cannot prove longer personal lifespan, most adults get more actionable value by establishing a routine PhenoAge blood baseline first.
              </p>
            </ArticleTakeawayBox>

            <section id="what-trudiagnostic-measures" className="article-section">
              <h2>What TruDiagnostic measures (TruAge &amp; DunedinPACE)</h2>
              <p>
                Unlike a standard blood chemistry panel that measures circulating glucose, albumin, or C-reactive protein, TruDiagnostic analyzes <strong>DNA methylation</strong>: tiny chemical tags attached to cytosine-phosphate-guanine (CpG) sites across DNA extracted from a mailed finger-prick dried blood spot. Those methylation patterns correlate statistically with age and population health outcomes.
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Cumulative epigenetic age clocks:</strong> Models grouped under the TruAge report (including published clocks trained on chronological age or mortality-linked health outcomes) express your methylation profile as an estimated biological age in years. These reflect historical accumulation up to the day you pricked your finger.
                </li>
                <li>
                  <strong>Pace-of-aging metrics (DunedinPACE):</strong> Unlike cumulative age scores, DunedinPACE estimates the current <em>rate</em> at which aging-related biomarkers appear to be progressing (scaled around 1.0 biological year per calendar year in the original Dunedin Study reference cohort). Many researchers view pace metrics as conceptually easier to interpret when monitoring multi-year trends.
                </li>
                <li>
                  <strong>Additional wellness reports:</strong> Higher-tier TruDiagnostic kits bundle extra algorithmic reports (such as immune cell composition estimates and telomere-length approximations). Remember that algorithmic estimates derived from methylation arrays are statistical predictions, not direct physical imaging or clinical diagnoses.
                </li>
              </ul>
              <p>
                Pricing note: Dollar figures reflect approximate US list pricing observed during editorial review. Verify current pricing, kit tier contents, and state availability directly with TruDiagnostic before purchasing.
              </p>
            </section>

            <section id="comparison-table" className="article-section">
              <h2>TruDiagnostic DNA Methylation vs. Clinical PhenoAge Blood Panel</h2>
              <p>
                Before spending $399 to $849 on a single dried blood spot kit, compare what you receive against a standard venous blood panel at Quest Diagnostics or Labcorp.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of TruDiagnostic DNA Methylation and Clinical PhenoAge Blood Panel"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Factor</th>
                        <th scope="col">TruDiagnostic DNA Methylation</th>
                        <th scope="col">Clinical PhenoAge Blood Panel</th>
                        <th scope="col">Practical takeaway</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row) => (
                        <tr key={row.factor}>
                          <th scope="row">{row.factor}</th>
                          <td>{row.trudiagnostic}</td>
                          <td>{row.phenoage}</td>
                          <td>{row.takeaway}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                Remember that the 2018 Levine paper created two distinct models sharing a name: routine blood-based <strong>Clinical PhenoAge</strong> and methylation-based <strong>DNAm PhenoAge</strong> (513 CpG sites). They are not interchangeable. Review the science in our{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  PhenoAge evidence guide
                </Link>
                .
              </p>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="strengths-and-limits" className="article-section">
              <h2>Strengths and scientific limitations</h2>
              <p>
                Epigenetic clocks represent serious gerontology research tools in large population cohorts. Using them on a single individual inside a home kit introduces much wider uncertainty.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Strengths</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>Published research algorithms:</strong> Reports recognized academic clocks such as DunedinPACE instead of relying purely on closed, proprietary black-box scores.
                    </li>
                    <li>
                      <strong>At-home convenience:</strong> Finger-prick dried blood spot collection avoids scheduling a fasting morning lab appointment.
                    </li>
                    <li>
                      <strong>Complementary lens:</strong> Measures slower-moving epigenetic patterns that differ from day-to-day blood sugar or hydration swings.
                    </li>
                  </ul>
                </article>
                <article>
                  <h3>Scientific limitations</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>Cell-type composition noise:</strong> Blood methylation averages signals across many white blood cell subtypes. Recent illness, inflammation, or immune shifts alter cell proportions and add score noise.
                    </li>
                    <li>
                      <strong>No lifespan proof:</strong> No clinical trial proves that lowering a personal epigenetic clock score extends human lifespan or prevents a specific disease.
                    </li>
                    <li>
                      <strong>High cost per retest:</strong> At ~$399 to $849 per kit, repeating the test twice a year costs far more than tracking clinically actionable blood markers, lipids, and blood pressure.
                    </li>
                  </ul>
                </article>
              </div>
            </section>

            <section id="when-it-makes-sense" className="article-section">
              <h2>When a DNA methylation kit makes sense (and when to skip it)</h2>
              <p>
                Use this quick checklist before adding an epigenetic kit to your annual health budget:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Start with bloodwork first if you lack a recent baseline:</strong> Get a Comprehensive Metabolic Panel (CMP), Complete Blood Count (CBC) with differential, and hs-CRP, then enter them in the free{' '}
                  <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                    PhenoAge Calculator
                  </Link>
                  .
                </li>
                <li>
                  <strong>Skip methylation testing if budget is tight:</strong> Dollars spent on basic preventive screenings, blood pressure monitoring, resistance training, sleep, or follow-up medical care deliver far clearer evidence of benefit than a $400+ epigenetic report.
                </li>
                <li>
                  <strong>Consider TruDiagnostic as an optional extra:</strong> It fits best for curious adults who already maintain up-to-date primary care labs, understand test-retest noise, and treat DunedinPACE or TruAge as one observational data point rather than a diagnosis.
                </li>
                <li>
                  <strong>Compare clock types clearly:</strong> Before ordering any biological age product, read our{' '}
                  <Link className="text-link" href="/articles/biological-vs-chronological-age">
                    biological vs. chronological age guide
                  </Link>{' '}
                  and our{' '}
                  <Link className="text-link" href="/laboratory/biomarkers">
                    biomarker measurement methods overview
                  </Link>{' '}
                  so you know exactly what each model was trained to predict.
                </li>
              </ul>
            </section>

            {hasActiveEpigeneticPartner ? (
              <PartnerSpotlight
                slot="epigenetic_test"
                silo="tests"
                sourcePath={path}
                fallbackToLeadMagnet={false}
              />
            ) : null}

            <EmailLeadMagnet silo="tests" sourcePath={path} />

            <section id="faq" className="article-section">
              <h2>Frequently asked questions</h2>
              <BeFaqAccordion items={faqItems} />
            </section>
          </div>
        </div>
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue comparing</p>
          <div>
            <Link href="/tests/phenoage-blood-test-panel">
              <span>Routine blood alternative</span>
              <strong>PhenoAge blood test panel (Quest &amp; Labcorp)</strong>
            </Link>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Free interactive tool</span>
              <strong>Calculate your Clinical PhenoAge</strong>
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
