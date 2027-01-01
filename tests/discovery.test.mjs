import test from 'node:test';
import assert from 'node:assert/strict';
import { withCachePolicy } from '../lib/html-cache.ts';
import { egfrCkdEpi2021, heartRate, homaIr, lipids, nonHdl, proteinTarget, waistRatio } from '../lib/measurements.ts';
import pages from '../content/discovery.json' with { type: 'json' };
import manifest from '../docs/CONTENT_MANIFEST.json' with { type: 'json' };
import calendar from '../content/guides/schedule.json' with { type: 'json' };

test('Static digest includes every standalone article and no scheduled content', () => {
  const paths = new Set(calendar.map(g => '/articles/' + g.slug));
  assert.ok(pages.every(p => !paths.has(p.path)));
  assert.deepEqual(pages.filter(p => p.published).map(p => p.path).sort(),
    manifest.pages.map(p => p.url).filter(p => p.startsWith('/articles/') && !paths.has(p)).sort());
});

test('Ratio boundaries and reserve arithmetic', () => {
  assert.equal(lipids(100, 50, false).band, 'Borderline');
  assert.equal(lipids(175, 50, false).band, 'Borderline');
  assert.equal(lipids(176, 50, false).band, 'High');
  assert.ok(Math.abs(lipids(150 / 88.57, 50 / 38.67, true).mass - 3) < 1e-10);
  assert.deepEqual(heartRate(50, 60), { max: 173, tanaka: [104,121], fox: [102,119], reserve: [128,139] });
  assert.equal(heartRate(50).reserve, null);
  assert.equal(heartRate(50, 173).reserve, null);
  assert.deepEqual([39,40,50,60].map(n => waistRatio(n,100).band),
    ['Below the NICE chart','Healthy central adiposity','Increased central adiposity','High central adiposity']);
  assert.ok(Math.abs(homaIr(90, 9, false).homa - 2.0) < 1e-10);
  assert.equal(homaIr(85, 4, false).band, 'Optimal sensitivity');
  assert.equal(homaIr(100, 12, false).band, 'Elevated insulin resistance signal');
  assert.ok(Math.abs(homaIr(5.0, 62.505, true).gMg - 90.091) < 1e-2);
  assert.deepEqual(nonHdl(200, 50, false, 120), { mgdl: 150, mmol: 150 / 38.67, remnantMgdl: 30, band: 'Near-optimal / borderline' });
  assert.equal(nonHdl(170, 55, false).band, 'Desirable');
  assert.equal(proteinTarget(70, true, 70, false).rda, 56);
  assert.equal(proteinTarget(70, true, 70, true).low, 84);
  assert.equal(proteinTarget(70, true, 70, true).high, 105);
  const male50 = egfrCkdEpi2021(1.0, 50, false, false);
  const female50 = egfrCkdEpi2021(0.8, 50, true, false);
  assert.ok(male50.egfr > 85 && male50.egfr < 100, `unexpected male50 eGFR: ${male50.egfr}`);
  assert.ok(female50.egfr > 85 && female50.egfr < 105, `unexpected female50 eGFR: ${female50.egfr}`);
  assert.ok(Math.abs(egfrCkdEpi2021(88.4, 50, false, true).egfr - male50.egfr) < 1e-8);
});

test('Only public successful HTML receives a shared cache policy', () => {
  function policy(path, method = 'GET', headers = {}, response = {}, status = 200) {
    return withCachePolicy(new Request('https://gerontology.app' + path, { method, headers }),
      new Response(null, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', ...response } }))
      .headers.get('Cache-Control');
  }
  for (const method of ['GET','HEAD']) assert.equal(policy('/tests', method), 'public, s-maxage=300, stale-while-revalidate=3600');
  for (const path of ['/api/x','/manage/enquiries','/auth','/auth/callback']) assert.equal(policy(path), 'no-store');
  for (const key of ['Cookie','Authorization']) assert.equal(policy('/', 'GET', { [key]: 'test' }), 'no-store');
  assert.equal(policy('/', 'GET', {}, { 'Set-Cookie': 'example=1' }), 'no-store');
  assert.equal(policy('/', 'POST'), 'no-store');
  assert.equal(policy('/', 'GET', {}, {}, 404), 'no-store');
  assert.equal(policy('/', 'GET', {}, { 'Content-Type': 'application/json' }), null);
});
