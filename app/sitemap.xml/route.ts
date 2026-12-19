import { SITE_ORIGIN } from '@/lib/seo';
import { pages } from '@/lib/site-content';
import { healthCheckIns } from '@/lib/health-checkins';

const LAST_MODIFIED = '2026-12-20';

export const publicPaths = [...new Set([
  '/',
  '/about',
  '/investors',
  '/roadmap',
  '/privacy',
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
  '/tools',
  '/tools/phenoage',
  '/tools/study-planner',
  '/laboratory/ask',
  '/tools/check-ins',
  ...healthCheckIns.map((check) => '/tools/check-ins/' + check.slug),
])];

export function GET() {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publicPaths.map((path) => `<url><loc>${SITE_ORIGIN}${path}</loc><lastmod>${LAST_MODIFIED}</lastmod></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
