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

const path = '/articles/superagers-memory-brain-scans';
const headline = 'SuperAgers and memory: what do brain scans reveal?';
const description =
  'Evidence review of SuperAgers brain scans and SuperAgers memory studies: what the Vallecas Project longitudinal cognitive aging MRI cohort (PMID 37454673) and Northwestern cortical thickness research (PMID 23158231, PMID 23198888) show about gray matter aging and exceptional memory over 80.';

const baseMetadata = pageMetadata(
  'SuperAgers Brain Scans & Memory: What MRI Studies Reveal — ProAge Atlas',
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
    'SuperAgers brain scans',
    'SuperAgers memory',
    'Vallecas Project',
    'gray matter aging',
    'exceptional memory over 80',
    'cognitive aging MRI',
    'PMID 37454673',
    'PMID 23158231',
    'PMID 23198888',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-17T20:45:16Z',
    images: [`${SITE_ORIGIN}/images/superagers-brain-cortex.webp`],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/superagers-brain-cortex.webp`],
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
    `${SITE_ORIGIN}/images/superagers-brain-cortex.webp`,
    `${SITE_ORIGIN}/images/superagers-vallecas-data.webp`,
    `${SITE_ORIGIN}/images/superagers-observational-limits.webp`,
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
    'Garo-Pascual M, Gaser C, Zhang L, Tohka J, Medina M, Strange BA. Brain structure and phenotypic profile of superagers compared with age-matched older adults: a longitudinal analysis from the Vallecas Project. Lancet Healthy Longev. 2023;4(8):e374-e385. doi:10.1016/S2666-7568(23)00079-X. PMID: 37454673.',
    'Harrison TM, Weintraub S, Mesulam MM, Rogalski E. Superior memory and higher cortical volumes in unusually successful cognitive aging. J Int Neuropsychol Soc. 2012;18(6):1081-1085. doi:10.1017/S1355617712000847. PMID: 23158231.',
    'Rogalski EJ, Gefen T, Shi J, Samimi M, Bigio E, Weintraub S, Geula C, Mesulam MM. Youthful memory capacity in old brains: anatomic and genetic clues from the Northwestern SuperAging Project. J Cogn Neurosci. 2013;25(1):29-36. doi:10.1162/jocn_a_00300. PMID: 23198888.',
  ],
  inLanguage: 'en',
};

const faqItems = [
  {
    question: 'What defines a SuperAger in memory and brain scan research?',
    answer:
      'In peer-reviewed cognitive aging MRI cohorts, SuperAgers are adults aged roughly 80 or older whose delayed verbal episodic memory matches healthy adults 20 to 30 years younger, alongside intact non-memory cognition. For example, the Vallecas Project (Garo-Pascual et al., 2023, PMID 37454673) required participants aged 79.5 years or older to score at or above the mean for 50- to 56-year-olds on the Free and Cued Selective Reminding Test, while Harrison et al. (2012, PMID 23158231) used normative 50- to 65-year-old episodic memory benchmarks.',
  },
  {
    question: 'What did the Vallecas Project MRI study find about gray matter aging?',
    answer:
      'Comparing 64 SuperAgers (mean age 81.9 years) with 55 typical older adults (mean age 82.4 years) across up to six yearly follow-ups, Garo-Pascual et al. (2023, PMID 37454673) found higher baseline gray matter volume in the medial temporal lobe, cholinergic forebrain, and motor thalamus, plus slower longitudinal total gray matter atrophy—especially within the medial temporal lobe—despite similar dementia blood biomarker concentrations in both groups.',
  },
  {
    question: 'Why did movement speed stand out in the Vallecas Project SuperAgers?',
    answer:
      'In a machine-learning model of 89 demographic, lifestyle, and clinical variables in Garo-Pascual et al. (2023, PMID 37454673), faster movement speed—measured on tests such as Timed Up-and-Go and dominant-hand finger tapping—and better mental health were the strongest factors distinguishing SuperAgers from typical older adults, even though self-reported exercise frequency did not differ between the two groups.',
  },
  {
    question: 'Do SuperAgers brain scans prove one specific habit causes exceptional memory over 80?',
    answer:
      'No. All three cited MRI cohorts (PMID 37454673, PMID 23158231, and PMID 23198888) are observational studies. As the Vallecas Project authors explicitly note, observational associations between brain volume, movement speed, mental health, and SuperAgers memory cannot establish causality or prove that a single lifestyle habit creates exceptional memory in the ninth decade.',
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
    study: 'Garo-Pascual et al., 2023 (PMID 37454673)',
    cohort: 'Vallecas Project · 64 SuperAgers (mean age 81.9) vs. 55 typical older adults (mean age 82.4), up to 6 yearly visits',
    findings:
      'Higher baseline gray matter volume in the medial temporal lobe, cholinergic forebrain, and motor thalamus; slower longitudinal total gray matter and medial temporal lobe atrophy; faster movement speed and better mental health were top phenotypic differentiators despite similar dementia blood biomarkers.',
  },
  {
    study: 'Harrison et al., 2012 (PMID 23158231)',
    cohort: 'Northwestern SuperAging cohort · Adults aged 80+ vs. age-matched elderly peers and 50–65-year-old controls',
    findings:
      'Cerebral cortex was significantly thicker than in healthy age-matched peers and showed no cortical atrophy relative to 50–65-year-old controls; left anterior cingulate cortex was thicker than in both elderly and middle-aged control groups.',
  },
  {
    study: 'Rogalski et al., 2013 (PMID 23198888)',
    cohort: 'Northwestern SuperAging Project · Community-dwelling adults aged 80+ with youthful episodic memory',
    findings:
      'Confirmed higher cortical thickness on structural MRI and a thicker patch of anterior cingulate cortex than 50–60-year-old adults; postmortem and genetic clues included low Alzheimer pathology density, high anterior cingulate von Economo neuron counts, and lower APOE ε4 allele frequency.',
  },
];

const toc = [
  { id: 'superagers-memory-definition', label: 'How researchers define SuperAgers' },
  { id: 'vallecas-project-mri', label: 'Vallecas Project longitudinal MRI findings' },
  { id: 'cognitive-aging-mri-cohorts', label: 'Cortical thickness & anterior cingulate clues' },
  { id: 'observational-limits', label: 'What brain scans can & cannot prove' },
  { id: 'video-summary', label: 'Video summary' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function SuperAgersMemoryBrainScansPage() {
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
                <BreadcrumbPage>SuperAgers &amp; brain scans</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Research guide · Cognitive aging &amp; neuroimaging</p>
              <h1>
                SuperAgers and <em>memory</em>: what do brain scans reveal?
              </h1>
              <p className="page-lead">
                <strong>SuperAgers brain scans</strong> from longitudinal cohorts show that{' '}
                <strong>exceptional memory over 80</strong> is paired with slower{' '}
                <strong>gray matter aging</strong> in memory-critical regions rather than total immunity to time. Comparing the{' '}
                <strong>Vallecas Project</strong> (PMID 37454673) with foundational{' '}
                <strong>cognitive aging MRI</strong> studies (PMID 23158231, PMID 23198888) clarifies what preserved{' '}
                <strong>SuperAgers memory</strong> looks like structurally—and why observational MRI patterns still leave causality unresolved.
              </p>
              <div className="article-hero-actions">
                <Link className="article-cta" href="/laboratory">
                  Explore ProAge Atlas workspace
                </Link>
                <Link className="text-link" href="/tools/check-ins/memory">
                  Try the memory &amp; attention check-in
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
            <Link className="aside-resource" href="/tools/check-ins/memory">
              Memory &amp; Attention Check-In
              <small>Track everyday recall &amp; focus</small>
            </Link>
            <a
              className="aside-resource"
              href="https://pubmed.ncbi.nlm.nih.gov/37454673/"
              target="_blank"
              rel="noreferrer"
            >
              Garo-Pascual et al. (PMID 37454673)
              <small>Vallecas Project · Lancet Healthy Longev 2023</small>
            </a>
          </aside>

          <div className="article-copy">
            <div className="hub-answer-summary">
              <p>
                Longitudinal MRI scans show SuperAgers—adults over 80 with episodic memory matching 50-year-olds—retain thicker cortex and lose medial temporal gray matter more slowly than typical peers. In the Vallecas Project, faster movement speed and better mental health stood out despite similar dementia blood markers. Because these studies are observational, they cannot prove any single habit causes SuperAging.
              </p>
            </div>

            <section id="superagers-memory-definition" className="article-section">
              <h2>SuperAgers memory and exceptional memory over 80: how cohorts define the phenotype</h2>
              <p>
                Episodic memory—the ability to learn and recall recent verbal or everyday events—typically declines gradually with advancing age. Yet longitudinal brain-aging studies identify a subset of older adults, termed <strong>SuperAgers</strong>, who maintain episodic recall comparable to people two to three decades younger.
              </p>
              <p>
                To study <strong>exceptional memory over 80</strong> without circular assumptions, researchers define SuperAgers using strict neuropsychological thresholds rather than brain scans alone:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Northwestern SuperAging criteria:</strong>{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/23158231/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Harrison et al. (2012, PMID 23158231)
                  </a>{' '}
                  classified adults older than 80 whose episodic memory scores matched or exceeded normative values for 50- to 65-year-olds, while performing within age-appropriate ranges on non-memory cognitive tests.
                </li>
                <li>
                  <strong>Vallecas Project criteria:</strong>{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/37454673/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Garo-Pascual et al. (2023, PMID 37454673)
                  </a>{' '}
                  selected cognitively healthy participants aged 79.5 years or older who scored at or above the mean for 50- to 56-year-olds on delayed verbal recall in the Free and Cued Selective Reminding Test, and within one standard deviation of age- and education-adjusted norms or above on three non-memory tests (15-item Boston Naming Test, Digit Symbol Substitution Test, and Animal Fluency Test).
                </li>
              </ul>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/superagers-brain-cortex.webp"
                  alt="Editorial anatomical illustration of a human brain MRI highlighting preserved gray matter in the medial temporal lobe, cholinergic forebrain, motor thalamus, and anterior cingulate cortex in SuperAgers."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Structural neuroimaging across SuperAger cohorts highlights preserved gray matter volume and slower atrophy in memory-linked medial temporal circuits and the anterior cingulate cortex.
                </figcaption>
              </figure>
            </section>

            <section id="vallecas-project-mri" className="article-section">
              <h2>Inside the Vallecas Project: gray matter aging and movement speed (PMID 37454673)</h2>
              <p>
                Most early SuperAger neuroimaging studies were cross-sectional snapshots. In 2023,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/37454673/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Garo-Pascual et al. (Lancet Healthy Longevity, PMID 37454673)
                </a>{' '}
                published a longitudinal analysis from Madrid’s <strong>Vallecas Project</strong> comparing <strong>64 SuperAgers</strong> (mean age 81.9 years; 59% women) with <strong>55 typical older adults</strong> (mean age 82.4 years; 64% women) followed across up to six annual visits (median 5.0 visits in both groups).
              </p>
              <p>
                Combining serial structural MRI with 89 demographic, lifestyle, clinical, and blood biomarker variables revealed three central findings about <strong>gray matter aging</strong>:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Higher baseline gray matter in memory and motor circuits:</strong> Cross-sectionally, SuperAgers showed greater gray matter volume in the medial temporal lobe, cholinergic forebrain, and motor thalamus compared with age-matched typical older adults.
                </li>
                <li>
                  <strong>Slower longitudinal gray matter atrophy:</strong> Over repeated yearly scans, SuperAgers lost total gray matter more slowly—most prominently within the medial temporal lobe—showing slower structural brain aging rather than zero change.
                </li>
                <li>
                  <strong>Movement speed and mental health topped 89 predictors:</strong> In a machine-learning classification across 89 predictors, faster movement speed (including Timed Up-and-Go and dominant-hand finger tapping; Timed Up-and-Go correlated with delayed free recall at <em>r</em> = −0.39, <em>p</em> &lt; 0.0001) and better mental health were the strongest differentiators—even though self-reported exercise frequency did not differ between groups.
                </li>
              </ul>
              <p>
                Crucially, blood biomarkers associated with neurodegeneration and Alzheimer’s pathology—including the amyloid-β42/amyloid-β40 ratio, total tau, phosphorylated tau 181, glial fibrillary acidic protein (GFAP), and neurofilament light polypeptide (NfL)—showed similar concentrations in SuperAgers and typical older adults. The authors concluded that these differences point toward inherent biological resistance to typical age-related memory decline rather than simply lower circulating dementia-marker levels.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/superagers-vallecas-data.webp"
                  alt="Scientific data visualization summarizing the Vallecas Project longitudinal study (PMID 37454673): 64 SuperAgers versus 55 typical older adults over up to six annual follow-ups showing slower medial temporal gray matter atrophy, faster movement speed, and similar dementia blood biomarkers."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  In Garo-Pascual et al. (2023, PMID 37454673), 64 SuperAgers and 55 typical older adults showed divergent gray matter trajectories and motor speed despite comparable dementia blood biomarkers.
                </figcaption>
              </figure>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="cognitive-aging-mri-cohorts" className="article-section">
              <h2>Cognitive aging MRI benchmarks: Vallecas and Northwestern cortical thickness studies</h2>
              <p>
                Reading the Vallecas Project alongside foundational work from the Northwestern SuperAging Project clarifies which anatomical patterns replicate across independent cohorts and measurement methods:
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of three peer-reviewed SuperAgers MRI studies in PubMed"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">PubMed study</th>
                        <th scope="col">Cohort &amp; design</th>
                        <th scope="col">Verified MRI &amp; phenotypic findings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studyComparisons.map((row) => (
                        <tr key={row.study}>
                          <th scope="row">{row.study}</th>
                          <td>{row.cohort}</td>
                          <td>{row.findings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                Before longitudinal voxel-based volume tracking in Vallecas,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/23158231/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Harrison et al. (2012, J Int Neuropsychol Soc, PMID 23158231)
                </a>{' '}
                compared cortical thickness in SuperAgers aged 80+ against both age-matched elderly peers and 50- to 65-year-old healthy controls. SuperAgers had a significantly thicker cerebral cortex than their peers, showed no overall cortical atrophy relative to middle-aged controls, and exhibited a region of left anterior cingulate cortex thicker than both comparison groups.
              </p>
              <p>
                In a complementary report from the same Northwestern cohort,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/23198888/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Rogalski et al. (2013, J Cogn Neurosci, PMID 23198888)
                </a>{' '}
                replicated the thicker anterior cingulate cortex pattern against 50- to 60-year-old adults and added postmortem and genetic observations from examined cases: unusually low densities of age-related Alzheimer pathology, unusually high numbers of specialized von Economo neurons in the anterior cingulate gyrus, and a lower frequency of the <em>APOE</em> ε4 risk allele than in the general population.
              </p>
            </section>

            <section id="observational-limits" className="article-section">
              <h2>SuperAgers brain scans vs. causal claims: what observational MRI cannot prove</h2>
              <p>
                When headlines summarize <strong>SuperAgers brain scans</strong>, they often jump from group differences to behavioral prescriptions. Evaluating <strong>cognitive aging MRI</strong> evidence accurately means keeping four methodological boundaries in view:
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Association is not causation</h3>
                  <p>
                    Garo-Pascual et al. (2023) explicitly note that causality cannot be inferred from an observational cohort. Faster Timed Up-and-Go or finger-tapping speed could reflect shared neurobiological integrity—such as preserved motor-thalamus and cholinergic circuits—rather than a single exercise habit causing youthful memory.
                  </p>
                </article>
                <article>
                  <h3>Selection and survivorship</h3>
                  <p>
                    Cohort participants reaching age 80+ without dementia who enroll in multi-year imaging studies represent a selected survivor population, and small sample sizes (such as 64 SuperAgers vs. 55 peers in Vallecas) do not capture every genetic or environmental pathway.
                  </p>
                </article>
                <article>
                  <h3>Interventions need direct trials</h3>
                  <p>
                    Observing slower brain atrophy in SuperAgers does not test whether any drug, supplement, or cellular intervention alters human memory decline. Compare how preclinical mouse memory recovery is bounded in our{' '}
                    <Link className="text-link" href="/articles/partial-reprogramming-memory-mice">
                      partial reprogramming and memory review
                    </Link>
                    .
                  </p>
                </article>
                <article>
                  <h3>What human trials actually test</h3>
                  <p>
                    Unlike observational brain-aging cohorts, randomized trials measure whether a deliberate change improves physical function late in life—explored in our{' '}
                    <Link className="text-link" href="/articles/strength-training-after-80">
                      strength training after 80 guide
                    </Link>
                    —while everyday tracking starts with structured self-observation.
                  </p>
                </article>
              </div>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/superagers-observational-limits.webp"
                  alt="Scientific comparison diagram separating what observational SuperAger MRI studies establish—slower gray matter atrophy, motor-speed correlation, and cortical preservation—from unproven causal or lifestyle-prescription claims."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Observational MRI cohorts map structural correlates of exceptional memory after age 80, but cannot prove that any single lifestyle factor produces the SuperAger phenotype.
                </figcaption>
              </figure>

              <p>
                To keep separating observational neuroimaging from experimental and clinical-trial evidence, explore primary records inside the{' '}
                <Link className="text-link" href="/laboratory">
                  ProAge Atlas research workspace
                </Link>
                , compare preclinical circuit interventions in our{' '}
                <Link className="text-link" href="/articles/partial-reprogramming-memory-mice">
                  partial reprogramming and memory guide
                </Link>
                , review randomized evidence for late-life physical capacity in{' '}
                <Link className="text-link" href="/articles/strength-training-after-80">
                  strength training after 80
                </Link>
                , or log everyday recall and focus patterns using the{' '}
                <Link className="text-link" href="/tools/check-ins/memory">
                  memory &amp; attention check-in
                </Link>
                .
              </p>
            </section>

            <section id="video-summary" className="article-section">
              <h2>Video summary</h2>
              <VideoEmbed
                youtubeId="58xojZG77fA"
                title="SuperAgers: What Brain Scans Reveal About 80-Year-Olds With 50-Year-Old Memory"
                description={description}
                uploadDate="2026-12-18"
                thumbnailUrl={`${SITE_ORIGIN}/images/superagers-brain-cortex.webp`}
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
                  <strong>Primary evidence reviewed:</strong> Garo-Pascual et al. (2023,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/37454673/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 37454673
                  </a>
                  ), Harrison et al. (2012,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/23158231/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 23158231
                  </a>
                  ), and Rogalski et al. (2013,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/23198888/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 23198888
                  </a>
                  ).
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational research synthesis:</strong> This article summarizes peer-reviewed cognitive aging neuroimaging cohorts for scientific literacy and does not offer medical diagnosis, dementia screening, or clinical care recommendations.
                  </li>
                  <li>
                    <strong>Observational evidence limits:</strong> All cited SuperAger studies are observational cohorts; correlations with gray matter volume, cortical thickness, movement speed, mental health, or genetic background do not prove causal prevention of memory loss.
                  </li>
                  <li>
                    <strong>Definition differences across cohorts:</strong> The Vallecas Project (50–56-year-old FCSRT norms) and Northwestern SuperAging Project (50–65-year-old episodic memory norms) use different reference age windows and test batteries, so exact effect sizes are cohort-specific.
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
              href="https://pubmed.ncbi.nlm.nih.gov/37454673/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Brain structure and phenotypic profile of superagers compared with age-matched older adults: a longitudinal analysis from the Vallecas Project
                <small>Garo-Pascual et al. · Lancet Healthy Longev · 2023 · PMID 37454673 · PMC10397152</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/23158231/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Superior memory and higher cortical volumes in unusually successful cognitive aging
                <small>Harrison et al. · J Int Neuropsychol Soc · 2012 · PMID 23158231 · PMC3547607</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/23198888/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Youthful memory capacity in old brains: anatomic and genetic clues from the Northwestern SuperAging Project
                <small>Rogalski et al. · J Cogn Neurosci · 2013 · PMID 23198888 · PMC3541673</small>
              </span>
            </a>
          </div>
        </section>

        <ArticleFunnelStack silo="longevity" slot="epigenetic_test" sourcePath={path} />
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue exploring</p>
          <div>
            <Link href="/articles/partial-reprogramming-memory-mice">
              <span>Neuroepigenetics</span>
              <strong>Partial reprogramming and memory: what happened in mice?</strong>
            </Link>
            <Link href="/articles/strength-training-after-80">
              <span>Late-life function</span>
              <strong>Strength training after 80: is it too late to get stronger?</strong>
            </Link>
            <Link href="/tools/check-ins/memory">
              <span>Self-reflection</span>
              <strong>Memory &amp; attention check-in</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
