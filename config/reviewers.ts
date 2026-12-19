const SITE_ORIGIN = 'https://gerontology.app';

export type ReviewerId = 'andrei-ilnitski' | 'kiryl-prashchayeu';

export interface MedicalReviewer {
  id: ReviewerId;
  name: string;
  credentials: string;
  fullName: string;
  role: string;
  affiliation: string;
  profilePath: string;
  reviewBoardPath: string;
  imagePath: string;
  specialty: string;
  bioSummary: string;
  sameAs: string[];
}

export const MEDICAL_REVIEWERS: Record<ReviewerId, MedicalReviewer> = {
  'andrei-ilnitski': {
    id: 'andrei-ilnitski',
    name: 'Prof. Andrei Ilnitski',
    credentials: 'MD, PhD',
    fullName: 'Prof. Andrei Ilnitski, MD, PhD',
    role: 'Academic Director',
    affiliation: 'Open Institute of Age and Aging',
    profilePath: '/people/andrei-ilnitski',
    reviewBoardPath: '/medical-review-board/',
    imagePath: '/images/andrei-ilnitski-portrait.webp',
    specialty: 'Gerontology, geriatrics, internal medicine, frailty, and rehabilitation',
    bioSummary:
      'Doctor of Medical Sciences specializing in preventive and longevity medicine, frailty, comprehensive geriatric assessment, and rehabilitation. Medical training in Vitebsk, Belarus, with further gerontology training in Saint Petersburg and at the United Nations International Institute on Ageing in Malta.',
    sameAs: [`${SITE_ORIGIN}/people/andrei-ilnitski`],
  },
  'kiryl-prashchayeu': {
    id: 'kiryl-prashchayeu',
    name: 'Prof. Kiryl Prashchayeu',
    credentials: 'MD, PhD',
    fullName: 'Prof. Kiryl Prashchayeu, MD, PhD',
    role: 'Director',
    affiliation: 'Open Institute of Age and Aging',
    profilePath: '/people/kiryl-prashchayeu',
    reviewBoardPath: '/medical-review-board/',
    imagePath: '/images/kiryl-prashchayeu-portrait.webp',
    specialty: 'Gerontology, geriatrics, biomarkers of aging, internal medicine, and perioperative care',
    bioSummary:
      'Doctor of Medical Sciences focusing on longevity medicine, biomarkers of aging, frailty, geriatric syndromes, and educational standards. Medical training in Vitebsk, Belarus, with further training in Saint Petersburg, at the United Nations International Institute on Ageing in Malta, and at Masaryk University in the Czech Republic.',
    sameAs: [`${SITE_ORIGIN}/people/kiryl-prashchayeu`],
  },
};

export function getReviewer(id: ReviewerId): MedicalReviewer {
  return MEDICAL_REVIEWERS[id];
}

export function personSchema(id: ReviewerId) {
  const reviewer = MEDICAL_REVIEWERS[id];
  const url = `${SITE_ORIGIN}${reviewer.profilePath}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name: reviewer.fullName,
    honorificPrefix: 'Prof.',
    honorificSuffix: reviewer.credentials,
    jobTitle: reviewer.role,
    description: reviewer.bioSummary,
    url,
    image: `${SITE_ORIGIN}${reviewer.imagePath}`,
    affiliation: {
      '@type': 'Organization',
      name: reviewer.affiliation,
      url: `${SITE_ORIGIN}/institute`,
    },
    knowsAbout: reviewer.specialty.split(',').map((item) => item.trim()),
    sameAs: reviewer.sameAs,
  };
}
