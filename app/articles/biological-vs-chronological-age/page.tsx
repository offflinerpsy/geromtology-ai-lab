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

const path = '/articles/biological-vs-chronological-age';
const pageTitle = 'Biological vs. Chronological Age: How Each Is Measured & What Matters';
const headline = 'Biological vs. chronological age: how each is measured and what matters';
const description =
  'Compare biological vs. chronological age across clinical blood models like PhenoAge (PMID 29676998), DNA methylation clocks such as GrimAge (PMID 30669119) and DunedinPACE (PMID 35029144), and physical function tests.';

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    'biological vs chronological age',
    'chronological age vs biological age',
    'what is biological age',
    'biological age test',
    'how to measure biological age',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-19T00:00:00Z',
    images: [
      {
        url: `${SITE_ORIGIN}/images/proage-atlas-share.png`,
        width: 1200,
        height: 630,
        alt: 'Gerontology.app guide comparing biological vs. chronological age measurement methods',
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
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_ORIGIN}${path}`,
  },
  image: [`${SITE_ORIGIN}/images/proage-atlas-share.png`],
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
  citation: [
    'Levine ME, Lu AT, Quach A, et al. An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY). 2018;10(4):573-591. doi:10.18632/aging.101414. PMID: 29676998.',
    'Lu AT, Quach A, Wilson JG, et al. DNA methylation GrimAge strongly predicts lifespan and healthspan. Aging (Albany NY). 2019. doi:10.18632/aging.101684. PMID: 30669119.',
    'Belsky DW, Caspi A, Corcoran DL, et al. DunedinPACE, a DNA methylation biomarker of the pace of aging. eLife. 2022. doi:10.7554/eLife.73420. PMID: 35029144.',
  ],
  inLanguage: 'en-US',
};

const medicalWebPageStructuredData = medicalWebPageSchema({
  title: headline,
  description,
  path,
  reviewerId: 'andrei-ilnitski',
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  about: 'Biological age and chronological age assessment',
});

const comparisonMethods = [
  {
    method: 'Clinical Blood Biomarkers (PhenoAge, PMID 29676998)',
    cost: 'Low (often included in routine labs or ~$50 to $150 self-pay)',
    measures:
      'Chronological age plus 9 standard blood chemistry and CBC markers linked to liver, kidney, glucose, inflammation, and blood-cell patterns.',
    repeatability:
      'Moderate; sensitive to short-term illness, dehydration, heavy workouts, or lab unit errors (especially hs-CRP).',
    limit:
      'Reflects a single-draw mortality-risk model calibrated to historical US NHANES cohorts, not direct cellular aging.',
  },
  {
    method: 'DNA Methylation Clocks (GrimAge PMID 30669119, DunedinPACE PMID 35029144)',
    cost: 'Higher (~$250 to $500+ for commercial US kits)',
    measures:
      'Methylation tags on DNA. GrimAge estimates cumulative biological risk in years; DunedinPACE estimates pace of aging per calendar year.',
    repeatability:
      'High for DunedinPACE in longitudinal studies; still varies across commercial processing pipelines and chip batches.',
    limit:
      'More expensive, not standard clinical care, and scores can disagree across different clocks run on the same sample.',
  },
  {
    method: 'Functional & Physical Aging (VO2 max, SARC-F strength, gait)',
    cost: 'Free (walk speed, chair stand, SARC-F) to moderate (lab VO2 max test)',
    measures:
      'Cardiorespiratory fitness, muscular strength, balance, and daily mobility capacity.',
    repeatability:
      'High when standardized using consistent testing protocols and tracked over months.',
    limit:
      'Does not quantify hidden metabolic, lipid, or inflammatory risk inside blood vessels or organs.',
  },
];

const faqItems = [
  {
    question: 'What is the main difference between biological and chronological age?',
    answer:
      'Chronological age counts the exact calendar years since your birth date and moves at the same pace for everyone. Biological age estimates how your physiology, organ systems, or molecular markers compare against population aging and health-risk patterns.',
  },
  {
    question: 'Which biological age test is best to start with?',
    answer:
      'For most adults, starting with routine clinical blood markers (such as the 9 markers used in PhenoAge, PMID 29676998) paired with simple physical capacity checks (strength, balance, and cardiorespiratory fitness) offers practical, affordable baseline insight before spending hundreds of dollars on commercial DNA methylation kits.',
  },
  {
    question: 'Why did my blood test age and my DNA methylation age disagree?',
    answer:
      'They measure different layers of biology over different timescales. Blood chemistry scores like PhenoAge reflect current metabolic, inflammatory, and hematologic physiology, which can shift within days or weeks. Methylation clocks like GrimAge and DunedinPACE read epigenetic signatures shaped over longer periods.',
  },
  {
    question: 'Can you lower your biological age?',
    answer:
      'Lifestyle changes such as regular resistance training, aerobic conditioning, adequate sleep, smoking cessation, and managing blood pressure, lipids, and glucose can improve the underlying blood and functional markers that go into biological age models. However, lowering a calculated score does not prove a guaranteed extension of individual lifespan.',
  },
  {
    question: 'Does a biological age test replace regular medical screening?',
    answer:
      'No. Biological age calculators and commercial aging clocks are educational or risk-summary tools. They do not replace routine preventive care, cancer screenings, blood pressure monitoring, lipid panels, or clinician evaluation of symptoms.',
  },
];

const faqStructuredData = faqPageSchema(faqItems);

const toc = [
  { id: 'plain-english', label: 'In plain English' },
  { id: 'three-ways', label: 'Three ways to measure it' },
  { id: 'why-scores-differ', label: 'Why tests disagree' },
  { id: 'practical-steps', label: 'Evidence-backed steps' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function BiologicalVsChronologicalAgePage() {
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
                <BreadcrumbPage>Biological vs. Chronological Age</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Evergreen guide · Aging biology &amp; measurement</p>
              <h1>
                <em>Biological</em> vs. chronological age: how each is measured and what matters
              </h1>
              <p className="page-lead">
                Everyone ages one calendar year every 12 months, yet physiology diverges widely between people born on the same day. Here is how researchers measure biological age, why test scores disagree, and which actions carry real human evidence.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/phenoage-biological-age-calculator" variant="primary" size="md" arrow>
                  Check Your Bio Age (Free)
                </BeButton>
                <BeButton href="/tests" variant="secondary" size="md">
                  Compare US Lab Tests
                </BeButton>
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
          <ArticleToc
            items={toc}
            resources={
              <>
                <Link className="aside-resource" href="/calculators/phenoage-biological-age-calculator">
                  PhenoAge Calculator (Free)
                  <small>9 routine US blood markers</small>
                </Link>
                <Link className="aside-resource" href="/tests">
                  Compare US Lab Tests
                  <small>Blood panels vs. methylation kits</small>
                </Link>
              </>
            }
          />

          <div className="article-copy">
            <ArticleTakeawayBox>
              <p>
                Chronological age counts the exact calendar years since birth, while biological age estimates how your organs, metabolism, and cells compare against population health-risk patterns. Three validated approaches exist: clinical blood models like PhenoAge (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  PMID 29676998
                </a>
                ), DNA methylation clocks like GrimAge and DunedinPACE, and functional tests such as VO2 max and strength. No single score predicts individual lifespan.
              </p>
            </ArticleTakeawayBox>

            <section id="plain-english" className="article-section">
              <h2>Chronological age vs. biological age in plain English</h2>
              <p>
                <strong>Chronological age</strong> is straightforward: it is the number of years elapsed since you were born. It never speeds up, slows down, or reverses, and it sets the baseline for standard medical screening schedules.
              </p>
              <p>
                <strong>Biological age</strong> is a statistical summary of physiological condition relative to peers of the same chronological age. Two 65-year-olds with the same birthday can differ sharply in metabolic resilience, systemic inflammation, muscle strength, kidney filtration, and mobility. One may climb two flights of stairs effortlessly with calm blood pressure and low hs-CRP, while the other manages high fasting glucose, rising inflammatory markers, and declining leg power.
              </p>
              <p>
                Researchers developed biological age models to capture that spread across large populations. A score expressed in &ldquo;years&rdquo; does not mean your body literally holds a hidden internal calendar; it simply translates complex risk data into a scale that is easy to compare over time.
              </p>
            </section>

            <section id="three-ways" className="article-section">
              <h2>Three evidence-backed ways to measure biological age</h2>
              <p>
                In peer-reviewed gerontology research, biological age estimates fall into three main categories. Each measures a different layer of aging biology and carries distinct trade-offs in cost, noise, and interpretation.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of three validated approaches to measuring biological age"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Measurement approach</th>
                        <th scope="col">Typical US cost</th>
                        <th scope="col">What it measures</th>
                        <th scope="col">Repeatability</th>
                        <th scope="col">Key limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonMethods.map((row) => (
                        <tr key={row.method}>
                          <th scope="row">{row.method}</th>
                          <td>{row.cost}</td>
                          <td>{row.measures}</td>
                          <td>{row.repeatability}</td>
                          <td>{row.limit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Within DNA methylation clocks, it helps to separate two questions: <strong>GrimAge</strong> (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/30669119/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Lu et al., 2019, PMID 30669119
                </a>
                ) estimates cumulative mortality-linked risk expressed in years, whereas <strong>DunedinPACE</strong> (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/35029144/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Belsky et al., 2022, PMID 35029144
                </a>
                ) acts like a speedometer, estimating your current pace of organ-system aging per calendar year based on two decades of longitudinal cohort tracking.
              </p>
            </section>

            <section id="why-scores-differ" className="article-section">
              <h2>Why different biological age tests give different numbers</h2>
              <p>
                It is common for the same person to receive a blood-based PhenoAge five years below their birthday, a DNA methylation age near their chronological age, and a smartwatch fitness age somewhere else entirely. Those gaps do not automatically mean one test is broken; they usually reflect different biology and different training targets.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Blood markers capture acute physiology</h3>
                  <p>
                    Clinical blood panels respond quickly to current inflammation, hydration, sleep, fasting glucose, and recent training loads. A mild viral illness or unit mistake on hs-CRP can shift a blood score noticeably without changing long-term cellular aging.
                  </p>
                </article>
                <article>
                  <h3>Methylation captures slower epigenetic signatures</h3>
                  <p>
                    Epigenetic clocks read methylation patterns shaped across months and years by smoking history, cardiometabolic load, and organ-system wear. They fluctuate less from day to day, yet neither blood models nor methylation clocks replace standard medical screening.
                  </p>
                </article>
              </div>
            </section>

            <section id="practical-steps" className="article-section">
              <h2>Practical steps supported by human evidence</h2>
              <p>
                You do not need an expensive proprietary clock to act on the mechanisms linked to healthier aging. Start with well-established habits and accessible checks that carry direct human outcome data:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Build and protect muscle strength:</strong> Progressive resistance training supports mobility, metabolic health, and independence across later decades. Read our guide on{' '}
                  <Link className="text-link" href="/articles/strength-training-after-80">
                    strength training after 80
                  </Link>{' '}
                  for safe, evidence-based principles.
                </li>
                <li>
                  <strong>Pair targeted nutrition with training:</strong> Evidence suggests supplemental creatine paired with resistance exercise may help older adults preserve lean mass; review dosing and kidney-lab nuances (including creatinine effects on PhenoAge) in{' '}
                  <Link className="text-link" href="/articles/creatine-after-60">
                    creatine after 60
                  </Link>
                  .
                </li>
                <li>
                  <strong>Track cardiorespiratory fitness trends:</strong> Higher aerobic capacity is strongly linked to lower mortality risk in cohort studies. Learn what wearables get right and wrong in{' '}
                  <Link className="text-link" href="/articles/vo2-max-smartwatch-accuracy">
                    VO2 max smartwatch accuracy
                  </Link>
                  .
                </li>
                <li>
                  <strong>Audit routine US blood markers once a year:</strong> Before paying for specialty aging kits, check the 9 standard chemistry and CBC markers on our{' '}
                  <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                    PhenoAge Blood Test Panel guide
                  </Link>
                  , including proper hs-CRP unit conversion.
                </li>
                <li>
                  <strong>Plan for functional independence early:</strong> Biological scores only matter if daily living remains safe and capable. Use our private 2-minute{' '}
                  <Link className="text-link" href="/check-ins/aging-in-place">
                    Aging in Place Check-In
                  </Link>{' '}
                  to assess practical home readiness for yourself or an aging parent.
                </li>
              </ul>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="faq" className="article-section">
              <h2>Frequently asked questions</h2>
              <BeFaqAccordion items={faqItems} />
            </section>

            <section id="sources-and-limitations" className="article-section">
              <h2>Sources &amp; limitations</h2>
              <div className="article-limitations-box">
                <p>
                  <strong>Primary peer-reviewed references:</strong>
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
                  <li>
                    Lu AT, Quach A, Wilson JG, et al. &ldquo;DNA methylation GrimAge strongly predicts lifespan and healthspan.&rdquo; <em>Aging (Albany NY)</em>. 2019.{' '}
                    <a
                      className="text-link"
                      href="https://pubmed.ncbi.nlm.nih.gov/30669119/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      PMID 30669119
                    </a>
                    .
                  </li>
                  <li>
                    Belsky DW, Caspi A, Corcoran DL, et al. &ldquo;DunedinPACE, a DNA methylation biomarker of the pace of aging.&rdquo; <em>eLife</em>. 2022.{' '}
                    <a
                      className="text-link"
                      href="https://pubmed.ncbi.nlm.nih.gov/35029144/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      PMID 35029144
                    </a>
                    .
                  </li>
                </ul>
                <ul className="editorial-points">
                  <li>
                    <strong>Population estimates, not personal prophecies:</strong> Every biological age score reflects statistical associations in research cohorts. None can predict an individual&apos;s exact lifespan or diagnose disease.
                  </li>
                  <li>
                    <strong>Educational scope:</strong> Discuss lab results, screening schedules, and exercise or supplement changes with a qualified healthcare professional.
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>

        <ArticleFunnelStack
          slot="blood_panel"
          silo="longevity"
          sourcePath="/articles/biological-vs-chronological-age"
        />
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <div>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Interactive calculator</span>
              <strong>PhenoAge Calculator (US units)</strong>
            </Link>
            <Link href="/tests">
              <span>Test comparison</span>
              <strong>Compare US biological age lab tests</strong>
            </Link>
            <Link href="/articles/hs-crp-blood-test-normal-range">
              <span>Lab marker guide</span>
              <strong>hs-CRP normal range &amp; unit converter</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
