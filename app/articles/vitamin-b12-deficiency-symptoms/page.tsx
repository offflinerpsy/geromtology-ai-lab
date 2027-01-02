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
import { faqPageSchema, medicalWebPageSchema, pageMetadata, SITE_ORIGIN, speakableSchema } from '@/lib/seo';

const path = '/articles/vitamin-b12-deficiency-symptoms';
const pageTitle = 'Vitamin B12 Deficiency Symptoms & US Lab Cutoffs (pg/mL)';
const headline = 'Vitamin B12 deficiency symptoms: US pg/mL lab tiers and confirmatory markers';
const description =
  'Recognize early vitamin B12 deficiency symptoms — fatigue, tingling, and brain fog — and read US serum B12 (pg/mL), MMA, and homocysteine thresholds.';
const heroUrl = `${SITE_ORIGIN}/images/articles/vitamin-b12-deficiency-symptoms.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'vitamin b12 deficiency symptoms',
    'vitamin b12 normal range pg/mL',
    'borderline b12 methylmalonic acid',
    'low b12 fatigue tingling',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Unlabeled amber dropper bottle on cotton paper beside whole eggs and fresh thyme' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Unlabeled amber dropper bottle on cotton paper beside whole eggs and fresh thyme' }],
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
  about: 'Vitamin B12 cobalamin deficiency symptoms and US laboratory testing',
});

const faqItems = [
  {
    question: 'What serum vitamin B12 level is considered borderline on US lab reports?',
    answer:
      'Many US labs report total serum B12 in pg/mL. Values below 200 pg/mL generally confirm deficiency, while results between 200 and 300 pg/mL are often treated as borderline — especially in older adults or people with symptoms — prompting follow-up testing with methylmalonic acid (MMA) (PMID 23301732).',
  },
  {
    question: 'Can you have vitamin B12 deficiency symptoms without anemia?',
    answer:
      'Yes. Neurological and cognitive changes — numbness or tingling in hands and feet, balance trouble, fatigue, or forgetfulness — frequently appear before red blood cells enlarge (high MCV) or hemoglobin drops (PMID 15289425).',
  },
  {
    question: 'Who is most at risk for low vitamin B12 in the United States?',
    answer:
      'Risk rises in adults over 50 (lower stomach acid reduces food-bound absorption), vegans and strict vegetarians, people on long-term metformin or acid-suppressing drugs (PPIs or H2 blockers), and anyone with celiac disease, Crohn disease, or prior bariatric surgery.',
  },
  {
    question: 'Why do doctors check methylmalonic acid (MMA) alongside serum B12?',
    answer:
      'Total serum B12 measures both active and inactive carrier-bound vitamin. MMA builds up inside cells when functional B12 is actually low, helping clarify gray-zone serum readings between 200 and 350 pg/mL.',
  },
];

const toc = [
  { id: 'early-symptoms', label: 'Symptoms people miss early' },
  { id: 'us-b12-table', label: 'US pg/mL & MMA reference table' },
  { id: 'high-risk-groups', label: 'Common causes of low absorption' },
  { id: 'food-and-testing', label: 'Testing before supplementing' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function VitaminB12DeficiencySymptomsPage() {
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
              <BreadcrumbItem><BreadcrumbLink asChild><Link href="/healthy-aging">Healthy Aging</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>Vitamin B12 Deficiency Symptoms</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Supplements Audited · Updated January 2, 2027</p>
              <h1>Vitamin <em>B12 deficiency</em> symptoms: US pg/mL tiers and confirmatory tests</h1>
              <p className="page-lead">
                Low vitamin B12 rarely shouts at first — mild fatigue, hand or foot tingling, and slower recall can show up months before anemia appears on a routine CBC. Here is how US clinicians read total B12 alongside MMA and MCV.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/phenoage-biological-age-calculator" variant="primary" size="md" arrow>
                  Review MCV &amp; RDW in PhenoAge
                </BeButton>
                <BeButton href="/tests" variant="secondary" size="md">
                  Compare US Blood Panels
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/vitamin-b12-deficiency-symptoms.jpg"
                alt="Unlabeled amber dropper bottle on cotton paper beside whole eggs and fresh thyme"
                width={1200}
                height={675}
                style={{ width: '100%', height: 'auto', borderRadius: '6px', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container article-layout">
        <aside className="article-sidebar">
          <ArticleToc items={toc} />
        </aside>
        <article className="article-body">
          <AffiliateDisclosure />
          <ArticleTakeawayBox label="Answer-First Summary">
            <p>
              Vitamin B12 deficiency commonly causes fatigue, tingling or numbness in hands and feet, balance changes, sore tongue, and slowed concentration — often without anemia (PMID 23301732). On US labs, serum B12 below 200 pg/mL points to deficiency, while 200–300 pg/mL is borderline and best clarified with methylmalonic acid (MMA) before assuming stores are adequate.
            </p>
          </ArticleTakeawayBox>

          <h2 id="early-symptoms">Early symptoms people often attribute to stress or aging</h2>
          <p>
            Vitamin B12 supports red blood cell formation, DNA synthesis, and the myelin sheath insulating peripheral nerves. Because liver reserves last months to years, depletion tends to creep up slowly.
          </p>
          <p>
            Clinical reviews note three overlapping clusters: energy and blood signs (fatigue, pale skin, shortness of breath), nerve signs (symmetric pins-and-needles in fingers or toes, unsteady gait), and mood or cognitive shifts (low mood, forgetfulness, irritability) (PMID 15289425; PMID 15189123).
          </p>

          <h2 id="us-b12-table">US vitamin B12 &amp; confirmatory marker tiers</h2>
          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="US vitamin B12 reference tiers table">
              <table>
                <thead>
                  <tr>
                    <th>Marker (US units)</th>
                    <th>Borderline / Deficient Zone</th>
                    <th>Clinical interpretation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Serum Vitamin B12</strong><br /><small>pg/mL (1 pg/mL ≈ 0.738 pmol/L)</small></td>
                    <td>&lt; 200 pg/mL deficient · 200–300 pg/mL borderline</td>
                    <td>Low total level; gray zone warrants MMA check</td>
                  </tr>
                  <tr>
                    <td><strong>Methylmalonic Acid (MMA)</strong><br /><small>nmol/L or µmol/L</small></td>
                    <td>Above lab upper limit (~&gt; 271–370 nmol/L)</td>
                    <td>Most specific marker for cellular B12 shortfall (check kidney function)</td>
                  </tr>
                  <tr>
                    <td><strong>Homocysteine</strong><br /><small>µmol/L</small></td>
                    <td>&gt; 15 µmol/L (varies by assay)</td>
                    <td>Elevates in B12, folate, or vitamin B6 deficiency</td>
                  </tr>
                  <tr>
                    <td><strong>MCV (from routine CBC)</strong><br /><small>fL</small></td>
                    <td>&gt; 100 fL (macrocytosis)</td>
                    <td>Classic late clue — may still stay normal in early nerve symptoms</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <InlineToolCTA
            silo="tests"
            title="Pair B12 with your CBC indices"
            description="See how MCV, RDW, and systemic inflammation interact in US conventional units inside the free PhenoAge calculator."
            ctaLabel="Open PhenoAge Calculator"
            href="/calculators/phenoage-biological-age-calculator"
          />

          <h2 id="high-risk-groups">Common absorption blockers (beyond diet alone)</h2>
          <p>
            Even meat eaters can develop low B12 when stomach acid or intrinsic factor drops. Long-term proton pump inhibitors (PPIs), H2 blockers, and diabetes medication metformin (see our <Link href="/articles/metformin-and-b12">metformin and B12 guide</Link>) are among the most frequent reversible contributors in US adults. Plant-forward eaters should check <Link href="/articles/vitamin-b12-foods">natural and fortified B12 food sources</Link>.
          </p>

          <h2 id="food-and-testing">Why to test before taking high-dose B12</h2>
          <p>
            Over-the-counter B12 supplements quickly push total serum B12 above 800–1,000 pg/mL, which can mask an underlying absorption disorder such as pernicious anemia or celiac disease if bloodwork is drawn afterward. Always verify baseline levels with your clinician first, and never rely on blood tests alone to diagnose nerve conditions.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/23301732/" target="_blank" rel="noopener noreferrer">Stabler (2013), N Engl J Med — Clinical practice: Vitamin B12 deficiency (PMID 23301732)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/15289425/" target="_blank" rel="noopener noreferrer">Andrès et al. (2004), CMAJ — Vitamin B12 (cobalamin) deficiency in elderly patients (PMID 15289425)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/15189123/" target="_blank" rel="noopener noreferrer">Stabler &amp; Allen (2004), Annu Rev Nutr — Vitamin B12 deficiency as a worldwide problem (PMID 15189123)</a></li>
          </ul>

          <ArticleFunnelStack silo="tests" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
