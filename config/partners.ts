export type PartnerDealType = 'direct_promo' | 'affiliate_network' | 'lead_form';

export type PartnerSlot =
  | 'blood_panel'
  | 'epigenetic_test'
  | 'supplements'
  | 'senior_living'
  | 'home_safety';

export interface PartnerOffer {
  id: string;
  name: string;
  slot: PartnerSlot;
  dealType: PartnerDealType;
  status: 'active' | 'pending';
  url: string;
  promoCode?: string;
  ctaLabel: string;
  priceNoteUs: string;
  shortPitch: string;
}

/**
 * Centralized US partner registry (compatible with direct creator deals billed
 * via Mellow.io and standard affiliate networks).
 *
 * ZERO-LOST-LEADS RULE: All entries remain `status: 'pending'` until a real
 * commercial agreement and approved destination URL are finalized. Components
 * MUST call `getActivePartnersBySlot(slot)` and fall back to <EmailLeadMagnet />
 * or internal comparison pages whenever the result is empty.
 */
export const PARTNER_OFFERS: readonly PartnerOffer[] = [
  {
    id: 'function-health',
    name: 'Function Health',
    slot: 'blood_panel',
    dealType: 'affiliate_network',
    status: 'pending',
    url: 'https://www.functionhealth.com/',
    ctaLabel: 'Compare Function Health',
    priceNoteUs: 'Annual US membership around $499/year via Quest Diagnostics; verify current pricing and state availability.',
    shortPitch: 'Comprehensive 100+ biomarker lab membership covering routine PhenoAge inputs plus extended metabolic and cardiovascular markers.',
  },
  {
    id: 'trudiagnostic',
    name: 'TruDiagnostic',
    slot: 'epigenetic_test',
    dealType: 'direct_promo',
    status: 'pending',
    url: 'https://www.trudiagnostic.com/',
    ctaLabel: 'Compare TruDiagnostic',
    priceNoteUs: 'One-time US at-home DNA methylation kits typically $329–$499; verify current pricing.',
    shortPitch: 'Clinical-grade epigenetic aging panels (including pace-of-aging metrics) for readers comparing DNA methylation tests to blood-based PhenoAge.',
  },
  {
    id: 'insidetracker',
    name: 'InsideTracker',
    slot: 'blood_panel',
    dealType: 'affiliate_network',
    status: 'pending',
    url: 'https://www.insidetracker.com/',
    ctaLabel: 'Compare InsideTracker',
    priceNoteUs: 'US blood test and analysis plans vary by panel tier; verify current pricing and lab coverage.',
    shortPitch: 'Blood-biomarker tracking platform focused on longitudinal lab trends, hs-CRP, metabolic health, and training recovery.',
  },
  {
    id: 'superpower',
    name: 'Superpower',
    slot: 'blood_panel',
    dealType: 'direct_promo',
    status: 'pending',
    url: 'https://superpower.com/',
    ctaLabel: 'Compare Superpower',
    priceNoteUs: 'US membership-based lab testing; verify current annual fee and included biomarkers.',
    shortPitch: 'Preventive bloodwork membership bundling annual lab draws with digital biomarker summaries.',
  },
  {
    id: 'novos',
    name: 'NOVOS',
    slot: 'supplements',
    dealType: 'direct_promo',
    status: 'pending',
    url: 'https://novoslabs.com/',
    ctaLabel: 'Review NOVOS',
    priceNoteUs: 'US supplement subscriptions typically ~$79–$119/month depending on formulation; verify current pricing.',
    shortPitch: 'Longevity-focused supplement formulations; presented only alongside evidence summaries and trial limitations.',
  },
  {
    id: 'a-place-for-mom',
    name: 'A Place for Mom',
    slot: 'senior_living',
    dealType: 'lead_form',
    status: 'pending',
    url: 'https://www.aplaceformom.com/',
    ctaLabel: 'Explore senior living options',
    priceNoteUs: 'Free advisory service for US families (funded by community referral fees).',
    shortPitch: 'US senior living advisory network covering Independent Living, Assisted Living, and Life Plan Communities (CCRC).',
  },
  {
    id: 'medical-guardian',
    name: 'Medical Guardian',
    slot: 'home_safety',
    dealType: 'affiliate_network',
    status: 'pending',
    url: 'https://www.medicalguardian.com/',
    ctaLabel: 'Compare home safety alerts',
    priceNoteUs: 'Typical US monitoring plans ~$27.95–$49.95/month plus optional equipment; verify current pricing.',
    shortPitch: 'At-home and mobile medical alert systems supporting Aging in Place and fall-response readiness.',
  },
];

export function getPartnersBySlot(slot: PartnerSlot): PartnerOffer[] {
  return PARTNER_OFFERS.filter((offer) => offer.slot === slot);
}

export function getActivePartnersBySlot(slot: PartnerSlot): PartnerOffer[] {
  return PARTNER_OFFERS.filter((offer) => offer.slot === slot && offer.status === 'active');
}
