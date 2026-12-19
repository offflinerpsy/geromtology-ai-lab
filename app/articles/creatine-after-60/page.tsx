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

const path = '/articles/creatine-after-60';
const headline = 'Creatine after 60: does it help build muscle?';
const description =
  'Evidence review of creatine after 60 and creatine for older adults: how pairing supplementation with resistance training affects sarcopenia, lean muscle mass, strength, dosing, and creatine kidney safety.';

const baseMetadata = pageMetadata(
  'Creatine After 60: Does It Help Build Muscle? — ProAge Atlas',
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
    'creatine after 60',
    'creatine for older adults',
    'sarcopenia',
    'lean muscle mass',
    'resistance training',
    'creatine kidney safety',
    'creatine monohydrate',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-17T19:20:00Z',
    images: [`${SITE_ORIGIN}/images/creatine-muscle-atp.webp`],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/creatine-muscle-atp.webp`],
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
    `${SITE_ORIGIN}/images/creatine-muscle-atp.webp`,
    `${SITE_ORIGIN}/images/creatine-lean-mass.webp`,
    `${SITE_ORIGIN}/images/creatine-dosing-safety.webp`,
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
  citation: [
    'Chilibeck PD, Kaviani M, Candow DG, Zello GA. Effect of creatine supplementation during resistance training on lean tissue mass and muscular strength in older adults: a meta-analysis. Open Access J Sports Med. 2017;8:213-226. doi:10.2147/OAJSM.S123529. PMID: 29138605.',
    'Devries MC, Phillips SM. Creatine supplementation during resistance training in older adults-a meta-analysis. Med Sci Sports Exerc. 2014;46(6):1194-1203. doi:10.1249/MSS.0000000000000220. PMID: 24576864.',
    'Antonio J, Candow DG, Forbes SC, et al. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13. doi:10.1186/s12970-021-00412-w. PMID: 33557850.',
  ],
  inLanguage: 'en',
};

const faqItems = [
  {
    question: 'Does creatine after 60 build muscle without exercise?',
    answer:
      'No. In clinical trials of creatine for older adults, supplementation without a structured resistance training program rarely increases lean muscle mass or strength. Creatine works by supporting cellular energy during demanding muscle contractions, so progressive strength exercise 2–3 times per week is required to drive hypertrophy.',
  },
  {
    question: 'How much extra lean muscle mass does creatine add in older adults?',
    answer:
      'In a 2017 meta-analysis of 22 randomized controlled trials (721 older adults, mean age 57–70 years; Chilibeck et al., PMID 29138605), creatine paired with resistance training added an average of 1.37 kg of lean tissue mass (95% CI: 0.97–1.76 kg) compared with resistance training plus placebo, alongside greater chest press and leg press strength gains.',
  },
  {
    question: 'Is a creatine loading phase necessary after 60?',
    answer:
      'No. As reviewed by Antonio et al. (2021; PMID 33557850), a high-dose loading phase of 20–25 g/day saturates muscle stores faster (over 5–7 days), but a steady daily dose of 3–5 g of creatine monohydrate reaches full intramuscular saturation within roughly 3–4 weeks while minimizing stomach discomfort.',
  },
  {
    question: 'Does creatine harm the kidneys or raise creatinine on blood tests?',
    answer:
      'In adults with healthy kidney function, recommended doses of 3–5 g/day have not been shown to cause kidney injury in randomized trials and position reviews (Antonio et al., 2021; PMID 33557850). However, creatine naturally converts non-enzymatically into creatinine, which can modestly raise serum creatinine on a lab panel without reflecting reduced kidney filtration—and anyone with chronic kidney disease should consult a physician first.',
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

const studyComparisons = [
  {
    study: 'Chilibeck et al., 2017 (PMID 29138605)',
    design: 'Meta-analysis of 22 RCTs · 721 older adults (mean age 57–70 yr) · 7–52 weeks RT (2–3 days/wk)',
    findings:
      '+1.37 kg greater lean tissue mass (95% CI: 0.97–1.76 kg; p < 0.00001), plus higher chest press (SMD = 0.35; p = 0.0002) and leg press (SMD = 0.24; p = 0.01) strength vs. placebo + RT.',
  },
  {
    study: 'Devries & Phillips, 2014 (PMID 24576864)',
    design: 'Meta-analysis of RCTs >6 weeks · 357 older adults (~64 yr) · 12.6 ± 4.9 weeks RT',
    findings:
      'Greater gains in total body mass (p = 0.004) and fat-free mass (p < 0.0001) without fat gain, higher chest press (p = 0.004) and leg press (p = 0.02) 1-RM, and improved 30-s chair stand performance (p = 0.03).',
  },
  {
    study: 'Antonio et al., 2021 (PMID 33557850)',
    design: 'ISSN expert evidence review across >500 peer-reviewed creatine studies',
    findings:
      'Supports 3–5 g/day creatine monohydrate without a mandatory loading phase, clarifies that RT is essential for older adults, and distinguishes benign serum creatinine elevation from true renal injury.',
  },
];

const toc = [
  { id: 'creatine-after-60-overview', label: 'How creatine works after 60' },
  { id: 'sarcopenia-evidence', label: 'What clinical trials show' },
  { id: 'creatine-kidney-safety', label: 'Kidney safety & blood tests' },
  { id: 'dosing-safety-checklist', label: 'Practical dosing & checklist' },
  { id: 'video-summary', label: 'Video summary' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function CreatineAfter60ArticlePage() {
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
                  <Link href="/laboratory">Research workspace</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Creatine after 60</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Research guide · Muscle &amp; aging</p>
              <h1>
                Creatine after 60: does it help <em>build muscle</em>?
              </h1>
              <p className="page-lead">
                Evidence from randomized trials of creatine after 60 shows that creatine for older adults can modestly counter sarcopenia and add lean muscle mass—but only when paired with consistent resistance training, while creatine kidney safety hinges on separating harmless serum creatinine shifts from underlying renal disease.
              </p>
              <div className="article-hero-actions">
                <Link className="article-cta" href="/laboratory">
                  Explore ProAge Atlas workspace
                </Link>
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  Read the PhenoAge &amp; creatinine guide
                </Link>
              </div>
            </div>
            <div className="page-hero-art">
              <ScientificScene variant="molecule" />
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
            <Link className="aside-resource" href="/tools/check-ins/muscle-function">
              SARC-F Muscle Function Screen
              <small>In-browser check-in · Mobility &amp; strength</small>
            </Link>
            <a
              className="aside-resource"
              href="https://pubmed.ncbi.nlm.nih.gov/29138605/"
              target="_blank"
              rel="noreferrer"
            >
              Chilibeck et al., 2017 (PMID 29138605)
              <small>22-RCT meta-analysis · PubMed record</small>
            </a>
          </aside>

          <div className="article-copy">
            <div className="hub-answer-summary">
              <p>
                Yes, creatine monohydrate modestly helps adults over 60 build lean muscle mass and strength—but only alongside regular resistance training. Across 22 randomized trials, daily creatine plus strength exercise added about 1.37 kg more lean tissue than exercise alone. Taking 3–5 g daily appears safe for healthy kidneys, though it can harmlessly raise blood creatinine readings.
              </p>
            </div>

            <section id="creatine-after-60-overview" className="article-section">
              <h2>How creatine works for older adults and sarcopenia</h2>
              <p>
                After age 60, progressive declines in skeletal muscle mass, strength, and power—collectively described as <strong>sarcopenia</strong> and dynapenia—raise the risk of falls, slower chair transfers, and loss of independence. In healthy muscle fibers, intracellular phosphocreatine serves as a rapid buffer that regenerates adenosine triphosphate (ATP) during the first seconds of heavy or repeated muscular effort.
              </p>
              <p>
                When you evaluate <strong>creatine after 60</strong>, the biology is straightforward: raising intramuscular phosphocreatine stores does not build tissue by itself, because creatine is neither an anabolic steroid nor a substitute for mechanical tension. Instead, higher phosphocreatine availability lets older adults complete slightly more work, recover faster between sets, and sustain higher training volume during <strong>resistance training</strong>—the actual stimulus that drives <strong>lean muscle mass</strong> and functional adaptation.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/creatine-muscle-atp.webp"
                  alt="Three-dimensional cellular illustration of skeletal muscle fibers and phosphocreatine energy transfer regenerating ATP during resistance training contractions."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Intracellular phosphocreatine buffers rapid ATP regeneration inside contracting muscle fibers, supporting training volume rather than replacing mechanical loading.
                </figcaption>
              </figure>
            </section>

            <section id="sarcopenia-evidence" className="article-section">
              <h2>What randomized trials show for lean muscle mass and strength</h2>
              <p>
                Two independent meta-analyses and a comprehensive International Society of Sports Nutrition (ISSN) evidence review clarify what <strong>creatine for older adults</strong> reliably adds beyond strength training alone—and where expectations should remain grounded.
              </p>
              <p>
                In the largest pooled analysis to date,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29138605/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chilibeck et al. (2017, PMID 29138605)
                </a>{' '}
                synthesized <strong>22 randomized controlled trials</strong> encompassing <strong>721 older adults</strong> (mean study ages 57 to 70 years) performing resistance training 2–3 days per week for 7 to 52 weeks. Compared with placebo plus resistance training, creatine supplementation yielded an additional <strong>1.37 kg of lean tissue mass</strong> (95% CI: 0.97–1.76 kg; <em>p</em> &lt; 0.00001), alongside statistically significant gains in chest press strength (standardized mean difference 0.35; <em>p</em> = 0.0002) and leg press strength (SMD 0.24; <em>p</em> = 0.01).
              </p>
              <p>
                Earlier pooled evidence from{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/24576864/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Devries &amp; Phillips (2014, PMID 24576864)
                </a>{' '}
                examined randomized, placebo-controlled trials lasting more than 6 weeks across <strong>357 older adults</strong> (mean age ~64 years; average 12.6 ± 4.9 weeks of training). Adding creatine to resistance training increased total body mass (<em>p</em> = 0.004) and fat-free mass (<em>p</em> &lt; 0.0001) without increasing fat mass, improved chest press (<em>p</em> = 0.004) and leg press (<em>p</em> = 0.02) one-repetition maximum, and improved real-world sit-to-stand ability on the <strong>30-second chair stand test</strong> (<em>p</em> = 0.03).
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Key PubMed meta-analyses and reviews on creatine for older adults"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">PubMed study</th>
                        <th scope="col">Population &amp; protocol</th>
                        <th scope="col">Key measured outcomes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studyComparisons.map((row) => (
                        <tr key={row.study}>
                          <th scope="row">{row.study}</th>
                          <td>{row.design}</td>
                          <td>{row.findings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Just as important is what trials without exercise show. As summarized in the ISSN consensus review by{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/33557850/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Antonio et al. (2021, PMID 33557850)
                </a>
                , chronic creatine supplementation in sedentary older adults without structured resistance training generally fails to produce meaningful gains in lean muscle mass or strength. Part of early body-weight gain also reflects intracellular water drawn into muscle cells alongside creatine, rather than fat accumulation.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/creatine-lean-mass.webp"
                  alt="Three-dimensional anatomical visualization comparing resistance training paired with creatine supplementation versus training alone on lean muscle mass in older adults."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Across pooled randomized trials, combining creatine monohydrate with 2–3 weekly resistance training sessions adds roughly 1.37 kg more lean tissue mass than training with placebo.
                </figcaption>
              </figure>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="creatine-kidney-safety" className="article-section">
              <h2>Creatine kidney safety and the serum creatinine blood-test trap</h2>
              <p>
                Concern over <strong>creatine kidney safety</strong> is one of the main reasons adults over 60 hesitate to discuss creatine with their clinician. In their 2021 review of more than 500 peer-reviewed publications,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/33557850/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Antonio et al. (2021, PMID 33557850)
                </a>{' '}
                conclude that recommended dosages (3–5 g/day) do not cause kidney damage or renal dysfunction in individuals with healthy baseline kidney function.
              </p>
              <p>
                The confusion stems from how standard laboratory panels estimate kidney filtration. Inside skeletal muscle, creatine and phosphocreatine spontaneously and non-enzymatically break down into <strong>creatinine</strong>, which enters the bloodstream and is cleared by the kidneys. Raising dietary or supplemental creatine increases the pool of creatine converting into creatinine—so serum creatinine and urinary creatinine can rise slightly on a routine metabolic panel as a <strong>benign laboratory artifact</strong>, even when true glomerular filtration rate (GFR) has not changed.
              </p>
              <p>
                That distinction matters directly if you track longevity panels or biological age calculators. Because serum creatinine is one of the nine blood inputs in the{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  clinical PhenoAge biological age model
                </Link>
                , a creatine-related bump in serum creatinine can nudge an unadjusted blood-score output upward even without kidney decline. Always tell your physician you take creatine before interpreting a basic metabolic panel; clinicians can cross-check kidney filtration with <strong>cystatin C</strong>, which is unaffected by creatine turnover or muscle mass.
              </p>
            </section>

            <section id="dosing-safety-checklist" className="article-section">
              <h2>Practical dosing &amp; safety checklist for resistance training after 60</h2>
              <p>
                Before starting any supplement, review your medical history and current medications with a healthcare professional—especially because kidney function and prescription regimens vary widely after 60. When cleared, clinical trials converge on a simple, low-friction protocol:
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>3–5 g/day creatine monohydrate</h3>
                  <p>
                    Creatine monohydrate remains the best-studied, most stable, and most cost-effective form in clinical trials (Antonio et al., 2021). Alternative buffered or liquid forms have not shown superior muscle uptake or outcomes.
                  </p>
                </article>
                <article>
                  <h3>No loading phase required</h3>
                  <p>
                    Skip 20 g/day loading protocols unless directed otherwise. Taking 3–5 g once daily saturates muscle stores over roughly 3–4 weeks without the bloating or gastrointestinal upset common during rapid loading.
                  </p>
                </article>
                <article>
                  <h3>Resistance training 2–3x/week required</h3>
                  <p>
                    Pair daily supplementation with progressive resistance training (2–3 non-consecutive sessions per week targeting major lower- and upper-body movements). Creatine without strength loading does not build lean muscle mass.
                  </p>
                </article>
                <article>
                  <h3>Hydration &amp; kidney screening</h3>
                  <p>
                    Maintain steady daily fluid intake, as intramuscular creatine draws water into muscle tissue. Consult your physician before starting if you have pre-existing chronic kidney disease (CKD), solitary kidney, or take nephrotoxic drugs.
                  </p>
                </article>
              </div>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/creatine-dosing-safety.webp"
                  alt="Editorial three-dimensional illustration representing a daily 3 to 5 gram creatine monohydrate protocol paired with hydration, resistance exercise, and renal biomarker awareness."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  A steady 3–5 g/day creatine monohydrate routine, regular hydration, and 2–3 weekly resistance sessions form the evidence-backed protocol—alongside medical clearance if kidney disease is present.
                </figcaption>
              </figure>

              <p>
                You can also explore primary geroscience abstracts in our{' '}
                <Link className="text-link" href="/laboratory">
                  research workspace
                </Link>
                , screen everyday strength and stair-climbing comfort with the{' '}
                <Link className="text-link" href="/tools/check-ins/muscle-function">
                  SARC-F muscle function check-in
                </Link>
                , or read how creatinine affects mortality-calibrated blood panels in our{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  PhenoAge biological age guide
                </Link>
                .
              </p>
            </section>

            <section id="video-summary" className="article-section">
              <h2>Video summary</h2>
              <VideoEmbed
                youtubeId="QAmRSeXHy8o"
                title="Creatine After 60: Muscle Gain or Gym Hype? Clinical Trials Explained"
                description={description}
                uploadDate="2026-12-18"
                thumbnailUrl={`${SITE_ORIGIN}/images/creatine-muscle-atp.webp`}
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
              <h2>Sources &amp; limitations</h2>
              <div className="article-limitations-box">
                <p>
                  <strong>Primary evidence reviewed:</strong> Chilibeck et al. (2017,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/29138605/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 29138605
                  </a>
                  ), Devries &amp; Phillips (2014,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/24576864/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 24576864
                  </a>
                  ), and Antonio et al. (2021,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/33557850/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 33557850
                  </a>
                  ).
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational research synthesis:</strong> This guide summarizes peer-reviewed clinical literature for scientific literacy and does not provide individualized medical advice, diagnosis, or supplement prescriptions.
                  </li>
                  <li>
                    <strong>Trial population boundaries:</strong> Most older-adult creatine trials lasted 7 to 52 weeks in medically screened volunteers without advanced kidney disease; long-term data in frail octogenarians or stage 3–5 CKD remain limited.
                  </li>
                  <li>
                    <strong>Body-composition measurement limits:</strong> Dual-energy X-ray absorptiometry (DXA) and bioimpedance lean-mass estimates include intracellular water shifts alongside contractile protein accretion.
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
              href="https://pubmed.ncbi.nlm.nih.gov/29138605/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Effect of creatine supplementation during resistance training on lean tissue mass and muscular strength in older adults: a meta-analysis
                <small>Chilibeck et al. · Open Access J Sports Med · 2017 · PMID 29138605 · PMC5679696</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/24576864/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Creatine supplementation during resistance training in older adults—a meta-analysis
                <small>Devries &amp; Phillips · Med Sci Sports Exerc · 2014 · PMID 24576864</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/33557850/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show?
                <small>Antonio et al. · J Int Soc Sports Nutr · 2021 · PMID 33557850 · PMC7871530</small>
              </span>
            </a>
          </div>
        </section>

        <ArticleFunnelStack silo="longevity" slot="supplements" sourcePath={path} />
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <div>
            <Link href="/articles/phenoage-biological-age">
              <span>Blood panel context</span>
              <strong>PhenoAge biological age &amp; creatinine</strong>
            </Link>
            <Link href="/laboratory">
              <span>Research workspace</span>
              <strong>Explore ProAge Atlas tools &amp; evidence</strong>
            </Link>
            <Link href="/tools/check-ins/muscle-function">
              <span>Self-screen</span>
              <strong>SARC-F muscle function check-in</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
