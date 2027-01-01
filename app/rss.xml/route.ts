import pages from '@/content/discovery.json';
import { publishedGuides } from '@/lib/guide-calendar';
import { canonicalUrl, SITE_ORIGIN } from '@/lib/seo';

export const dynamic = 'force-dynamic';

function xml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function GET() {
  const articles = pages.flatMap(p => p.published ? [{ ...p, date: Date.parse(p.published) }] : []);
  const guides = publishedGuides().map(g => ({
    path: '/articles/' + g.slug, name: g.title, summary: g.topic, date: Date.parse(g.publishAt),
  }));
  const items = [...articles, ...guides].sort((a, b) => b.date - a.date).map(item => {
    const url = xml(canonicalUrl(item.path));
    return `<item><title>${xml(item.name)}</title><link>${url}</link><guid>${url}</guid>
      <pubDate>${new Date(item.date).toUTCString()}</pubDate><description>${xml(item.summary)}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>ProAge Atlas</title><link>${SITE_ORIGIN}/</link>
<description>Healthy aging, lab tests and care planning</description><language>en-US</language>
${items.join('\n')}
</channel></rss>`, { headers: {
    'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'no-cache',
  } });
}
