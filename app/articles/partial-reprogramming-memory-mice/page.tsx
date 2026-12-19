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

const path = '/articles/partial-reprogramming-memory-mice';
const headline = 'Partial reprogramming and memory: what happened in mice?';
const description =
  'Evidence review of the 2026 Neuron study (PMID 41672073) on partial reprogramming memory recovery in aged and Alzheimer’s mice: how Yamanaka factors aging research moved from OSKM to OSK epigenetic reprogramming neurons, and why cellular rejuvenation mice vs humans still faces major anti-aging gene therapy hurdles.';

const baseMetadata = pageMetadata(
  'Partial Reprogramming and Memory: What Happened in Mice? — ProAge Atlas',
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
    'partial reprogramming memory',
    'Yamanaka factors aging',
    'epigenetic reprogramming neurons',
    'cellular rejuvenation mice vs humans',
    'anti-aging gene therapy',
    'engram neurons',
    'OSK gene therapy',
    'PMID 41672073',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-17T20:44:04Z',
    images: [`${SITE_ORIGIN}/images/reprogramming-neurons.webp`],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/reprogramming-neurons.webp`],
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
    `${SITE_ORIGIN}/images/reprogramming-neurons.webp`,
    `${SITE_ORIGIN}/images/reprogramming-mouse-results.webp`,
    `${SITE_ORIGIN}/images/reprogramming-human-gap.webp`,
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
    'Berdugo-Vega G, Sierra C, Astori S, Calati V, Orsat J, Scoglio MJ, Sandi C, Gräff J. Cognitive rejuvenation through partial reprogramming of engram cells. Neuron. 2026;114(6):1102-1116.e7. doi:10.1016/j.neuron.2025.11.028. PMID: 41672073.',
    'Ocampo A, Reddy P, Martinez-Redondo P, et al. In Vivo Amelioration of Age-Associated Hallmarks by Partial Reprogramming. Cell. 2016;167(7):1719-1733.e12. doi:10.1016/j.cell.2016.11.052. PMID: 27984723.',
    'Lu Y, Brommer B, Tian X, et al. Reprogramming to recover youthful epigenetic information and restore vision. Nature. 2020;588(7836):124-129. doi:10.1038/s41586-020-2975-4. PMID: 33268865.',
    'Browder KC, Reddy P, Yamamoto M, et al. In vivo partial reprogramming alters age-associated molecular changes during physiological aging in mice. Nat Aging. 2022;2(3):243-253. doi:10.1038/s43587-022-00183-2. PMID: 37118377.',
  ],
  inLanguage: 'en',
};

const faqItems = [
  {
    question: 'What did the 2026 mouse partial reprogramming memory study actually show?',
    answer:
      'In Berdugo-Vega et al. (2026, Neuron, PMID 41672073), researchers delivered OSK-mediated gene therapy (Oct4, Sox2, and Klf4) specifically to engram neurons—memory trace cells—in aged mice and mouse models of Alzheimer’s disease. The intervention reversed cellular hallmarks of senescence and disease, restored epigenetic-transcriptional patterns linked to synaptic plasticity, reduced Alzheimer’s-typical neuronal hyperexcitability, and recovered learning and memory performance to levels seen in healthy young mice.',
  },
  {
    question: 'Why did the researchers use OSK instead of all four Yamanaka factors (OSKM)?',
    answer:
      'Classic cellular reprogramming uses four Yamanaka factors—Oct4, Sox2, Klf4, and c-Myc (OSKM)—which can push cells toward pluripotency and tumor risk if left active continuously. Following earlier central nervous system work in mouse retinal ganglion cells (Lu et al., 2020, Nature, PMID 33268865), omitting the oncogene c-Myc and targeting partial OSK expression allows neurons to reset age-related epigenetic and transcriptional patterns while preserving their mature neuronal identity.',
  },
  {
    question: 'Does partial reprogramming in mice prove anti-aging gene therapy works in humans?',
    answer:
      'No. All four milestone studies—Berdugo-Vega et al. (2026), Ocampo et al. (2016), Lu et al. (2020), and Browder et al. (2022)—were preclinical mouse experiments. Targeted engram neuron reprogramming in mice does not establish safe human brain delivery, human cognitive efficacy, longer human lifespan, or whole-body rejuvenation.',
  },
  {
    question: 'How does epigenetic reprogramming relate to biological age clocks like PhenoAge?',
    answer:
      'Partial reprogramming targets chromatin and DNA methylation patterns that drift with age, whereas clinical blood clocks such as PhenoAge estimate mortality-linked physiological risk from chronological age and nine routine blood biomarkers. Reversing molecular marks in a targeted mouse tissue is conceptually distinct from tracking clinical biomarkers or everyday human cognitive function.',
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
    study: 'Berdugo-Vega et al., 2026 (PMID 41672073)',
    model: 'Aged mice and mouse models of Alzheimer’s disease · OSK gene therapy targeted to engram neurons',
    findings:
      'Reversed senescence- and disease-related cellular hallmarks, restored synaptic-plasticity epigenetic-transcriptional patterns, counteracted AD-typical neuronal hyperexcitability, and recovered learning and memory performance to healthy young mouse levels.',
  },
  {
    study: 'Ocampo et al., 2016 (PMID 27984723)',
    model: 'Progeria mouse model and older wild-type mice · Short-term cyclic OSKM expression',
    findings:
      'Ameliorated cellular and physiological hallmarks of aging, extended lifespan in a premature-aging mouse model, and improved recovery from metabolic disease and muscle injury in older wild-type mice.',
  },
  {
    study: 'Lu et al., 2020 (PMID 33268865)',
    model: 'Aged mice, optic-nerve injury, and glaucoma mouse model · Ectopic OSK in retinal ganglion cells',
    findings:
      'Restored youthful DNA methylation patterns and transcriptomes in CNS neurons, promoted axon regeneration after injury, and reversed vision loss via TET1 and TET2 DNA demethylases.',
  },
  {
    study: 'Browder et al., 2022 (PMID 37118377)',
    model: 'Physiologically aging wild-type mice · Longer-term OSKM partial reprogramming regimens',
    findings:
      'Produced molecular rejuvenation in kidney, skin, and organismal profiles with epigenetic clock reversion and reduced inflammation, senescence, and stress-response gene expression; longer duration yielded greater molecular effect.',
  },
];

const toc = [
  { id: 'yamanaka-factors-aging', label: 'Yamanaka factors & partial reprogramming' },
  { id: 'epigenetic-reprogramming-neurons', label: 'Inside the 2026 mouse engram study' },
  { id: 'foundational-mouse-studies', label: 'How four mouse studies built the field' },
  { id: 'cellular-rejuvenation-mice-vs-humans', label: 'Mice vs. humans & gene therapy limits' },
  { id: 'video-summary', label: 'Video summary' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function PartialReprogrammingMemoryMicePage() {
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
                <BreadcrumbPage>Partial reprogramming &amp; memory</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Research guide · Neuroepigenetics &amp; preclinical studies</p>
              <h1>
                Partial reprogramming and memory: what happened in <em>mice</em>?
              </h1>
              <p className="page-lead">
                A 2026 <em>Neuron</em> study (PMID 41672073) used targeted OSK gene therapy to partially reprogram memory-trace engram neurons in aged mice and Alzheimer’s mouse models, recovering learning and memory to young-animal levels. Separating what happened in <strong>partial reprogramming memory</strong> experiments from premature claims about human <strong>anti-aging gene therapy</strong> requires checking the species, the targeted cells, and the measured endpoints.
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
            <Link className="aside-resource" href="/tools/check-ins/memory">
              Memory &amp; Attention Check-In
              <small>Track everyday recall &amp; focus</small>
            </Link>
            <a
              className="aside-resource"
              href="https://pubmed.ncbi.nlm.nih.gov/41672073/"
              target="_blank"
              rel="noreferrer"
            >
              Berdugo-Vega et al. (PMID 41672073)
              <small>Engram OSK reprogramming · Neuron 2026</small>
            </a>
          </aside>

          <div className="article-copy">
            <div className="hub-answer-summary">
              <p>
                In a 2026 mouse study published in Neuron, targeted OSK gene therapy reset age-related cellular markers in memory-trace neurons and restored learning and memory in aged and Alzheimer&apos;s-model mice to young-animal levels. While notable as preclinical biology, all findings came from mice—human brain delivery, long-term tumor safety, and clinical dementia benefits remain completely unproven.
              </p>
            </div>

            <section id="yamanaka-factors-aging" className="article-section">
              <h2>Yamanaka factors aging: why partial reprogramming avoids full reset</h2>
              <p>
                In classic stem-cell biology, expressing four transcription factors—<strong>Oct4, Sox2, Klf4, and c-Myc (OSKM)</strong>, known as the Yamanaka factors—rewinds an adult cell all the way back to a pluripotent embryonic-like state. While full reprogramming erases cellular age in culture, running that program unchecked in a living organism strips cells of their specialized identity and can trigger teratomas or organ failure.
              </p>
              <p>
                <strong>Yamanaka factors aging</strong> research therefore shifted to <strong>partial reprogramming</strong>: pulsing those factors briefly, or dropping the oncogene <em>c-Myc</em> to deliver only three factors (<strong>OSK</strong>: <em>Oct4</em>, <em>Sox2</em>, and <em>Klf4</em>). The goal is to reset age-related epigenetic noise—chemical marks on DNA and chromatin that alter gene activity over time—without erasing what makes a muscle fiber, retinal neuron, or hippocampal cell itself.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/reprogramming-neurons.webp"
                  alt="Three-dimensional cellular illustration showing OSK partial reprogramming factors acting inside a specialized memory-trace engram neuron to restore synaptic plasticity gene expression without erasing neuronal identity."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Partial reprogramming with OSK (Oct4, Sox2, and Klf4) aims to restore youthful epigenetic and transcriptional regulation inside specialized neurons while preserving cell identity.
                </figcaption>
              </figure>
            </section>

            <section id="epigenetic-reprogramming-neurons" className="article-section">
              <h2>Epigenetic reprogramming neurons: what the 2026 Neuron study tested (PMID 41672073)</h2>
              <p>
                Most earlier in vivo studies targeted whole tissues or peripheral organs. In March 2026,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/41672073/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Berdugo-Vega et al. (2026, Neuron, PMID 41672073)
                </a>{' '}
                asked whether <strong>epigenetic reprogramming neurons</strong> could work if restricted specifically to <strong>engram neurons</strong>—the sparse neuronal ensembles that physically encode and retrieve memory traces.
              </p>
              <p>
                Using <strong>OSK-mediated gene therapy</strong> targeted to engram cells in both aged mice and mouse models of Alzheimer’s disease (AD), the investigators reported three interlocking effects:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Cellular hallmarks reversed:</strong> Partial reprogramming reversed the expression of senescence- and disease-related cellular markers inside targeted aged and AD-model engram neurons.
                </li>
                <li>
                  <strong>Synaptic plasticity and excitability normalized:</strong> Treatment re-established aberrant epigenetic-transcriptional patterns governing synaptic plasticity and counteracted the neuronal hyperexcitability characteristic of AD models.
                </li>
                <li>
                  <strong>Partial reprogramming memory recovery:</strong> Across the targeted brain areas and behavioral paradigms tested, engram reprogramming restored learning and memory performance in aged and AD-model mice to levels matching healthy young animals.
                </li>
              </ul>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/reprogramming-mouse-results.webp"
                  alt="Scientific visual summarizing Berdugo-Vega et al. (2026, PMID 41672073): OSK gene therapy in aged and Alzheimer’s mouse engram neurons reversed senescence hallmarks, normalized synaptic gene patterns and excitability, and recovered learning and memory to young-mouse levels."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  In Berdugo-Vega et al. (2026, PMID 41672073), targeting OSK gene therapy to memory-trace engram cells in mice linked cellular epigenetic restoration to behavioral memory recovery.
                </figcaption>
              </figure>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="foundational-mouse-studies" className="article-section">
              <h2>From progeria mice to vision and memory: four verified mouse milestones</h2>
              <p>
                The 2026 engram study builds directly on a decade of mouse experiments testing whether age-associated epigenetic drift is reversible in living mammals. Comparing the four verified studies clarifies how delivery, factor choice, and tissue targets evolved:
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of four peer-reviewed mouse partial reprogramming studies in PubMed"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">PubMed study</th>
                        <th scope="col">Model &amp; intervention</th>
                        <th scope="col">Verified outcomes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studyComparisons.map((row) => (
                        <tr key={row.study}>
                          <th scope="row">{row.study}</th>
                          <td>{row.model}</td>
                          <td>{row.findings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p>
                First,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/27984723/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ocampo et al. (2016, Cell, PMID 27984723)
                </a>{' '}
                showed that short-term cyclic OSKM expression ameliorated cellular hallmarks of aging, extended lifespan in a premature-aging mouse model, and improved metabolic and muscle recovery in older wild-type mice. Next,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/33268865/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Lu et al. (2020, Nature, PMID 33268865)
                </a>{' '}
                demonstrated that ectopic OSK expression in mouse retinal ganglion cells—a central nervous system tissue—restored youthful DNA methylation patterns, promoted axon regeneration, and reversed vision loss in aged and glaucoma-model mice via TET1 and TET2 DNA demethylases. Subsequently,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/37118377/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Browder et al. (2022, Nat Aging, PMID 37118377)
                </a>{' '}
                tested longer-term OSKM regimens during physiological aging in wild-type mice, observing epigenetic clock reversion and reduced inflammation and senescence signatures in kidney and skin.
              </p>
            </section>

            <section id="cellular-rejuvenation-mice-vs-humans" className="article-section">
              <h2>Cellular rejuvenation mice vs humans: why anti-aging gene therapy is not clinical care</h2>
              <p>
                Headline summaries often blur a targeted mouse brain experiment into a promise of whole-body human rejuvenation. Weighing <strong>cellular rejuvenation mice vs humans</strong> requires applying three strict evidence checks before drawing personal conclusions about <strong>anti-aging gene therapy</strong>:
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Which species?</h3>
                  <p>
                    Every experiment in PMID 41672073, PMID 27984723, PMID 33268865, and PMID 37118377 was conducted in laboratory mice. Murine lifespan, brain scale, viral vector tropism, and Alzheimer’s transgenes differ sharply from human neurodegenerative disease.
                  </p>
                </article>
                <article>
                  <h3>Which cells?</h3>
                  <p>
                    Berdugo-Vega et al. (2026) selectively targeted memory-trace engram neurons—not every organ system. Rejuvenating a defined circuit in the brain does not equal whole-body cellular rejuvenation or reversal of systemic aging.
                  </p>
                </article>
                <article>
                  <h3>Which outcome?</h3>
                  <p>
                    The 2026 study measured cellular senescence markers, synaptic gene expression, neuronal excitability, and mouse learning/memory tasks. It did not demonstrate safe human treatment or extended human lifespan.
                  </p>
                </article>
                <article>
                  <h3>Compare with human biomarkers</h3>
                  <p>
                    Just as clinical blood scores in our{' '}
                    <Link className="text-link" href="/articles/phenoage-biological-age">
                      PhenoAge biological age guide
                    </Link>{' '}
                    and human intervention trials in our{' '}
                    <Link className="text-link" href="/articles/rapamycin-muscle-strength-human-trial">
                      rapamycin human trial review
                    </Link>{' '}
                    show, promising mouse mechanisms still require direct human safety and clinical-endpoint trials.
                  </p>
                </article>
              </div>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/reprogramming-human-gap.webp"
                  alt="Scientific comparison diagram contrasting targeted mouse engram-neuron OSK gene therapy and behavioral memory recovery against the unresolved translational requirements for safe human anti-aging gene therapy."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Bridging cellular rejuvenation from mice to humans requires solving targeted brain delivery, long-term safety against de-differentiation, and controlled human clinical trials.
                </figcaption>
              </figure>

              <p>
                To keep exploring how preclinical biology compares against human measurements and clinical trials, browse primary evidence inside the{' '}
                <Link className="text-link" href="/laboratory">
                  ProAge Atlas research workspace
                </Link>
                , review how mortality-linked clinical clocks work in our{' '}
                <Link className="text-link" href="/articles/phenoage-biological-age">
                  PhenoAge biological age guide
                </Link>
                , examine why mouse longevity drugs still face trade-offs in our{' '}
                <Link className="text-link" href="/articles/rapamycin-muscle-strength-human-trial">
                  rapamycin muscle strength trial review
                </Link>
                , or log everyday cognitive observations with the{' '}
                <Link className="text-link" href="/tools/check-ins/memory">
                  memory &amp; attention check-in
                </Link>
                .
              </p>
            </section>

            <section id="video-summary" className="article-section">
              <h2>Video summary</h2>
              <VideoEmbed
                youtubeId="zO7ccWAoRi8"
                title="Partial Epigenetic Reprogramming & Memory: Mouse Science vs. Human Reality"
                description={description}
                uploadDate="2026-12-18"
                thumbnailUrl={`${SITE_ORIGIN}/images/reprogramming-neurons.webp`}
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
                  <strong>Primary evidence reviewed:</strong> Berdugo-Vega et al. (2026,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/41672073/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 41672073
                  </a>
                  ), Ocampo et al. (2016,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/27984723/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 27984723
                  </a>
                  ), Lu et al. (2020,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/33268865/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 33268865
                  </a>
                  ), and Browder et al. (2022,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/37118377/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 37118377
                  </a>
                  ).
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational research synthesis:</strong> This article summarizes peer-reviewed preclinical mouse studies for scientific literacy and does not offer medical advice or clinical treatment guidance.
                  </li>
                  <li>
                    <strong>Preclinical scope only:</strong> None of the cited studies tested OSK or OSKM partial reprogramming gene therapy in humans; human brain delivery, durability, off-target risks, and clinical dementia outcomes remain unestablished.
                  </li>
                  <li>
                    <strong>Circuit-specific mechanism:</strong> Berdugo-Vega et al. (2026) targeted engram neurons in aged and Alzheimer’s mouse models; results in specific memory-trace neurons do not establish whole-body rejuvenation or human lifespan extension.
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
              href="https://pubmed.ncbi.nlm.nih.gov/41672073/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Cognitive rejuvenation through partial reprogramming of engram cells
                <small>Berdugo-Vega et al. · Neuron · 2026 · PMID 41672073</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/27984723/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                In Vivo Amelioration of Age-Associated Hallmarks by Partial Reprogramming
                <small>Ocampo et al. · Cell · 2016 · PMID 27984723 · PMC5679279</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/33268865/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Reprogramming to recover youthful epigenetic information and restore vision
                <small>Lu et al. · Nature · 2020 · PMID 33268865 · PMC7752134</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/37118377/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                In vivo partial reprogramming alters age-associated molecular changes during physiological aging in mice
                <small>Browder et al. · Nat Aging · 2022 · PMID 37118377</small>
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
            <Link href="/articles/phenoage-biological-age">
              <span>Biological age</span>
              <strong>PhenoAge biological age: what 9 blood markers show</strong>
            </Link>
            <Link href="/articles/rapamycin-muscle-strength-human-trial">
              <span>Human trials</span>
              <strong>Rapamycin and muscle strength: what the trial found</strong>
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
