const publicHTML = 'public, s-maxage=300, stale-while-revalidate=3600';

export function withCachePolicy(request: Request, response: Response): Response {
  const url = new URL(request.url);
  const sensitive = /^\/(api|manage|auth)(?:\/|$)/i.test(url.pathname) ||
    url.pathname.includes('%') || url.pathname.startsWith('//') ||
    request.headers.has('Authorization') || request.headers.has('Cookie') ||
    response.headers.has('Set-Cookie');
  const html = /^text\/html(?:\s*;|$)/i.test(response.headers.get('Content-Type') ?? '');
  if (!sensitive && !html) return response;

  const cacheable = !sensitive && response.status === 200 &&
    (request.method === 'GET' || request.method === 'HEAD');
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', cacheable ? publicHTML : 'no-store');
  if (!cacheable) {
    headers.delete('CDN-Cache-Control');
    headers.delete('Cloudflare-CDN-Cache-Control');
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
