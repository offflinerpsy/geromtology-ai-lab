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
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleTakeawayBox from '@/components/editorial/ArticleTakeawayBox';
import ArticleToc from '@/components/editorial/ArticleToc';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import BeButton from '@/components/motion/BeButton';
import { faqPageSchema, medicalWebPageSchema, pageMetadata, SITE_ORIGIN } from '@/lib/seo';

const path = '/articles/high-rdw-blood-test-meaning';
const pageTitle = 'High RDW on a Blood Test: Normal Range, Causes & Biological Age';
const headline = 'High RDW on a blood test: normal range, causes, and biological age';
const description =
  'Understand what high RDW means on a CBC blood test, RDW-CV (%) vs. RDW-SD (fL) US normal ranges, the MCV + RDW pattern grid for anemia clues, and why RDW-CV carries a strong weight in Clinical PhenoAge (PMID 29676998).';

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'high rdw blood test',
    'rdw blood test normal range',
    'high rdw low mcv',
    'high rdw high mcv',
    'RDW-CV vs RDW-SD',
    'RDW PhenoAge',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-20T00:00:00Z',
    images: [
      {
        url: `${SITE_ORIGIN}/images/proage-atlas-share.png`,
        width: 1200,
        height: 630,
        alt: 'Gerontology.app guide to high RDW blood test normal range, MCV patterns, and PhenoAge',
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/proage-atlas-share.png`],
  },
};

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  url: `${SITE_ORIGIN}${path}`,
  datePublished: '2026-12-20',
  dateModified: '2026-12-20',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_ORIGIN}${path}`,
  },
  image: [`${SITE_ORIGIN}/images/proage-atlas-share.png`],
  author: {
    '@type': 'Organization',
    name: 'Gerontology.app',
    url: `${SITE_ORIGIN}/`,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Gerontology.app',
    url: `${SITE_ORIGIN}/`,
  },
  citation: [
    'Levine ME, Lu AT, Quach A, et al. An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY). 2018;10(4):573-591. doi:10.18632/aging.101414. PMID: 29676998.',
  ],
  inLanguage: 'en-US',
};

const medicalWebPageStructuredData = medicalWebPageSchema({
  title: headline,
  description,
  path,
  reviewerId: 'andrei-ilnitski',
  datePublished: '2026-12-20',
  dateModified: '2026-12-20',
  about: 'High red cell distribution width (RDW) on a CBC blood test',
});

const rdwTypes = [
  {
    metric: 'RDW-CV (%)',
    unit: 'Percent (%)',
    typicalRange: '~11.5% to 14.5%',
    howCalculated: 'Relative spread of red blood cell size divided by mean cell volume (MCV). Most commonly printed simply as "RDW" on US Quest and Labcorp reports.',
    phenoAgeUse: 'Required input for Clinical PhenoAge (Levine et al., 2018).',
  },
  {
    metric: 'RDW-SD (fL)',
    unit: 'Femtoliters (fL)',
    typicalRange: 'Lab-specific (~35 to 47 fL typical)',
    howCalculated: 'Direct width of the red blood cell size histogram at 20% height, independent of MCV.',
    phenoAgeUse: 'Do NOT enter into PhenoAge calculators. Using RDW-SD instead of RDW-CV breaks the score.',
  },
];

const mcvPatternRows = [
  {
    pattern: 'High RDW + Low MCV',
    commonClues: 'Classic pattern of iron deficiency anemia, where newer red blood cells are smaller while older ones remain normal-sized.',
    typicalChecks: 'Ferritin, serum iron, TIBC, transferrin saturation, and clinical review for sources of blood loss.',
  },
  {
    pattern: 'High RDW + High MCV',
    commonClues: 'Often seen in vitamin B12 or folate deficiency, chronic liver conditions, myelodysplasia, or a brisk reticulocyte response after anemia recovery.',
    typicalChecks: 'Vitamin B12, folate, methylmalonic acid (if borderline), reticulocyte count, and liver panel.',
  },
  {
    pattern: 'High RDW + Normal MCV',
    commonClues: 'Can appear in early iron, B12, or folate deficiency before MCV drifts outside range, or in mixed deficiencies where small and large cells average out.',
    typicalChecks: 'Ferritin, iron studies, B12, folate, and review of hs-CRP or chronic inflammatory conditions.',
  },
  {
    pattern: 'Normal RDW + Low MCV',
    commonClues: 'Red blood cells are uniformly small, a pattern often seen in thalassemia trait or longstanding anemia of chronic disease.',
    typicalChecks: 'Iron panel alongside family history and hemoglobin electrophoresis when clinically indicated.',
  },
];

const faqItems = [
  {
    question: 'What is a normal RDW blood test range in the US?',
    answer:
      'On most US Quest Diagnostics and Labcorp reports, RDW-CV (usually printed simply as "RDW") has a typical adult reference range around 11.5% to 14.5%. Exact upper and lower cutoffs vary slightly by analyzer, so always compare your result against the reference interval printed on your own lab PDF.',
  },
  {
    question: 'What is the difference between RDW-CV and RDW-SD?',
    answer:
      'RDW-CV measures red blood cell size variation as a percentage relative to MCV, while RDW-SD measures the distribution width directly in femtoliters (fL). Clinical PhenoAge strictly requires RDW-CV (%). Entering an RDW-SD value around 40 fL into a PhenoAge calculator will produce a wildly inflated, invalid biological age.',
  },
  {
    question: 'Is a high RDW always a sign of anemia?',
    answer:
      'No. RDW can rise above normal before hemoglobin drops, during early iron, vitamin B12, or folate deficiency, after a recent blood donation or illness, or alongside chronic low-grade inflammation. Clinicians always read RDW together with hemoglobin, hematocrit, red blood cell count, and MCV.',
  },
  {
    question: 'Why does RDW carry such a large weight in Clinical PhenoAge?',
    answer:
      'In the Levine et al. (2018) Clinical PhenoAge model (PMID 29676998), RDW-CV (%) has a coefficient of +0.3306156 per percentage point. Holding the other 8 biomarkers constant, each +1.0 percentage point increase in RDW-CV raises calculated PhenoAge by roughly 3.7 years. That sensitivity makes RDW worth repeating and reviewing medically when out of range.',
  },
  {
    question: 'Can I lower a high RDW with supplements on my own?',
    answer:
      'Avoid guessing with high-dose iron, B12, or folate before testing why RDW is high. Taking iron when you are not iron deficient can cause harm, and high folic acid can mask a vitamin B12 deficiency. Ask your doctor to check ferritin, iron studies, B12, and folate first so any treatment matches a verified deficiency.',
  },
];

const faqStructuredData = faqPageSchema(faqItems);

const toc = [
  { id: 'rdw-cv-vs-sd', label: 'RDW-CV (%) vs. RDW-SD (fL)' },
  { id: 'mcv-rdw-patterns', label: 'MCV + RDW pattern grid' },
  { id: 'rdw-in-phenoage', label: 'RDW weight in PhenoAge' },
  { id: 'what-to-ask-doctor', label: 'Practical next steps' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function HighRdwBloodTestPage() {
  return (
    <main id="main" className="inner-page article-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalWebPageStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, '\\u003c'),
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
                  <Link href="/healthy-aging">Healthy Aging</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>High RDW Blood Test</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Lab marker guide · CBC &amp; PhenoAge</p>
              <h1>High RDW on a blood test: normal range, causes, and biological age</h1>
              <p className="page-lead">
                Red cell distribution width (RDW) measures how evenly sized your red blood cells are. Learn the difference between RDW-CV and RDW-SD, how doctors pair RDW with MCV, and why a small shift moves Clinical PhenoAge noticeably.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/phenoage-biological-age-calculator" variant="primary" size="md" arrow>
                  Calculate Your Bio Age (Free)
                </BeButton>
                <BeButton href="/tests/phenoage-blood-test-panel" variant="secondary" size="md">
                  See 9-Marker Panel Guide
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <ScientificScene variant="cell" />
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
                <Link className="aside-resource" href="/calculators/phenoage-biological-age-calculator">
                  PhenoAge Calculator
                  <small>Use RDW-CV (%), not RDW-SD</small>
                </Link>
                <a
                  className="aside-resource"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Levine et al. 2018 (PMID 29676998)
                  <small>Clinical PhenoAge equation</small>
                </a>
              </>
            }
          />

          <div className="article-copy">
            <ArticleTakeawayBox>
              <p>
                A high RDW (red cell distribution width) means your red blood cells vary more in size than usual, typically above ~14.5% on a US RDW-CV (%) report. It is often an early clue to iron, vitamin B12, or folate deficiency, chronic inflammation, or recovering blood counts. Always read RDW alongside MCV and hemoglobin rather than alone.
              </p>
            </ArticleTakeawayBox>

            <section id="rdw-cv-vs-sd" className="article-section">
              <h2>RDW-CV (%) vs. RDW-SD (fL): normal ranges and which one matters</h2>
              <p>
                Some US hospital and reference lab PDFs print two different RDW lines on the same Complete Blood Count (CBC). Mixing them up is one of the fastest ways to misread a biological age calculator.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of RDW-CV percentage and RDW-SD femtoliters"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Lab line</th>
                        <th scope="col">Unit</th>
                        <th scope="col">Typical US adult range</th>
                        <th scope="col">What it measures</th>
                        <th scope="col">Use in PhenoAge?</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rdwTypes.map((row) => (
                        <tr key={row.metric}>
                          <th scope="row">{row.metric}</th>
                          <td>{row.unit}</td>
                          <td>{row.typicalRange}</td>
                          <td>{row.howCalculated}</td>
                          <td>{row.phenoAgeUse}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Note that normal RDW-CV ranges vary slightly by lab analyzer (for example, 11.7% to 15.0% or 11.5% to 14.5%). Always check the specific reference interval printed right next to your value.
              </p>
            </section>

            <section id="mcv-rdw-patterns" className="article-section">
              <h2>How doctors interpret MCV + RDW together</h2>
              <p>
                RDW measures <em>variation</em> in red cell size, while MCV (mean corpuscular volume) measures <em>average</em> red cell size. Reading those two CBC numbers side by side gives clinicians a far clearer starting map than RDW by itself.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="MCV and RDW blood test pattern interpretation grid"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">CBC pattern</th>
                        <th scope="col">Common clinical clues</th>
                        <th scope="col">Typical follow-up labs</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mcvPatternRows.map((row) => (
                        <tr key={row.pattern}>
                          <th scope="row">{row.pattern}</th>
                          <td>{row.commonClues}</td>
                          <td>{row.typicalChecks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Other non-deficiency situations can temporarily widen RDW as well, including recent acute illness, blood loss or blood donation, alcohol use, chronic kidney or liver disease, and medications that affect bone marrow red cell production.
              </p>
            </section>

            <section id="rdw-in-phenoage" className="article-section">
              <h2>Why RDW-CV carries a strong weight in Clinical PhenoAge</h2>
              <p>
                Inside the{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Levine et al. (2018) Clinical PhenoAge model (PMID 29676998)
                </a>
                , RDW-CV (%) is one of the most influential routine blood markers for estimating biological age.
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>~3.7 years per +1.0 percentage point:</strong> The model coefficient on RDW-CV is <code>+0.3306156</code> per percentage point. Holding chronological age and the other 8 markers fixed, moving from 12.5% to 13.5% adds roughly 3.7 years to calculated PhenoAge.
                </li>
                <li>
                  <strong>Normal lab noise still applies:</strong> Small swings of 0.2% to 0.4% can happen simply from lab-to-lab variation or temporary recovery from a cold. Look at multi-month trends from consistent lab draws rather than reacting to one decimal shift.
                </li>
                <li>
                  <strong>Always verify the unit before calculating:</strong> Check that you are entering <code>RDW-CV (%)</code> (typically between 11 and 17) and never <code>RDW-SD (fL)</code> (typically around 35 to 47) inside the{' '}
                  <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                    PhenoAge Calculator
                  </Link>
                  .
                </li>
              </ul>
              <p>
                To review every marker in the 9-test equation, visit our{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  Clinical PhenoAge evidence guide
                </Link>{' '}
                or check exact Quest and Labcorp ordering notes on our{' '}
                <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                  PhenoAge blood test panel page
                </Link>
                .
              </p>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="what-to-ask-doctor" className="article-section">
              <h2>Practical next steps before taking supplements</h2>
              <p>
                An out-of-range RDW is a prompt for targeted follow-up testing, not self-prescribed iron or vitamin megadoses.
              </p>
              <div className="article-question-cards">
                <article>
                  <h3>Targeted labs to ask about</h3>
                  <p>
                    Depending on your hemoglobin and MCV, clinicians commonly check ferritin, iron and TIBC, vitamin B12, folate, reticulocyte count, and hs-CRP to identify whether a treatable deficiency or inflammatory process is driving the variation.
                  </p>
                </article>
                <article>
                  <h3>When to seek prompt care</h3>
                  <p>
                    Contact your physician promptly if high RDW comes with low hemoglobin (anemia), unusual fatigue, shortness of breath on light exertion, dizziness, fast heartbeat, pale skin, or signs of gastrointestinal blood loss.
                  </p>
                </article>
              </div>
            </section>

            <section id="faq" className="article-section">
              <h2>Frequently asked questions</h2>
              <BeFaqAccordion items={faqItems} />
            </section>

            <section id="sources-and-limitations" className="article-section">
              <h2>Sources &amp; limitations</h2>
              <div className="article-limitations-box">
                <p>
                  <strong>Primary peer-reviewed reference:</strong>
                </p>
                <ul className="editorial-points">
                  <li>
                    Levine ME, Lu AT, Quach A, et al. &ldquo;An epigenetic biomarker of aging for lifespan and healthspan.&rdquo; <em>Aging (Albany NY)</em>. 2018;10(4):573-591.{' '}
                    <a
                      className="text-link"
                      href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      PMID 29676998
                    </a>
                    .
                  </li>
                </ul>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational purpose only:</strong> This guide summarizes standard CBC interpretation patterns and the role of RDW-CV in Clinical PhenoAge. It is not medical advice, diagnosis, or a treatment plan.
                  </li>
                  <li>
                    <strong>Clinical context matters:</strong> Always evaluate high RDW alongside hemoglobin, hematocrit, MCV, symptoms, and medication history with a licensed clinician.
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        <ArticleFunnelStack
          slot="blood_panel"
          silo="tests"
          sourcePath={path}
        />
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <div>
            <Link href="/articles/high-alkaline-phosphatase-blood-test">
              <span>CMP marker guide</span>
              <strong>High alkaline phosphatase (ALP): normal range &amp; causes</strong>
            </Link>
            <Link href="/articles/hs-crp-blood-test-normal-range">
              <span>Inflammation marker</span>
              <strong>hs-CRP blood test normal range &amp; units</strong>
            </Link>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Interactive calculator</span>
              <strong>PhenoAge Calculator (US &amp; SI units)</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
