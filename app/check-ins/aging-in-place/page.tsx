import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import AgingInPlaceCheckIn from '@/components/funnel/AgingInPlaceCheckIn';
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import MedicalReviewerBadge from '@/components/funnel/MedicalReviewerBadge';
import '@/components/atlas/health-checkins.css';
import { breadcrumbListSchema, medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/check-ins/aging-in-place';
const title = 'Aging in Place Readiness Check-In (Private 2-Minute Tool)';
const description =
  'A private, in-browser 2-minute check-in covering bathroom safety, stairs, lighting, medications, mobility, emergency response, transportation, and care backup plans.';

const baseMetadata = pageMetadata(title, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'aging in place checklist',
    'home safety readiness check-in',
    'senior home safety assessment',
    'CCRC vs aging in place',
    'care planning check-in',
  ],
};

const structuredData = [
  medicalWebPageSchema({
    title,
    description,
    path,
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    reviewerId: 'kiryl-prashchayeu',
    about: 'Aging in Place Home Safety and Functional Readiness',
  }),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Care Planning', path: '/care-planning' },
    { name: 'Aging in Place Readiness Check-In', path },
  ]),
];

export default function AgingInPlaceCheckInPage() {
  return (
    <main id="main" data-page={path} className="checkin-page checkin-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <div className="container">
        <nav className="checkin-breadcrumb" aria-label="Breadcrumb">
          <Link href="/care-planning">Care Planning</Link>
          <Link href="/tools/check-ins">All health check-ins</Link>
        </nav>

        <header className="checkin-heading">
          <h1>
            Aging in Place <em>Readiness Check-In.</em>
          </h1>
          <p>
            A calm, 2-minute reflection covering eight everyday factors that shape safe independent living at home in the United States. Your responses stay entirely inside your browser—nothing is sent to a server or AI, and this tool does not provide a medical diagnosis.
          </p>
        </header>

        <div className="aip-meta-bar">
          <AffiliateDisclosure compact />
          <MedicalReviewerBadge reviewerId="kiryl-prashchayeu" lastUpdated="December 19, 2026" />
        </div>

        <AgingInPlaceCheckIn />

        <details className="checkin-method aip-method">
          <summary>Scope, limitations &amp; care planning context</summary>
          <div>
            <p>
              This reflection checklist is designed to help older adults and adult children spot practical home adjustments and topics worth discussing ahead of time. It is <strong>not</strong> a validated clinical screening instrument, diagnostic tool, or substitute for an occupational therapy home evaluation.
            </p>
            <p>
              If you are looking for validated clinical questionnaires for everyday function, mood, or sleep, explore our{' '}
              <Link href="/tools/check-ins">Health Check-Ins library</Link> (including SARC-F, GAD-7, and PHQ-9). For broader comparisons of home modifications, in-home care costs, and Life Plan Communities (CCRC), visit the{' '}
              <Link href="/care-planning">US Care Planning hub</Link>.
            </p>
          </div>
        </details>
      </div>
    </main>
  );
}
