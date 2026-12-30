import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync, readFileSync } from 'node:fs';
import { videoRange, videoSizes, videoSlice } from '../lib/video-range.ts';

test('video byte ranges include the final byte, suffixes and open ends', () => {
  assert.deepEqual(videoRange('bytes=0-1', 10), { start: 0, end: 1 });
  assert.deepEqual(videoRange('bytes=3-', 10), { start: 3, end: 9 });
  assert.deepEqual(videoRange('bytes=-3', 10), { start: 7, end: 9 });
  assert.deepEqual(videoRange('bytes=5-10', 10), { start: 5, end: 9 });
  assert.equal(videoRange('bytes=10-', 10), 'unsatisfiable');
  assert.equal(videoRange('bytes=-0', 10), 'unsatisfiable');
  for (const header of [null, 'bytes=-', 'bytes=4-2', 'bytes=0-2,5-7', 'items=1-2']) {
    assert.equal(videoRange(header, 10), null);
  }
});

test('video slice spans chunk boundaries without leaking extra bytes', async () => {
  for (const [start, end] of [[0, 0], [2, 6], [3, 5], [6, 8], [0, 8]]) {
    const body = new ReadableStream({
      start(controller) {
        for (let i = 0; i < 9; i += 3) controller.enqueue(Uint8Array.of(i, i + 1, i + 2));
        controller.close();
      },
    });
    const data = await new Response(body.pipeThrough(videoSlice(start, end))).arrayBuffer();
    assert.deepEqual([...new Uint8Array(data)], Array.from({ length: end - start + 1 }, (_, i) => i + start));
  }
});

test('range lengths and Worker routes match the published MP4 files', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  assert.deepEqual(config.assets.run_worker_first, [...videoSizes.keys()]);
  for (const [path, size] of videoSizes) {
    assert.equal(statSync(new URL('../public' + path, import.meta.url)).size, size);
  }
});
