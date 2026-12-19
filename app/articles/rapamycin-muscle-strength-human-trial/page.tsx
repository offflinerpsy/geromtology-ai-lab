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

const path = '/articles/rapamycin-muscle-strength-human-trial';
const headline = 'Rapamycin and muscle strength: what did the human trial find?';
const description =
  'Evidence review of the RAPA-EX-01 rapamycin human trial (PMID 41985884) and complementary studies of rapamycin in older adults: how mTOR and exercise interact, why rapamycin muscle strength outcomes favored placebo in sensitivity analyses, adverse events, and what current rapamycin longevity evidence actually shows.';

const baseMetadata = pageMetadata(
  'Rapamycin and Muscle Strength: What Did the Human Trial Find? — ProAge Atlas',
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
    'rapamycin human trial',
    'rapamycin muscle strength',
    'RAPA-EX-01',
    'mTOR and exercise',
    'rapamycin older adults',
    'rapamycin longevity evidence',
    'PMID 41985884',
    'PMID 29408453',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2026-12-17T20:41:00Z',
    images: [`${SITE_ORIGIN}/images/rapamycin-mtor-pathway.webp`],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [`${SITE_ORIGIN}/images/rapamycin-mtor-pathway.webp`],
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
    `${SITE_ORIGIN}/images/rapamycin-mtor-pathway.webp`,
    `${SITE_ORIGIN}/images/rapamycin-trial-results.webp`,
    `${SITE_ORIGIN}/images/rapamycin-risk-tradeoffs.webp`,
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
    'Stanfield B, Leroux B, Kaeberlein M, Jones J, Lucas R. Exercise and Weekly Sirolimus (Rapamycin) in Older Adults: RAPA-EX-01 Randomised, Double-Blind, Placebo-Controlled Trial. J Cachexia Sarcopenia Muscle. 2026;17(2):e70274. doi:10.1002/jcsm.70274. PMID: 41985884.',
    'Kraig E, Linehan LA, Liang H, et al. A randomized control trial to establish the feasibility and safety of rapamycin treatment in an older human cohort: Immunological, physical performance, and cognitive effects. Exp Gerontol. 2018;105:53-69. doi:10.1016/j.exger.2017.12.026. PMID: 29408453.',
    'Mannick JB, Morris M, Hockey HP, et al. TORC1 inhibition enhances immune function and reduces infections in the elderly. Sci Transl Med. 2018;10(449):eaaq1564. doi:10.1126/scitranslmed.aaq1564. PMID: 29997249.',
    'Moel M, Harinath G, Lee V, et al. Influence of rapamycin on safety and healthspan metrics after one year: PEARL trial results. Aging (Albany NY). 2025;17(4):908-936. doi:10.18632/aging.206235. PMID: 40188830.',
  ],
  inLanguage: 'en',
};

const faqItems = [
  {
    question: 'Did rapamycin improve muscle strength in the RAPA-EX-01 human trial?',
    answer:
      'No. In the RAPA-EX-01 randomized, double-blind, placebo-controlled trial (Stanfield et al., 2026; PMID 41985884), 40 sedentary adults aged 65–85 completed 13 weeks of home-based resistance and endurance exercise alongside either 6 mg once-weekly sirolimus (rapamycin) or placebo. Both groups improved 30-second chair-stand performance, and the primary intention-to-treat comparison showed no statistically significant advantage for rapamycin (−2.13 repetitions vs. placebo; 95% CI −4.61 to 0.34; p = 0.089), while complete-case (p = 0.045) and per-protocol (p = 0.007) sensitivity analyses favored placebo.',
  },
  {
    question: 'Why does mTOR and exercise biology create tension for muscle adaptation?',
    answer:
      'Mechanistic target of rapamycin complex 1 (mTORC1) helps regulate cell growth and skeletal muscle protein synthesis in response to mechanical loading, while rapamycin (sirolimus) inhibits mTORC1. Although preclinical models motivated a cycling hypothesis—alternating mTORC1 inhibition and exercise activation—RAPA-EX-01 tested that hypothesis directly in older adults and found no functional benefit over exercise plus placebo, with signals of modest short-term attenuation in sensitivity analyses.',
  },
  {
    question: 'What adverse events were reported in rapamycin trials in older adults?',
    answer:
      'In RAPA-EX-01 (PMID 41985884), 85% of participants (17 per arm) reported at least one adverse event, but total adverse-event burden was higher with weekly sirolimus 6 mg than with placebo (99 vs. 63 events), including one serious infection (pneumonia) considered possibly drug-related. In an earlier 8-week pilot study of 1 mg/day rapamycin in adults aged 70–95 (Kraig et al., 2018; PMID 29408453), side effects included facial rash, stomatitis, and gastrointestinal symptoms alongside statistically significant reductions in erythrocyte parameters without acute clinical consequences.',
  },
  {
    question: 'Does current rapamycin longevity evidence prove longer life or healthspan in humans?',
    answer:
      'No. Controlled human studies to date—including the 13-week RAPA-EX-01 trial (PMID 41985884), the 8-week Kraig et al. pilot (PMID 29408453), the 6-week Mannick et al. TORC1-inhibition immune trial (PMID 29997249), and the 48-week PEARL study (Moel et al., 2025; PMID 40188830)—have evaluated short-term safety, immune responses, DXA body composition, or functional surrogates rather than human lifespan or multi-year disease endpoints.',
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
    study: 'Stanfield et al., 2026 — RAPA-EX-01 (PMID 41985884)',
    design: '13-week double-blind RCT · 40 sedentary adults aged 65–85 (mean 72.2 years; 47.5% female); 6 mg weekly sirolimus vs. placebo + 3×/week home exercise',
    findings:
      'Both groups improved 30-s chair stands; primary ITT difference was −2.13 reps (95% CI −4.61 to 0.34; p = 0.089). Complete-case (−2.46 reps, p = 0.045) and per-protocol (−3.44 reps, p = 0.007) analyses favored placebo. Higher total AEs with sirolimus (99 vs. 63), including 1 pneumonia SAE.',
  },
  {
    study: 'Kraig et al., 2018 (PMID 29408453)',
    design: '≥8-week placebo-controlled pilot RCT · 25 generally healthy adults aged 70–95 (11 completed 1 mg/day rapamycin, 14 placebo; mean age 80.5)',
    findings:
      'No significant changes in handgrip strength, 40-ft walk, cognitive scores (EXIT25, SLUMS, TAPS), or OGTT glucose/insulin. Erythrocyte indices declined significantly under rapamycin without acute clinical symptoms; mild rash, stomatitis, and GI events occurred.',
  },
  {
    study: 'Mannick et al., 2018 (PMID 29997249)',
    design: '6-week phase 2a double-blind RCT · 264 elderly adults receiving low-dose selective TORC1 inhibitor combination (BEZ235 + RAD001) vs. placebo',
    findings:
      'Up-regulated antiviral gene expression, improved influenza vaccination response, and significantly reduced self-reported infection rates over 1 year (P = 0.001). Did not evaluate resistance-training strength adaptation.',
  },
  {
    study: 'Moel et al., 2025 — PEARL (PMID 40188830)',
    design: '48-week decentralized double-blind RCT · Healthy normative-aging adults randomized to placebo, 5 mg, or 10 mg compounded rapamycin weekly',
    findings:
      'Primary endpoint (DXA visceral adiposity) did not differ significantly (p = 0.942). Adverse events were similar across arms; exploratory subgroup gains appeared in DXA lean tissue mass and pain in women on 10 mg weekly, without an exercise-strength pairing.',
  },
];

const toc = [
  { id: 'mtor-and-exercise-biology', label: 'mTOR and exercise biology' },
  { id: 'rapa-ex-01-human-trial', label: 'Inside the RAPA-EX-01 trial' },
  { id: 'rapamycin-older-adults-safety', label: 'Adverse events & older-adult trials' },
  { id: 'rapamycin-longevity-evidence', label: 'Evaluating rapamycin longevity evidence' },
  { id: 'video-summary', label: 'Video summary' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources-and-limitations', label: 'Sources & limitations' },
];

export default function RapamycinMuscleStrengthArticlePage() {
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
                <BreadcrumbPage>Rapamycin and muscle strength</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Research guide · mTOR signaling &amp; clinical trials</p>
              <h1>
                Rapamycin and muscle strength: what did the <em>human trial</em> find?
              </h1>
              <p className="page-lead">
                In the RAPA-EX-01 rapamycin human trial (PMID 41985884), 40 older adults completed the same 13-week exercise program with weekly sirolimus or placebo. Understanding how mTOR and exercise interact—and why rapamycin muscle strength outcomes showed no added benefit alongside higher adverse-event counts—is essential context for evaluating rapamycin longevity evidence.
              </p>
              <div className="article-hero-actions">
                <Link className="article-cta" href="/laboratory">
                  Explore ProAge Atlas workspace
                </Link>
                <Link className="text-link" href="/articles/strength-training-after-80">
                  Read the strength training after 80 guide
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
            <Link className="aside-resource" href="/articles/strength-training-after-80">
              Strength Training After 80 Guide
              <small>Fiatarone RCT &amp; 22-trial evidence</small>
            </Link>
            <a
              className="aside-resource"
              href="https://pubmed.ncbi.nlm.nih.gov/41985884/"
              target="_blank"
              rel="noreferrer"
            >
              RAPA-EX-01 Trial (PMID 41985884)
              <small>13-week sirolimus + exercise RCT · PubMed</small>
            </a>
          </aside>

          <div className="article-copy">
            <div className="hub-answer-summary">
              <p>
                No, adding weekly rapamycin (sirolimus 6 mg) did not improve muscle strength in the 13-week RAPA-EX-01 trial of 40 adults aged 65–85. Both exercise groups improved 30-second chair stands, yet sensitivity analyses favored placebo while sirolimus added more total adverse events, including one pneumonia case. Current human data do not prove rapamycin extends lifespan.
              </p>
            </div>

            <section id="mtor-and-exercise-biology" className="article-section">
              <h2>mTOR and exercise: why the cycling hypothesis needed a human test</h2>
              <p>
                Rapamycin (clinically known as sirolimus) is an FDA-approved immunosuppressive drug that inhibits <strong>mechanistic target of rapamycin complex 1 (mTORC1)</strong>. Because inhibiting mTORC1 slows cellular growth signaling and extends lifespan in model organisms, researchers have explored whether intermittent dosing in <strong>rapamycin older adults</strong> studies could preserve health without chronic immune suppression.
              </p>
              <p>
                At the same time, <strong>mTOR and exercise</strong> pull on the same molecular switch in opposite directions. Resistance and endurance training activate mTORC1 in skeletal muscle to drive protein synthesis and structural remodeling. Preclinical work raised a &ldquo;cycling hypothesis&rdquo;: that alternating weekly mTORC1 inhibition with regular physical training might sharpen exercise adaptation rather than blunt it. Until <strong>RAPA-EX-01</strong>, whether that trade-off helped or hindered <strong>rapamycin muscle strength</strong> in real older adults remained untested in a randomized controlled trial.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/rapamycin-mtor-pathway.webp"
                  alt="Three-dimensional cellular diagram contrasting skeletal muscle mechanical loading activating mTORC1 protein synthesis with once-weekly sirolimus (rapamycin) inhibition of the same pathway."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Exercise activates mTORC1 to support skeletal muscle adaptation, whereas sirolimus (rapamycin) inhibits mTORC1—creating a direct mechanistic question tested in RAPA-EX-01.
                </figcaption>
              </figure>
            </section>

            <section id="rapa-ex-01-human-trial" className="article-section">
              <h2>Inside the RAPA-EX-01 rapamycin human trial (PMID 41985884)</h2>
              <p>
                To test the cycling hypothesis directly,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/41985884/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Stanfield et al. (2026, J Cachexia Sarcopenia Muscle, PMID 41985884)
                </a>{' '}
                conducted <strong>RAPA-EX-01</strong> (ACTRN12624000790549), a 13-week randomized, double-blind, placebo-controlled <strong>rapamycin human trial</strong>. Investigators randomized <strong>40 sedentary adults aged 65–85 years</strong> (mean age 72.2 years; 47.5% female) 1:1 to receive either <strong>6 mg of sirolimus once weekly</strong> or a matched placebo. Both groups followed the identical standardized home-based program three times per week combining resistance training (chair-stands) and endurance exercise (exercycle).
              </p>
              <p>
                The primary endpoint was the change in <strong>30-second chair-stand repetitions</strong> at week 13. Both arms improved—confirming that home-based training itself worked—but rapamycin added no advantage. In the primary intention-to-treat ANCOVA (adjusted for baseline performance, age stratum, and sex), the adjusted mean difference (sirolimus minus placebo) was <strong>−2.13 repetitions</strong> (95% CI −4.61 to 0.34; <em>p</em> = 0.089).
              </p>
              <p>
                Prespecified sensitivity analyses went further, showing statistically significant differences favoring placebo: <strong>−2.46 repetitions</strong> in the complete-case analysis (16 sirolimus vs. 19 placebo; 95% CI −4.87 to −0.06; <em>p</em> = 0.045) and <strong>−3.44 repetitions</strong> in the per-protocol analysis (15 sirolimus vs. 16 placebo; 95% CI −5.86 to −0.99; <em>p</em> = 0.007). Secondary functional metrics—6-minute walk distance (−4.87 m; <em>p</em> = 0.706), grip strength (−1.13 kg; <em>p</em> = 0.344), and SF-36 quality-of-life scores—also showed small, non-significant differences leaning toward placebo.
              </p>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/rapamycin-trial-results.webp"
                  alt="Scientific chart summarizing the 13-week RAPA-EX-01 randomized trial: both exercise arms improved 30-second chair stands, with intention-to-treat (−2.13 reps, p = 0.089), complete-case (−2.46 reps, p = 0.045), and per-protocol (−3.44 reps, p = 0.007) comparisons showing no advantage for sirolimus."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  In RAPA-EX-01 (PMID 41985884), exercise drove chair-stand improvements in both groups, while weekly 6 mg sirolimus showed no primary advantage and modestly trailed placebo in sensitivity analyses.
                </figcaption>
              </figure>
            </section>

            <InlineToolCTA silo="longevity" />

            <section id="rapamycin-older-adults-safety" className="article-section">
              <h2>Rapamycin older adults safety: adverse events across clinical trials</h2>
              <p>
                Safety profiles in <strong>rapamycin older adults</strong> studies depend heavily on dose, schedule, and follow-up rigor. In RAPA-EX-01 (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/41985884/"
                  target="_blank"
                  rel="noreferrer"
                >
                  PMID 41985884
                </a>
                ), 17 participants (85%) in each arm experienced at least one adverse event, yet the total event count was substantially higher with sirolimus than with placebo (<strong>99 vs. 63 total adverse events</strong>)—and included one serious adverse event of <strong>pneumonia</strong> deemed possibly drug-related. The authors concluded that weekly 6 mg sirolimus did not enhance short-term exercise gains, may have modestly attenuated functional adaptation, and increased minor adverse-event burden.
              </p>
              <p>
                Comparing RAPA-EX-01 alongside three other peer-reviewed human trials illustrates how heterogeneous the human evidence remains:
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of peer-reviewed human randomized trials of rapamycin and TORC1 inhibition in adults"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">PubMed RCT</th>
                        <th scope="col">Population &amp; protocol</th>
                        <th scope="col">Verified outcomes &amp; safety</th>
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
                In the pilot trial by{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29408453/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Kraig et al. (2018, Exp Gerontol, PMID 29408453)
                </a>
                , 25 generally healthy older adults aged 70–95 received 1 mg daily rapamycin or placebo for at least 8 weeks (11 rapamycin and 14 placebo analyzed; mean age 80.5). Physical performance (grip strength and 40-foot walk), cognition, and oral glucose tolerance tests did not change significantly, while erythrocyte parameters (hemoglobin, hematocrit, RBC count, RDW, MCV, and MCH) dropped significantly in the rapamycin group without acute clinical symptoms. By contrast,{' '}
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29997249/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Mannick et al. (2018, Sci Transl Med, PMID 29997249)
                </a>{' '}
                tested 6 weeks of low-dose selective TORC1 inhibition (BEZ235 plus RAD001) in 264 elderly adults and found improved influenza vaccine responses and fewer infections over 1 year (<em>P</em> = 0.001)—an immune endpoint rather than muscular adaptation. Meanwhile, the 48-week decentralized PEARL study (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/40188830/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Moel et al., 2025, Aging, PMID 40188830
                </a>
                ) found no change in its primary DXA visceral adiposity endpoint (<em>p</em> = 0.942) and similar adverse-event rates at 5 mg or 10 mg weekly, with exploratory subgroup gains in lean tissue mass and pain reported in women on 10 mg weekly—again without pairing rapamycin with a structured exercise intervention.
              </p>
            </section>

            <section id="rapamycin-longevity-evidence" className="article-section">
              <h2>Rapamycin longevity evidence: separating proven training gains from drug hypotheses</h2>
              <p>
                Reading RAPA-EX-01 carefully sharpens how we judge <strong>rapamycin longevity evidence</strong>. Mouse lifespan extension does not automatically translate into broad human organ benefit, and a pathway that slows cell proliferation in one context may compete with anabolic recovery in another. For older adults seeking better mobility and independence today, exercise itself remains the validated anchor.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Exercise did the heavy lifting</h3>
                  <p>
                    In RAPA-EX-01, both the placebo and sirolimus groups improved 30-second chair-stand repetitions over 13 weeks of home resistance and cycling training—echoing what{' '}
                    <Link className="text-link" href="/articles/strength-training-after-80">
                      strength training after 80
                    </Link>{' '}
                    trials demonstrate across older cohorts.
                  </p>
                </article>
                <article>
                  <h3>Risk-benefit asymmetry matters</h3>
                  <p>
                    Adding a systemic prescription mTOR inhibitor raised total adverse events (99 vs. 63) and included a possibly drug-related pneumonia without improving strength, walking distance, or grip strength over placebo.
                  </p>
                </article>
                <article>
                  <h3>Compare with validated adjuncts</h3>
                  <p>
                    Unlike experimental mTOR regimens, pairing progressive resistance training with{' '}
                    <Link className="text-link" href="/articles/creatine-after-60">
                      creatine after 60
                    </Link>{' '}
                    has been pooled across 22 randomized trials showing additional lean tissue mass and strength gains.
                  </p>
                </article>
                <article>
                  <h3>Biomarkers vs. functional survival</h3>
                  <p>
                    Just as we examine in our{' '}
                    <Link className="text-link" href="/articles/nmn-nad-human-trial">
                      NMN and NAD+ human trial review
                    </Link>
                    , short-term biomarker or exploratory survey shifts do not prove slower human aging or longer survival.
                  </p>
                </article>
              </div>

              <figure className="article-figure article-figure-portrait">
                <img
                  src="/images/rapamycin-risk-tradeoffs.webp"
                  alt="Editorial scientific comparison of risk-benefit tradeoffs in older adults: structured exercise plus placebo delivered functional gains with fewer adverse events (63 vs. 99), while adding weekly sirolimus 6 mg introduced infection risk and no strength advantage."
                  width={1080}
                  height={1350}
                  loading="lazy"
                />
                <figcaption>
                  Balancing functional gains against adverse-event burden: in RAPA-EX-01, exercise alone captured the chair-stand improvement while weekly sirolimus added 36 more total adverse events and one serious infection.
                </figcaption>
              </figure>

              <p>
                To explore primary aging literature and study design trade-offs across geroscience, open the{' '}
                <Link className="text-link" href="/laboratory">
                  ProAge Atlas research workspace
                </Link>
                , review how progressive resistance training works even in frail octogenarians in our{' '}
                <Link className="text-link" href="/articles/strength-training-after-80">
                  strength training after 80 guide
                </Link>
                , inspect evidence on{' '}
                <Link className="text-link" href="/articles/creatine-after-60">
                  creatine after 60
                </Link>
                , or compare surrogate endpoints in our{' '}
                <Link className="text-link" href="/articles/nmn-nad-human-trial">
                  NMN and NAD+ human trial guide
                </Link>
                .
              </p>
            </section>

            <section id="video-summary" className="article-section">
              <h2>Video summary</h2>
              <VideoEmbed
                youtubeId="jPDRuFxvMFM"
                title="Rapamycin & Muscle Strength: What the Human Clinical Trial Found"
                description={description}
                uploadDate="2026-12-18"
                thumbnailUrl={`${SITE_ORIGIN}/images/rapamycin-mtor-pathway.webp`}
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
                  <strong>Primary evidence reviewed:</strong> Stanfield et al. (2026,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/41985884/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 41985884
                  </a>
                  ), Kraig et al. (2018,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/29408453/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 29408453
                  </a>
                  ), Mannick et al. (2018,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/29997249/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 29997249
                  </a>
                  ), and Moel et al. (2025,{' '}
                  <a
                    className="text-link"
                    href="https://pubmed.ncbi.nlm.nih.gov/40188830/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    PMID 40188830
                  </a>
                  ).
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Educational research synthesis:</strong> This article summarizes peer-reviewed clinical trials for scientific literacy and does not provide medical advice, prescribing guidance, or off-label drug recommendations.
                  </li>
                  <li>
                    <strong>Exploratory sample size and 13-week horizon:</strong> RAPA-EX-01 enrolled 40 older adults over 13 weeks with 6 mg weekly sirolimus; larger, longer trials with different doses or schedules could observe different risk-benefit balances, and none of these trials tested human lifespan.
                  </li>
                  <li>
                    <strong>Do not generalize across drugs or endpoints:</strong> Selective TORC1 immune trials (Mannick et al., 2018) and body-composition trials without structured exercise (PEARL, 2025) measure distinct drugs, doses, and endpoints from sirolimus paired with resistance training.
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
              href="https://pubmed.ncbi.nlm.nih.gov/41985884/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Exercise and Weekly Sirolimus (Rapamycin) in Older Adults: RAPA-EX-01 Randomised, Double-Blind, Placebo-Controlled Trial
                <small>Stanfield et al. · J Cachexia Sarcopenia Muscle · 2026 · PMID 41985884 · PMC13082878</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/29408453/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                A randomized control trial to establish the feasibility and safety of rapamycin treatment in an older human cohort: Immunological, physical performance, and cognitive effects
                <small>Kraig et al. · Exp Gerontol · 2018 · PMID 29408453 · PMC5869166</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/29997249/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                TORC1 inhibition enhances immune function and reduces infections in the elderly
                <small>Mannick et al. · Sci Transl Med · 2018 · PMID 29997249</small>
              </span>
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/40188830/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                Influence of rapamycin on safety and healthspan metrics after one year: PEARL trial results
                <small>Moel et al. · Aging (Albany NY) · 2025 · PMID 40188830 · PMC12074816</small>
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
            <Link href="/articles/strength-training-after-80">
              <span>Proven training</span>
              <strong>Strength training after 80: clinical evidence</strong>
            </Link>
            <Link href="/articles/creatine-after-60">
              <span>Training adjuncts</span>
              <strong>Creatine after 60 &amp; resistance training</strong>
            </Link>
            <Link href="/articles/nmn-nad-human-trial">
              <span>Human trials</span>
              <strong>NMN and NAD+: what the trial showed</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
