import { guidePaths } from '@/lib/guide-calendar';
import { SITE_ORIGIN } from '@/lib/seo';
import { pages } from '@/lib/site-content';
import { healthCheckIns } from '@/lib/health-checkins';

const updated = new Set([
  '/care-planning', '/tests', '/laboratory/ai-evaluation',
  '/laboratory/biomarkers', '/laboratory/evidence',
  '/', '/healthy-aging', '/articles/strength-training-after-80',
  '/articles/grip-strength-test', '/editorial-policy', '/medical-review-board',
]);

export const publicPaths = [...new Set([
  '/',
  '/atlas',
  '/about',
  '/investors',
  '/roadmap',
  '/privacy',
  '/calculators/triglyceride-hdl-ratio',
  '/calculators/zone-2-heart-rate',
  '/calculators/waist-to-height-ratio',
  '/calculators/homa-ir-calculator',
  '/calculators/non-hdl-cholesterol-calculator',
  '/calculators/protein-intake-calculator',
  '/calculators/egfr-kidney-calculator',
  '/calculators/phenoage-biological-age-calculator',
  '/check-ins/aging-in-place',
  '/tests',
  '/tests/phenoage-blood-test-panel',
  '/tests/function-health-review',
  '/tests/function-health-vs-superpower',
  '/tests/superpower-blood-test-review',
  '/tests/trudiagnostic-review',
  '/healthy-aging',
  '/care-planning',
  '/medical-review-board',
  '/editorial-policy',
  '/affiliate-disclosure',
  '/medical-disclaimer',
  ...Object.keys(pages).map((p) => '/' + p),
  '/articles/phenoage-biological-age',
  '/articles/creatine-after-60',
  '/articles/nmn-nad-human-trial',
  '/articles/grip-strength-test',
  '/articles/strength-training-after-80',
  '/articles/rapamycin-muscle-strength-human-trial',
  '/articles/partial-reprogramming-memory-mice',
  '/articles/superagers-memory-brain-scans',
  '/articles/vo2-max-smartwatch-accuracy',
  '/articles/ai-longevity-advice-verification',
  '/articles/hs-crp-blood-test-normal-range',
  '/articles/biological-vs-chronological-age',
  '/articles/high-alkaline-phosphatase-blood-test',
  '/articles/high-rdw-blood-test-meaning',
  '/articles/copper-peptides-for-skin',
  '/articles/ferritin-normal-range',
  '/articles/ai-blood-test-interpretation',
  '/articles/triglyceride-to-hdl-ratio-explained',
  '/articles/posture-and-back-strength-after-50',
  '/articles/how-to-fall-asleep-faster',
  '/articles/vitamin-b12-deficiency-symptoms',
  '/articles/daily-mobility-routine',
  '/articles/mediterranean-diet-meal-plan',
  '/tools',
  '/tools/phenoage',
  '/tools/study-planner',
  '/laboratory/ask',
  '/tools/check-ins',
  ...healthCheckIns.map((check) => '/tools/check-ins/' + check.slug),
])];

export const dynamic = 'force-dynamic';

export function GET() {
  const { paths, hubDates } = guidePaths();
  const base = publicPaths.map(path => ({
    path,
    date: path.startsWith('/calculators/') || path === '/tools' ? '2027-01-01' : hubDates.get(path) ?? (updated.has(path) ? '2026-12-31' : '2026-12-20'),
  }));
  const entries = [...base, ...paths].map(({path, date}) =>
    `<url><loc>${SITE_ORIGIN}${path}</loc><lastmod>${date}</lastmod></url>`
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' } },
  );
}
