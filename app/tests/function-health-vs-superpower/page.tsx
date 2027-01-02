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

const path = '/tests/function-health-vs-superpower';
const title = 'Function Health vs. Superpower (2026): Cost, Biomarkers & PhenoAge';
const description =
  'Compare Function Health vs. Superpower vs. a routine Quest/Labcorp PhenoAge panel for US adults in 2026. Approximate annual cost, draw cadence, add-on fees, state rules, and Clinical PhenoAge marker readiness.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'function health vs superpower',
    'superpower vs function health',
    'function health cost vs superpower',
    'longevity blood test comparison',
    'phenoage blood test panel',
  ],
});

const comparisonRows = [
  {
    area: 'Approximate US annual cost',
    functionHealth: '~$365 to $499/year membership (verify live pricing & state fees)',
    superpower: '~$199/year base tier (add-on panels and fees extra)',
    routinePanel: '~$60 to $120 cash-pay (often less with preventive insurance)',
  },
  {
    area: 'Lab draw network',
    functionHealth: 'In-person venous draws at Quest Diagnostics centers',
    superpower: 'Venous blood draws through partner US clinics and lab sites',
    routinePanel: 'Quest Diagnostics or Labcorp (via PCP or direct cash-pay order)',
  },
  {
    area: 'Included draw cadence',
    functionHealth: 'Two-visit initial baseline plus mid-year retest for select markers',
    superpower: 'Annual core blood draw; extra retests billed separately',
    routinePanel: 'Single baseline draw ordered annually or as clinically needed',
  },
  {
    area: 'Core biomarker breadth',
    functionHealth: '100+ markers across lipids, metabolic, thyroid, hormone & nutrient panels',
    superpower: 'Broad preventive core panel; verify exact line items before checkout',
    routinePanel: '9 Clinical PhenoAge markers (CMP, CBC w/ differential & hs-CRP)',
  },
  {
    area: 'Add-on fee structure',
    functionHealth: 'Specialty panels (e.g., advanced toxins or genetics) cost extra',
    superpower: 'Lower entry price, but specialty add-ons can raise first-year total',
    routinePanel: 'Order only the specific tests your doctor or tracker needs',
  },
  {
    area: 'Clinical PhenoAge readiness',
    functionHealth: 'Broadly covers chemistry, CBC & CRP; verify diff & numeric hs-CRP',
    superpower: 'Confirm CBC differential (lymphocyte %) and numeric hs-CRP are base-tier',
    routinePanel: 'Exact 9 inputs required by the Levine et al. (2018) equation',
  },
  {
    area: 'Clinician notes & portal',
    functionHealth: 'Written clinician commentary plus portal trend charts',
    superpower: 'Digital biomarker dashboard with summaries and add-on options',
    routinePanel: 'Standard lab PDF or MyChart report; pair with our free calculator',
  },
  {
    area: 'State & HSA/FSA notes',
    functionHealth: 'NY/NJ/RI surcharges or restrictions may apply; check HSA/FSA rules',
    superpower: 'Availability & lab fees vary by state; verify HSA/FSA eligibility',
    routinePanel: 'Widely available; some direct-order states limit self-ordered labs',
  },
];

const faqItems = [
  {
    question: 'Is Function Health or Superpower cheaper after the first year?',
    answer:
      'On sticker price alone, Superpower has a lower entry tier (around $199/year base vs. roughly $365 to $499/year for Function Health; approximate US list pricing). If you add specialty hormone, nutrient, or mid-year retest panels to Superpower, the total can move close to Function Health. Compare your itemized cart including state fees and lab draw charges directly on each provider site before buying.',
  },
  {
    question: 'Which platform includes a mid-year retest by default?',
    answer:
      'Function Health includes an initial two-visit baseline plus a mid-year retest for select markers inside its annual membership. Superpower centers on an annual core blood draw, with follow-up retests or extra specialty panels typically priced separately.',
  },
  {
    question: 'Can I calculate Clinical PhenoAge from Function Health or Superpower results?',
    answer:
      'Usually yes, provided the PDF lists all 9 inputs in the right format: albumin, creatinine, fasting glucose, alkaline phosphatase (ALP), WBC, lymphocyte percentage (not only absolute count), MCV, RDW-CV (%), and numeric high-sensitivity CRP (hs-CRP). Before ordering either membership, verify that CBC includes the differential and that hs-CRP is numeric rather than censored.',
  },
  {
    question: 'Why might a routine Quest or Labcorp panel beat both memberships?',
    answer:
      'If you only want a validated Clinical PhenoAge baseline or already have recent lipid and thyroid labs from your primary care doctor, paying ~$365 to $499/year or even ~$199/year adds cost without adding new clinical necessity. A targeted CMP, CBC with differential, and hs-CRP typically costs ~$60 to $120 cash-pay in the US, and much of it may already appear in your annual physical.',
  },
  {
    question: 'Do Function Health or Superpower replace a primary care physician?',
    answer:
      'No. Direct-to-consumer lab memberships expand lab access and organize trend data, but they do not perform physical exams, coordinate cancer screenings or imaging, reconcile your full prescription list in person, or serve as emergency care. Share meaningfully out-of-range markers with your primary care doctor or geriatrician.',
  },
];

const toc = [
  { id: 'side-by-side-comparison', label: 'Side-by-side comparison' },
  { id: 'which-makes-sense', label: 'Function vs. Superpower' },
  { id: 'cost-math-addons', label: 'Real cost & add-on math' },
  { id: 'phenoage-checklist', label: '9-marker PhenoAge check' },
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

export default function FunctionHealthVsSuperpowerPage() {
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
                <BreadcrumbPage>Function Health vs. Superpower</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">US Comparison · Updated Dec 2026</p>
              <h1>Function Health vs. Superpower (2026): Cost, Biomarkers &amp; PhenoAge</h1>
              <p className="page-lead">
                A clear side-by-side breakdown of Function Health, Superpower, and a routine Quest or Labcorp PhenoAge panel so you do not overpay for duplicate lab markers or miss a required input.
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
                <Link className="aside-resource" href="/tests/function-health-review">
                  Function Health Review
                  <small>Quest draws &amp; 100+ markers</small>
                </Link>
                <Link className="aside-resource" href="/tests/superpower-blood-test-review">
                  Superpower Review
                  <small>Entry tier &amp; add-on checklist</small>
                </Link>
                <Link className="aside-resource" href="/tests/phenoage-blood-test-panel">
                  9-Marker PhenoAge Guide
                  <small>CMP + CBC w/ diff + hs-CRP</small>
                </Link>
              </>
            }
          />

          <div className="article-copy">
            <ArticleTakeawayBox>
              <p>
                Function Health (~$365 to $499/year) fits US adults who want 100+ Quest Diagnostics biomarkers and a built-in mid-year retest in one membership. Superpower (~$199/year base tier) costs less to enter, with extra add-ons priced separately. If you only want Clinical PhenoAge, a ~$60 to $120 routine Quest or Labcorp panel gives you all 9 inputs directly. All dollar amounts are approximate US list pricing; verify live fees and state availability with each provider.
              </p>
            </ArticleTakeawayBox>

            <section id="side-by-side-comparison" className="article-section">
              <h2>Function Health vs. Superpower vs. Routine PhenoAge Panel</h2>
              <p>
                Both memberships aim to bridge the gap between a minimal annual physical and broader preventive bloodwork. Comparing them alongside a standard 9-marker Quest or Labcorp order shows what you actually receive for the price difference.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Side-by-side comparison of Function Health, Superpower, and Routine Quest/Labcorp PhenoAge Panel"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Comparison area</th>
                        <th scope="col">Function Health</th>
                        <th scope="col">Superpower</th>
                        <th scope="col">Routine Quest/Labcorp PhenoAge Panel</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row) => (
                        <tr key={row.area}>
                          <th scope="row">{row.area}</th>
                          <td>{row.functionHealth}</td>
                          <td>{row.superpower}</td>
                          <td>{row.routinePanel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                Need deeper detail on each individual membership? Read our standalone{' '}
                <Link className="text-link" href="/tests/function-health-review">
                  Function Health review
                </Link>{' '}
                and{' '}
                <Link className="text-link" href="/tests/superpower-blood-test-review">
                  Superpower blood test review
                </Link>
                .
              </p>
            </section>

            <section id="which-makes-sense" className="article-section">
              <h2>Which membership fits your goals?</h2>
              <p>
                The better choice comes down to whether you plan to test once a year on a tighter budget or want a wider baseline paired with a scheduled follow-up draw inside the same annual plan.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>When Function Health makes sense</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>You want a broad 100+ marker baseline now:</strong> Convenient if your primary care office rarely orders ApoB, fasting insulin, thyroid antibodies, ferritin, and hs-CRP together.
                    </li>
                    <li>
                      <strong>You plan to retest mid-year:</strong> Because the membership includes a follow-up cycle for select markers, you can check whether borderline values persist after 6 months of diet, sleep, or exercise changes.
                    </li>
                    <li>
                      <strong>You prefer Quest Diagnostics locations:</strong> Useful if a Quest patient service center is close to home and you want standardized venous lab PDFs to share with your physician.
                    </li>
                  </ul>
                </article>
                <article>
                  <h3>When Superpower makes sense</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>You want a lower upfront annual fee:</strong> Starting around ~$199/year makes it easier to try preventive lab tracking without paying ~$365 to $499 upfront.
                    </li>
                    <li>
                      <strong>You only need one annual blood draw:</strong> Works well if you prefer checking core health trends once per year and coordinating any repeat labs through your primary care doctor.
                    </li>
                    <li>
                      <strong>You prefer selective add-ons:</strong> Buying only the specific specialty tests you care about avoids paying for panels you already track through insurance or a clinic.
                    </li>
                  </ul>
                </article>
              </div>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="cost-math-addons" className="article-section">
              <h2>Real first-year cost: watch the add-on math</h2>
              <p>
                Headline membership prices tell only part of the story. Before checking out on either platform, build a quick apples-to-apples total that includes:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>State-specific lab surcharges:</strong> Regulations in states such as New York, New Jersey, and Rhode Island can add processing fees or restrict direct-to-consumer orders altogether.
                </li>
                <li>
                  <strong>Phlebotomy or draw fees:</strong> Confirm whether venous draw fees are bundled into the annual membership or billed per visit, and whether mobile blood draws carry an extra charge.
                </li>
                <li>
                  <strong>Repeat testing for abnormal flags:</strong> Broader panels naturally turn up more borderline out-of-range markers. Factor in whether follow-up confirmation testing is covered in your plan or paid separately through your doctor or cash-pay lab order.
                </li>
                <li>
                  <strong>Tests you already have on file:</strong> Check MyChart, Quest, or Labcorp from your last annual physical. If your insurer already covered a CMP, CBC, lipids, and HbA1c, you may only need a low-cost standalone hs-CRP or ApoB add-on.
                </li>
              </ul>
              <p>
                Note: Membership fees reflect approximate US list pricing observed during editorial review. Confirm current tiers, renewal terms, cancellation policies, and HSA/FSA receipt details directly with the provider.
              </p>
            </section>

            <section id="phenoage-checklist" className="article-section">
              <h2>How to check Clinical PhenoAge readiness before paying</h2>
              <p>
                Many readers compare Function Health and Superpower specifically to track biological age. Proprietary portal scores vary across vendors, so an independent check uses the published Levine et al. (2018) Clinical PhenoAge formula (
                <a
                  className="text-link"
                  href="https://pubmed.ncbi.nlm.nih.gov/29676998/"
                  target="_blank"
                  rel="noreferrer"
                >
                  PMID 29676998
                </a>
                ). Confirm two details on any membership manifest:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>CBC with differential (not basic CBC):</strong> You need lymphocyte <em>percentage</em> (%) for PhenoAge, alongside WBC, MCV, and RDW-CV (%).
                </li>
                <li>
                  <strong>Numeric high-sensitivity CRP (hs-CRP):</strong> Look for a numeric readout (typically mg/L at Quest and Labcorp) rather than a coarse standard CRP threshold like <code>&lt; 5 mg/L</code>.
                </li>
              </ul>
              <p>
                Once you have the lab PDF, enter your 9 values privately in your browser using our free{' '}
                <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                  PhenoAge biological age calculator
                </Link>
                , or review the exact Quest and Labcorp order names in our{' '}
                <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                  PhenoAge blood test panel guide
                </Link>
                .
              </p>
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
            <Link href="/tests/function-health-review">
              <span>Full review</span>
              <strong>Function Health review (2026)</strong>
            </Link>
            <Link href="/tests/superpower-blood-test-review">
              <span>Full review</span>
              <strong>Superpower blood test review (2026)</strong>
            </Link>
            <Link href="/tests/phenoage-blood-test-panel">
              <span>Lowest-cost baseline</span>
              <strong>PhenoAge blood test panel (Quest &amp; Labcorp)</strong>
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
