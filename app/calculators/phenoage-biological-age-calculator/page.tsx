import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import PhenoAgeExplorer from '@/components/atlas/phenoage-explorer';
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import VideoEmbed from '@/components/funnel/VideoEmbed';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import { RecentGuides } from '@/components/hubs/GuideShelf';
import {
  breadcrumbListSchema,
  faqPageSchema,
  medicalWebPageSchema,
  pageMetadata,
  softwareApplicationSchema,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';

const path = '/calculators/phenoage-biological-age-calculator';
const title = 'Biological Age Calculator: Free Levine PhenoAge Blood Test (US Units)';
const description =
  'Calculate your clinical PhenoAge biological age using 9 routine blood biomarkers. Supports US conventional and SI units, with plain-English marker explanations.';

const baseMetadata = pageMetadata(title, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'biological age calculator',
    'phenoage calculator',
    'levine phenoage calculator',
    'biological age test',
    'biological vs chronological age',
    'US units PhenoAge',
    'Quest Labcorp blood markers',
    'clinical phenotypic age',
  ],
};

const biomarkerRows = [
  {
    marker: 'Albumin',
    system: 'Liver synthesis & nutritional reserve',
    panel: 'CMP (Comprehensive Metabolic Panel)',
    units: 'US: g/dL · SI: g/L (multiply g/dL × 10)',
    moves: 'Falls during systemic inflammation, liver disease, or poor protein intake; higher values pull PhenoAge lower.',
  },
  {
    marker: 'Creatinine',
    system: 'Kidney filtration & muscle turnover',
    panel: 'CMP',
    units: 'US: mg/dL · SI: µmol/L (multiply mg/dL × 88.4)',
    moves: 'Rises with reduced kidney clearance, dehydration, high muscle mass, or creatine supplementation.',
  },
  {
    marker: 'Glucose',
    system: 'Metabolic & glycemic regulation',
    panel: 'CMP (fasting preferred)',
    units: 'US: mg/dL · SI: mmol/L (divide mg/dL ÷ 18.0182)',
    moves: 'Rises after meals, poor sleep, stress, or insulin resistance; higher fasting glucose raises PhenoAge.',
  },
  {
    marker: 'hs-CRP (C-reactive protein)',
    system: 'Systemic inflammation',
    panel: 'Separate hs-CRP or standard CRP order',
    units: 'Formula US: mg/dL · Quest/Labcorp often print mg/L (divide mg/L ÷ 10 for mg/dL, or switch to SI)',
    moves: 'Spikes sharply with colds, infections, recent hard workouts, or chronic inflammation. Must be > 0.',
  },
  {
    marker: 'Lymphocyte %',
    system: 'Adaptive immune cell share',
    panel: 'CBC with differential',
    units: 'US: % · SI: % (percentage, not absolute count)',
    moves: 'Shifts during viral or bacterial illness and physiological stress; lower percentage raises PhenoAge.',
  },
  {
    marker: 'MCV (Mean Cell Volume)',
    system: 'Average red blood cell size',
    panel: 'CBC',
    units: 'US: fL · SI: fL (identical)',
    moves: 'Increases with vitamin B12 or folate deficiency, alcohol intake, or certain medications.',
  },
  {
    marker: 'RDW-CV',
    system: 'Red blood cell size variation',
    panel: 'CBC (use RDW-CV, not RDW-SD)',
    units: 'US: % · SI: % (identical)',
    moves: 'Carries a strong upward weight in PhenoAge; rises with iron/nutrient gaps or chronic stress.',
  },
  {
    marker: 'Alkaline Phosphatase (ALP)',
    system: 'Liver, bile duct & bone turnover',
    panel: 'CMP',
    units: 'US: U/L · SI: U/L (identical)',
    moves: 'Shifts with hepatobiliary stress, vitamin D status, bone remodeling, or recent fractures.',
  },
  {
    marker: 'White Blood Cells (WBC)',
    system: 'Total immune cell load',
    panel: 'CBC',
    units: 'US: 10³/µL · SI: 10⁹/L (same number)',
    moves: 'Rises during acute infection, smoking, poor sleep, or chronic inflammatory strain.',
  },
];

const clockComparisonRows = [
  {
    model: 'Clinical PhenoAge (Blood)',
    cost: 'Often covered in annual physicals; ~$35–$120 US cash-pay for CBC + CMP + hs-CRP',
    turnaround: '1–3 business days at Quest or Labcorp',
    acuteSensitivity: 'High — recent illness, dehydration, or heavy training can temporarily shift CRP, WBC, and glucose',
    predicts: 'Mortality-risk patterns calibrated to US NHANES survey cohorts using 9 routine blood markers',
  },
  {
    model: 'Horvath (353-CpG DNAm)',
    cost: 'Typically ~$300–$500 via US at-home methylation kits (varies by provider)',
    turnaround: '3–6 weeks after lab receipt',
    acuteSensitivity: 'Low to moderate — tracks longer-term tissue methylation patterns',
    predicts: 'Primarily chronological age across multiple tissues; weaker mortality prediction than newer clocks',
  },
  {
    model: 'GrimAge (DNAm)',
    cost: 'Typically included in ~$329–$499 US epigenetic aging panels',
    turnaround: '3–6 weeks after lab receipt',
    acuteSensitivity: 'Low to moderate — slower to move over short windows',
    predicts: 'Plasma-protein methylation surrogates and smoking history tuned to time-to-death risk',
  },
  {
    model: 'DunedinPACE (DNAm)',
    cost: 'Typically bundled in ~$329–$499 US epigenetic aging panels',
    turnaround: '3–6 weeks after lab receipt',
    acuteSensitivity: 'Low — designed to estimate a multi-organ pace across longitudinal data',
    predicts: 'Estimated rate of biological aging per calendar year based on the Dunedin birth cohort',
  },
];

const faqItems = [
  {
    question: 'What is the difference between biological age and chronological age?',
    answer:
      'Chronological age counts the calendar years since your birth date. Biological age estimates how your body is functioning relative to population mortality and health-risk patterns using blood biomarkers (like Clinical PhenoAge) or DNA methylation. Two 60-year-olds with identical birthdays can have very different biological age estimates depending on inflammation, glucose, and organ markers.',
  },
  {
    question: 'Does Quest or Labcorp include all 9 PhenoAge markers in an annual physical?',
    answer:
      'Usually 8 of the 9 markers appear automatically when your doctor orders a Comprehensive Metabolic Panel (CMP) and a Complete Blood Count (CBC) with differential. The one marker frequently left off routine annual panels is C-reactive protein (hs-CRP), which typically must be requested separately.',
  },
  {
    question: 'Why does my hs-CRP number look ten times too high in US Conventional mode?',
    answer:
      'Many US labs—including Quest Diagnostics and Labcorp—print hs-CRP in mg/L, while the original Levine et al. (2018) PhenoAge formula converts CRP into mg/dL before applying the natural logarithm. If your lab report says mg/L, either divide that number by 10 for US Conventional mode or toggle the calculator to SI (International) units.',
  },
  {
    question: 'Should I fast before drawing blood for clinical PhenoAge?',
    answer:
      'Fasting for 8 to 12 hours (water allowed) keeps glucose and metabolic readings comparable from one draw to the next. Avoid scheduling a draw during an active cold, right after a hard workout, or when dehydrated, because temporary spikes in CRP, WBC, or creatinine can skew the estimate.',
  },
  {
    question: 'Is my bloodwork uploaded or saved when I use this calculator?',
    answer:
      'No. All unit conversions and Levine model calculations run strictly inside your browser memory. Nothing you enter into the PhenoAge fields is transmitted to our servers, logged, or sent to any AI service.',
  },
];

const structuredData = [
  softwareApplicationSchema({
    name: 'Free PhenoAge Calculator (US Units)',
    description,
    path,
    applicationCategory: 'HealthApplication',
  }),
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    reviewerId: 'andrei-ilnitski',
    about: 'Clinical Phenotypic Age (PhenoAge) Blood Biomarkers',
  }),
  faqPageSchema(faqItems),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Free PhenoAge Calculator', path },
  ]),
];

export default function PhenoAgeCalculatorPage() {
  return (
    <main id="main" data-page={path} className="atlas atlas-compact calc-flagship-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <div className="atlas-container">
        <AffiliateDisclosure compact />

        <header className="atlas-heading">
          <div className="atlas-heading-copy">
            <h1>
              Free PhenoAge <em>Calculator.</em>
            </h1>
            <p className="atlas-lead">
              Estimate your clinical biological age from 9 routine US blood biomarkers using the published Levine et al. (2018) formula. Pre-set to US conventional units with a one-click SI toggle; values stay in your browser.
            </p>
          </div>
        </header>

        <MedicalReviewerBadge reviewerId="andrei-ilnitski" lastUpdated="December 19, 2026" />

        <PhenoAgeExplorer
          defaultUnits="conventional"
          showResultFunnel
          sourcePath={path}
        />

        <div className="calc-below-fold">
          <section className="article-section" aria-labelledby="answer-first-heading">
            <h2 id="answer-first-heading">What this PhenoAge estimate tells you</h2>
            <p className="calc-answer-summary">
              Clinical PhenoAge is a published biological age model (Levine et al., 2018;{' '}
              <a
                className="text-link"
                href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                target="_blank"
                rel="noopener noreferrer"
              >
                PMID 29676998
              </a>
              ) that converts chronological age plus nine routine blood biomarkers from standard metabolic and blood-count panels into an estimated risk-equivalent age in years. It reflects population-level mortality patterns in US NHANES cohorts—not a DNA clock, medical diagnosis, or personal lifespan forecast.
            </p>
            <p>
              Missing one of the markers or wondering whether an annual longevity subscription is worth paying for? Read our{' '}
              <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                PhenoAge blood test panel comparison
              </Link>{' '}
              or explore the full method breakdown in{' '}
              <Link className="text-link" href="/articles/phenoage-biological-age">
                what PhenoAge can really tell you
              </Link>.
            </p>
          </section>

          <section className="article-section" aria-labelledby="reference-table-heading">
            <h2 id="reference-table-heading">9-biomarker US reference &amp; Quest/Labcorp units</h2>
            <p>
              Double-check units printed on your PDF lab report before calculating. Two conversions trip people up most often: Quest and Labcorp frequently display hs-CRP in <strong>mg/L</strong> rather than <strong>mg/dL</strong>, and CBC reports sometimes list both RDW-CV (%) and RDW-SD (fL).
            </p>
            <div className="article-table-wrap">
              <div
                className="article-table-scroll"
                tabIndex={0}
                role="region"
                aria-label="9 PhenoAge blood biomarkers, US lab panels, and unit conversions"
              >
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Biomarker</th>
                      <th scope="col">US Lab Panel</th>
                      <th scope="col">US Unit vs. SI Conversion</th>
                      <th scope="col">Why It Moves PhenoAge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {biomarkerRows.map((row) => {
                      const panelTag = row.panel.startsWith('CMP')
                        ? 'cmp'
                        : row.panel.startsWith('CBC')
                          ? 'cbc'
                          : 'crp';
                      const [usPart, siPart] = row.units.split(' · ');
                      return (
                        <tr key={row.marker}>
                          <th scope="row">
                            <span className="biomarker-name">{row.marker}</span>
                            <span className="biomarker-system">{row.system}</span>
                          </th>
                          <td>
                            <span className={`lab-panel-pill lab-panel-${panelTag}`}>
                              {row.panel.split(' (')[0]}
                            </span>
                            {row.panel.includes('(') ? (
                              <span className="lab-panel-note">
                                {row.panel.slice(row.panel.indexOf('(') + 1, row.panel.lastIndexOf(')'))}
                              </span>
                            ) : null}
                          </td>
                          <td>
                            <div className="lab-unit-pair">
                              <span className="lab-unit-us">{usPart}</span>
                              {siPart ? <span className="lab-unit-si">{siPart}</span> : null}
                            </div>
                          </td>
                          <td>{row.moves}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="article-section" aria-labelledby="clock-comparison-heading">
            <h2 id="clock-comparison-heading">Clinical PhenoAge vs. DNA methylation clocks</h2>
            <p>
              A blood-chemistry score and an epigenetic methylation test measure different biology on different budgets. Before spending hundreds of dollars on an at-home kit, compare typical US costs, turnaround times, and what each model was trained to predict. Prices fluctuate by provider—always verify current US fees before ordering.
            </p>
            <div className="article-table-wrap">
              <div
                className="article-table-scroll"
                tabIndex={0}
                role="region"
                aria-label="Comparison of clinical PhenoAge versus DNA methylation clocks"
              >
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Model</th>
                      <th scope="col">Typical US cost</th>
                      <th scope="col">Turnaround</th>
                      <th scope="col">Sensitivity to acute illness</th>
                      <th scope="col">What it actually predicts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clockComparisonRows.map((row) => (
                      <tr key={row.model}>
                        <th scope="row">{row.model}</th>
                        <td>{row.cost}</td>
                        <td>{row.turnaround}</td>
                        <td>{row.acuteSensitivity}</td>
                        <td>{row.predicts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="article-section" aria-labelledby="video-explainer-heading">
            <h2 id="video-explainer-heading">Short explainer: how clinical PhenoAge works</h2>
            <VideoEmbed
              youtubeId="BrDmYRwmWpg"
              title="Can a Routine Blood Test Measure Biological Age? (PhenoAge Explained)"
              description="A concise breakdown of Levine et al. (2018) clinical PhenoAge, the nine routine blood biomarkers it uses, and why a single blood draw is a risk estimate rather than a personal clock."
              uploadDate="2026-12-18"
              articleUrl="https://gerontology.app/articles/phenoage-biological-age"
              orientation="portrait"
              highlights={[
                'Explains all 9 biomarkers from routine CBC, CMP & hs-CRP orders',
                'Flags the #1 unit mistake: Quest/Labcorp mg/L vs. formula mg/dL',
                'Clarifies risk-equivalent snapshot vs. DNA methylation pace',
              ]}
            />
          </section>

          <section className="article-section" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently asked questions</h2>
            <BeFaqAccordion items={faqItems} defaultOpenId={null} className="calc-faq-accordion" />
          </section>

          <ArticleFunnelStack
            silo="longevity"
            slot="blood_panel"
            sourcePath={path}
          />

          <section className="article-section" aria-labelledby="sources-heading">
            <h2 id="sources-heading">Primary source &amp; limitations</h2>
            <div className="article-limitations-box">
              <p>
                Levine ME, Lu AT, Quach A, et al. &ldquo;An epigenetic biomarker of aging for lifespan and healthspan.&rdquo; <em>Aging (Albany NY)</em>. 2018;10(4):573–591.{' '}
                <a
                  className="text-link"
                  href="https://doi.org/10.18632/aging.101414"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  doi:10.18632/aging.101414
                </a>{' '}
                ·{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PMID 29676998
                </a>
                . Original precision coefficients match the authors&apos; BioAge R implementation (<code>orig = TRUE</code>).
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Educational only:</strong> This calculator does not diagnose disease, replace primary-care lab interpretation, or recommend treatments.
                </li>
                <li>
                  <strong>Difference vs. pace:</strong> The displayed PhenoAge minus chronological age gap is a raw difference, not a population-adjusted acceleration residual or DunedinPACE-style aging rate.
                </li>
                <li>
                  <strong>Related reading:</strong>{' '}
                  <Link className="text-link" href="/articles/phenoage-biological-age">
                    What PhenoAge can really tell you
                  </Link>{' '}
                  ·{' '}
                  <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                    Quest &amp; Labcorp PhenoAge blood test panel guide
                  </Link>.
                </li>
              </ul>
            </div>
          </section>
          <RecentGuides silos={['tests', 'longevity']} />
        </div>
      </div>
    </main>
  );
}
