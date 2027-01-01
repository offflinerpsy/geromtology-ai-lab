import { SITE_ORIGIN } from '@/lib/seo';

const DISALLOW_RULES = ['Disallow: /api/', 'Disallow: /manage/', 'Disallow: /auth/'].join('\n');

const ALLOWED_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Applebot',
  'GPTBot',
  'Google-Extended',
  'Meta-ExternalAgent',
  'Amazonbot',
  'Applebot-Extended',
  '*',
];

const robotsTxt = [
  ...ALLOWED_CRAWLERS.map((agent) => `User-agent: ${agent}\nAllow: /\n${DISALLOW_RULES}`),
  `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
].join('\n\n') + '\n';

export function GET() {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
