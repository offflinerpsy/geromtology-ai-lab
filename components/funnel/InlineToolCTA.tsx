import Link from '@/components/site/research-link';
import type { LeadSilo } from '@/lib/leads';

export interface InlineToolCTAProps {
  silo: LeadSilo;
  title?: string;
  description?: string;
  href?: string;
  ctaLabel?: string;
}

const DEFAULTS: Record<LeadSilo, { title: string; description: string; href: string; ctaLabel: string }> = {
  longevity: {
    title: 'Want to see your actual number?',
    description: 'Enter 9 routine US blood markers into our Free PhenoAge Calculator. Calculations run privately in your browser.',
    href: '/calculators/phenoage-biological-age-calculator',
    ctaLabel: 'Calculate Your PhenoAge',
  },
  tests: {
    title: 'Already have routine lab results?',
    description: 'Enter 9 routine US blood markers into our Free PhenoAge Calculator before paying for an extra panel.',
    href: '/calculators/phenoage-biological-age-calculator',
    ctaLabel: 'Calculate Your PhenoAge',
  },
  'care-planning': {
    title: "Is a parent's home ready for Aging in Place?",
    description: 'Take the 2-minute Functional Readiness Check-In. Answers stay in browser memory and are never stored.',
    href: '/check-ins/aging-in-place',
    ctaLabel: 'Start the 2-Minute Check-In',
  },
};

export default function InlineToolCTA({
  silo,
  title,
  description,
  href,
  ctaLabel,
}: InlineToolCTAProps) {
  const preset = DEFAULTS[silo];
  const resolvedTitle = title ?? preset.title;
  const resolvedDescription = description ?? preset.description;
  const resolvedHref = href ?? preset.href;
  const resolvedLabel = ctaLabel ?? preset.ctaLabel;

  return (
    <aside className="funnel-inline-cta" aria-label={resolvedTitle}>
      <div className="funnel-inline-cta-copy">
        <p className="funnel-inline-cta-title">{resolvedTitle}</p>
        <p className="funnel-inline-cta-desc">{resolvedDescription}</p>
      </div>
      <Link className="funnel-btn funnel-btn-primary" href={resolvedHref}>
        {resolvedLabel}
      </Link>
    </aside>
  );
}
