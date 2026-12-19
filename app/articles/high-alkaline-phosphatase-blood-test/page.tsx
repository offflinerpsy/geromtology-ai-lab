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

const path = '/articles/high-alkaline-phosphatase-blood-test';
const pageTitle = 'High Alkaline Phosphatase (ALP) on a Blood Test: Normal Range & Causes';
const headline = 'High alkaline phosphatase (ALP) on a blood test: normal range and causes';
const description =
  'Learn what high alkaline phosphatase (ALP) means on a CMP blood test, typical US adult reference ranges (~44 to 147 U/L), how GGT separates liver vs. bone causes, and how ALP factors into Clinical PhenoAge (PMID 29676998).';

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'high alkaline phosphatase',
    'alkaline phosphatase normal range',
    'ALP blood test high',
    'high ALP causes',
    'alkaline phosphatase PhenoAge',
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
        alt: 'Gerontology.app guide to high alkaline phosphatase (ALP) normal range, causes, and PhenoAge',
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
  about: 'High alkaline phosphatase (ALP) blood test results',
});

const referenceRows = [
  {
    group: 'Typical non-pregnant US adult',
    range: '~44 to 147 U/L',
    context: 'Common adult reference range reported across US laboratories. Always compare against the exact range printed on your Quest, Labcorp, or hospital report.',
  },
  {
    group: 'Children & adolescents',
    range: 'Substantially higher than adults',
    context: 'Normal active bone growth releases bone-specific ALP into the bloodstream. Adult reference intervals should not be applied to growing teens.',
  },
  {
    group: 'Pregnancy (especially 2nd and 3rd trimester)',
    range: 'Can reach 2x to 3x typical adult values',
    context: 'The placenta produces its own ALP isoenzyme, so higher readings during pregnancy are frequently physiological rather than liver injury.',
  },
  {
    group: 'Mildly above lab upper limit',
    range: 'Slightly above ~147 U/L (or lab cutoff)',
    context: 'Often prompts a fasting repeat CMP alongside GGT, bilirubin, AST, and ALT to check whether the signal is transient or persistent.',
  },
];

const sourceRows = [
  {
    source: 'Liver & bile ducts (hepatobiliary)',
    clues: 'Gallstones, bile duct narrowing, cholestasis, fatty liver changes, alcohol-related stress, or certain medications affecting bile flow',
    followUp: 'GGT is usually high as well; clinicians often pair ALP with bilirubin, AST, ALT, and sometimes abdominal ultrasound.',
  },
  {
    source: 'Bone turnover & remodeling',
    clues: 'Vitamin D deficiency, healing bone fracture, Paget disease of bone, hyperparathyroidism, or high bone remodeling after menopause',
    followUp: 'GGT is typically normal. Clinicians may check 25-hydroxy vitamin D, calcium, PTH, or bone-specific ALP.',
  },
  {
    source: 'Non-disease or transient factors',
    clues: 'Recent fatty meal before a non-fasting draw (intestinal ALP), normal aging drift, pregnancy (placental ALP), or select prescription drugs',
    followUp: 'A fasting repeat blood draw and full medication review often clarify whether a borderline ALP result resolves on its own.',
  },
];

const faqItems = [
  {
    question: 'What is a normal alkaline phosphatase (ALP) level for US adults?',
    answer:
      'A commonly cited US adult reference range is roughly 44 to 147 U/L, though exact cutoffs vary by laboratory analyzer, age, and sex (for example, some US labs list an upper limit near 120 to 130 U/L or up to ~147 U/L). Always interpret your number against the reference interval printed on your own lab report.',
  },
  {
    question: 'How do doctors tell whether high ALP comes from the liver or bone?',
    answer:
      'Because ALP sits in both liver bile ducts and bone-forming cells, the standard next blood test is GGT (gamma-glutamyl transferase). If GGT and bilirubin rise alongside ALP, the liver or bile ducts are the likely source. If GGT is normal, clinicians look more closely at bone turnover, vitamin D status, calcium, or parathyroid hormone. An ALP isoenzyme test can also separate liver, bone, and intestinal fractions.',
  },
  {
    question: 'Can a mild cold, supplement, or non-fasting meal raise ALP?',
    answer:
      'Eating a meal rich in fat before a blood draw can transiently raise intestinal ALP in some adults, which is one reason clinicians prefer a fasting repeat CMP. Over-the-counter drugs, prescription medications, and herbal supplements can also affect liver enzymes, so share your complete list with your doctor before assuming the result reflects chronic disease.',
  },
  {
    question: 'How does alkaline phosphatase affect my Clinical PhenoAge score?',
    answer:
      'ALP is one of the 9 routine biomarkers in the Levine et al. (2018) Clinical PhenoAge equation (PMID 29676998). Its numeric unit is U/L in both US conventional and SI reporting. Higher ALP slightly increases the calculated PhenoAge (roughly 1.0 year for every +50 U/L increase, holding the other 8 markers constant), though you should always treat a markedly high ALP as a medical finding to review with a doctor first.',
  },
  {
    question: 'When should I call a doctor promptly for a high ALP result?',
    answer:
      'Contact your clinician promptly if ALP is markedly above your lab upper limit, rises steadily across repeat draws, or occurs alongside warning symptoms such as yellowing of the skin or eyes (jaundice), dark urine, pale stools, persistent upper-right abdominal pain, unexplained weight loss, fever, or new severe bone pain.',
  },
];

const faqStructuredData = faqPageSchema(faqItems);

const toc = [
  { id: 'alp-normal-range', label: 'US normal range context' },
  { id: 'liver-vs-bone', label: 'Liver vs. bone & GGT' },
  { id: 'alp-phenoage', label: 'ALP in Clinical PhenoAge' },
  { id: 'when-to-call-doctor', label: 'When to call a doctor' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function HighAlkalinePhosphatasePage() {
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
                <BreadcrumbPage>High Alkaline Phosphatase</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Lab marker guide · CMP &amp; PhenoAge</p>
              <h1>High alkaline phosphatase (ALP) on a blood test: normal range and causes</h1>
              <p className="page-lead">
                Alkaline phosphatase shows up on almost every routine US Comprehensive Metabolic Panel (CMP). Here is how adult reference ranges work, how clinicians use GGT to separate liver from bone causes, and what ALP contributes to Clinical PhenoAge.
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
                <Link className="aside-resource" href="/calculators/phenoage-biological-age-calculator">
                  PhenoAge Calculator
                  <small>Uses ALP directly in U/L</small>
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
                A high alkaline phosphatase (ALP) result on a US blood test usually sits above ~147 U/L (exact cutoffs vary by lab). Because ALP originates mostly in liver bile ducts and bone cells, a single high reading is not a diagnosis. Clinicians typically pair a repeat fasting draw with GGT, bilirubin, and vitamin D testing to pinpoint whether the source is hepatobiliary, skeletal, or temporary.
              </p>
            </ArticleTakeawayBox>

            <section id="alp-normal-range" className="article-section">
              <h2>Alkaline phosphatase normal range for US adults</h2>
              <p>
                ALP is an enzyme concentrated mainly in the liver, bile ducts, bones, intestines, and (during pregnancy) the placenta. Most adults see it printed inside the liver-function section of a routine Comprehensive Metabolic Panel (CMP), reported in units per liter (<strong>U/L</strong>).
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Typical US alkaline phosphatase (ALP) reference range context by group"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Population group</th>
                        <th scope="col">Typical reference context</th>
                        <th scope="col">Practical interpretation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {referenceRows.map((row) => (
                        <tr key={row.group}>
                          <th scope="row">{row.group}</th>
                          <td>{row.range}</td>
                          <td>{row.context}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Different US analyzers use slightly different assay reagents, so one laboratory may flag values above 121 U/L while another uses 147 U/L as its upper limit. When comparing results across years, check whether both tests came from the same lab network.
              </p>
            </section>

            <section id="liver-vs-bone" className="article-section">
              <h2>Liver vs. bone causes (and how GGT separates them)</h2>
              <p>
                Seeing ALP flagged on a portal PDF feels alarming when you do not know which tissue released it. Doctors rarely guess from ALP alone; they check companion labs to narrow the source quickly.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Common liver, bone, and non-disease causes of high alkaline phosphatase"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Likely tissue source</th>
                        <th scope="col">Common causes</th>
                        <th scope="col">How clinicians differentiate it</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sourceRows.map((row) => (
                        <tr key={row.source}>
                          <th scope="row">{row.source}</th>
                          <td>{row.clues}</td>
                          <td>{row.followUp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                The most practical tie-breaker is <strong>GGT (gamma-glutamyl transferase)</strong>. GGT rises alongside ALP in liver and bile-duct conditions but stays normal when high ALP comes from bone turnover. If you have a mildly high ALP with normal AST, ALT, and bilirubin, ask your clinician whether adding GGT, 25-hydroxy vitamin D, or repeating the CMP fasting makes sense.
              </p>
            </section>

            <section id="alp-phenoage" className="article-section">
              <h2>Why alkaline phosphatase is included in Clinical PhenoAge</h2>
              <p>
                In the published{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Levine et al. (2018) Clinical PhenoAge study (PMID 29676998)
                </a>
                , alkaline phosphatase was selected as one of the 9 routine blood markers that jointly predict aging-related mortality risk beyond chronological age alone.
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Same unit in US and SI labs:</strong> Unlike glucose, creatinine, or hs-CRP, ALP uses <code>U/L</code> in both US conventional and SI reporting, so no unit conversion is needed when entering it into our{' '}
                  <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                    PhenoAge Calculator
                  </Link>
                  .
                </li>
                <li>
                  <strong>Modest linear weight per unit:</strong> The formula coefficient on ALP is <code>+0.001868778</code> per U/L. Holding the other 8 markers steady, a 50 U/L increase in ALP shifts calculated PhenoAge upward by roughly 1.0 year.
                </li>
                <li>
                  <strong>Interpret the lab abnormality first:</strong> Because a sharp spike in ALP can reflect a healing fracture, vitamin D deficiency, bile-duct obstruction, or medication effect, do not use PhenoAge to self-diagnose why the number moved. Resolve clinical flags with your physician before reading biological age trends.
                </li>
              </ul>
              <p>
                Want to see how all 9 blood markers fit together? Read our{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  Clinical PhenoAge evidence guide
                </Link>{' '}
                or compare ordering options on our{' '}
                <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                  9-marker Quest and Labcorp panel page
                </Link>
                .
              </p>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="when-to-call-doctor" className="article-section">
              <h2>When to call a doctor promptly</h2>
              <p>
                Many mild, isolated ALP bumps turn out to be benign or reversible (such as low vitamin D or a non-fasting draw). Seek prompt medical evaluation instead of waiting for next year&apos;s physical if any of the following apply:
              </p>
              <div className="article-question-cards">
                <article>
                  <h3>Possible liver or bile-duct signs</h3>
                  <p>
                    Yellowing of the skin or whites of the eyes (jaundice), dark tea-colored urine, pale or clay-colored stools, persistent itching, nausea, fever, or upper-right abdominal pain.
                  </p>
                </article>
                <article>
                  <h3>Lab pattern or bone symptoms</h3>
                  <p>
                    ALP that is substantially above your lab&apos;s upper limit, rising across consecutive draws, paired with abnormal bilirubin, AST, or ALT, or accompanied by new bone pain, fractures, or unexplained weight loss.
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
                    <strong>Educational purpose only:</strong> This guide explains general US laboratory reference patterns and the mathematical role of ALP in Clinical PhenoAge. It is not medical advice, diagnosis, or a treatment plan.
                  </li>
                  <li>
                    <strong>Lab-specific intervals apply:</strong> Always use the reference range printed by the performing laboratory and review abnormal findings alongside your full medical history and medications with a licensed clinician.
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
            <Link href="/articles/high-rdw-blood-test-meaning">
              <span>CBC marker guide</span>
              <strong>High RDW on a blood test: normal range &amp; causes</strong>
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
