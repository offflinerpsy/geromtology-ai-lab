export interface GuideSocialEntry {
  youtubeId?: string;
  instagramReelUrl?: string;
  facebookReelUrl?: string;
  title?: string;
  description?: string;
  uploadDate?: string;
  duration?: string;
}

// Reader150 only. Match each published post to its guide and publication receipt
// before adding it here and to the manifest's linked_social_videos.
export const GUIDE_SOCIALS: Record<string, GuideSocialEntry> = {
  'high-protein-breakfast': {
    youtubeId: 'TUINvYHv-ZQ',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/Dhn2JNjxlil/',
    facebookReelUrl: 'https://www.facebook.com/reel/4783562491890599',
    title: 'The Breakfast Dive',
  },
  'how-many-steps-in-a-mile': {
    youtubeId: 'qcx3Yr6Bed8',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/Dhn7GBzRPK4/',
    facebookReelUrl: 'https://www.facebook.com/reel/1710738980405649',
    title: 'Two Tapes',
  },
  'age-spots-on-hands': {
    youtubeId: 'ihLMInG0O6k',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/Dhn8v1cxSAy/',
    facebookReelUrl: 'https://www.facebook.com/reel/5901283143429535',
    title: 'Pepper and the Missing Summer',
  },
  'grapefruit-and-medications': {
    youtubeId: '9SYDlZgsb8Y',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/Dhn-d-NxF7O/',
    facebookReelUrl: 'https://www.facebook.com/reel/29356384967390001',
    title: 'The Juice in Disguise',
  },
  'waking-up-at-3-am': {
    youtubeId: 'Jijv8EPrY_g',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/DhoAMrlRJjU/',
    facebookReelUrl: 'https://www.facebook.com/reel/2411782016250927',
    title: 'Three Nights',
  },
  'collagen-supplements-and-wrinkles': {
    youtubeId: 'SBOmB48AjtI',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/DhoBlPmxIY1/',
    facebookReelUrl: 'https://www.facebook.com/reel/2643223619509557',
    title: 'The Smallest Iron in Show Business',
  },
  'knee-pain-going-down-stairs': {
    youtubeId: 'OvvUQd7vzv4',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/DhoDJAERKdo/',
    facebookReelUrl: 'https://www.facebook.com/reel/1878267943417218',
    title: 'The Shoe That Never Landed',
  },
  'ridges-in-fingernails': {
    youtubeId: 'RiekVXImT8g',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/DhoFNqIRN62/',
    facebookReelUrl: 'https://www.facebook.com/reel/1225032443390840',
    title: 'Too Close',
  },
  'how-to-measure-blood-pressure-at-home': {
    youtubeId: '060aQJygEBw',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/DhoG6uLxrM-/',
    facebookReelUrl: 'https://www.facebook.com/reel/1863155401577235',
    title: 'The Runaway Reading',
  },
  'caregiver-burnout': {
    youtubeId: 'JvEXUwaZMDs',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/DhoIMzHR6RH/',
    facebookReelUrl: 'https://www.facebook.com/reel/2558550497968184',
    title: 'Dad Wants the Dented One',
  },
  'lipoprotein-a-test': {
    youtubeId: 'xPS3dJnKWN0',
    instagramReelUrl: 'https://www.instagram.com/gerontology.app/reel/Dhqs3cvQZjM/',
    facebookReelUrl: 'https://www.facebook.com/reel/1643824247765725/',
    title: 'Normal Cholesterol? Why a Lipoprotein(a) Test Can Still Flag Risk',
    description: 'Why routine cholesterol panels can miss lipoprotein(a), why 60 mg/dL and 60 nmol/L sit in opposite risk categories, and parallel 2024 NLA thresholds.',
    uploadDate: '2027-01-01',
    duration: 'PT59S',
  },
};

export function getGuideSocial(slug: string): GuideSocialEntry | undefined {
  return Object.hasOwn(GUIDE_SOCIALS, slug) ? GUIDE_SOCIALS[slug] : undefined;
}
