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

const path = '/articles/copper-peptides-for-skin';
const pageTitle = 'Copper Peptides (GHK-Cu) for Skin: Human Evidence & Limits';
const headline = 'Copper peptides (GHK-Cu) for skin: what the evidence supports';
const description =
  'Reviewing GHK-Cu copper peptide skin research: gene-expression data, lab collagen findings, topical vs. cosmetic limits, and how to pair it with sunscreen and retinoids.';
const heroUrl = `${SITE_ORIGIN}/images/articles/copper-peptides-for-skin.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'copper peptides for skin',
    'GHK-Cu serum',
    'copper tripeptide-1 collagen',
    'copper peptides vs retinol',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Amber glass dropper bottle beside copper tray and stone block in morning light' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Amber glass dropper bottle beside copper tray and stone block in morning light' }],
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
  about: 'Topical GHK-Cu copper tripeptide-1 skincare evidence',
});

const faqItems = [
  {
    question: 'Do copper peptides (GHK-Cu) build collagen in human skin?',
    answer:
      'Laboratory and gene-expression reviews (Pickart & Margolina, 2018, PMID 29986520) report that GHK-Cu modulates genes linked to collagen synthesis and tissue remodeling. However, large independent randomized human trials measuring visible wrinkle reduction remain far smaller than those for prescription retinoids or daily broad-spectrum sunscreen.',
  },
  {
    question: 'How does GHK-Cu differ from retinol or tretinoin?',
    answer:
      'Tretinoin and retinol have decades of controlled dermatology trials showing epidermal turnover and photoaging improvements, but can trigger dryness and peeling. Cosmetic copper peptides are generally better tolerated for sensitive barriers, though their topical skin-aging evidence is narrower and heavily influenced by formulation stability.',
  },
  {
    question: 'Can you layer copper peptides with strong acids or pure vitamin C?',
    answer:
      'Formulators often advise separating low-pH L-ascorbic acid or strong exfoliating acids from copper tripeptide-1 serums (for example, vitamin C in the morning with SPF, copper peptides in the evening) to avoid destabilizing the peptide complex or irritating the skin barrier.',
  },
  {
    question: 'Are injectable GHK-Cu peptides approved for cosmetic skin aging?',
    answer:
      'No. FDA-regulated skincare products use topical cosmetic formulations (usually labeled Copper Tripeptide-1). Injectable GHK-Cu preparations sold online lack large human safety and efficacy trials for anti-aging.',
  },
];

const toc = [
  { id: 'what-ghk-cu-is', label: 'What GHK-Cu actually is' },
  { id: 'evidence-table', label: 'Evidence level comparison' },
  { id: 'practical-routine', label: 'Practical layering basics' },
  { id: 'limitations', label: 'Study limitations & safety' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function CopperPeptidesGuidePage() {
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
              <BreadcrumbItem><BreadcrumbPage>Copper Peptides for Skin</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Skin aging evidence · Updated January 2, 2027</p>
              <h1><em>Copper peptides</em> (GHK-Cu) for skin: what the evidence supports</h1>
              <p className="page-lead">
                GHK-Cu shows compelling wound-repair and gene-expression signals in laboratory reviews, yet independent human anti-aging trials remain small. Here is how to weigh cosmetic copper tripeptide-1 alongside sunscreen and retinoids.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/laboratory/ask?q=What%20human%20clinical%20evidence%20exists%20for%20topical%20GHK-Cu%20copper%20peptides%20on%20skin%20collagen%3F" variant="primary" size="md" arrow>
                  Ask Evidence Copilot (PubMed)
                </BeButton>
                <BeButton href="/calculators/phenoage-biological-age-calculator" variant="secondary" size="md">
                  PhenoAge Calculator
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/copper-peptides-for-skin.jpg"
                alt="Amber glass dropper serum bottle on unbleached linen next to a copper tray in morning light"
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
              Topical copper peptides (GHK-Cu, listed on US ingredient labels as Copper Tripeptide-1) are supported mainly by laboratory, gene-expression, and small cosmetic studies rather than large multi-center randomized skin-aging trials (PMID 29986520; PMID 22666519). If you use a gentle serum, treat it as a secondary barrier-friendly addition behind daily SPF 30+ and evidence-backed retinoids.
            </p>
          </ArticleTakeawayBox>

          <h2 id="what-ghk-cu-is">What GHK-Cu actually is</h2>
          <p>
            GHK (glycyl-L-histidyl-L-lysine) is a naturally occurring human tripeptide that binds copper ions to form GHK-Cu. In plasma, researchers have observed that circulating GHK levels decline substantially between early adulthood and age 60 (Pickart &amp; Margolina, 2012, PMID 22666519).
          </p>
          <p>
            In cell-culture and gene-profiling analyses, GHK-Cu interacts with remodeling pathways tied to antioxidant enzymes, collagen turnover, and tissue repair (PMID 29986520). That biological plausibility explains the skincare boom — though a cellular pathway alone never proves an over-the-counter dropper bottle reverses photoaging on a human face.
          </p>

          <h2 id="evidence-table">Evidence level comparison: GHK-Cu vs. core skin staples</h2>
          <ParallaxStoryBanner
            title="From Skin Surface to Molecular Signal"
            subtitle="Separating cosmetic dropper marketing from what lab reviews and human facial trials actually measure."
            layers={[
              {
                tag: 'Surface · Barrier',
                heading: 'Stratum corneum & UV load',
                detail: 'Daily broad-spectrum SPF 30+ remains the strongest long-term human defense against collagen breakdown.',
                accent: '#F5C26B',
              },
              {
                tag: 'Dermis · PDB 1BKV',
                heading: 'Collagen triple helix',
                detail: 'Structural dermal collagen loses density with age and photoaging; retinoids lead randomized human data.',
                accent: '#34D2B3',
              },
              {
                tag: 'Peptide · CID 71587328',
                heading: 'GHK-Cu signaling',
                detail: 'Shows gene-expression and repair signals in cell models (PMID 29986520). Patch test 3–5 days; alternate acid nights.',
                accent: '#E8824B',
              },
            ]}
            ctaLabel="Inspect Skin Barrier in 3D Atlas"
            ctaHref="/atlas"
          />
          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="Evidence level comparison table">
              <table>
                <thead>
                  <tr><th>Active</th><th>Primary evidence tier</th><th>Role in routine</th><th>Typical irritation risk</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Daily broad-spectrum SPF 30+</strong></td><td>Strong long-term human prevention trials</td><td>Primary UV photoaging defense</td><td>Low (formula-dependent)</td></tr>
                  <tr><td><strong>Topical retinoids (retinol / tretinoin)</strong></td><td>Strong randomized human trials</td><td>Cell turnover &amp; fine lines</td><td>Moderate to high at start</td></tr>
                  <tr><td><strong>Copper tripeptide-1 (GHK-Cu)</strong></td><td>Gene/cell data + small cosmetic studies</td><td>Optional gentle serum</td><td>Generally low</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <InlineToolCTA
            silo="longevity"
            title="Skin aging reflects UV exposure plus internal markers"
            description="Check routine metabolic and inflammatory blood markers in our free browser-only PhenoAge calculator."
            ctaLabel="Open PhenoAge Calculator"
            href="/calculators/phenoage-biological-age-calculator"
          />

          <h2 id="practical-routine">Practical layering basics (topical cosmetics)</h2>
          <p>
            Keep cosmetic routines simple so you can actually tell what helps or irritates your skin:
          </p>
          <ul>
            <li><strong>Patch test first:</strong> Apply a small amount along the jawline for 3–5 days, especially if you are sensitive to metals or fragrances.</li>
            <li><strong>Separate low-pH acids:</strong> Alternate evening copper peptides with exfoliating AHAs/BHAs or low-pH vitamin C serums to preserve stability and comfort.</li>
            <li><strong>Protect the barrier:</strong> Pair with a plain ceramide or petrolatum moisturizer and morning SPF 30+.</li>
          </ul>

          <h2 id="limitations">Study limitations &amp; safety notes</h2>
          <p>
            A key gap in GHK-Cu research is the difference between <strong>preclinical or gene-expression findings</strong> (including animal fibrosis models such as PMID 31809714) and independent, vehicle-controlled human facial trials lasting 6–12 months. Cosmetic concentration, peptide purity, and skin-penetration vehicles vary widely across US retail bottles.
          </p>
          <p>
            <strong>Educational notice:</strong> This article reviews published research for educational purposes and is not dermatological diagnosis or medical advice. Consult a board-certified dermatologist for persistent irritation, pigment changes, or skin lesions.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/29986520/" target="_blank" rel="noopener noreferrer">Pickart &amp; Margolina (2018), Int J Mol Sci — Regenerative and Protective Actions of GHK-Cu (PMID 29986520)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/22666519/" target="_blank" rel="noopener noreferrer">Pickart et al. (2012), Oxid Med Cell Longev — GHK-Cu in oxidative stress and aging tissues (PMID 22666519)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/31809714/" target="_blank" rel="noopener noreferrer">Ma et al. (2020), Life Sci — Preclinical animal tissue-repair context for GHK-Cu (PMID 31809714)</a></li>
          </ul>

          <ArticleFunnelStack silo="longevity" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
