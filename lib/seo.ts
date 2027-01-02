import type { Metadata } from 'next';
import { socialSameAsUrls } from '../config/socials.ts';
import { MEDICAL_REVIEWERS, type ReviewerId } from '../config/reviewers.ts';

export const SITE_ORIGIN = 'https://gerontology.app';
const brand = 'Gerontology.app';
const legacyBrand = 'ProAge Atlas';

/**
 * Returns a clean HTTPS canonical URL on gerontology.app with query parameters
 * (including ?utm_* tracking parameters) and fragments stripped.
 */
export function canonicalUrl(path: string): string {
  const url = new URL(path, SITE_ORIGIN);
  url.search = '';
  url.hash = '';
  if (url.origin !== SITE_ORIGIN) {
    return new URL(`${url.pathname}`, SITE_ORIGIN).href;
  }
  return url.href;
}

// The root template appends the brand to ordinary titles. Avoid repeating it on
// routes whose editorial title already names the brand.
function documentTitle(title: string): Metadata['title'] {
  const lower = title.toLowerCase();
  if (lower.includes(brand.toLowerCase()) || lower.includes(legacyBrand.toLowerCase())) {
    return { absolute: title };
  }
  return title;
}

export const editorialTitles: Record<string, string> = {
  institute: 'Open Institute of Age and Aging — Gerontology & Education',
  research: 'Healthy Aging Research — Gerontology, Methods & AI',
  'research/longevity': 'Healthy Longevity Research Across the Life Course',
  'research/geriatrics': 'Geriatric Medicine — Function & Independent Living',
  'research/clinical-peptidology': 'Clinical Peptidology — Research & Evidence',
  education: 'Gerontology Education — Professional Learning',
  projects: 'Gerontology Projects & Education',
  people: 'Scientific Leadership & Founder',
  contact: 'Contact ProAge Atlas — Research Collaboration',
};

export const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_ORIGIN}/#website`,
  name: brand,
  alternateName: legacyBrand,
  url: `${SITE_ORIGIN}/`,
  description:
    'Biological age calculator, longevity lab test comparisons, and evidence-based healthy aging guides.',
  inLanguage: 'en-US',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_ORIGIN}/laboratory/ask?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: brand,
  alternateName: legacyBrand,
  url: `${SITE_ORIGIN}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_ORIGIN}/images/proage-atlas-share.png`,
    width: 1200,
    height: 630,
  },
  description:
    'Independent US consumer platform for biological age measurement, lab test comparisons, healthy aging guides, and proactive care planning — backed by academic gerontology research.',
  sameAs: socialSameAsUrls(),
};

export function medicalWebPageSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  reviewerId?: ReviewerId;
  about?: string;
}) {
  const url = canonicalUrl(input.path);
  const reviewer = input.reviewerId ? MEDICAL_REVIEWERS[input.reviewerId] : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${url}#medicalwebpage`,
    name: input.title,
    description: input.description,
    url,
    inLanguage: 'en-US',
    mainEntityOfPage: url,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    ...(input.path.startsWith('/articles/')
      ? {
          breadcrumb: breadcrumbListSchema([
            { name: 'Home', path: '/' },
            { name: 'Healthy Aging', path: '/healthy-aging' },
            { name: input.title, path: input.path },
          ]),
        }
      : {}),
    ...(input.about ? { about: { '@type': 'MedicalCondition', name: input.about } } : {}),
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    ...(reviewer
      ? {
          ...(input.dateModified ? { lastReviewed: input.dateModified } : {}),
          reviewedBy: {
            '@type': 'Person',
            '@id': `${SITE_ORIGIN}${reviewer.profilePath}#person`,
            name: reviewer.fullName,
            jobTitle: reviewer.role,
            url: `${SITE_ORIGIN}${reviewer.profilePath}`,
            sameAs: reviewer.sameAs,
          },
        }
      : {}),
  };
}

export function softwareApplicationSchema(input: {
  name: string;
  description: string;
  path: string;
  image?: string;
  applicationCategory?: string;
  operatingSystem?: string;
}) {
  const url = canonicalUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${url}#software`,
    name: input.name,
    description: input.description,
    url,
    ...(input.image ? { image: canonicalUrl(input.image) } : {}),
    applicationCategory: input.applicationCategory ?? 'HealthApplication',
    operatingSystem: input.operatingSystem ?? 'Web',
    browserRequirements: 'Requires JavaScript for interactive calculation',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function breadcrumbListSchema(
  items: readonly { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function webApplicationSchema(input: {
  name: string;
  description: string;
  path: string;
  image?: string;
  applicationCategory?: string;
  operatingSystem?: string;
}) {
  const url = canonicalUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${url}#webapp`,
    name: input.name,
    description: input.description,
    url,
    ...(input.image ? { image: canonicalUrl(input.image) } : {}),
    applicationCategory: input.applicationCategory ?? 'HealthApplication',
    operatingSystem: input.operatingSystem ?? 'All',
    browserRequirements: 'Requires JavaScript for interactive calculation',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function speakableSchema(cssSelector: readonly string[] = ['h1', 'article p']) {
  return {
    '@type': 'SpeakableSpecification',
    cssSelector: [...cssSelector],
  };
}

export function videoObjectSchema(input: {
  name: string;
  description: string;
  embedUrl: string;
  contentUrl?: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: input.name,
    description: input.description,
    embedUrl: input.embedUrl,
    ...(input.contentUrl ? { contentUrl: input.contentUrl } : {}),
    thumbnailUrl: input.thumbnailUrl,
    uploadDate: input.uploadDate,
    ...(input.duration ? { duration: input.duration } : {}),
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function faqPageSchema(items: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  overrides?: Partial<Metadata>,
): Metadata {
  const canonical = canonicalUrl(path);
  const baseOpenGraph: NonNullable<Metadata['openGraph']> = {
    type: 'website',
    siteName: brand,
    title,
    description,
    url: canonical,
    images: [
      {
        url: `${SITE_ORIGIN}/images/proage-atlas-share.png`,
        width: 1200,
        height: 630,
        alt: 'Gerontology.app — biological age calculators, lab test comparisons, and healthy aging guides',
      },
    ],
  };
  const baseTwitter: NonNullable<Metadata['twitter']> = {
    card: 'summary_large_image',
    title,
    description,
    images: [`${SITE_ORIGIN}/images/proage-atlas-share.png`],
  };

  const previews = {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  } as const;

  return {
    title: documentTitle(title),
    description,
    ...overrides,
    robots: overrides?.robots ?? { ...previews, googleBot: previews },
    alternates: {
      ...overrides?.alternates,
      canonical,
    },
    openGraph: {
      ...baseOpenGraph,
      ...overrides?.openGraph,
      url: canonical,
    },
    twitter: {
      ...baseTwitter,
      ...overrides?.twitter,
    },
  };
}
