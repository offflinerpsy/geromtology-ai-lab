import { getActivePartnersBySlot, type PartnerSlot } from '@/config/partners';
import type { LeadSilo } from '@/lib/leads';
import EmailLeadMagnet from './EmailLeadMagnet';
import PartnerSpotlight from './PartnerSpotlight';

export interface ArticleFunnelStackProps {
  silo: LeadSilo;
  slot: PartnerSlot;
  sourcePath: string;
  magnetId?: string;
  leadHeading?: string;
  partnerHeading?: string;
}

export default function ArticleFunnelStack({
  silo,
  slot,
  sourcePath,
  magnetId,
  leadHeading,
  partnerHeading,
}: ArticleFunnelStackProps) {
  const hasActivePartners = getActivePartnersBySlot(slot).length > 0;

  return (
    <div className="funnel-article-stack">
      <EmailLeadMagnet
        silo={silo}
        sourcePath={sourcePath}
        magnetId={magnetId}
        heading={leadHeading}
      />
      {hasActivePartners && (
        <PartnerSpotlight
          slot={slot}
          silo={silo}
          sourcePath={sourcePath}
          heading={partnerHeading}
          fallbackToLeadMagnet={false}
        />
      )}
    </div>
  );
}
