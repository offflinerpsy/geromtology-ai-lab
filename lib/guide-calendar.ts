import calendar from '../content/guides/schedule.json' with { type: 'json' };

export const hubs = {
  longevity: { path: '/healthy-aging', name: 'Healthy Aging', heading: 'Everyday health guides' },
  tests: { path: '/tests', name: 'Lab Tests', heading: 'Tests and screening' },
  'care-planning': { path: '/care-planning', name: 'Care Planning', heading: 'Help at home' },
};

export type Silo = keyof typeof hubs;
export type Guide = (typeof calendar)[number] & { silo: Silo };

// Absolute dates from the US editorial calendar. Evaluate on each request, never
// when the module loads. An idle Worker has nothing to catch up or send twice.
const schedule = (calendar as Guide[]).map(guide => ({
  ...guide, starts: Date.parse(guide.publishAt),
}));

export function publishedGuides(now = Date.now()): Guide[] {
  return schedule.filter(guide => guide.starts <= now);
}

export function findGuide(slug: string, now = Date.now()): Guide | undefined {
  return schedule.find(guide => guide.slug === slug && guide.starts <= now);
}

export function findImage(path: string, now = Date.now()) {
  return schedule.find(guide => guide.image === path && guide.starts <= now);
}

export function relatedGuides(guide: Guide, now = Date.now()) {
  const live = publishedGuides(now);
  const candidates = [
    ...guide.related,
    ...live.filter(item => item.topic === guide.topic).map(item => item.id),
  ];
  const available = new Map(live.map(item => [item.id, item]));
  return [...new Set(candidates)]
    .map(id => available.get(id))
    .filter((item): item is Guide => !!item && item.id !== guide.id)
    .slice(0, 2);
}

export function guidePaths(now = Date.now()) {
  const guides = publishedGuides(now);
  const hubDates = new Map<string, string>();
  const paths = guides.map(guide => {
    const date = guide.publishAt.slice(0, 10);
    hubDates.set(hubs[guide.silo].path, date);
    return { path: '/articles/' + guide.slug, date };
  });
  return { paths, hubDates };
}
