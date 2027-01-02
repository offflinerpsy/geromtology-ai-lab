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
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleTakeawayBox from '@/components/editorial/ArticleTakeawayBox';
import ArticleToc from '@/components/editorial/ArticleToc';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import BeButton from '@/components/motion/BeButton';
import ParallaxStoryBanner from '@/components/articles/ParallaxStoryBanner';
import { faqPageSchema, medicalWebPageSchema, pageMetadata, SITE_ORIGIN, speakableSchema } from '@/lib/seo';

const path = '/articles/triglyceride-to-hdl-ratio-explained';
const pageTitle = 'TG/HDL Ratio Explained: US Cutoffs, Units & ApoB Context';
const headline = 'Triglyceride-to-HDL ratio explained: US mg/dL cutoffs and ApoB context';
const description =
  'How to interpret the triglyceride-to-HDL cholesterol ratio in US mg/dL units vs. SI mmol/L, what clinical studies show about insulin resistance and small dense LDL, and why ApoB still matters.';
const heroUrl = `${SITE_ORIGIN}/images/articles/triglyceride-to-hdl-ratio-explained.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'triglyceride to hdl ratio',
    'tg hdl ratio normal range',
    'tg hdl ratio mg dl vs mmol l',
    'triglyceride hdl ratio insulin resistance apob',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Two clinical glass serum vials holding golden translucent liquid beside a slate ceramic tray' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Two clinical glass serum vials holding golden translucent liquid beside a slate ceramic tray' }],
  },
};

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  url: `${SITE_ORIGIN}${path}`,
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_ORIGIN}${path}` },
  image: [{ '@type': 'ImageObject', url: heroUrl, width: 1200, height: 675 }],
  speakable: speakableSchema(['h1', '.ed-takeaway-body p']),
  author: { '@type': 'Organization', name: 'Gerontology.app', url: `${SITE_ORIGIN}/` },
  publisher: { '@type': 'Organization', name: 'Gerontology.app', url: `${SITE_ORIGIN}/` },
};

const medicalSchema = medicalWebPageSchema({
  title: pageTitle,
  description,
  path,
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  about: 'Triglyceride to HDL cholesterol ratio, insulin resistance, and ApoB particle risk',
});

const faqItems = [
  {
    question: 'What is a typical US TG/HDL ratio cutoff in mg/dL?',
    answer:
      'In US conventional units (mg/dL), McLaughlin et al. (2005, PMID 16054467) reported an optimal TG/HDL cutoff of 3.5 for identifying insulin resistance and small, dense LDL particles. Subsequent sex-specific European-ancestry analysis (Salazar et al., 2012, PMID 22449634) found >2.5 in women and >3.5 in men flagged comparable cardiometabolic risk. Cutoffs vary by ancestry and cannot diagnose disease alone.',
  },
  {
    question: 'Why do US mg/dL cutoffs fail on Canadian or European mmol/L lab reports?',
    answer:
      'Triglycerides and HDL-C use different molar conversion factors (88.57 for triglycerides vs. 38.67 for HDL-C). As a result, a TG/HDL ratio calculated in mmol/L is about 0.4366 times the mg/dL ratio. A US value of 3.5 mg/dL/mg/dL corresponds to roughly 1.53 in mmol/L.',
  },
  {
    question: 'Does a low TG/HDL ratio replace an ApoB blood test?',
    answer:
      'No. While TG/HDL correlates with insulin resistance and small LDL particle size, direct atherogenic particle burden is captured more completely by apolipoprotein B (ApoB) or non-HDL cholesterol. Large meta-analyses and cohort studies (Boekholdt et al., 2012, PMID 22453571; Wilkins et al., 2016, PMID 26791067) show ApoB adds risk context when LDL-C and particle counts diverge.',
  },
  {
    question: 'Should triglycerides be drawn fasting?',
    answer:
      'Fasting for 9–12 hours reduces post-meal triglyceride spikes and produces a steadier TG/HDL ratio for longitudinal comparisons. Non-fasting panels remain useful for general screening, though a recent high-fat or high-sugar meal or alcohol intake can raise triglycerides temporarily.',
  },
];

const toc = [
  { id: 'what-tg-hdl-measures', label: 'What TG/HDL reveals' },
  { id: 'us-vs-si-table', label: 'US mg/dL vs. SI mmol/L table' },
  { id: 'apob-context', label: 'Why ApoB & non-HDL still matter' },
  { id: 'limitations', label: 'Limitations & unit traps' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function TriglycerideHdlExplainedPage() {
  return (
    <main id="main" className="inner-page article-editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faqItems)).replace(/</g, '\\u003c') }} />
      <ArticleReadingProgress />

      <section className="page-hero article-hero-compact">
        <div className="container">
          <Breadcrumb className="page-breadcrumbs">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink asChild><Link href="/tests">Lab Tests</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>TG/HDL Ratio Explained</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Lipid panel evidence · Updated January 2, 2027</p>
              <h1><em>TG/HDL ratio</em> explained: US cutoffs, unit traps &amp; ApoB context</h1>
              <p className="page-lead">
                A standard Quest or Labcorp lipid panel already contains two numbers that reflect insulin sensitivity and LDL particle size — provided you keep the units consistent and know where ApoB adds stronger precision.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/triglyceride-hdl-ratio" variant="primary" size="md" arrow>
                  TG/HDL Ratio Calculator
                </BeButton>
                <BeButton href="/calculators/non-hdl-cholesterol-calculator" variant="secondary" size="md">
                  Non-HDL Calculator
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/triglyceride-to-hdl-ratio-explained.jpg"
                alt="Two glass clinical serum vials with warm golden liquid beside a slate ceramic tray and folded linen cloth"
                width={1200}
                height={675}
                style={{ width: '100%', height: 'auto', borderRadius: '6px', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container article-layout">
        <aside className="article-aside">
          <ArticleToc items={toc} />
        </aside>
        <article className="article-body">
          <AffiliateDisclosure />
          <ArticleTakeawayBox label="Answer-First Summary">
            <p>
              The triglyceride-to-HDL cholesterol (TG/HDL) ratio flags insulin resistance and small, dense LDL particles using routine lipid results. In US mg/dL units, clinical studies identify 3.5 (men) and 2.5 (women) as common risk cutoffs (PMID 16054467; PMID 22449634). Cutoffs vary by ancestry and units, and never replace direct ApoB or clinical risk assessment.
            </p>
          </ArticleTakeawayBox>

          <h2 id="what-tg-hdl-measures">Why clinicians look beyond LDL cholesterol alone</h2>
          <p>
            In a fasting lipid panel of 449 apparently healthy adults with steady-state plasma glucose testing and 1,135 adults with LDL particle-diameter measurements, McLaughlin et al. (2005, PMID 16054467) found that the plasma TG/HDL ratio was the strongest routine lipid predictor of insulin resistance and small, dense LDL phenotype.
          </p>
          <p>
            Still, TG/HDL is a metabolic clue rather than a complete atherosclerosis score. Each atherogenic particle (LDL, VLDL, IDL, and Lp(a)) carries one apolipoprotein B (ApoB) protein. When triglycerides stay elevated, cholesterol gets redistributed inside smaller particles, allowing standard LDL cholesterol mass to appear reassuring while particle count climbs.
          </p>

          <h2 id="us-vs-si-table">US mg/dL cutoffs vs. SI mmol/L conversions</h2>
          <ParallaxStoryBanner
            title="Read cholesterol mass, particle burden, and metabolic context together"
            subtitle="Three layers connecting standard Quest/Labcorp lipid ratios with ApoB and unit conversions."
            layers={[
              {
                tag: 'Routine Panel · mg/dL',
                heading: 'LDL-C mass vs. fasting triglycerides',
                detail: 'US Quest and Labcorp reports default to mg/dL. Always confirm fasting state and alcohol history before comparing trends.',
                accent: '#D9A043',
              },
              {
                tag: 'Atherogenic Load · ApoB',
                heading: 'Particle count beats mass guesswork',
                detail: 'High ApoB relative to LDL-C predicted coronary artery calcification in midlife inside the CARDIA cohort (PMID 26791067).',
                accent: '#D45238',
              },
              {
                tag: 'Metabolic Context · TG/HDL',
                heading: 'mg/dL ratio ≠ mmol/L ratio',
                detail: 'Because triglycerides and HDL convert differently, multiply a US mg/dL ratio by 0.4366 before comparing against SI labs.',
                accent: '#34D2B3',
              },
            ]}
            ctaLabel="Inspect Heart & Lipids in 3D Atlas"
            ctaHref="/atlas"
          />

          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="US mg/dL vs SI mmol/L TG/HDL context table">
              <table>
                <thead>
                  <tr><th>TG/HDL Ratio (US mg/dL)</th><th>Equivalent SI Ratio (mmol/L)</th><th>Research context</th><th>What clinicians pair next</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Under 2.0</strong></td>
                    <td>Under ~0.87</td>
                    <td>Typically favorable insulin-sensitivity pattern in research cohorts</td>
                    <td>Check ApoB or non-HDL-C and inherited <Link href="/articles/lipoprotein-a-test">Lp(a)</Link></td>
                  </tr>
                  <tr>
                    <td><strong>2.0 to 3.5</strong></td>
                    <td>~0.87 to ~1.53</td>
                    <td>Borderline / intermediate zone (note 2.5 sex-specific cutoff in women, PMID 22449634)</td>
                    <td>Confirm fasting status, waist-to-height ratio, A1C / fasting insulin</td>
                  </tr>
                  <tr>
                    <td><strong>Above 3.5</strong></td>
                    <td>Above ~1.53</td>
                    <td>Flagged insulin resistance &amp; small, dense LDL in McLaughlin et al. (PMID 16054467)</td>
                    <td>Evaluate HOMA-IR, ApoB, blood pressure, and clinical lifestyle plan</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <InlineToolCTA
            silo="tests"
            title="Compute your exact TG/HDL ratio locally"
            description="Switch seamlessly between US mg/dL and SI mmol/L units inside our zero-upload browser calculator."
            ctaLabel="Open TG/HDL Ratio Calculator"
            href="/calculators/triglyceride-hdl-ratio"
          />

          <h2 id="apob-context">Why ApoB and non-HDL cholesterol remain key anchors</h2>
          <p>
            In the CARDIA multicenter cohort of 2,794 young adults followed for 25 years (Wilkins et al., 2016, PMID 26791067), higher baseline ApoB and discordance between ApoB and LDL-C predicted coronary artery calcium in midlife. Likewise, an individual-patient meta-analysis of 62,154 participants across 8 statin trials (Boekholdt et al., 2012, PMID 22453571) evaluated LDL-C, non-HDL-C, and ApoB side by side for residual cardiovascular event risk on therapy.
          </p>
          <p>
            If your clinician only runs a standard lipid panel, calculating <Link href="/calculators/non-hdl-cholesterol-calculator">non-HDL cholesterol</Link> (total cholesterol minus HDL-C) and TG/HDL adds useful context at zero extra blood-draw cost — and gives you specific questions about whether a one-time ApoB or <Link href="/articles/lipoprotein-a-test">Lp(a)</Link> test fits your risk profile.
          </p>

          <h2 id="limitations">Limitations, ancestry differences &amp; unit traps</h2>
          <p>
            Never apply a single TG/HDL threshold as a standalone diagnosis. Salazar et al. (2012, PMID 22449634; n = 1,102 women and n = 464 men of primarily European ancestry) explicitly noted sensitivity near 40% and specificity near 80%, meaning normal ratios do not rule out insulin resistance and elevated ratios can appear without diabetes. Cutoffs also shift across racial and ethnic groups and after recent meals or alcohol intake.
          </p>
          <p>
            <strong>Educational notice:</strong> This guide reviews peer-reviewed cardiovascular and metabolic literature for educational purposes only and is not medical advice, diagnosis, or treatment. Review abnormal lipid results with a licensed physician.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/16054467/" target="_blank" rel="noopener noreferrer">McLaughlin et al. (2005), Am J Cardiol — TG/HDL ratio predicting insulin resistance and LDL particle diameter (PMID 16054467)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/22449634/" target="_blank" rel="noopener noreferrer">Salazar et al. (2012), Am J Cardiol — Sex-specific TG/HDL cut points and cardiometabolic risk (PMID 22449634)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/26791067/" target="_blank" rel="noopener noreferrer">Wilkins et al. (2016), J Am Coll Cardiol — ApoB/LDL-C discordance and coronary artery calcium, CARDIA (PMID 26791067)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/22453571/" target="_blank" rel="noopener noreferrer">Boekholdt et al. (2012), JAMA — LDL-C, non-HDL-C, and ApoB in statin-treated patients (PMID 22453571)</a></li>
          </ul>

          <ArticleFunnelStack silo="tests" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
