import handler from 'vinext/server/fetch-handler';
import { videoRange, videoSizes, videoSlice } from '@/lib/video-range';

// A public asset takes precedence over an app route in vinext. Handle only
// the three MP4s before that lookup. All other requests use the stock handler.
export default {
  fetch(request: Request, env: CloudflareBindings, ctx: ExecutionContext) {
    const size = videoSizes.get(new URL(request.url).pathname);
    if (size && (request.method === 'GET' || request.method === 'HEAD')) {
      return videoResponse(request, env.ASSETS, size);
    }
    return handler.fetch(request, env, ctx);
  },
};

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
