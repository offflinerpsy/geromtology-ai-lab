import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import Link from '@/components/site/research-link';
import { getActivePartnersBySlot, type PartnerSlot } from '@/config/partners';
import type { LeadSilo } from '@/lib/leads';
import AffiliateDisclosure from './AffiliateDisclosure';
import EmailLeadMagnet from './EmailLeadMagnet';

export interface PartnerSpotlightProps {
  slot: PartnerSlot;
  silo: LeadSilo;
  sourcePath: string;
  heading?: string;
  fallbackToLeadMagnet?: boolean;
}

const FALLBACK_COPY: Record<
  PartnerSlot,
  { heading: string; description: string; href: string; ctaLabel: string; contextItems: readonly string[] }
> = {
  blood_panel: {
    heading: 'Compare US Longevity Blood Panels',
    description:
      'Review how annual lab memberships such as Function Health and InsideTracker compare against ordering a routine CBC, CMP, and hs-CRP through Quest or Labcorp.',
    href: '/tests/phenoage-blood-test-panel',
    ctaLabel: 'Compare Blood Panels',
    contextItems: [
      'Routine CBC + CMP + hs-CRP often covers all 9 PhenoAge inputs',
      'Memberships bundle expanded cardiometabolic markers and longitudinal tracking',
    ],
  },
  epigenetic_test: {
    heading: 'Compare Epigenetic & Lab Tests',
    description:
      'See how DNA methylation panels (such as TruDiagnostic) differ from routine blood-based PhenoAge before deciding what fits your budget and goals.',
    href: '/tests',
    ctaLabel: 'Compare Lab Tests',
    contextItems: [
      'Blood markers change quickly with lifestyle and health shifts',
      'Epigenetic kits track methylation pace and typically cost more per test',
    ],
  },
  supplements: {
    heading: 'Compare Evidence-Backed Testing Before Supplements',
    description:
      'Before starting new longevity supplements, establish baseline bloodwork and review human randomized-trial limitations side by side.',
    href: '/tests',
    ctaLabel: 'Compare Lab Tests',
    contextItems: [
      'Verify human trial outcomes vs. mouse or cell-culture claims',
      'Track baseline biomarkers before changing routines',
    ],
  },
  senior_living: {
    heading: 'Explore US Care Planning Options',
    description:
      'Compare Aging in Place modifications, in-home care costs, and Life Plan Communities (CCRC) with transparent US planning questions for families.',
    href: '/care-planning',
    ctaLabel: 'Explore Care Planning',
    contextItems: [
      'Understand CCRC Type A, B, and C contract fee structures',
      'Clarify what Medicare covers versus private custodial care',
    ],
  },
  home_safety: {
    heading: 'Explore US Home Safety & Care Planning',
    description:
      'Evaluate practical fall-prevention steps, lighting, and medical-alert monitoring choices before making upgrades for independent living.',
    href: '/care-planning',
    ctaLabel: 'Explore Care Planning',
    contextItems: [
      'Review room-by-room readiness with our 2-minute check-in',
      'Compare monitoring plans without long-term contract lock-in',
    ],
  },
};

export default function PartnerSpotlight({
  slot,
  silo,
  sourcePath,
  heading,
  fallbackToLeadMagnet = false,
}: PartnerSpotlightProps) {
  const active = getActivePartnersBySlot(slot);

  if (active.length === 0) {
    const fallback = FALLBACK_COPY[slot];
    return (
      <section className="funnel-partner-section" aria-label={heading ?? fallback.heading}>
        <div className="funnel-partner-fallback">
          <div className="funnel-partner-fallback-copy">
            <h2>{heading ?? fallback.heading}</h2>
            <p>{fallback.description}</p>
            <ul className="funnel-partner-points">
              {fallback.contextItems.map((item) => (
                <li key={item}>
                  <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="funnel-partner-fallback-action">
            <Link className="funnel-btn funnel-btn-secondary funnel-btn-arrow" href={fallback.href}>
              <span>{fallback.ctaLabel}</span>
              <ArrowRight size={16} strokeWidth={1.9} className="funnel-arrow-icon" aria-hidden="true" />
            </Link>
          </div>
        </div>
        {fallbackToLeadMagnet && (
          <div className="funnel-partner-lead-wrap">
            <EmailLeadMagnet silo={silo} sourcePath={sourcePath} />
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="funnel-partner-section" aria-label={heading ?? 'Partner options'}>
      <div className="funnel-partner-header">
        <h2>{heading ?? 'Available US options'}</h2>
        <AffiliateDisclosure compact />
      </div>
      <div className="funnel-partner-grid">
        {active.map((offer) => (
          <article className="funnel-partner-card" key={offer.id}>
            <div className="funnel-partner-card-top">
              <h3>{offer.name}</h3>
              {offer.promoCode && (
                <span className="funnel-promo-badge">Code: {offer.promoCode}</span>
              )}
            </div>
            <p className="funnel-partner-pitch">{offer.shortPitch}</p>
            <p className="funnel-partner-price">{offer.priceNoteUs}</p>
            <a
              className="funnel-btn funnel-btn-primary funnel-btn-arrow"
              href={offer.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              <span>{offer.ctaLabel}</span>
              <ExternalLink size={15} strokeWidth={1.9} className="funnel-arrow-icon" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
