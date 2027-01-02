import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EASE_DRAWER,
  EASE_IN,
  EASE_IN_OUT,
  EASE_OUT,
  SPRING_BOUNCE,
  SPRING_GLIDE,
  SPRING_LAYOUT,
  SPRING_MORPH,
  SPRING_MOUSE,
  SPRING_PANEL,
  SPRING_PRESS,
  SPRING_SWAP,
  SPRING_TABS,
} from '../lib/ease.ts';
import { STATIC_SEARCH_ITEMS, mergeSearchItems } from '../lib/search-index.ts';
import { breadcrumbListSchema, softwareApplicationSchema } from '../lib/seo.ts';

test('Canonical BeUI motion curves and critically/over-damped tab & glide springs', () => {
  assert.deepEqual(EASE_OUT, [0.16, 1, 0.3, 1]);
  assert.deepEqual(EASE_IN, [0.55, 0, 1, 0.45]);
  assert.deepEqual(EASE_IN_OUT, [0.77, 0, 0.175, 1]);
  assert.deepEqual(EASE_DRAWER, [0.32, 0.72, 0, 1]);

  // Verify damping ratio zeta = c / (2 * sqrt(k * m)) >= 1.0 for zero overshoot
  for (const [name, spring] of [
    ['SPRING_TABS', SPRING_TABS],
    ['SPRING_GLIDE', SPRING_GLIDE],
  ]) {
    const zeta = spring.damping / (2 * Math.sqrt(spring.stiffness * spring.mass));
    assert.ok(zeta >= 1.0, `${name} should not overshoot (zeta=${zeta.toFixed(3)})`);
  }

  for (const s of [SPRING_PRESS, SPRING_BOUNCE, SPRING_SWAP, SPRING_PANEL, SPRING_LAYOUT, SPRING_MOUSE, SPRING_MORPH]) {
    assert.ok(s);
  }
});

test('Global search index covers all 8 calculators, 11 check-ins, /atlas, /laboratory/ask, and deduplicates URLs', () => {
  const hrefs = STATIC_SEARCH_ITEMS.map((item) => item.href);
  assert.equal(new Set(hrefs).size, hrefs.length, 'Search items must have unique hrefs');

  const expected = [
    '/calculators/phenoage-biological-age-calculator',
    '/calculators/triglyceride-hdl-ratio',
    '/calculators/zone-2-heart-rate',
    '/calculators/waist-to-height-ratio',
    '/calculators/homa-ir-calculator',
    '/calculators/non-hdl-cholesterol-calculator',
    '/calculators/protein-intake-calculator',
    '/calculators/egfr-kidney-calculator',
    '/atlas',
    '/laboratory/ask',
    '/check-ins/aging-in-place',
    '/tools/check-ins/anxiety',
    '/tools/check-ins/mood',
    '/tools/check-ins/muscle-function',
  ];
  for (const href of expected) {
    assert.ok(hrefs.includes(href), `Missing search index entry: ${href}`);
  }

  const checkInCount = hrefs.filter((h) => h.startsWith('/tools/check-ins/')).length;
  assert.equal(checkInCount, 11, 'Expected all 11 /tools/check-ins/* entries');

  const merged = mergeSearchItems(
    [{ href: '/a', title: 'A1', summary: 'S', group: 'Calculators' }],
    [{ href: '/a', title: 'A2', summary: 'S', group: 'Guides & Comparisons' }],
  );
  assert.equal(merged.length, 1);
  assert.equal(merged[0].title, 'A1');
});

test('SEO schema helpers emit SoftwareApplication and canonical BreadcrumbList JSON-LD', () => {
  const app = softwareApplicationSchema({
    name: 'Test Calculator',
    description: 'A browser-only calculator.',
    path: '/calculators/test?utm_source=ig',
  });
  assert.equal(app['@type'], 'SoftwareApplication');
  assert.equal(app.applicationCategory, 'HealthApplication');
  assert.equal(app.operatingSystem, 'Web');
  assert.equal(app.url, 'https://gerontology.app/calculators/test');
  assert.equal(app.offers.price, '0');

  const crumbs = breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
  ]);
  assert.equal(crumbs['@type'], 'BreadcrumbList');
  assert.equal(crumbs.itemListElement.length, 2);
  assert.equal(crumbs.itemListElement[0].position, 1);
  assert.equal(crumbs.itemListElement[1].item, 'https://gerontology.app/tools');
});
