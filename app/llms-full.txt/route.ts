import { env } from 'cloudflare:workers';
import pages from '@/content/discovery.json';
import { calculators } from '@/lib/calculators';
import { publishedGuides } from '@/lib/guide-calendar';
import { canonicalUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type Digest = { path: string; name: string; summary: string; sources?: string[] };
type Edition = { edition: string; heading: string; answer: string; refs: string };

function section({ path, name, summary, sources }: Digest) {
  return ['### ' + name, canonicalUrl(path), summary,
    ...(sources ?? []).map(url => '- <' + url + '>')].join('\n\n');
}

export async function GET() {
  const guides = publishedGuides();
  const copy = new Map<string, Edition>();
  // Stay below D1's parameter limit, selecting only the published excerpts.
  for (let i = 0; i < guides.length; i += 50) {
    const ids = guides.slice(i, i + 50).map(g => g.edition);
    const rows = await env.DB.prepare(`SELECT edition, json_extract(article, '$.h1') heading,
      json_extract(article, '$.ans') answer, json_extract(article, '$.refs') refs
      FROM guide_editions WHERE edition IN (${ids.map(() => '?').join(',')})`)
      .bind(...ids).all<Edition>();
    for (const row of rows.results) copy.set(row.edition, row);
  }
  const entries = guides.map(g => {
    const row = copy.get(g.edition);
    const refs: string[][] = JSON.parse(row?.refs ?? '[]');
    return section({
      path: '/articles/' + g.slug, name: row?.heading || g.title,
      summary: row?.answer || g.topic, sources: refs.map(ref => ref[2]).filter(Boolean),
    });
  });
  const body = [
    '# ProAge Atlas', 'Educational information only. Discuss medical decisions with a clinician.',
    '## Tools and comparisons',
    ...Object.values(calculators).map(c => section({ ...c, summary: [c.summary, c.method, c.limit, c.columns.join(' | '), ...c.rows.map(row => row.join(' | '))].join('\n\n'),
      sources: c.sources.map(([url]) => url) })),
    ...pages.filter(p => !p.published).map(section),
    '## Evidence reviews', ...pages.filter(p => p.published).map(section),
    '## Practical guides', ...entries,
  ].join('\n\n');
  return new Response(body + '\n', { headers: {
    'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'no-cache',
  } });
}
