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
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import { faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/care-planning';
const title = 'Proactive Care Planning & Aging in Place Guide (US Families)';
const description =
  'Calm, practical US family guide comparing Aging in Place, Concierge Home Care, Independent Living, Life Plan Communities (CCRC), and Memory Care — including Medicare coverage boundaries.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'aging in place vs ccrc',
    'life plan community cost US',
    'independent living vs home care',
    'proactive care planning US families',
    'memory care options US',
  ],
});

const careFormats = [
  {
    format: 'Aging in Place + Home Modifications',
    independence: 'High — remains in current home with targeted accessibility updates',
    costStructure: 'One-time home upgrades (grab bars, lighting, ramp, bath retrofit) plus routine household upkeep',
    medicare: 'Generally does not pay for home remodeling; medically ordered durable equipment may qualify for partial coverage',
    bestFit: 'Older adults who drive or have reliable local support and want to remain in a familiar neighborhood',
  },
  {
    format: 'Concierge / In-Home Care',
    independence: 'High to moderate — scheduled help with meals, rides, errands, or personal care at home',
    costStructure: 'Hourly private-pay rate (varies sharply by US metro area and weekly hour minimums)',
    medicare: 'Covers short-term skilled home health ordered by a doctor; does not cover ongoing non-medical custodial care',
    bestFit: 'Families bridging part-time daily support before considering a residential move',
  },
  {
    format: 'Independent Living',
    independence: 'High — private apartment or cottage with dining, housekeeping, and social calendar',
    costStructure: 'Monthly rental or lease fee; personal care aides are usually hired separately if needs grow',
    medicare: 'Does not pay rent, meals, or lifestyle amenities (standard medical visits remain covered)',
    bestFit: 'Active adults 65+ seeking maintenance-free housing and community without on-site clinical care',
  },
  {
    format: 'Life Plan Communities (CCRC)',
    independence: 'Continuum — transitions from Independent Living to higher support on the same campus',
    costStructure: 'Entrance fee (contract types A, B, or C) plus ongoing monthly fee; refundability terms vary',
    medicare: 'Does not cover entrance fees or ongoing residential fees; short-term rehab stays follow Medicare rules',
    bestFit: 'Couples or individuals planning ahead while healthy to secure predictable campus-level continuity',
  },
  {
    format: 'Memory Care',
    independence: 'Structured — secure residential setting with 24/7 staff trained in cognitive support',
    costStructure: 'All-inclusive or tiered monthly private-pay fee; long-term care insurance may help if active',
    medicare: 'Covers physician care and qualifying medical services, not ongoing room, board, or custodial care',
    bestFit: 'Older adults living with dementia or Alzheimer’s who need consistent safety cues and daily supervision',
  },
];

const readinessChecklist = [
  {
    title: 'Walk the home for single-level flow and fall hazards',
    detail:
      'Note front-step barriers, bathroom grab bars, non-slip shower flooring, loose rugs, stair handrails, and motion-activated night lighting between bed and bath.',
  },
  {
    title: 'Map everyday backup support before an emergency',
    detail:
      'Write down who can cover groceries, pharmacy pickups, and doctor rides if driving slows down or a temporary illness keeps a parent home for two weeks.',
  },
  {
    title: 'Confirm legal, medical, and HIPAA documents',
    detail:
      'Verify where the Healthcare Proxy / Durable Power of Attorney, advance directive, updated medication list, and HIPAA release forms are stored and who holds copies.',
  },
  {
    title: 'Separate Medicare myths from real out-of-pocket budgets',
    detail:
      'Compare local hourly home-care rates, Independent Living monthly rents, CCRC Type A/B/C entrance fee refund rules, and any active long-term care insurance policy triggers.',
  },
  {
    title: 'Schedule calm, unhurried family tours while health is stable',
    detail:
      'Visiting two or three local options early preserves personal choice, wait-list access, and clear preferences — instead of deciding under hospital discharge pressure.',
  },
];

const faqItems = [
  {
    question: 'Does Medicare pay for Aging in Place renovations, Independent Living, or CCRCs?',
    answer:
      'Standard Medicare generally does not pay for ongoing room and board, home remodeling, Independent Living rent, CCRC entrance fees, or long-term custodial personal care. It covers medically necessary physician visits, qualifying durable medical equipment, and limited short-term skilled rehabilitation or home health services.',
  },
  {
    question: 'What is the difference between Type A, B, and C contracts at a Life Plan Community (CCRC)?',
    answer:
      'Type A (Life Care) typically pairs a higher entrance fee with more predictable monthly costs if higher care levels are later needed. Type B (Modified) covers a defined period or discount on higher care. Type C (Fee-for-Service) usually carries a lower upfront fee, with higher care billed at market rates when used.',
  },
  {
    question: 'When is the right time for a US family to tour senior living options?',
    answer:
      'The most helpful time to explore local options is before a fall, hospitalization, or sudden cognitive change. Many Life Plan Communities require incoming residents to qualify for Independent Living on entry and maintain wait lists for preferred floor plans.',
  },
  {
    question: 'Are answers in the Aging-in-Place readiness check-in private?',
    answer:
      'Yes. The 2-minute Functional Readiness Check-In runs entirely in your browser tab’s memory. Answers are never sent to our servers, saved in an account, or shared with senior living providers.',
  },
];

const structuredData = [
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    reviewerId: 'kiryl-prashchayeu',
  }),
  faqPageSchema(faqItems),
];

const toc = [
  { id: 'format-comparison', label: 'Compare US care formats' },
  { id: 'readiness-checklist', label: 'Family readiness checklist' },
  { id: 'medicare-notes', label: 'Medicare coverage notes' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function CarePlanningHubPage() {
  return (
    <main id="main" className="inner-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <section className="page-hero compact-hero">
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
                <BreadcrumbPage>Care Planning</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Proactive care planning and aging in place guide</h1>
            <AffiliateDisclosure compact />
            <MedicalReviewerBadge
              reviewerId="kiryl-prashchayeu"
              lastUpdated="December 19, 2026"
            />
            <p className="hub-answer-summary">
              Proactive care planning helps US families compare Aging in Place, Concierge Home Care, Independent Living, Life Plan Communities (CCRC), and Memory Care before an urgent change narrows choices. Weighing home accessibility, local private-pay costs, and Medicare boundaries early keeps decisions centered on dignity, comfort, and daily independence.
            </p>
          </div>
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <aside className="article-nav">
            <nav aria-label="Page contents">
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <Link className="aside-resource" href="/check-ins/aging-in-place">
              Functional Readiness Check-In
              <small>Private · 2 minutes in browser</small>
            </Link>
            <Link className="aside-resource" href="/tools/check-ins/muscle-function">
              SARC-F Strength Check-In
              <small>Validated mobility reflection</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="format-comparison" className="article-section">
              <h2>US senior living and home care format comparison</h2>
              <p>
                Every family balances independence, proximity to loved ones, daily support needs, and long-term budget differently. Actual pricing varies significantly by state, metro area, contract type, and weekly care hours — confirm current fee schedules directly with local providers.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="US senior living and home care format comparison table"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Care / living format</th>
                        <th scope="col">Independence level</th>
                        <th scope="col">Typical US cost structure</th>
                        <th scope="col">Medicare coverage</th>
                        <th scope="col">Best-fit scenario</th>
                      </tr>
                    </thead>
                    <tbody>
                      {careFormats.map((row) => (
                        <tr key={row.format}>
                          <th scope="row">{row.format}</th>
                          <td>{row.independence}</td>
                          <td>{row.costStructure}</td>
                          <td>{row.medicare}</td>
                          <td>{row.bestFit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <InlineToolCTA silo="care-planning" />

            <section id="readiness-checklist" className="article-section">
              <h2>Five-point family readiness checklist</h2>
              <p>
                Use this calm discussion guide during a regular visit or weekend phone call. Addressing practical questions step by step prevents overwhelm later.
              </p>
              <ul className="readiness-checklist">
                {readinessChecklist.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="medicare-notes" className="article-section">
              <h2>Important note on Medicare, legal planning, and strength</h2>
              <div className="article-limitations-box">
                <p>
                  This guide provides educational planning information for US families, not legal, financial, or medical advice. Review CCRC residency agreements with a qualified US elder-law attorney, confirm Medicare Advantage or long-term care policy details with your insurer, and discuss balance or memory changes with a geriatrician or primary care clinician.
                </p>
                <p>
                  Related family reading:{' '}
                  <Link className="text-link" href="/articles/strength-training-after-80">
                    Strength training after 80: is it too late to get stronger?
                  </Link>
                </p>
              </div>
            </section>

            <div className="hub-stack">
              <EmailLeadMagnet silo="care-planning" sourcePath="/care-planning" />
              <PartnerSpotlight
                slot="senior_living"
                silo="care-planning"
                sourcePath="/care-planning"
                fallbackToLeadMagnet={false}
              />
              <PartnerSpotlight
                slot="home_safety"
                silo="care-planning"
                sourcePath="/care-planning"
                fallbackToLeadMagnet={false}
              />
            </div>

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
          </div>
        </div>
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Private family tools</p>
          <div>
            <Link href="/check-ins/aging-in-place">
              <span>2-minute check-in</span>
              <strong>Aging-in-Place readiness check-in</strong>
            </Link>
            <Link href="/tools/check-ins/muscle-function">
              <span>Strength &amp; balance</span>
              <strong>SARC-F muscle function check-in</strong>
            </Link>
            <Link href="/medical-review-board#kiryl-prashchayeu">
              <span>Clinical oversight</span>
              <strong>Medical review board</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
