import { Info } from 'lucide-react';
import Link from '@/components/site/research-link';

export interface AffiliateDisclosureProps {
  compact?: boolean;
}

export default function AffiliateDisclosure({ compact = false }: AffiliateDisclosureProps) {
  if (compact) {
    return (
      <p className="funnel-disclosure funnel-disclosure-compact">
        Reader-supported: we may earn a commission from qualifying US partner links at no extra cost to you.{' '}
        <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
        {' · '}
        <Link href="/editorial-policy">Editorial policy</Link>
      </p>
    );
  }

  return (
    <aside className="funnel-disclosure" aria-label="Editorial and affiliate disclosure">
      <span className="funnel-disclosure-icon" aria-hidden="true">
        <Info size={15} strokeWidth={1.85} />
      </span>
      <p>
        ProAge Atlas is reader-supported. Some guides link to US testing services, supplements, or senior care
        partners, and we may earn a commission or referral fee from qualifying actions at no extra cost to you.
        Commercial relationships never alter our scientific summaries, clinical model formulas, or review standards.{' '}
        <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
        {' · '}
        <Link href="/editorial-policy">Editorial policy</Link>
      </p>
    </aside>
  );
}
