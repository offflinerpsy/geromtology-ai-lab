import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { canonicalUrl, organizationStructuredData, medicalWebPageSchema, webApplicationSchema, videoObjectSchema, faqPageSchema } from '../lib/seo.ts';
import { activeSocialLinks, socialSameAsUrls } from '../config/socials.ts';
import { PARTNER_OFFERS, getActivePartnersBySlot, getPartnersBySlot } from '../config/partners.ts';
import { MEDICAL_REVIEWERS, personSchema } from '../config/reviewers.ts';
import { validateLead } from '../lib/leads.ts';
import { guidePaths } from '../lib/guide-calendar.ts';
import { pages } from '../lib/site-content.ts';
import { healthCheckIns } from '../lib/health-checkins.ts';

test('canonicalUrl strips UTM and other query parameters and fragments', () => {
  assert.equal(
    canonicalUrl('/articles/phenoage-biological-age?utm_source=instagram&utm_medium=reel#summary'),
    'https://gerontology.app/articles/phenoage-biological-age',
  );
  assert.equal(
    canonicalUrl('/calculators/phenoage-biological-age-calculator/?ref=yt_shorts'),
    'https://gerontology.app/calculators/phenoage-biological-age-calculator/',
  );
  assert.equal(
    canonicalUrl('https://evil.example/phishing?utm_source=x'),
    'https://gerontology.app/phishing',
  );
});

test('socialSameAsUrls includes only active non-empty HTTPS social links', () => {
  const urls = socialSameAsUrls();
  assert.ok(urls.length >= 3);
  for (const url of urls) {
    assert.ok(url.startsWith('https://'), `expected https URL, got ${url}`);
    assert.ok(!url.includes('placeholder') && !url.includes('TODO'), `unexpected placeholder in ${url}`);
  }
  assert.ok(urls.includes('https://www.instagram.com/gerontology.app/'));
  assert.ok(urls.includes('https://www.youtube.com/@proageatlas'));
  assert.ok(urls.includes('https://www.facebook.com/proageatlas'));
  assert.equal(activeSocialLinks().some((l) => l.key === 'threads'), false);
  assert.deepEqual(organizationStructuredData.sameAs, urls);
});

test('partners registry stays pending for zero-lost-leads fallback safety', () => {
  const slots = ['blood_panel', 'epigenetic_test', 'supplements', 'senior_living', 'home_safety'];
  assert.ok(PARTNER_OFFERS.length >= 7);
  for (const slot of slots) {
    assert.ok(getPartnersBySlot(slot).length >= 1, `expected at least one partner in slot ${slot}`);
    assert.equal(getActivePartnersBySlot(slot).length, 0, `expected 0 active partners in ${slot} while pending`);
  }
  for (const offer of PARTNER_OFFERS) {
    assert.equal(offer.promoCode, undefined, `unexpected unverified promoCode on ${offer.id}`);
  }
});

test('an editorial update alone does not imply medical review', () => {
  const page = medicalWebPageSchema({
    title: 'Aging in Place Checklist by Room',
    path: '/care-planning',
    description: 'Home checklist for families',
    dateModified: '2026-12-31',
  });
  assert.equal(page.dateModified, '2026-12-31');
  assert.ok(!('lastReviewed' in page));
  assert.ok(!('reviewedBy' in page));
});

test('reviewers and JSON-LD helpers contain only verified URLs and valid schema types', () => {
  for (const id of Object.keys(MEDICAL_REVIEWERS)) {
    const schema = personSchema(id);
    assert.equal(schema['@type'], 'Person');
    assert.ok(schema.sameAs.every((url) => url.startsWith('https://gerontology.app/people/')));
  }
  const med = medicalWebPageSchema({
    title: 'PhenoAge Guide',
    description: 'Overview of the 9-marker model.',
    path: '/articles/phenoage-biological-age?utm_source=test',
    reviewerId: 'andrei-ilnitski',
    dateModified: '2026-12-19',
  });
  assert.equal(med['@type'], 'MedicalWebPage');
  assert.equal(med.url, 'https://gerontology.app/articles/phenoage-biological-age');
  assert.equal(med.reviewedBy.name, 'Prof. Andrei Ilnitski, MD, PhD');

  const app = webApplicationSchema({
    name: 'PhenoAge Calculator',
    description: 'Free US units calculator.',
    path: '/calculators/phenoage-biological-age-calculator/',
  });
  assert.equal(app['@type'], 'WebApplication');
  assert.equal(app.offers.priceCurrency, 'USD');

  const video = videoObjectSchema({
    name: 'PhenoAge Short',
    description: 'Explainer video.',
    embedUrl: 'https://www.youtube.com/embed/BrDmYRwmWpg',
    thumbnailUrl: 'https://gerontology.app/images/phenoage-biomarkers.webp',
    uploadDate: '2026-12-17',
  });
  assert.equal(video['@type'], 'VideoObject');

  const faq = faqPageSchema([{ question: 'What is PhenoAge?', answer: 'A 9-biomarker clinical model.' }]);
  assert.equal(faq['@type'], 'FAQPage');
  assert.equal(faq.mainEntity.length, 1);
});

test('validateLead accepts valid submissions and rejects bots, bad emails, silos, and invalid paths', () => {
  const valid = validateLead({
    email: '  Reader@Example.COM ',
    magnetId: 'phenoage-quest-labcorp-pdf',
    silo: 'longevity',
    sourcePath: '/articles/phenoage-biological-age',
    website: '',
  });
  assert.deepEqual(valid, {
    email: 'reader@example.com',
    magnetId: 'phenoage-quest-labcorp-pdf',
    silo: 'longevity',
    sourcePath: '/articles/phenoage-biological-age',
  });

  const base = {
    email: 'reader@example.com',
    magnetId: 'phenoage-quest-labcorp-pdf',
    silo: 'longevity',
    sourcePath: '/articles/phenoage-biological-age',
    website: '',
  };

  for (const invalid of [
    null,
    [],
    { ...base, website: 'https://spam.example' },
    { ...base, email: 'not-an-email' },
    { ...base, email: 'a\r\n@example.com' },
    { ...base, email: 'x@y' },
    { ...base, magnetId: 'bad id with spaces' },
    { ...base, magnetId: 'a' },
    { ...base, silo: 'academic-lab' },
    { ...base, sourcePath: 'https://evil.example' },
    { ...base, sourcePath: '//evil.example' },
    { ...base, sourcePath: '/ok\u0000bad' },
  ]) {
    assert.throws(() => validateLead(invalid));
  }
});

test('Published URLs and released calendar entries match the sitemap 1:1', () => {
  const manifestRaw = fs.readFileSync(new URL('../docs/CONTENT_MANIFEST.json', import.meta.url), 'utf8');
  const manifest = JSON.parse(manifestRaw);
  assert.ok(Array.isArray(manifest.pages), 'manifest.pages must be an array');

  const cutoff = Date.parse('2027-01-01T15:00:00Z');
  const published = manifest.pages
    .filter(p => p.status === 'published' || (p.status === 'scheduled' && Date.parse(p.publish_at) <= cutoff))
    .map(p => p.url);
  const publishedSet = new Set(published);
  assert.equal(published.length, publishedSet.size, 'duplicate published URLs found in CONTENT_MANIFEST.json');

  const sitemapSrc = fs.readFileSync(new URL('../app/sitemap.xml/route.ts', import.meta.url), 'utf8');
  const match = sitemapSrc.match(/publicPaths\s*=\s*\[\.\.\.new Set\(\[([\s\S]*?)\]\)\];/);
  assert.ok(match, 'could not locate publicPaths definition in app/sitemap.xml/route.ts');

  const staticPaths = [...match[1].matchAll(/^\s*'([^']+)',?\s*$/gm)].map((m) => m[1]);
  const dynamicPages = Object.keys(pages).map((p) => '/' + p);
  const dynamicChecks = healthCheckIns.map((check) => '/tools/check-ins/' + check.slug);
  const guides = guidePaths(cutoff).paths.map(g => g.path);
  const sitemapSet = new Set([...staticPaths, ...dynamicPages, ...dynamicChecks, ...guides]);

  const missingInSitemap = [...publishedSet].filter((url) => !sitemapSet.has(url));
  const missingInManifest = [...sitemapSet].filter((url) => !publishedSet.has(url));

  assert.deepEqual(missingInSitemap, [], `published manifest paths missing from sitemap: ${missingInSitemap.join(', ')}`);
  assert.deepEqual(missingInManifest, [], `sitemap paths missing from published manifest: ${missingInManifest.join(', ')}`);
});
