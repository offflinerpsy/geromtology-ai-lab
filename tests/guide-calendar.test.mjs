import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import {
  publishedGuides, findGuide, findImage, relatedGuides, guidePaths, hubs,
} from '../lib/guide-calendar.ts';

const raw = path => readFileSync(new URL('../' + path, import.meta.url));
const data = path => JSON.parse(raw(path));
const items = data('content/guides/schedule.json');
const manifest = data('docs/CONTENT_MANIFEST.json');
const trial = 'D04S09';
const trialPath = '/articles/lipoprotein-a-test';
const evergreen = new Set(manifest.pages.filter(p => p.status === 'published' && p.url !== trialPath).map(p => p.url));
const start = Date.parse('2026-12-31T15:00:00Z');
const day = 86400000;

test('Each daily release is atomic, repeatable and finite, including New Year', () => {
  assert.equal(items.length, 150);
  assert.equal(publishedGuides(start - 1).length, 0);
  for (let i = 0; i < 15; i++) {
    const at = start + day * i;
    const live = publishedGuides(at);
    const broughtForward = i === 1 || i === 2;
    assert.equal(live.length, (i + 1) * 10 + Number(broughtForward));
    assert.equal(live.some(g => g.id === trial), i >= 1);
    assert.deepEqual(live, publishedGuides(at + day - 1));
    assert.deepEqual(guidePaths(at).paths, live.map(g => ({
      path: '/articles/' + g.slug, date: g.publishAt.slice(0,10),
    })));
    const ids = new Set(live.map(g => g.id));
    for (const g of live) {
      assert.ok(guidePaths(at).hubDates.has(hubs[g.silo].path));
      const related = relatedGuides(g, at);
      assert.ok(related.length > 0 || g.id === 'D01S01');
      assert.ok(related.every(other => other.id !== g.id && ids.has(other.id)));
    }
  }
  assert.deepEqual(publishedGuides(start + 500 * day), publishedGuides(start + 14 * day));
  assert.equal(findGuide('invalid-guide', start + 500 * day), undefined);
});

test('Scheduled pages, media, manifest and destinations agree for every slot', () => {
  const scheduled = manifest.pages.filter(p => p.status === 'scheduled');
  assert.equal(scheduled.length, items.length - 1);
  const early = manifest.pages.find(p => p.url === trialPath);
  assert.equal(early?.status, 'published');
  assert.equal(items.find(g => g.id === trial)?.slug, 'lipoprotein-a-test');
  assert.equal(manifest.total_pages, manifest.pages.length);
  assert.equal(new Set(items.map(g => g.edition)).size, items.length);
  const urls = new Set();
  for (const [i,g] of items.entries()) {
    const at = start + (g.id === trial ? 1 : Math.floor(i / 10)) * day;
    assert.equal(Date.parse(g.publishAt), at);
    assert.match(g.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    const url = '/articles/' + g.slug;
    assert.ok(!urls.has(url) && !evergreen.has(url));
    urls.add(url);
    const row = g.id === trial ? early : scheduled.find(p => p.url === url);
    assert.equal(row.publish_at, g.publishAt);
    assert.equal(row.silo, g.silo);
    assert.equal(findGuide(g.slug, at - 1), undefined);
    assert.equal(findGuide(g.slug, at).id, g.id);
    assert.ok(!findImage(g.image, at - 1) && findImage(g.image, at));
    assert.equal(findImage(g.image, at).edition, g.edition);
    assert.match(g.edition, /^r150-D[0-9]{2}S[0-9]{2}-[a-f0-9]{20}$/);
    assert.ok(g.image.startsWith('/images/guides/' + g.slug + '-'));
    assert.match(g.image, /-[a-f0-9]{12}\.jpg$/);
    assert.ok(!existsSync(new URL('../public'+g.image,import.meta.url)));
    assert.ok(g.related.every(id => id !== g.id && items.some(x => x.id === id)));
    assert.ok(evergreen.has(row.funnel_goal));
  }
});

test('Only the publication index is bundled, with distinct titles', () => {
  assert.equal(new Set(items.map(g => g.title)).size, items.length);
  assert.equal(existsSync(new URL('../content/guides/articles.json',import.meta.url)), false);
  for (const item of items) {
    for (const key of ['body','ans','faq','refs','jpeg']) assert.ok(!(key in item));
  }
});
