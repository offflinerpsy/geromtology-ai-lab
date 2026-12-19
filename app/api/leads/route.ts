import { env } from 'cloudflare:workers';
import { readContactBody, validContactOrigin } from '@/lib/contact';
import { validateLead } from '@/lib/leads';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'no-store' };

export async function POST(request: Request) {
  if (!validContactOrigin(request)) {
    return Response.json({ error: 'Submit your request from this website.' }, { status: 403, headers });
  }
  const db = env.DB;
  if (!db) {
    return Response.json(
      { error: 'The guide request service is temporarily unavailable. Please try again later.' },
      { status: 503, headers },
    );
  }

  let data;
  try {
    data = validateLead(await readContactBody(request));
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Please check your email address.' },
      { status: 400, headers },
    );
  }

  try {
    const now = Date.now();
    const hour = Math.floor(now / 3600000);
    // Cloudflare supplies cf-connecting-ip. Never accept client-supplied forwarding headers or store raw IPs.
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    const digest = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(`${new URL(request.url).host}:lead:${hour}:${ip}`),
    );
    const key = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    await db.prepare('DELETE FROM contact_rate_limits WHERE expires_at < ?').bind(now).run();
    const quota = await db
      .prepare(
        'INSERT INTO contact_rate_limits (key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = count + 1 WHERE count < 10 RETURNING count',
      )
      .bind(key, (hour + 2) * 3600000)
      .first<{ count: number }>();
    if (!quota) {
      return Response.json(
        { error: 'Too many requests. Please try again in an hour.' },
        { status: 429, headers: { ...headers, 'Retry-After': '3600' } },
      );
    }

    const id = crypto.randomUUID();
    const message = `Silo: ${data.silo}\nSource: ${data.sourcePath}\nMagnet: ${data.magnetId}`;
    await db
      .prepare(
        'INSERT INTO contact_enquiries (id, name, organization, email, message, type, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      )
      .bind(id, 'Lead Magnet Subscriber', data.magnetId, data.email, message, 'lead_magnet', now)
      .run();

    return Response.json(
      {
        reference: id,
        message: 'Thanks — your request is saved. We will send your guide to that email address.',
      },
      { status: 201, headers },
    );
  } catch {
    return Response.json(
      { error: 'Your request could not be saved. Please try again later.' },
      { status: 503, headers },
    );
  }
}
