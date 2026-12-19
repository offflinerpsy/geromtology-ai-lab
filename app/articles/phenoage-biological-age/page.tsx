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
import VideoEmbed from '@/components/funnel/VideoEmbed';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import { medicalWebPageSchema, pageMetadata, SITE_ORIGIN } from '@/lib/seo';

const path = '/articles/phenoage-biological-age';
const headline = 'Biological age: what can PhenoAge really tell you?';
const description =
  'Learn how the clinical PhenoAge biological age blood test combines chronological age and 9 blood markers from Levine et al. (2018) (PMID 29676998), what each marker reflects, and what the score cannot prove.';

const baseMetadata = pageMetadata(
  'Biological Age: What Can PhenoAge Really Tell You? — ProAge Atlas',
  description,
  path,
);

export const metadata: Metadata = {
  ...baseMetadata,
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    'PhenoAge',
    'biological age blood test',
    '9 blood markers',
    'Levine et al 2018',
    'clinical PhenoAge',
    'PMID 29676998',
    'NHANES',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-17T18:54:48Z',
    images: [
      {
        url: `${SITE_ORIGIN}/images/phenoage-biomarkers.webp`,
        width: 1080,
        height: 1350,
        alt: 'Three-dimensional cellular illustration showing chronological age and the nine clinical PhenoAge blood markers',
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/phenoage-biomarkers.webp`],
  },
};

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  url: `${SITE_ORIGIN}${path}`,
  datePublished: '2026-12-17',
  dateModified: '2026-12-19',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_ORIGIN}${path}`,
  },
  image: [
    `${SITE_ORIGIN}/images/phenoage-biomarkers.webp`,
    `${SITE_ORIGIN}/images/phenoage-signals.webp`,
    `${SITE_ORIGIN}/images/phenoage-variation.webp`,
  ],
  author: {
    '@type': 'Organization',
    name: 'ProAge Atlas',
    url: `${SITE_ORIGIN}/`,
  },
  publisher: {
    '@type': 'Organization',
    name: 'ProAge Atlas',
    url: `${SITE_ORIGIN}/`,
  },
  citation:
    'Levine ME, Lu AT, Quach A, et al. An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY). 2018;10(4):573-591. doi:10.18632/aging.101414. PMID: 29676998.',
  inLanguage: 'en',
};

const faqItems = [
  {
    question: 'What are the 9 blood markers used in PhenoAge?',
    answer:
      'Clinical PhenoAge (Levine et al., 2018) uses chronological age plus 9 blood markers from routine laboratory panels: albumin, creatinine, glucose, C-reactive protein (CRP), lymphocyte percentage, mean cell volume (MCV), red cell distribution width (RDW-CV), alkaline phosphatase (ALP), and white blood cell count (WBC).',
  },
  {
    question: 'What is the difference between clinical PhenoAge and DNAm PhenoAge?',
    answer:
      'Clinical PhenoAge calculates an age estimate from chronological age and 9 routine blood markers. DNAm PhenoAge is a separate epigenetic predictor from the same Levine et al. (2018) study trained on DNA methylation at 513 CpG sites to approximate clinical phenotypic age from methylation arrays.',
  },
  {
    question: 'Does a lower PhenoAge score prove you will live longer?',
    answer:
      'No. Clinical PhenoAge is a statistical model calibrated to mortality-risk patterns in U.S. NHANES survey cohorts. While lower scores correlate with lower group risk across populations, a single result cannot forecast an individual lifespan, diagnose disease, or prove an intervention slows aging.',
  },
  {
    question: 'Can temporary illness or exercise change a PhenoAge result?',
    answer:
      'Yes. Because clinical PhenoAge relies on a single blood draw, acute infection, poor sleep, strenuous exercise before phlebotomy, dehydration, or recent medication changes can temporarily shift markers such as CRP, WBC, or glucose without reflecting a change in underlying aging rate.',
  },
];

const medicalWebPageStructuredData = medicalWebPageSchema({
  title: headline,
  description,
  path,
  reviewerId: 'andrei-ilnitski',
  datePublished: '2026-12-17',
  dateModified: '2026-12-19',
});

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const bloodMarkers = [
  {
    name: 'Albumin',
    units: 'g/L (SI) · g/dL (Conv.)',
    reflects:
      'The most abundant plasma protein synthesized by the liver; reflects nutritional status, hepatic protein synthesis, and systemic health.',
    role: 'Higher values weigh toward a lower PhenoAge',
  },
  {
    name: 'Creatinine',
    units: 'µmol/L (SI) · mg/dL (Conv.)',
    reflects:
      'A breakdown product of muscle metabolism cleared by the kidneys; reflects kidney filtration alongside muscle mass.',
    role: 'Higher values weigh toward a higher PhenoAge',
  },
  {
    name: 'Glucose',
    units: 'mmol/L (SI) · mg/dL (Conv.)',
    reflects:
      'Circulating blood sugar; reflects metabolic regulation, insulin sensitivity, and cardiometabolic strain.',
    role: 'Higher values weigh toward a higher PhenoAge',
  },
  {
    name: 'C-reactive protein (CRP)',
    units: 'mg/L (SI) · mg/dL (Conv., log-transformed)',
    reflects:
      'An acute-phase liver protein that rises during infection, tissue injury, and low-grade systemic inflammation.',
    role: 'Higher log-CRP weighs toward a higher PhenoAge',
  },
  {
    name: 'Lymphocyte percentage',
    units: '% of total white blood cells',
    reflects:
      'The share of circulating white blood cells made up of lymphocytes (not the absolute count); reflects adaptive immune balance.',
    role: 'Higher percentage weighs toward a lower PhenoAge',
  },
  {
    name: 'Mean cell volume (MCV)',
    units: 'fL',
    reflects:
      'The average volume of a red blood cell; reflects red cell maturation and nutrient context such as vitamin B12 or folate.',
    role: 'Higher values weigh toward a higher PhenoAge',
  },
  {
    name: 'Red cell distribution width (RDW-CV)',
    units: '% (RDW-CV, not RDW-SD)',
    reflects:
      'Variation in red blood cell size; reflects hematologic stability, marrow regulation, and physiological stress.',
    role: 'Higher RDW-CV strongly weighs toward a higher PhenoAge',
  },
  {
    name: 'Alkaline phosphatase (ALP)',
    units: 'U/L',
    reflects:
      'An enzyme concentrated in liver, bile ducts, and bone; reflects hepatobiliary status and bone turnover.',
    role: 'Higher values weigh toward a higher PhenoAge',
  },
  {
    name: 'White blood cell count (WBC)',
    units: '10⁹/L (SI) · 10³/µL (Conv.)',
    reflects:
      'Total circulating leukocytes; reflects immune activation, infection response, and baseline inflammatory load.',
    role: 'Higher values weigh toward a higher PhenoAge',
  },
];

const toc = [
  { id: 'what-phenoage-measures', label: 'What PhenoAge measures' },
  { id: 'nine-blood-markers', label: 'The 9 blood markers' },
  { id: 'nhanes-validation', label: 'How it was built & validated' },
  { id: 'same-birthday-variation', label: 'Same birthday, different scores' },
  { id: 'two-questions', label: 'Two questions to ask' },
  { id: 'video-summary', label: 'Video summary' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Source & limitations' },
];

export default function PhenoAgeBiologicalAgeArticlePage() {
  return (
    <main id="main" className="inner-page">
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

      <section className="page-hero">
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
                  <Link href="/laboratory/biomarkers">Measurement methods</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Clinical PhenoAge</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Research guide · Clinical PhenoAge</p>
              <h1>
                Biological age: what can <em>PhenoAge</em> really tell you?
              </h1>
              <p className="page-lead">
                Clinical PhenoAge is a biological age blood test model from Levine et al. (2018) that combines chronological age with 9 blood markers from routine labs—it does not read an internal clock inside your DNA, but expresses population-calibrated health risk in years.
              </p>
              <div className="article-hero-actions">
                <Link className="article-cta" href="/calculators/phenoage-biological-age-calculator">
                  Open PhenoAge Calculator
                </Link>
                <Link className="text-link" href="/laboratory/biomarkers">
                  Compare measurement methods
                </Link>
              </div>
            </div>
            <div className="page-hero-art">
              <ScientificScene variant="cell" />
            </div>
          </div>
          <MedicalReviewerBadge reviewerId="andrei-ilnitski" lastUpdated="December 19, 2026" />
          <AffiliateDisclosure compact />
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <aside className="article-nav">
            <nav aria-label="Article contents">
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <Link className="aside-resource" href="/calculators/phenoage-biological-age-calculator">
              Calculate with PhenoAge Calculator
              <small>Interactive model · US &amp; SI units</small>
            </Link>
            <a
              className="aside-resource"
              href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
              target="_blank"
              rel="noreferrer"
            >
              Levine et al., 2018 (PMID 29676998)
              <small>Aging (Albany NY) · PubMed record</small>
            </a>
          </aside>

          <div className="article-copy">
            <div className="hub-answer-summary">
              <p>
                Clinical PhenoAge estimates mortality-linked biological risk in years using your chronological age and nine routine US blood markers from a standard chemistry panel and CBC. Built from NHANES survey cohorts by Levine et al. (2018), it helps summarize baseline lab patterns, but a single score cannot diagnose disease, predict personal lifespan, or prove an intervention slows aging.
              </p>
            </div>

            <section id="what-phenoage-measures" className="article-section">
              <h2>What clinical PhenoAge actually measures</h2>
              <p>
                Can a biological age blood test tell your true age? For <strong>clinical PhenoAge</strong>, the direct answer is that it measures how your routine laboratory profile compares against mortality-risk patterns observed in a large adult reference population—not a physical clock ticking inside your cells.
              </p>
              <p>
                Introduced by Morgan E. Levine and colleagues in 2018 (<em>Aging (Albany NY)</em>, PMID 29676998), clinical Phenotypic Age takes <strong>ten fixed inputs</strong>: your chronological age on the date of the blood draw plus <strong>9 blood markers</strong> commonly ordered in a standard metabolic panel and complete blood count (CBC). Those values enter a published Gompertz proportional-hazards formula that translates predicted 10-year mortality risk into an equivalent age in years.
              </p>
              <p>
                It is also essential to separate two models from the same 2018 paper that share the PhenoAge name. <strong>Clinical PhenoAge</strong> uses routine blood chemistry and cell counts. <strong>DNAm PhenoAge</strong> is a separate epigenetic predictor trained on DNA methylation at 513 CpG sites to approximate clinical phenotypic age from methylation arrays. A routine blood panel cannot reconstruct DNA methylation, and the two scores are not interchangeable.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/phenoage-biomarkers.webp"
                  alt="Three-dimensional cellular illustration showing chronological age alongside the nine clinical PhenoAge blood markers: albumin, creatinine, glucose, C-reactive protein, lymphocyte percentage, mean cell volume, red cell distribution width, alkaline phosphatase, and white blood cell count."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Clinical PhenoAge combines chronological age with nine routine blood biomarkers from standard chemistry and blood count panels.
                </figcaption>
              </figure>
            </section>

            <section id="nine-blood-markers" className="article-section">
              <h2>The 9 blood markers in clinical PhenoAge</h2>
              <p>
                Each of the 9 blood markers captures a distinct physiological domain—liver protein synthesis, kidney filtration, glucose metabolism, systemic inflammation, immune balance, and red blood cell stability. Units matter directly in the equation: albumin, creatinine, glucose, and C-reactive protein (CRP) must be converted accurately, CRP is log-transformed as <code>ln(mg/dL)</code>, and red cell distribution width must be <strong>RDW-CV (%)</strong> rather than RDW-SD.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="The 9 blood markers in clinical PhenoAge"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Blood marker</th>
                        <th scope="col">Accepted units</th>
                        <th scope="col">What it reflects in plain English</th>
                        <th scope="col">Direction in the model</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bloodMarkers.map((marker) => (
                        <tr key={marker.name}>
                          <th scope="row">{marker.name}</th>
                          <td>{marker.units}</td>
                          <td>{marker.reflects}</td>
                          <td>{marker.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                In the ProAge Atlas <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">PhenoAge Calculator</Link>, chronological age serves as the tenth required input alongside these nine markers. Missing values, zero or below-detection CRP entries, and substituted units cannot be silently imputed without changing the model.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/phenoage-signals.webp"
                  alt="Three-dimensional cellular cross-section highlighting glucose as a metabolic balance signal and C-reactive protein as a systemic inflammation signal, built on NHANES population data."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Metabolic and inflammatory signals such as glucose and C-reactive protein sit alongside liver, kidney, and blood-cell markers in the NHANES-trained equation.
                </figcaption>
              </figure>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="nhanes-validation" className="article-section">
              <h2>How researchers built and validated it</h2>
              <p>
                Levine et al. (2018) did not guess which weights to assign to each blood test. The investigators used data from the U.S. <strong>National Health and Nutrition Examination Survey (NHANES)</strong> linked to mortality follow-up—developing the clinical model in NHANES III and evaluating it in independent NHANES IV participants.
              </p>
              <p>
                Using a penalized Gompertz proportional-hazards survival model, they selected chronological age and the nine biomarkers that jointly captured mortality risk, then mapped each participant’s modeled 10-year mortality hazard onto the age scale of the reference population. Across validation analyses, clinical PhenoAge and the subsequent 513-CpG DNAm PhenoAge predictor were associated with all-cause mortality, comorbidity burden, and measures of physical functioning.
              </p>
              <p>
                That origin explains what the number really is: a <strong>statistical estimate calibrated to population mortality risk</strong> in historical U.S. survey cohorts. It summarizes how a cluster of routine lab values aligns with risk patterns in those cohorts; it is not a direct readout of cellular damage or a personal countdown timer.
              </p>
            </section>

            <section id="same-birthday-variation" className="article-section">
              <h2>Why two people with the same birthday get different scores</h2>
              <p>
                Two people born on the exact same day—for instance, both 55 years old—can enter the same equation and see very different outputs, such as a clinical PhenoAge of 49 for one person and 61 for another. That gap reflects differences in their current blood chemistry and blood counts: lower inflammation, stable glucose, higher albumin, and lower RDW pull the estimate down, while elevated CRP, glucose, WBC, or RDW push it up.
              </p>
              <p>
                Crucially, <strong>a lower score does not prove a longer personal lifespan</strong>, and a higher score does not diagnose a disease or measure how fast someone is aging over time. Several practical limits apply to any single result:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Single-draw snapshot:</strong> Acute infection, poor sleep, strenuous exercise before phlebotomy, dehydration, or recent medication changes can temporarily shift markers such as CRP, WBC, or glucose without altering underlying aging rate.
                </li>
                <li>
                  <strong>Population risk vs. individual fate:</strong> Statistical associations observed across thousands of NHANES participants describe group averages, not an individual life expectancy forecast.
                </li>
                <li>
                  <strong>Biomarker change vs. clinical benefit:</strong> Moving a lab number on paper is an observational or surrogate signal; by itself, it does not establish that an intervention slows aging or extends lifespan.
                </li>
              </ul>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/phenoage-variation.webp"
                  alt="Illustration comparing two individuals aged 55 with clinical PhenoAge scores of 49 and 61 above a three-dimensional lipid bilayer cell membrane model, depicting individual biomarker variation."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Two people with the same chronological age can receive different clinical PhenoAge estimates when metabolic, inflammatory, and hematologic markers diverge.
                </figcaption>
              </figure>
            </section>

            <section id="two-questions" className="article-section">
              <h2>Two questions to ask before trusting any biological age test</h2>
              <p>
                Whether you are reading a commercial longevity report, a research paper, or a routine blood calculator, two clear questions keep the number grounded in evidence:
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Which model was used?</h3>
                  <p>
                    Ask for the exact published model name, version, and peer-reviewed reference—such as Levine et al. (2018) clinical PhenoAge with original coefficients, 513-CpG DNAm PhenoAge, Horvath’s 353-CpG clock, or DunedinPACE. Proprietary black-box scores cannot be independently verified.
                  </p>
                </article>
                <article>
                  <h3>What did it actually measure?</h3>
                  <p>
                    Verify the biological material (routine blood chemistry, DNA methylation, or physical function), the training target (chronological age, mortality risk, or longitudinal organ change), and the exact units—including CRP units, lymphocyte %, and RDW-CV.
                  </p>
                </article>
              </div>

              <p>
                You can inspect the published clinical formula directly with your own laboratory units in the{' '}
                <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                  PhenoAge Calculator
                </Link>
                , or review how clinical PhenoAge differs from epigenetic clocks and functional assessments on our{' '}
                <Link className="text-link" href="/laboratory/biomarkers">
                  measurement methods page
                </Link>
                . Related guide:{' '}
                <Link className="text-link" href="/articles/creatine-after-60">
                  Creatine after 60: does it help build muscle?
                </Link>
                {' '}(including how supplementation can shift serum creatinine on blood panels).
              </p>
            </section>

            <section id="video-summary" className="article-section">
              <h2>Video summary</h2>
              <VideoEmbed
                youtubeId="BrDmYRwmWpg"
                title="Can a Routine Blood Test Measure Biological Age? (PhenoAge Explained)"
                description={description}
                uploadDate="2026-12-18"
                thumbnailUrl={`${SITE_ORIGIN}/images/phenoage-biomarkers.webp`}
                articleUrl={`${SITE_ORIGIN}${path}`}
              />
            </section>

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

            <section id="sources-and-limitations" className="article-section">
              <h2>Source &amp; limitations</h2>
              <div className="article-limitations-box">
                <p>
                  <strong>Primary source:</strong> Levine ME, Lu AT, Quach A, Chen BH, Assimes TL, Bandinelli S, Hou L, Baccarelli AA, Stewart JD, Li Y, Whitsel EA, Wilson JG, Reiner AP, Aviv A, Lohman K, Liu Y, Ferrucci L, Horvath S. &ldquo;An epigenetic biomarker of aging for lifespan and healthspan.&rdquo; <em>Aging (Albany NY)</em>. 2018;10(4):573–591.{' '}
                  <a
                    className="text-link"
                    href="https://doi.org/10.18632/aging.101414"
                    target="_blank"
                    rel="noreferrer"
                  >
                    doi:10.18632/aging.101414
                  </a>{' '}
                  ·{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 29676998
                  </a>{' '}
                  ·{' '}
                  <a
                    className="text-link"
                    href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMC5940111
                  </a>
                  .
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational and research prototype:</strong> This guide and the ProAge Atlas PhenoAge Explorer are for scientific literacy and research education only. They do not provide medical diagnosis, prognosis, or treatment advice.
                  </li>
                  <li>
                    <strong>Fixed historical calibration:</strong> The original clinical PhenoAge coefficients were derived from U.S. NHANES survey data and are not recalibrated for every clinical setting, age extreme, or acute illness.
                  </li>
                  <li>
                    <strong>Clinical interpretation:</strong> Unusual laboratory values, symptoms, or health decisions should always be reviewed with a qualified healthcare professional.
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        <section className="source-notes">
          <p className="eyebrow">Sources &amp; primary references</p>
          <div>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                An epigenetic biomarker of aging for lifespan and healthspan (PubMed)
                <small>Levine et al. · Aging (Albany NY) · 2018 · PMID 29676998</small>
              </span>
            </a>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Open-access full text and Gompertz coefficient table
                <small>PubMed Central · PMC5940111</small>
              </span>
            </a>
            <a
              href="https://github.com/dayoonkwon/BioAge/blob/master/R/phenoage_calc.R"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                BioAge R reference implementation (original coefficients branch)
                <small>Kwon &amp; Belsky · GitHub repository</small>
              </span>
            </a>
          </div>
        </section>

        <ArticleFunnelStack silo="longevity" slot="blood_panel" sourcePath={path} />
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <div>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Interactive calculator</span>
              <strong>PhenoAge Calculator (US units)</strong>
            </Link>
            <Link href="/laboratory/biomarkers">
              <span>Method comparison</span>
              <strong>Clinical PhenoAge vs. methylation clocks</strong>
            </Link>
            <Link href="/laboratory/evidence#levine-phenoage-2018">
              <span>Primary literature</span>
              <strong>Inspect the evidence library</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
