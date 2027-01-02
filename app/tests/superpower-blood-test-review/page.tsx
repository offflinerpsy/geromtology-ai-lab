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

const path = '/tests/superpower-blood-test-review';
const title = 'Superpower Blood Test Review (2026): Cost, Markers & US Comparison';
const description =
  'Objective US review of the Superpower blood test membership (~$199/year base tier). Compare Superpower vs. Function Health vs. a routine Quest/Labcorp PhenoAge panel, plus what to verify before joining.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'superpower blood test',
    'superpower review',
    'superpower vs function health',
    'affordable longevity blood test',
    'phenoage blood panel',
  ],
});

const comparisonRows = [
  {
    area: 'Approximate US cost',
    superpower: '~$199/year base membership (verify live fee, phlebotomy & add-on costs)',
    functionHealth: '~$365 to $499/year membership (verify live pricing & state fees)',
    routinePanel: '~$60 to $120 cash-pay (often less with preventive insurance coverage)',
  },
  {
    area: 'Annual draw structure',
    superpower: 'Annual core blood draw with optional paid add-on panels',
    functionHealth: 'Initial two-visit baseline plus mid-year retest for select markers',
    routinePanel: 'Single draw as ordered by your physician or cash-pay lab service',
  },
  {
    area: 'Marker scope',
    superpower: 'Broad preventive core panel; confirm exact included tests before checkout',
    functionHealth: '100+ Quest Diagnostics markers across metabolic, lipid, hormone & nutrient groups',
    routinePanel: '9 Clinical PhenoAge markers (CMP + CBC with differential + hs-CRP)',
  },
  {
    area: 'PhenoAge readiness',
    superpower: 'Verify whether hs-CRP and CBC with differential are in the base tier or add-ons',
    functionHealth: 'Broadly covers chemistry, CBC & inflammation categories; confirm live manifest',
    routinePanel: 'Guaranteed exact 9 inputs for the free Clinical PhenoAge Calculator',
  },
  {
    area: 'Digital portal & extras',
    superpower: 'Biomarker dashboard with summaries and optional specialty test add-ons',
    functionHealth: 'Dashboard with written clinician commentary and trend tracking across cycles',
    routinePanel: 'Standard lab PDF or MyChart report; pair with our free PhenoAge Calculator',
  },
  {
    area: 'Best fit',
    superpower: 'Adults wanting a lower-entry annual preventive lab membership',
    functionHealth: 'Adults wanting 100+ Quest markers and a built-in mid-year retest',
    routinePanel: 'Adults establishing an affordable clinical baseline first',
  },
];

const faqItems = [
  {
    question: 'How much does the Superpower blood test membership cost after add-ons?',
    answer:
      'Superpower positions its base US membership around $199 per year. That headline fee reflects approximate US list pricing and can rise once you factor in specialty add-on panels, retests, mobile phlebotomy, or state-specific laboratory charges. Review the itemized checkout total and exact biomarker list directly with Superpower before subscribing.',
  },
  {
    question: 'How does Superpower compare to Function Health?',
    answer:
      'Superpower targets a lower starting annual price point (~$199/year base tier) with an annual core panel and optional add-ons. Function Health charges more (~$365 to $499/year) but includes a broader default 100+ marker manifest at Quest Diagnostics plus a mid-year retest. If you plan to add extra tests on Superpower, compare the combined total against Function Health and standalone Quest/Labcorp orders.',
  },
  {
    question: 'Are all 9 Clinical PhenoAge markers included in Superpower?',
    answer:
      'Do not assume every biological age input is included automatically. Before joining, ask support or inspect the live panel manifest to confirm two specific details: whether Complete Blood Count (CBC) includes the differential (needed for lymphocyte %) and whether high-sensitivity C-reactive protein (hs-CRP) is in the base draw rather than billed as an add-on.',
  },
  {
    question: 'Can I pay for Superpower with an HSA or FSA card?',
    answer:
      'Preventive lab memberships are sometimes eligible for HSA or FSA reimbursement depending on your plan administrator and whether an itemized receipt or letter of medical necessity is required. Check directly with your HSA/FSA provider before counting on pre-tax funds, and note that routine health insurance is generally not billed directly.',
  },
  {
    question: 'Should I rely on a lab membership app to manage abnormal results?',
    answer:
      'No. A digital biomarker dashboard is helpful for organizing lab trends and preparing questions, but it cannot diagnose medical conditions or manage prescriptions safely. Any meaningfully abnormal marker, sudden shift from your prior baseline, or new symptom should be reviewed with a licensed primary care clinician.',
  },
];

const toc = [
  { id: 'how-superpower-works', label: 'How it works' },
  { id: 'comparison-table', label: 'US comparison table' },
  { id: 'what-to-verify', label: '3 checks before joining' },
  { id: 'strengths-and-limits', label: 'Strengths & limits' },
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

export default function SuperpowerBloodTestReviewPage() {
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
                <BreadcrumbPage>Superpower Review</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">US Lab Test Review · Updated Dec 2026</p>
              <h1>Superpower Blood Test Review (2026): Cost, Markers &amp; US Comparison</h1>
              <p className="page-lead">
                How Superpower&apos;s lower-cost preventive bloodwork membership (~$199/year base tier) stacks up against Function Health and a routine Quest or Labcorp PhenoAge panel, plus the exact markers to confirm before paying.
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
                  Function Health Review (2026)
                  <small>Compare 100+ Quest markers</small>
                </Link>
                <Link className="aside-resource" href="/tests/phenoage-blood-test-panel">
                  9-Marker PhenoAge Order Guide
                  <small>CMP + CBC w/ diff + hs-CRP</small>
                </Link>
              </>
            }
          />

          <div className="article-copy">
            <ArticleTakeawayBox>
              <p>
                Superpower positions itself as a lower-cost US preventive bloodwork membership (around $199/year base tier; approximate US list pricing; verify current membership pricing, phlebotomy fees, state availability, and exact marker list directly with the provider before joining). Before subscribing for biological age tracking, confirm whether high-sensitivity CRP (hs-CRP) and CBC with differential are included in the core draw or billed as add-ons.
              </p>
            </ArticleTakeawayBox>

            <section id="how-superpower-works" className="article-section">
              <h2>How the Superpower blood test membership works</h2>
              <p>
                Superpower offers an annual membership designed for US adults who want broader preventive bloodwork than a standard checkup without committing to a ~$400 to $500 yearly subscription right away.
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Annual core blood draw:</strong> Members complete one primary baseline blood panel per membership year through partner clinical laboratories rather than relying only on finger-prick samples.
                </li>
                <li>
                  <strong>Digital biomarker dashboard:</strong> Results are organized inside a web portal with category summaries and visual reference ranges so you can track metabolic, cardiovascular, and inflammatory patterns year to year.
                </li>
                <li>
                  <strong>Optional add-on panels:</strong> Specialty biomarkers, advanced hormone or longevity add-ons, and additional blood draws are generally offered separately. Add-ons can quickly raise the real first-year cost above the base tier price.
                </li>
                <li>
                  <strong>US availability and state rules:</strong> Like other direct-to-consumer lab platforms, service availability, partner draw sites, and surcharges vary by US state. Confirm local draw site distance and state eligibility directly with Superpower before joining.
                </li>
              </ul>
              <p>
                Pricing note: All dollar figures are approximate US list pricing observed during editorial review. Verify current pricing, phlebotomy fees, and state availability directly with the provider before purchasing.
              </p>
            </section>

            <section id="comparison-table" className="article-section">
              <h2>Superpower vs. Function Health vs. Routine Quest/Labcorp Panel</h2>
              <p>
                Comparing the sticker price alone can be misleading. Look at total annual spend, included draw count, and whether the nine Clinical PhenoAge inputs come standard.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Comparison of Superpower, Function Health, and Routine Quest/Labcorp Panel"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Comparison area</th>
                        <th scope="col">Superpower</th>
                        <th scope="col">Function Health</th>
                        <th scope="col">Routine Quest/Labcorp Panel</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row) => (
                        <tr key={row.area}>
                          <th scope="row">{row.area}</th>
                          <td>{row.superpower}</td>
                          <td>{row.functionHealth}</td>
                          <td>{row.routinePanel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p>
                Want a deeper breakdown of the higher-tier membership? See our{' '}
                <Link className="text-link" href="/tests/function-health-review">
                  Function Health review
                </Link>
                , compare both plans in{' '}
                <Link className="text-link" href="/tests/function-health-vs-superpower">
                  Function Health vs. Superpower
                </Link>
                , or jump to the{' '}
                <Link className="text-link" href="/tests/phenoage-blood-test-panel">
                  9-marker Quest and Labcorp ordering guide
                </Link>
                .
              </p>
            </section>

            <InlineToolCTA silo="tests" />

            <section id="what-to-verify" className="article-section">
              <h2>What to verify before signing up</h2>
              <p>
                Run through three quick checks before entering payment details so there are no surprises when your lab PDF arrives:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>1. Confirm hs-CRP and CBC with differential:</strong> Clinical PhenoAge requires all nine inputs: albumin, creatinine, fasting glucose, ALP, WBC, lymphocyte percentage (not just absolute count), MCV, RDW-CV (%), and numeric high-sensitivity CRP (hs-CRP). Confirm both CBC with differential and numeric hs-CRP sit inside the core panel rather than behind an add-on fee.
                </li>
                <li>
                  <strong>2. Check total cost with add-on tests and lab draw fees:</strong> Estimate the real checkout price including any optional cardiometabolic or hormone tests, venipuncture/draw fees, or mobile phlebotomy charges. Compare that total directly against Function Health (~$365 to $499/year) and a cash-pay Quest/Labcorp baseline (~$60 to $120).
                </li>
                <li>
                  <strong>3. Confirm primary care follow-up:</strong> Decide ahead of time whether you will share the lab PDF with your primary care physician or geriatrician. A consumer portal works best as a record-keeping companion, not as a replacement for a doctor who knows your medical history and medications.
                </li>
              </ul>
            </section>

            <section id="strengths-and-limits" className="article-section">
              <h2>Strengths and limitations</h2>
              <p>
                A lower-cost membership lowers the barrier to preventive tracking, provided its core marker list actually matches what you want to measure.
              </p>

              <div className="article-question-cards">
                <article>
                  <h3>Strengths</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>Lower annual entry price:</strong> At around $199/year for the base tier, Superpower sits well below the ~$365 to $499/year cost of broader longevity memberships.
                    </li>
                    <li>
                      <strong>Single digital dashboard:</strong> Centralizes baseline blood results so older adults and caregivers do not need to piece together separate PDFs from multiple clinics.
                    </li>
                    <li>
                      <strong>Modular add-on flexibility:</strong> Lets members start with a core draw instead of paying upfront for specialty markers they may not need every year.
                    </li>
                  </ul>
                </article>
                <article>
                  <h3>Limitations</h3>
                  <ul className="editorial-points">
                    <li>
                      <strong>Add-on creep:</strong> Once optional panels, follow-up draws, or specialty fees are added, total spend can approach or exceed broader bundled memberships.
                    </li>
                    <li>
                      <strong>Fewer default retests than pricier tiers:</strong> An annual core draw offers one snapshot per year unless you pay extra to recheck abnormal values after lifestyle or medication adjustments.
                    </li>
                    <li>
                      <strong>Clinical boundaries remain:</strong> Consumer software summaries cannot diagnose disease, rule out silent cardiovascular risk on their own, or replace in-person medical evaluation.
                    </li>
                  </ul>
                </article>
              </div>
              <p>
                Already have bloodwork from an annual physical or membership panel? Enter your values into our free{' '}
                <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">
                  PhenoAge Calculator
                </Link>{' '}
                to check your baseline privately inside your browser.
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
            <Link href="/tests/function-health-vs-superpower">
              <span>Head-to-head</span>
              <strong>Function Health vs. Superpower (2026)</strong>
            </Link>
            <Link href="/tests/function-health-review">
              <span>Membership review</span>
              <strong>Function Health review (2026)</strong>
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
