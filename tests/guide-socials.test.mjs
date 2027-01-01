import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE_SOCIALS, getGuideSocial } from '../config/guide-socials.ts';
import manifest from '../docs/CONTENT_MANIFEST.json' with { type: 'json' };
import calendar from '../content/guides/schedule.json' with { type: 'json' };

test('Reader150 social entries match the exact platform and post of each guide', () => {
  const pages = new Map(manifest.pages.map(page => [page.url, page]));
  const linked = [];
  for (const { slug } of calendar) {
    const posts = pages.get('/articles/' + slug).linked_social_videos;
    const entry = getGuideSocial(slug);
    if (!posts.length) {
      assert.equal(entry, undefined, slug);
      continue;
    }
    linked.push(slug);
    const expected = {};
    for (const { platform, url } of posts) {
      if (platform === 'youtube_shorts') {
        const match = url.match(/^https:\/\/(?:www\.)?youtube\.com\/shorts\/([\w-]{11})$/);
        assert.ok(match, slug);
        expected.youtubeId = match[1];
      } else if (platform === 'instagram_reel') {
        assert.match(url, /^https:\/\/www\.instagram\.com\/(?:gerontology\.app\/)?reel\/[\w-]+\/?$/);
        expected.instagramReelUrl = url;
      } else if (platform === 'facebook_reel') {
        assert.match(url, /^https:\/\/www\.facebook\.com\/reel\/\d+\/?$/);
        expected.facebookReelUrl = url;
      } else {
        assert.fail('Unknown guide post platform: ' + platform);
      }
    }
    assert.equal(Object.keys(expected).length, posts.length, slug);
    for (const key of ['youtubeId', 'instagramReelUrl', 'facebookReelUrl']) {
      assert.equal(entry?.[key], expected[key], slug);
    }
  }
  assert.deepEqual(Object.keys(GUIDE_SOCIALS).sort(), linked.sort());
  assert.equal(getGuideSocial('constructor'), undefined);
});
