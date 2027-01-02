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
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleTakeawayBox from '@/components/editorial/ArticleTakeawayBox';
import ArticleToc from '@/components/editorial/ArticleToc';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import BeButton from '@/components/motion/BeButton';
import { getActivePartnersBySlot } from '@/config/partners';
import { breadcrumbListSchema, faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/tests/function-health-review';
const title = 'Function Health Review (2026): Cost, Biomarkers & PhenoAge Value';
const description =
  'Independent US review of Function Health (2026): approximate Quest Diagnostics membership cost, 100+ biomarkers, NY/NJ/RI state rules, comparison to InsideTracker and Superpower, and whether a routine 9-marker PhenoAge panel makes more sense first.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'function health review',
    'function health vs insidetracker',
    'function health cost',
    'longevity blood test',
    'Quest Diagnostics longevity panel',
  ],
});

const comparisonRows = [
  {
    feature: 'Lab network & format',
    functionHealth: 'Quest Diagnostics venous blood draws (in-person patient service center)',
    routinePanel: 'Quest Diagnostics or Labcorp venous draw (via PCP or cash-pay order)',
    insideTracker: 'Blood draw at Quest or mobile phlebotomy (tier dependent); optional DNA add-on',
    superpower: 'Annual venous blood draw through partner US clinics with optional add-ons',
  },
  {
    feature: 'Approximate US cost',
    functionHealth: '~$365 to $499/year membership (verify live pricing & state fees)',
    routinePanel: '~$60 to $120 cash-pay (often less with preventive insurance coverage)',
    insideTracker: 'Varies by tier and bundle (verify live US pricing & lab coverage)',
    superpower: '~$199/year base membership (verify live fee & add-on pricing)',
  },
  {
    feature: 'Biomarker scope',
    functionHealth: '100+ markers across cardiometabolic, hormone, thyroid, nutrient & liver/kidney panels',
    routinePanel: '9 Clinical PhenoAge markers via CMP, CBC with differential & hs-CRP',
    insideTracker: 'Tiered blood panels focused on metabolic, inflammation & training markers',
    superpower: 'Broad preventive core panel; confirm exact marker list before joining',
  },
  {
    feature: 'Draw frequency',
    functionHealth: 'Initial two-visit baseline plus mid-year retest for selected markers',
    routinePanel: 'Annual physical or single-draw baseline ordered as needed',
    insideTracker: 'Single panel or multi-draw annual tracking plans',
    superpower: 'Annual core blood draw with optional paid add-on panels',
  },
  {
    feature: 'Biological age output',
    functionHealth: 'Portal summary plus core inputs for Clinical PhenoAge (verify hs-CRP & diff)',
    routinePanel: 'Exact 9 inputs for the free Clinical PhenoAge Calculator',
    insideTracker: 'Proprietary InnerAge estimate alongside blood trend dashboard',
    superpower: 'Digital summary portal; verify hs-CRP and CBC with differential are included',
  },
  {
    feature: 'Best fit for US adults',
    functionHealth: 'Adults wanting broad annual preventive screening in a single portal',
    routinePanel: 'Cost-conscious readers starting a baseline before buying a membership',
    insideTracker: 'Active adults tracking sports recovery, inflammation & biomarker trends',
    superpower: 'Readers comparing a lower-cost annual bloodwork membership',
  },
];

const faqItems = [
  {
    question: 'How much does Function Health cost in the US, and does it take insurance or HSA/FSA?',
    answer:
      'Approximate US list pricing for Function Health has ranged from about $365 to $499 per year depending on the active membership tier. Always verify current pricing, add-on test fees, and state surcharges (such as NY, NJ, or RI rules) directly with Function Health. Routine health insurance is typically not billed for membership fees, though many US members pay with eligible HSA or FSA cards depending on plan rules and documentation requirements.',
  },
  {
    question: 'Does Function Health include all 9 Clinical PhenoAge markers?',
    answer:
      'Function Health panels broadly cover standard chemistry, complete blood count, and inflammation categories used in Clinical PhenoAge (albumin, creatinine, fasting glucose, ALP, WBC, lymphocyte %, MCV, RDW-CV, and hs-CRP). Before ordering, confirm in your current test manifest that CBC includes the differential (for lymphocyte %) and that hs-CRP is reported in numeric mg/L rather than a broad threshold.',
  },
  {
    question: 'How do Function Health Quest Diagnostics blood draws work?',
    answer:
      'After joining, Function Health schedules bloodwork through local Quest Diagnostics patient service centers rather than a mail-in finger-prick card. The initial baseline is commonly split across two visits because of total tube volume, followed by a smaller mid-year retest. Fast for 8 to 12 hours with plain water only unless instructed otherwise, and postpone draws during an acute cold or infection.',
  },
  {
    question: 'How does Function Health compare to InsideTracker?',
    answer:
      'Function Health focuses on a fixed annual membership bundling 100+ Quest Diagnostics biomarkers, clinician notes, and a mid-year follow-up draw. InsideTracker emphasizes tiered blood panels tailored to fitness, recovery, and its proprietary InnerAge metric, with optional DNA testing. Compare live US prices, exact included markers (especially ApoB, hs-CRP, and HbA1c), and lab availability in your zip code before choosing.',
  },
  {
    question: 'Does Function Health replace an annual physical with my primary care doctor?',
    answer:
      'No. Direct-to-consumer lab memberships provide testing access and educational summaries, not comprehensive medical care. They do not perform physical exams, review your full medication history in person, screen with imaging or cancer-specific protocols, or prescribe ongoing treatment. Share out-of-range markers with your primary care physician or geriatrician for clinical interpretation.',
  },
];

const toc = [
  { id: 'what-function-includes', label: 'What it includes' },
  { id: 'comparison-table', label: '4-way US comparison' },
  { id: 'strengths-and-limits', label: 'Strengths & limits' },
  { id: 'skip-membership-9-markers', label: 'Start with 9 markers?' },
  { id: 'faq', label: 'Frequently asked questions' },
];

const structuredData = [
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    reviewerId: 'andrei-ilnitski',
  }),
  faqPageSchema(faqItems),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Lab Tests', path: '/tests' },
    { name: title, path },
  ]),
];

export default function FunctionHealthReviewPage() {
  const hasActiveBloodPartner = getActivePartnersBySlot('blood_panel').length > 0;

  return (
    <main id="main" className="inner-page article-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <ArticleReadingProgress />

      <section className="page-hero article-hero-compact">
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
                  <Link href="/tests">Lab Tests</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Function Health Review</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">US Lab Test Review · Updated Dec 2026</p>
              <h1>Function Health Review (2026): Cost, Biomarkers &amp; PhenoAge Value</h1>
              <p className="page-lead">
                An independent look at what Function Health includes through Quest Diagnostics, how its ~$365 to $499/year US pricing compares to InsideTracker and Superpower, and when a simple 9-marker PhenoAge panel is the smarter first step.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/phenoage-biological-age-calculator" variant="primary" size="md" arrow>
                  Try Free PhenoAge Calculator
                </BeButton>
                <BeButton href="/tests/phenoage-blood-test-panel" variant="secondary" size="md">
                  See 9-Marker Panel Guide
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <ScientificScene variant="cell" />
            </div>
          </div>

          <MedicalReviewerBadge reviewerId="andrei-ilnitski" lastUpdated="December 20, 2026" />
          <AffiliateDisclosure compact />
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <ArticleToc
            items={toc}
            resources={
              <>
                <Link className="aside-resource" href="/tests/phenoage-blood-test-panel">
                  9-Marker PhenoAge Order Guide
                  <small>CMP + CBC w/ diff + hs-CRP</small>
                </Link>
                <Link className="aside-resource" href="/tests">
                  All 5 US Lab Test Options
                  <small>Side-by-side comparison hub</small>
                </Link>
              </>
            }
          />

          <div className="article-copy">
            <ArticleTakeawayBox>
              <p>
                Function Health bundles 100+ Quest Diagnostics lab markers across two annual blood-testing cycles (~$365 to $499/year depending on current membership tier; approximate US list pricing; verify current pricing and state availability directly with the provider). It fits adults who want broad preventive cardiometabolic, hormone, and nutrient tracking in one portal, while anyone who only wants Clinical PhenoAge can start with a ~$60 to $120 routine Quest or Labcorp order first.
              </p>
            </ArticleTakeawayBox>

            <section id="what-function-includes" className="article-section">
              <h2>What Function Health actually includes</h2>
              <p>
                Function Health operates as an annual direct-to-consumer laboratory membership built around in-person venous blood draws at Quest Diagnostics. Rather than ordering individual tests one by one through a clinic portal, members receive a pre-assembled preventive bundle tracked inside a single digital dashboard.
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>100+ Quest Diagnostics biomarkers:</strong> Core panels cover cardiometabolic risk (lipids, ApoB, fasting glucose, HbA1c, insulin), liver and kidney function, complete blood counts, thyroid markers, sex hormones, key micronutrients (such as vitamin D, ferritin, and B12), and inflammation markers including hs-CRP.
                </li>
                <li>
                  <strong>Initial baseline plus mid-year retest:</strong> The first cycle typically splits blood collection across two Quest visits due to tube volume, followed by a smaller mid-year retest to monitor select markers over time.
                </li>
                <li>
                  <strong>Digital clinician notes and biological age summary:</strong> Results come with written clinician commentary explaining common out-of-range patterns alongside a portal-calculated biological age summary. Always check which published algorithm or proprietary formula is used for any biological age readout.
                </li>
                <li>
                  <strong>US state availability rules:</strong> Direct-to-consumer lab ordering regulations vary by state. Residents in states such as New York, New Jersey, and Rhode Island may face extra lab surcharges, ordering restrictions, or eligibility differences. Verify current state availability and total out-of-pocket fees directly with Function Health before paying.
                </li>
              </ul>
              <p>
                Pricing note: Dollar figures cited in this review reflect approximate US list pricing observed during editorial review. Verify current pricing, optional add-on panel costs, and state availability directly with the provider before purchasing.
              </p>
            </section>

            <section id="comparison-table" className="article-section">
              <h2>Function Health vs. Routine PhenoAge Panel vs. InsideTracker</h2>
              <p>
                For adults in their 50s, 60s, and beyond, the practical question is rarely which portal displays the most charts. It is whether paying for an expanded annual bundle adds actionable clinical value beyond routine bloodwork you can already request through your doctor or a cash-pay order.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of Function Health, Routine Quest/Labcorp PhenoAge Panel, InsideTracker, and Superpower"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Comparison area</th>
                        <th scope="col">Function Health</th>
                        <th scope="col">Routine Quest/Labcorp PhenoAge Panel</th>
                        <th scope="col">InsideTracker</th>
                        <th scope="col">Superpower</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row) => (
                        <tr key={row.feature}>
                          <th scope="row">{row.feature}</th>
                          <td>{row.functionHealth}</td>
                          <td>{row.routinePanel}</td>
                          <td>{row.insideTracker}</td>
                          <td>{row.superpower}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                Looking closely at the lower-cost membership option? Read our full{' '}
                <Link className="text-link" href="/tests/superpower-blood-test-review">
                  Superpower blood test review
                </Link>{' '}
                or our side-by-side{' '}
                <Link className="text-link" href="/tests/function-health-vs-superpower">
                  Function Health vs. Superpower comparison
                </Link>{' '}
                to compare add-on fees and marker checklists directly.
              </p>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="strengths-and-limits" className="article-section">
              <h2>Strengths and practical limits</h2>
              <p>
                Broad preventive lab memberships solve a real access friction for US adults whose annual physical only covers basic chemistry and lipids. At the same time, more biomarkers do not automatically lead to better health decisions.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Strengths</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>Broad baseline in one order:</strong> Consolidates markers that primary care offices rarely bundle into a single preventive visit, such as ApoB, Lp(a) options, fasting insulin, thyroid antibodies, and hs-CRP.
                    </li>
                    <li>
                      <strong>Accredited Quest venous draws:</strong> Uses standard clinical laboratory infrastructure rather than capillary finger-prick blood spots, which helps when sharing PDF reports with your physician.
                    </li>
                    <li>
                      <strong>Built-in retest cadence:</strong> A mid-year follow-up draw makes it easier to check whether abnormal baseline values persist or were influenced by a temporary illness or training block.
                    </li>
                  </ul>
                </article>
                <article>
                  <h3>Limitations</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>Does not replace a primary care physician:</strong> Membership portals cannot examine you, integrate your complete prescription list, or coordinate referrals and diagnostic imaging.
                    </li>
                    <li>
                      <strong>Abnormal flags still need medical follow-up:</strong> Testing 100+ markers increases the chance of mild, benign out-of-range flags that may require repeat testing or doctor review, adding time and cost.
                    </li>
                    <li>
                      <strong>Ongoing annual cost:</strong> Paying ~$365 to $499/year (plus optional add-ons) adds up over several years if your routine physical and targeted insurance-covered labs already cover your main risk factors.
                    </li>
                  </ul>
                </article>
              </div>
            </section>

            <section id="skip-membership-9-markers" className="article-section">
              <h2>Who should skip a membership and start with 9 markers</h2>
              <p>
                You do not need a $365 to $499 annual membership to measure Clinical PhenoAge. If your immediate goal is establishing a validated biological age baseline using routine blood chemistry, start with three standard orders: a Comprehensive Metabolic Panel (CMP), a Complete Blood Count (CBC) with differential, and high-sensitivity C-reactive protein (hs-CRP).
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Already had an annual physical this year?</strong> Check MyChart, Quest, or Labcorp first. Many US adults already have 8 of the 9 PhenoAge markers on file and only need a standalone hs-CRP order.
                </li>
                <li>
                  <strong>Paying cash out of pocket?</strong> A standalone 9-marker order typically runs ~$60 to $120 in the US (approximate US list pricing; verify local prices and state ordering rules). See the exact order names and unit checks in our{' '}
                  <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                    PhenoAge blood test panel guide
                  </Link>
                  .
                </li>
                <li>
                  <strong>Ready to calculate your baseline?</strong> Enter your lab values privately in the browser with our free{' '}
                  <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                    PhenoAge Calculator
                  </Link>
                  , or read what the score can and cannot prove in our{' '}
                  <Link className="text-link" href="/articles/phenoage-biological-age">
                    Clinical PhenoAge evidence guide
                  </Link>
                  .
                </li>
              </ul>
            </section>

            {hasActiveBloodPartner ? (
              <PartnerSpotlight
                slot="blood_panel"
                silo="tests"
                sourcePath={path}
                fallbackToLeadMagnet={false}
              />
            ) : null}

            <EmailLeadMagnet silo="tests" sourcePath={path} />

            <section id="faq" className="article-section">
              <h2>Frequently asked questions</h2>
              <BeFaqAccordion items={faqItems} />
            </section>
          </div>
        </div>
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Continue comparing</p>
          <div>
            <Link href="/tests/phenoage-blood-test-panel">
              <span>Lowest-cost baseline</span>
              <strong>PhenoAge blood test panel (Quest &amp; Labcorp)</strong>
            </Link>
            <Link href="/tests/function-health-vs-superpower">
              <span>Head-to-head</span>
              <strong>Function Health vs. Superpower (2026)</strong>
            </Link>
            <Link href="/tests/superpower-blood-test-review">
              <span>Membership review</span>
              <strong>Superpower blood test review (2026)</strong>
            </Link>
            <Link href="/calculators/phenoage-biological-age-calculator">
              <span>Free interactive tool</span>
              <strong>Calculate your Clinical PhenoAge</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
