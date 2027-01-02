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

const path = '/articles/ferritin-normal-range';
const pageTitle = 'Ferritin Normal Range: US Lab Units, Low vs. High Causes';
const headline = 'Ferritin normal range: US ng/mL tiers, low stores, and inflammation spikes';
const description =
  'Read serum ferritin (ng/mL) on Quest or Labcorp reports: why low ferritin signals depleted iron stores before anemia, and why inflammation raises ferritin falsely.';
const heroUrl = `${SITE_ORIGIN}/images/articles/ferritin-normal-range.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'ferritin normal range',
    'low ferritin normal hemoglobin',
    'high ferritin inflammation',
    'serum ferritin ng/mL',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Unlabeled glass blood tube on warm cotton paper beside a ceramic cup and iron leaf' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Unlabeled glass blood tube on warm cotton paper beside a ceramic cup and iron leaf' }],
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
  about: 'Serum ferritin iron storage blood testing',
});

const faqItems = [
  {
    question: 'What is a typical adult ferritin reference range in US labs?',
    answer:
      'US reference intervals vary by laboratory assay, age, and sex, commonly spanning roughly 15–150 ng/mL (or µg/L, numerically identical) for adult women and 30–400 ng/mL for adult men. Clinical hematology reviews note that values below 30 ng/mL strongly suggest depleted iron stores in non-inflamed adults (PMID 18835072).',
  },
  {
    question: 'Can ferritin be low while hemoglobin on my CBC looks normal?',
    answer:
      'Yes. Ferritin reflects stored iron and falls first — often causing fatigue or shedding — before hemoglobin drops enough to show anemia on a routine CBC. Pairing ferritin with serum iron, TIBC/transferrin saturation, and CBC indices helps clarify the stage.',
  },
  {
    question: 'Why can high ferritin be misleading during illness or liver strain?',
    answer:
      'Ferritin is an acute-phase reactant. Infection, chronic systemic inflammation, liver disease, heavy alcohol intake, or metabolic syndrome can elevate serum ferritin even when true iron stores are normal or low (PMID 20304033). Clinicians frequently check hs-CRP and transferrin saturation alongside ferritin.',
  },
  {
    question: 'Is ng/mL the same as µg/L for ferritin?',
    answer:
      'Yes. For serum ferritin, 1 ng/mL equals 1 µg/L numerically — no conversion multiplier is needed when comparing US and European reports.',
  },
];

const toc = [
  { id: 'what-ferritin-measures', label: 'Stored iron vs. hemoglobin' },
  { id: 'us-range-table', label: 'US ng/mL context table' },
  { id: 'inflammation-trap', label: 'Why inflammation raises ferritin' },
  { id: 'questions-for-doctor', label: 'Next markers to pair' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function FerritinNormalRangePage() {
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
              <BreadcrumbItem><BreadcrumbPage>Ferritin Normal Range</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">US Lab Marker Guide · Updated January 2, 2027</p>
              <h1><em>Ferritin</em> normal range: US ng/mL tiers, low stores, and inflammation spikes</h1>
              <p className="page-lead">
                Ferritin tracks how much iron your body keeps in reserve — yet acute illness or metabolic inflammation can push it upward and mask deficiency. Here is how clinicians read ferritin alongside hs-CRP and your CBC.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/articles/hs-crp-blood-test-normal-range" variant="primary" size="md" arrow>
                  Check hs-CRP Inflammation Guide
                </BeButton>
                <BeButton href="/laboratory/ask?q=How%20does%20systemic%20inflammation%20affect%20serum%20ferritin%20interpretation%20in%20iron%20deficiency%3F" variant="secondary" size="md">
                  Ask Evidence Copilot (PubMed)
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/ferritin-normal-range.jpg"
                alt="Unlabeled glass blood tube with muted burgundy stopper on cotton paper beside ceramic cup"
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
              Serum ferritin (reported in ng/mL on US labs, identical numerically to µg/L) estimates stored body iron. Clinical reviews note that ferritin below 30 ng/mL indicates depleted iron stores in otherwise healthy adults, even when hemoglobin stays normal (PMID 18835072). Elevated ferritin often reflects inflammation, liver strain, or acute illness rather than excess iron alone (PMID 20304033).
            </p>
          </ArticleTakeawayBox>

          <h2 id="what-ferritin-measures">Stored iron vs. circulating hemoglobin</h2>
          <p>
            Think of hemoglobin as iron actively carrying oxygen in red blood cells, while ferritin reflects the iron reserve stored mainly in the liver and macrophages. Depletion unfolds in stages: ferritin drops first, transferrin saturation falls next, and hemoglobin drops last.
          </p>

          <h2 id="us-range-table">US lab ferritin context table (ng/mL = µg/L)</h2>
          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="US lab ferritin context table">
              <table>
                <thead>
                  <tr><th>Ferritin (ng/mL)</th><th>Context in non-inflamed adults</th><th>What clinicians pair with it</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Below 15 ng/mL</strong></td><td>Consistent with iron deficiency</td><td>CBC (MCV, RDW, hemoglobin), source evaluation</td></tr>
                  <tr><td><strong>15 to 29 ng/mL</strong></td><td>Low / depleted iron stores</td><td>Transferrin saturation, symptoms, menstrual/GI history</td></tr>
                  <tr><td><strong>30 to 150 ng/mL</strong></td><td>Common adult reserve range</td><td>Compare against prior trend &amp; hs-CRP</td></tr>
                  <tr><td><strong>Above lab upper limit</strong></td><td>Inflammation, liver injury, alcohol, or iron overload</td><td>Transferrin saturation, hs-CRP, ALT/AST</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <InlineToolCTA
            silo="tests"
            title="Compare your CBC & inflammation markers together"
            description="Review RDW, MCV, and hs-CRP in US conventional units inside our PhenoAge biological age calculator."
            ctaLabel="Open PhenoAge Calculator"
            href="/calculators/phenoage-biological-age-calculator"
          />

          <h2 id="inflammation-trap">Why inflammation raises ferritin falsely</h2>
          <p>
            Because ferritin behaves as an acute-phase protein, a recent respiratory infection, joint flare, chronic kidney disease, or metabolic liver fat can elevate ferritin above 100 ng/mL even while true iron stores are shrinking (PMID 9028338; PMID 20304033). Measuring soluble transferrin receptor (sTfR) or pairing ferritin with hs-CRP and transferrin saturation helps clinicians separate inflammation from genuine iron overload.
          </p>

          <h2 id="questions-for-doctor">Never self-supplement iron from one lab line</h2>
          <p>
            Excess iron accumulates in organs and is harmful in conditions like hereditary hemochromatosis. Always ask a clinician to review ferritin alongside transferrin saturation, CBC indices (see our <Link href="/articles/high-rdw-blood-test-meaning">High RDW &amp; MCV guide</Link>), and any underlying reason for blood loss or inflammation before starting high-dose iron supplements.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/18835072/" target="_blank" rel="noopener noreferrer">Knovich et al. (2009), Blood Rev — Ferritin for the clinician (PMID 18835072)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/20304033/" target="_blank" rel="noopener noreferrer">Wang et al. (2010), Biochim Biophys Acta — Serum ferritin: past, present and future (PMID 20304033)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/9028338/" target="_blank" rel="noopener noreferrer">Punnonen et al. (1997), Blood — Soluble transferrin receptor vs. serum ferritin in iron deficiency (PMID 9028338)</a></li>
          </ul>

          <ArticleFunnelStack silo="tests" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
