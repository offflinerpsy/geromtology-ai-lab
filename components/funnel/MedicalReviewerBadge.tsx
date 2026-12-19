import { ShieldCheck } from 'lucide-react';
import Link from '@/components/site/research-link';
import { getReviewer, type ReviewerId } from '@/config/reviewers';

export interface MedicalReviewerBadgeProps {
  reviewerId?: ReviewerId;
  lastUpdated?: string;
  showDisclaimer?: boolean;
}

export default function MedicalReviewerBadge({
  reviewerId = 'andrei-ilnitski',
  lastUpdated = 'December 19, 2026',
  showDisclaimer = true,
}: MedicalReviewerBadgeProps) {
  const reviewer = getReviewer(reviewerId);

  return (
    <aside className="funnel-reviewer-bar" aria-label="Medical review information">
      <div className="funnel-reviewer-main">
        <span className="funnel-reviewer-icon" aria-hidden="true">
          <ShieldCheck size={16} strokeWidth={1.9} />
        </span>
        <span className="funnel-reviewer-label">Medically reviewed by</span>
        <Link className="funnel-reviewer-link" href={`/medical-review-board#${reviewer.id}`}>
          {reviewer.fullName}
        </Link>
        <span className="funnel-reviewer-affiliation">
          {reviewer.role}, {reviewer.affiliation} (OIAA)
        </span>
      </div>
      <div className="funnel-reviewer-meta">
        <span>Last updated {lastUpdated}</span>
        {showDisclaimer && (
          <Link className="funnel-reviewer-disclaimer" href="/medical-disclaimer">
            Educational only — medical disclaimer
          </Link>
        )}
      </div>
    </aside>
  );
}
