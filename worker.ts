import { withCachePolicy } from '@/lib/html-cache';
import { Buffer } from 'node:buffer';
import { findImage } from '@/lib/guide-calendar';
import handler from 'vinext/server/fetch-handler';
import { videoRange, videoSizes, videoSlice } from '@/lib/video-range';

// Scheduled illustrations are served by the Worker, never from public assets.
// The existing three MP4s still go through the range handler.
const worker = {
  async fetch(request: Request, env: CloudflareBindings, ctx: ExecutionContext) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/images/guides/')) {
      const guide = findImage(pathname);
      if (!guide || !['GET', 'HEAD'].includes(request.method)) {
        return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
      }
      return guideImage(env.DB, guide.edition, request.method === 'HEAD');
    }
    const size = videoSizes.get(pathname);
    if (size && (request.method === 'GET' || request.method === 'HEAD')) {
      return videoResponse(request, env.ASSETS, size);
    }
    return withCachePolicy(request, await handler.fetch(request, env, ctx));
  },
};

export default worker;

async function videoResponse(request: Request, assets: Fetcher, size: number) {
  const asset = await assets.fetch(new Request(request.url, { method: request.method }));
  if (asset.status !== 200) return asset;
  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Length', String(size));
  const validator = request.headers.get('If-Range');
  const range = videoRange(request.headers.get('Range'), size);
  if (!asset.body || request.method === 'HEAD' || !range ||
      (validator && validator !== headers.get('ETag') && validator !== headers.get('Last-Modified'))) {
    return new Response(asset.body, { headers });
  }
  if (range === 'unsatisfiable') {
    await asset.body.cancel();
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  const { start, end } = range;
  const length = end - start + 1;
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(length));
  // Most players initially request bytes=0-. Avoid copying those chunks.
  if (length === size) {
    return new Response(asset.body, { status: 206, headers });
  }
  const { readable, writable } = new FixedLengthStream(length);
  // A seek cancels the previous response. pipeTo forwards stream errors.
  void asset.body.pipeThrough(videoSlice(start, end)).pipeTo(writable).catch(() => {});
  return new Response(readable, { status: 206, headers });
}

async function guideImage(db: D1Database, edition: string, head: boolean) {
  const jpeg = await db.prepare('SELECT jpeg FROM guide_editions WHERE edition = ?')
    .bind(edition).first<string>('jpeg');
  if (!jpeg) return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  const bytes = Buffer.from(jpeg, 'base64');
  return new Response(head ? null : bytes, {
    headers: {
      'Content-Type': 'image/jpeg',
      'Content-Length': String(bytes.byteLength),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
