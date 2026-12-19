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

const path = '/articles/nmn-nad-human-trial';
const headline = 'NMN and NAD+: what did the human trial actually show?';
const description =
  'Evidence review of the Okabe et al. (2022) NMN human trial and complementary nicotinamide mononucleotide RCTs: what blood NAD levels actually rise to, what functional markers changed, and why biomarker vs lifespan gaps keep the question of does NMN slow aging open.';

const baseMetadata = pageMetadata(
  'NMN and NAD+: What Did the Human Trial Actually Show? — ProAge Atlas',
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
    'NMN human trial',
    'NMN and NAD+',
    'does NMN slow aging',
    'nicotinamide mononucleotide',
    'blood NAD levels',
    'biomarker vs lifespan',
    'PMID 35479740',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-17T20:36:10Z',
    images: [`${SITE_ORIGIN}/images/nmn-nad-pathway.webp`],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/nmn-nad-pathway.webp`],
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
    `${SITE_ORIGIN}/images/nmn-nad-pathway.webp`,
    `${SITE_ORIGIN}/images/nmn-human-trial-data.webp`,
    `${SITE_ORIGIN}/images/nmn-marker-vs-outcome.webp`,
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
    'Okabe K, Yaku K, Uchida Y, et al. Oral Administration of Nicotinamide Mononucleotide Is Safe and Efficiently Increases Blood Nicotinamide Adenine Dinucleotide Levels in Healthy Subjects. Front Nutr. 2022;9:868640. doi:10.3389/fnut.2022.868640. PMID: 35479740.',
    'Yoshino M, Yoshino J, Kayser BD, et al. Nicotinamide mononucleotide increases muscle insulin sensitivity in prediabetic women. Science. 2021;372(6547):1224-1229. doi:10.1126/science.abe9985. PMID: 33888596.',
    'Yi L, Maier AB, Tao R, et al. The efficacy and safety of β-nicotinamide mononucleotide (NMN) supplementation in healthy middle-aged adults: a randomized, multicenter, double-blind, placebo-controlled, parallel-group, dose-dependent clinical trial. Geroscience. 2023;45(1):29-43. doi:10.1007/s11357-022-00705-1. PMID: 36482258.',
  ],
  inLanguage: 'en',
};

const faqItems = [
  {
    question: 'Does NMN raise blood NAD levels in humans?',
    answer:
      'Yes. In the 12-week randomized, double-blind, placebo-controlled trial by Okabe et al. (2022; PMID 35479740), 250 mg/day of oral nicotinamide mononucleotide significantly raised whole-blood NAD+ and nicotinic acid mononucleotide (NAMN) compared with placebo in 30 healthy adults. A 60-day trial by Yi et al. (2023; PMID 36482258) across 80 middle-aged adults also found dose-dependent increases in blood NAD concentrations at 300 mg, 600 mg, and 900 mg/day (all p ≤ 0.001).',
  },
  {
    question: 'Does NMN slow aging or extend human lifespan?',
    answer:
      'No human trial has shown that NMN slows biological aging rate or extends lifespan. Short-term human studies lasting 8 to 12 weeks measure surrogate outcomes—such as blood NAD+ levels, muscle insulin signaling, or 6-minute walk distance—rather than multi-year mortality, disease incidence, or validated longevity endpoints.',
  },
  {
    question: 'What did the Okabe 2022 NMN human trial actually measure?',
    answer:
      'Okabe et al. (2022; PMID 35479740) evaluated safety, routine physiological and laboratory panels, and whole-blood NAD+ and related metabolites in 30 healthy volunteers (15 taking 250 mg/day NMN, 15 taking placebo) over 12 weeks. NMN was well tolerated without laboratory abnormalities and significantly elevated whole-blood NAD+, while circulating NMN itself did not rise.',
  },
  {
    question: 'What clinical outcomes changed across human NMN trials?',
    answer:
      'Beyond raising blood NAD levels, Yoshino et al. (2021; PMID 33888596) reported improved muscle insulin-stimulated glucose disposal and AKT/mTOR signaling after 10 weeks of NMN in postmenopausal women with prediabetes who were overweight or obese, while Yi et al. (2023; PMID 36482258) reported greater 6-minute walk distance at 300–900 mg/day over 60 days without a significant change in HOMA-IR.',
  },
];

const medicalWebPageStructuredData = medicalWebPageSchema({
  title: headline,
  description,
  path,
  reviewerId: 'kiryl-prashchayeu',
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
    study: 'Okabe et al., 2022 (PMID 35479740)',
    design: '12-week double-blind RCT · 30 healthy adults (n = 15 NMN 250 mg/day vs. n = 15 placebo)',
    findings:
      'Significantly elevated whole-blood NAD+ and NAMN (without elevating blood NMN itself); no physiological or lab abnormalities observed; NAD+ rise correlated with baseline pulse rate.',
  },
  {
    study: 'Yoshino et al., 2021 (PMID 33888596)',
    design: '10-week double-blind RCT · Postmenopausal women with prediabetes (overweight or obese)',
    findings:
      'Increased muscle insulin sensitivity (hyperinsulinemic-euglycemic clamp), skeletal muscle AKT/mTOR phosphorylation, and PDGFRβ muscle-remodeling gene expression vs. unchanged placebo.',
  },
  {
    study: 'Yi et al., 2023 (PMID 36482258)',
    design: '60-day multicenter double-blind RCT · 80 healthy middle-aged adults (300, 600, or 900 mg/day vs. placebo)',
    findings:
      'Dose-dependent blood NAD increase at days 30 and 60 (highest at 600–900 mg; all p ≤ 0.001) and longer 6-minute walk distance (p < 0.01); HOMA-IR did not differ significantly from placebo.',
  },
];

const toc = [
  { id: 'nmn-and-nad-pathway', label: 'NMN and NAD+ biology' },
  { id: 'nmn-human-trial-okabe', label: 'Inside the Okabe 2022 trial' },
  { id: 'complementary-nmn-rcts', label: 'What other human RCTs show' },
  { id: 'biomarker-vs-lifespan', label: 'Biomarker vs lifespan gap' },
  { id: 'video-summary', label: 'Video summary' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function NmnNadHumanTrialArticlePage() {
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
                <BreadcrumbPage>NMN and NAD+ human trial</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Research guide · Cellular metabolism &amp; trials</p>
              <h1>
                NMN and NAD+: what did the <em>human trial</em> actually show?
              </h1>
              <p className="page-lead">
                Every well-run NMN human trial confirms that oral nicotinamide mononucleotide reliably raises blood NAD levels in adults—yet the gap between a short-term biomarker vs lifespan outcome explains why current data cannot answer does NMN slow aging.
              </p>
              <div className="article-hero-actions">
                <Link className="article-cta" href="/laboratory">
                  Explore ProAge Atlas workspace
                </Link>
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  Read the PhenoAge biological age guide
                </Link>
              </div>
            </div>
            <div className="page-hero-art">
              <ScientificScene variant="molecule" />
            </div>
          </div>
          <MedicalReviewerBadge reviewerId="kiryl-prashchayeu" lastUpdated="December 19, 2026" />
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
            <Link className="aside-resource" href="/articles/phenoage-biological-age">
              PhenoAge Biological Age Guide
              <small>9 clinical blood markers · Surrogate limits</small>
            </Link>
            <a
              className="aside-resource"
              href="https://pubmed.ncbi.nlm.nih.gov/35479740/"
              target="_blank"
              rel="noreferrer"
            >
              Okabe et al., 2022 (PMID 35479740)
              <small>12-week NMN RCT · PubMed record</small>
            </a>
          </aside>

          <div className="article-copy">
            <div className="hub-answer-summary">
              <p>
                Short-term human trials confirm that oral NMN (250–900 mg daily) safely raises whole-blood NAD+ levels, with modest improvements in muscle insulin sensitivity or walking distance in select groups. However, these 8- to 12-week trials measure surrogate markers rather than disease or survival, so current human evidence cannot show that NMN slows aging or extends lifespan.
              </p>
            </div>

            <section id="nmn-and-nad-pathway" className="article-section">
              <h2>NMN and NAD+: how nicotinamide mononucleotide feeds cellular cofactors</h2>
              <p>
                Nicotinamide adenine dinucleotide (<strong>NAD+</strong>) is an essential redox cofactor and enzyme substrate found in every living cell. Beyond shuttling electrons during mitochondrial energy metabolism, NAD+ is consumed by poly(ADP-ribose) polymerases (PARPs) during DNA repair and by sirtuin deacylases involved in metabolic regulation, gene expression, and cellular stress responses.
              </p>
              <p>
                <strong>Nicotinamide mononucleotide</strong> (NMN) sits one enzymatic step upstream of NAD+ in the mammalian salvage pathway. In rodent models, declining tissue NAD+ levels accompany metabolic and age-related dysfunction, and exogenous NMN restores NAD+ across multiple organs. That preclinical biology created intense interest in <strong>NMN and NAD+</strong> supplementation—and made controlled human trials necessary to test whether oral NMN is absorbed, raises circulating NAD+, and changes clinically meaningful endpoints in people.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/nmn-nad-pathway.webp"
                  alt="Three-dimensional cellular illustration of nicotinamide mononucleotide converting into intracellular NAD+ to support redox metabolism, PARP DNA repair, and sirtuin activity."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Oral nicotinamide mononucleotide (NMN) enters NAD+ salvage metabolism, supplying the redox and signaling cofactor required by metabolic enzymes, PARPs, and sirtuins.
                </figcaption>
              </figure>
            </section>

            <section id="nmn-human-trial-okabe" className="article-section">
              <h2>Inside the Okabe et al. (2022) NMN human trial</h2>
              <p>
                To test both safety and biochemical efficacy directly in healthy volunteers,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/35479740/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Okabe et al. (2022, PMID 35479740)
                </a>{' '}
                conducted a 12-week, randomized, double-blind, placebo-controlled, parallel-group trial (registered as jRCTs041200034) enrolling <strong>30 healthy adults</strong>. Fifteen participants received <strong>250 mg/day of oral NMN</strong> and fifteen received a matched placebo, with physiological examinations, routine clinical laboratory testing, and whole-blood metabolomics tracked across the 12-week intervention.
              </p>
              <p>
                The primary biochemical finding was clear: 250 mg/day of oral NMN significantly increased <strong>blood NAD levels</strong> (specifically whole-blood NAD+) compared with placebo, accompanied by a significant rise in nicotinic acid mononucleotide (NAMN), while unmodified NMN itself did not accumulate in blood. Routine clinical labs and physiological measurements showed no abnormalities and no obvious adverse effects over 12 weeks—and interestingly, the size of the NAD+ increase correlated strongly with participants&rsquo; pre-administration pulse rate.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/nmn-human-trial-data.webp"
                  alt="Editorial visualization of the 12-week randomized placebo-controlled NMN human trial comparing 250 mg daily nicotinamide mononucleotide against placebo on whole-blood NAD+ levels."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Across 12 weeks in Okabe et al. (2022), 250 mg/day oral NMN elevated whole-blood NAD+ and NAMN without clinical lab abnormalities, establishing biochemical target engagement in healthy adults.
                </figcaption>
              </figure>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="complementary-nmn-rcts" className="article-section">
              <h2>What complementary human nicotinamide mononucleotide trials show</h2>
              <p>
                Placed alongside two other peer-reviewed randomized controlled trials, the Okabe et al. findings fit a consistent pattern: oral NMN reliably engages human NAD+ metabolism, while downstream clinical effects depend on dose, population, and outcome choice.
              </p>
              <p>
                In a landmark 10-week randomized, placebo-controlled, double-blind trial published in <em>Science</em>,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/33888596/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Yoshino et al. (2021, PMID 33888596)
                </a>{' '}
                studied postmenopausal women with prediabetes who were overweight or obese (NCT03151239). Using the gold-standard hyperinsulinemic-euglycemic clamp, NMN supplementation increased insulin-stimulated muscle glucose disposal, enhanced skeletal muscle AKT and mTOR insulin signaling phosphorylation, and up-regulated platelet-derived growth factor receptor β (PDGFRβ) and muscle-remodeling gene expression—changes absent in the placebo group.
              </p>
              <p>
                In a larger 60-day multicenter, double-blind, placebo-controlled, dose-dependent trial,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/36482258/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Yi et al. (2023, PMID 36482258)
                </a>{' '}
                randomized <strong>80 healthy middle-aged adults</strong> to placebo, 300 mg, 600 mg, or 900 mg/day of β-NMN (all 80 completed the protocol). Blood NAD concentrations rose significantly at days 30 and 60 across all three NMN doses (all <em>p</em> ≤ 0.001), peaking in the 600 mg and 900 mg groups. Six-minute walking test distance and SF-36 subjective health scores also improved relative to placebo, whereas fasting insulin resistance measured by <strong>HOMA-IR showed no significant difference</strong> from placebo at day 60.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Summary of verified randomized controlled human trials of NMN"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">PubMed RCT</th>
                        <th scope="col">Population &amp; dosing</th>
                        <th scope="col">Verified outcomes</th>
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
            </section>

            <section id="biomarker-vs-lifespan" className="article-section">
              <h2>Biomarker vs lifespan: does NMN slow aging in people?</h2>
              <p>
                Understanding the difference between <strong>biomarker vs lifespan</strong> evidence is essential whenever you read headlines asking <strong>does NMN slow aging</strong>. Raising whole-blood NAD+ in a 60-day or 12-week trial demonstrates <em>pharmacodynamic target engagement</em>—meaning the supplement reached circulation and shifted its intended biochemical pathway. It does not by itself prove slower organ aging, lower chronic disease incidence, or longer human survival.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>What human trials have established</h3>
                  <p>
                    Oral NMN from 250 mg to 900 mg/day is short-term safe and raises blood NAD+ levels in healthy adults, while 10 weeks of NMN improved muscle insulin sensitivity in women with prediabetes (Yoshino et al., 2021) and 60 days improved 6-minute walk distance in middle-aged adults (Yi et al., 2023).
                  </p>
                </article>
                <article>
                  <h3>What remains unproven</h3>
                  <p>
                    No completed human trial has followed participants for years to test hard clinical endpoints—such as cardiovascular events, dementia, frailty progression, cancer incidence, or all-cause mortality—or proven that blood NAD+ elevation translates into human lifespan extension.
                  </p>
                </article>
                <article>
                  <h3>Why short-term biological age scores need caution</h3>
                  <p>
                    Yi et al. (2023) included an exploratory blood-chemistry calculator (Aging.Ai 3.0) over 60 days, where scores stayed flat under NMN while rising in placebo. As we detail in our{' '}
                    <Link className="text-link" href="/articles/phenoage-biological-age">
                      PhenoAge biological age guide
                    </Link>
                    , short-horizon blood clock shifts reflect transient metabolic state rather than confirmed longevity modification.
                  </p>
                </article>
                <article>
                  <h3>How interventions compare in older adults</h3>
                  <p>
                    Unlike NMN&rsquo;s early metabolic findings, functional interventions backed by multi-trial pooling—such as progressive resistance training paired with{' '}
                    <Link className="text-link" href="/articles/creatine-after-60">
                      creatine after 60
                    </Link>
                    —directly measure strength, chair-stand function, and lean tissue mass in older adults.
                  </p>
                </article>
              </div>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/nmn-marker-vs-outcome.webp"
                  alt="Conceptual three-dimensional diagram contrasting short-term blood NAD+ biomarker elevation against multi-year clinical healthspan and lifespan outcomes."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Short-term increases in blood NAD+ confirm biochemical target engagement, whereas healthspan and lifespan claims require multi-year randomized trials tracking disease and survival endpoints.
                </figcaption>
              </figure>

              <p>
                To compare how blood biomarkers, functional tests, and clinical trials fit together across geroscience, open the{' '}
                <Link className="text-link" href="/laboratory">
                  ProAge Atlas research workspace
                </Link>
                , review how mortality-calibrated blood scores work in our{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  PhenoAge biological age guide
                </Link>
                , or read our meta-analytic evidence review on{' '}
                <Link className="text-link" href="/articles/creatine-after-60">
                  creatine after 60 and resistance training
                </Link>
                .
              </p>
            </section>

            <section id="video-summary" className="article-section">
              <h2>Video summary</h2>
              <VideoEmbed
                youtubeId="-f9qK-Bj044"
                title="NMN & NAD+ Supplements: What Human Clinical Trials Actually Show"
                description={description}
                uploadDate="2026-12-18"
                thumbnailUrl={`${SITE_ORIGIN}/images/nmn-nad-pathway.webp`}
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
                  <strong>Primary evidence reviewed:</strong> Okabe et al. (2022,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/35479740/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 35479740
                  </a>
                  ), Yoshino et al. (2021,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/33888596/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 33888596
                  </a>
                  ), and Yi et al. (2023,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/36482258/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 36482258
                  </a>
                  ).
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational research synthesis:</strong> This article summarizes peer-reviewed human trials for scientific literacy and does not provide medical advice, diagnosis, or supplement recommendations.
                  </li>
                  <li>
                    <strong>Short trial durations and small cohorts:</strong> Published human NMN RCTs reviewed here ran for 60 days to 12 weeks with 30 to 80 participants, which is powered for blood NAD+ and short-term metabolic or walking outcomes rather than long-term safety or longevity.
                  </li>
                  <li>
                    <strong>Tissue vs. whole-blood measurement:</strong> Raising whole-blood NAD+ does not automatically guarantee identical NAD+ changes across brain, heart, or aged human tissues, and clinical decisions should always be discussed with a qualified clinician.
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
              href="https://pubmed.ncbi.nlm.nih.gov/35479740/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Oral Administration of Nicotinamide Mononucleotide Is Safe and Efficiently Increases Blood Nicotinamide Adenine Dinucleotide Levels in Healthy Subjects
                <small>Okabe et al. · Front Nutr · 2022 · PMID 35479740 · PMC9036060</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/33888596/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Nicotinamide mononucleotide increases muscle insulin sensitivity in prediabetic women
                <small>Yoshino et al. · Science · 2021 · PMID 33888596 · PMC8550608</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/36482258/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                The efficacy and safety of β-nicotinamide mononucleotide (NMN) supplementation in healthy middle-aged adults: a randomized, multicenter, double-blind, placebo-controlled, parallel-group, dose-dependent clinical trial
                <small>Yi et al. · GeroScience · 2023 · PMID 36482258 · PMC9735188</small>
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
              <span>Biomarker interpretation</span>
              <strong>PhenoAge biological age blood test</strong>
            </Link>
            <Link href="/articles/creatine-after-60">
              <span>Older-adult trials</span>
              <strong>Creatine after 60 &amp; resistance training</strong>
            </Link>
            <Link href="/laboratory">
              <span>Research workspace</span>
              <strong>Explore ProAge Atlas tools &amp; evidence</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
