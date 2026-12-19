import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import EmailLeadMagnet from '@/components/funnel/EmailLeadMagnet';
import PartnerSpotlight from '@/components/funnel/PartnerSpotlight';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import CarePlanningInteractive, {
  type CareFormatItem,
  type ReadinessChecklistItem,
} from '@/components/hubs/CarePlanningInteractive';
import { getActivePartnersBySlot } from '@/config/partners';
import { getReviewer } from '@/config/reviewers';
import { faqPageSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/care-planning';
const title = 'Aging in Place Checklist & US Senior Care Planning Guide (2026)';
const description =
  'Calm, practical US family guide comparing Aging in Place, Concierge Home Care, Independent Living, Life Plan Communities (CCRC), and Memory Care, including Medicare coverage boundaries.';

export const metadata: Metadata = pageMetadata(title, description, path, {
  keywords: [
    'aging in place checklist',
    'aging in place vs assisted living',
    'life plan community cost',
    'does medicare cover aging in place',
    'aging in place vs ccrc',
    'life plan community cost US',
    'independent living vs home care',
    'proactive care planning US families',
    'memory care options US',
  ],
});

const careFormats: readonly CareFormatItem[] = [
  {
    id: 'aging-in-place',
    tabLabel: 'Aging in Place',
    format: 'Aging in Place + Home Modifications',
    subtitle:
      'Stay in a familiar home with targeted accessibility updates and fall-prevention upgrades.',
    independence:
      'High: remains in current home with targeted accessibility updates',
    costStructure:
      'One-time home upgrades (grab bars, lighting, ramp, bath retrofit) plus routine household upkeep',
    medicare:
      'Generally does not pay for home remodeling; medically ordered durable equipment may qualify for partial coverage',
    bestFit:
      'Older adults who drive or have reliable local support and want to remain in a familiar neighborhood',
  },
  {
    id: 'in-home-care',
    tabLabel: 'In-Home Care',
    format: 'Concierge / In-Home Care',
    subtitle:
      'Flexible scheduled help at home for meals, rides, errands, or personal care routines.',
    independence:
      'High to moderate: scheduled help with meals, rides, errands, or personal care at home',
    costStructure:
      'Hourly private-pay rate (varies sharply by US metro area and weekly hour minimums)',
    medicare:
      'Covers short-term skilled home health ordered by a doctor; does not cover ongoing non-medical custodial care',
    bestFit:
      'Families bridging part-time daily support before considering a residential move',
  },
  {
    id: 'independent-living',
    tabLabel: 'Independent Living',
    format: 'Independent Living',
    subtitle:
      'Maintenance-free private apartment or cottage with dining, housekeeping, and social life.',
    independence:
      'High: private apartment or cottage with dining, housekeeping, and social calendar',
    costStructure:
      'Monthly rental or lease fee; personal care aides are usually hired separately if needs grow',
    medicare:
      'Does not pay rent, meals, or lifestyle amenities (standard medical visits remain covered)',
    bestFit:
      'Active adults 65+ seeking maintenance-free housing and community without on-site clinical care',
  },
  {
    id: 'ccrc',
    tabLabel: 'Life Plan (CCRC)',
    format: 'Life Plan Communities (CCRC)',
    subtitle:
      'Multi-level campus offering continuity from independent living to higher support over time.',
    independence:
      'Continuum: transitions from Independent Living to higher support on the same campus',
    costStructure:
      'Entrance fee (contract types A, B, or C) plus ongoing monthly fee; refundability terms vary',
    medicare:
      'Does not cover entrance fees or ongoing residential fees; short-term rehab stays follow Medicare rules',
    bestFit:
      'Couples or individuals planning ahead while healthy to secure predictable campus-level continuity',
  },
  {
    id: 'memory-care',
    tabLabel: 'Memory Care',
    format: 'Memory Care',
    subtitle:
      'Structured, secure residence staffed around the clock for cognitive safety and daily cues.',
    independence:
      'Structured: secure residential setting with 24/7 staff trained in cognitive support',
    costStructure:
      'All-inclusive or tiered monthly private-pay fee; long-term care insurance may help if active',
    medicare:
      'Covers physician care and qualifying medical services, not ongoing room, board, or custodial care',
    bestFit:
      'Older adults living with dementia or Alzheimer’s who need consistent safety cues and daily supervision',
  },
];

const readinessChecklist: readonly ReadinessChecklistItem[] = [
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
      'Visiting two or three local options early preserves personal choice, wait-list access, and clear preferences instead of deciding under hospital discharge pressure.',
  },
];

const faqItems = [
  {
    question: 'What are the downsides of aging in place?',
    answer:
      'Common tradeoffs include social isolation if driving stops, ongoing home maintenance costs, higher out-of-pocket hourly home-care expenses if daily support grows beyond part-time help, and the risk of delayed response during a fall or sudden illness. Reviewing home safety and local backup support early helps families weigh these limits realistically.',
  },
  {
    question: 'How much does aging in place cost in the US?',
    answer:
      'Costs vary widely by metro area and care hours. One-time home safety updates (grab bars, better lighting, non-slip shower flooring, stair railings) may total a few hundred to several thousand dollars, whereas ongoing non-medical in-home care is typically billed hourly out of pocket and can exceed Independent Living rent once full-time daily assistance is needed.',
  },
  {
    question:
      'Does Medicare pay for Aging in Place renovations, Independent Living, or CCRCs?',
    answer:
      'Standard Medicare generally does not pay for ongoing room and board, home remodeling, Independent Living rent, CCRC entrance fees, or long-term custodial personal care. It covers medically necessary physician visits, qualifying durable medical equipment, and limited short-term skilled rehabilitation or home health services.',
  },
  {
    question:
      'What is the difference between Type A, B, and C contracts at a Life Plan Community (CCRC)?',
    answer:
      'Type A (Life Care) typically pairs a higher entrance fee with more predictable monthly costs if higher care levels are later needed. Type B (Modified) covers a defined period or discount on higher care. Type C (Fee-for-Service) usually carries a lower upfront fee, with higher care billed at market rates when used.',
  },
  {
    question:
      'When is the right time for a US family to tour senior living options?',
    answer:
      'The most helpful time to explore local options is before a fall, hospitalization, or sudden cognitive change. Many Life Plan Communities require incoming residents to qualify for Independent Living on entry and maintain wait lists for preferred floor plans.',
  },
  {
    question: 'Are answers in the Aging-in-Place readiness check-in private?',
    answer:
      'Yes. The 2-minute Functional Readiness Check-In runs entirely in your browser tab’s memory. Answers are never sent to our servers, saved in an account, or shared with senior living providers.',
  },
];

const reviewer = getReviewer('kiryl-prashchayeu');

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

export default function CarePlanningHubPage() {
  const hasSeniorLivingPartner =
    getActivePartnersBySlot('senior_living').length > 0;
  const hasHomeSafetyPartner =
    getActivePartnersBySlot('home_safety').length > 0;

  return (
    <main id="main" className="inner-page cp-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <CarePlanningInteractive
        careFormats={careFormats}
        readinessChecklist={readinessChecklist}
        reviewerId={reviewer.id}
        reviewerName={reviewer.fullName}
        lastUpdated="December 19, 2026"
      />

      <section className="cp-bottom-section" aria-label="Planning checklist and partners">
        <div className="hub-shell cp-shell">
          <div className="hub-stack">
            <EmailLeadMagnet silo="care-planning" sourcePath="/care-planning" />
            {hasSeniorLivingPartner && (
              <PartnerSpotlight
                slot="senior_living"
                silo="care-planning"
                sourcePath="/care-planning"
                fallbackToLeadMagnet={false}
              />
            )}
            {hasHomeSafetyPartner && (
              <PartnerSpotlight
                slot="home_safety"
                silo="care-planning"
                sourcePath="/care-planning"
                fallbackToLeadMagnet={false}
              />
            )}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="hub-section cp-faq-section"
        aria-labelledby="care-faq-heading"
      >
        <div className="hub-shell cp-shell">
          <div className="cp-faq-inner">
            <h2 id="care-faq-heading">Frequently asked questions</h2>
            <BeFaqAccordion items={faqItems} defaultOpenId={null} />
          </div>
        </div>
      </section>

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
