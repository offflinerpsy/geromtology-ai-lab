export type SocialKey = 'instagram' | 'youtube' | 'facebook' | 'threads';

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: Record<SocialKey, SocialLink> = {
  instagram: {
    key: 'instagram',
    label: 'Instagram',
    handle: '@gerontology.app',
    url: 'https://www.instagram.com/gerontology.app/',
  },
  youtube: {
    key: 'youtube',
    label: 'YouTube',
    handle: '@proageatlas',
    url: 'https://www.youtube.com/@proageatlas',
  },
  facebook: {
    key: 'facebook',
    label: 'Facebook',
    handle: 'proageatlas',
    url: 'https://www.facebook.com/proageatlas',
  },
  threads: {
    key: 'threads',
    label: 'Threads',
    handle: '',
    url: '',
  },
};

export function activeSocialLinks(): SocialLink[] {
  return Object.values(SOCIAL_LINKS).filter((link) => link.url.trim().length > 0);
}

export function socialSameAsUrls(): string[] {
  return activeSocialLinks().map((link) => link.url.trim());
}
