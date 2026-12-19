export const leadSilos = ['longevity', 'tests', 'care-planning'] as const;
export type LeadSilo = (typeof leadSilos)[number];

export type LeadSubmission = {
  email: string;
  magnetId: string;
  silo: LeadSilo;
  sourcePath: string;
};

const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAGNET_ID_PATTERN = /^[a-z0-9][a-z0-9_-]*$/i;

export function validateLead(value: unknown): LeadSubmission {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Please enter your email address.');
  }
  const data = value as Record<string, unknown>;
  if (data.website !== undefined && data.website !== '') {
    throw new Error('The request could not be accepted.');
  }

  const readField = (key: string, min: number, max: number): string => {
    if (typeof data[key] !== 'string') {
      throw new Error(`Please check your ${key}.`);
    }
    const text = data[key].trim();
    if (text.length < min || text.length > max || CONTROL_CHARS.test(text)) {
      throw new Error(`Please check your ${key}.`);
    }
    return text;
  };

  const email = readField('email', 3, 254).toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    throw new Error('Enter a valid email address.');
  }

  const magnetId = readField('magnetId', 2, 120);
  if (!MAGNET_ID_PATTERN.test(magnetId)) {
    throw new Error('Invalid guide identifier.');
  }

  const silo = data.silo;
  if (typeof silo !== 'string' || !leadSilos.includes(silo as LeadSilo)) {
    throw new Error('Choose a valid topic silo.');
  }

  const sourcePath = readField('sourcePath', 1, 300);
  if (!sourcePath.startsWith('/') || sourcePath.startsWith('//')) {
    throw new Error('Invalid source path.');
  }

  return {
    email,
    magnetId,
    silo: silo as LeadSilo,
    sourcePath,
  };
}
