import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { medicalWebPageSchema } from '../lib/seo.ts';

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry.name)) results.push(full);
  }
  return results;
}

test('zero remaining next/link imports in app/ and components/', () => {
  const files = [...walkFiles(path.join(root, 'app')), ...walkFiles(path.join(root, 'components'))];
  const offenders = [];
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    if (/from\s+['"]next\/link['"]/.test(content)) {
      offenders.push(path.relative(root, file));
    }
  }
  assert.deepEqual(offenders, [], `Found next/link imports: ${offenders.join(', ')}`);
});

test('SoftwareApplication and BreadcrumbList schemas cover calculators, tools, check-ins, and test reviews', () => {
  const softwarePages = [
    'app/calculators/MeasurePage.tsx',
    'app/calculators/phenoage-biological-age-calculator/page.tsx',
    'app/atlas/page.tsx',
    'app/tools/phenoage/page.tsx',
  ];
  for (const rel of softwarePages) {
    const src = read(rel);
    assert.match(src, /softwareApplicationSchema/, `missing softwareApplicationSchema in ${rel}`);
    assert.match(src, /breadcrumbListSchema/, `missing breadcrumbListSchema in ${rel}`);
  }

  const breadcrumbPages = [
    'app/tools/page.tsx',
    'app/tools/check-ins/page.tsx',
    'app/tools/check-ins/[slug]/page.tsx',
    'app/check-ins/aging-in-place/page.tsx',
    'app/tests/page.tsx',
    'app/tests/function-health-review/page.tsx',
    'app/tests/superpower-blood-test-review/page.tsx',
    'app/tests/function-health-vs-superpower/page.tsx',
    'app/tests/trudiagnostic-review/page.tsx',
    'app/tests/phenoage-blood-test-panel/page.tsx',
  ];
  for (const rel of breadcrumbPages) {
    const src = read(rel);
    assert.match(src, /breadcrumbListSchema/, `missing breadcrumbListSchema in ${rel}`);
  }
});

test('medicalWebPageSchema emits BreadcrumbList automatically for article routes', () => {
  const articleSchema = medicalWebPageSchema({
    title: 'Ferritin Normal Range',
    description: 'Overview of serum ferritin.',
    path: '/articles/ferritin-normal-range',
  });
  assert.equal(articleSchema.breadcrumb?.['@type'], 'BreadcrumbList');
  assert.equal(articleSchema.breadcrumb?.itemListElement?.length, 3);
  assert.equal(articleSchema.breadcrumb?.itemListElement?.[2]?.item, 'https://gerontology.app/articles/ferritin-normal-range');

  const nonArticle = medicalWebPageSchema({
    title: 'Care Planning',
    description: 'Overview of care planning.',
    path: '/care-planning',
  });
  assert.equal(nonArticle.breadcrumb, undefined);
});

test('all vaul drawers sit above blurred overlay via explicit [data-slot="drawer-content"] z-index', () => {
  const css = read('app/styles/editorial.css');
  assert.match(css, /\[data-slot="drawer-content"\]\s*\{\s*z-index:\s*85;/);
  assert.match(css, /\.atlas-mobile-drawer-close\s*\{[^}]*flex-shrink:\s*0;/);
});
