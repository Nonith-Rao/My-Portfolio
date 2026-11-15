// Vercel server function. Never copy environment values into browser code.
import { createHash, randomBytes, randomUUID } from 'node:crypto';

const HOSTS = new Set(['my-portfolio-xi-virid-42.vercel.app']);
const PAGES = new Set(['/', '/ux-portfolio', '/privacy']);
const MAX_BODY = 1024;
const salt = randomBytes(32);
const counts = new Map();
let globalWindow = 0, globalCount = 0;

function reply(status, message) {
  return new Response(message ? JSON.stringify({error: message}) : null, {
    status,
    headers: {'Cache-Control': 'no-store', 'Content-Type': 'application/json',
      'X-Content-Type-Options': 'nosniff'},
  });
}

// Best-effort per-process protection, NOT a distributed quota. No IP is stored
// in Supabase or logs. Salted IP hashes expire each minute and stay only in RAM.
function limited(request) {
  const minute = Math.floor(Date.now() / 60000);
  if (minute !== globalWindow) { counts.clear(); globalCount = 0; globalWindow = minute; }
  if (++globalCount > 300) return true;
  const ip = request.headers.get('x-vercel-forwarded-for') || 'unknown';
  const id = createHash('sha256').update(salt).update(ip).digest('hex');
  const count = (counts.get(id) || 0) + 1;
  counts.set(id, count);
  return count > 20;
}

async function readJSON(request) {
  if (Number(request.headers.get('content-length')) > MAX_BODY) throw new Error('size');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('body');
  const chunks = []; let size = 0;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BODY) { await reader.cancel(); throw new Error('size'); }
      chunks.push(Buffer.from(value));
    }
  } finally { reader.releaseLock(); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function geo(request, name, limit) {
  const raw = request.headers.get(name);
  if (!raw) return null;
  try {
    const value = decodeURIComponent(raw).trim();
    return value && value.length <= limit && !/[\x00-\x1f\x7f]/.test(value) ? value : null;
  } catch { return null; }
}

export async function recordVisit(request, env = process.env, send = fetch) {
  if (request.method !== 'POST') return reply(405, 'Use POST');
  if (env.VERCEL_ENV !== 'production' || env.PORTFOLIO_VISITS === 'off') return reply(204);
  const url = new URL(request.url);
  if (!HOSTS.has(url.hostname) || request.headers.get('origin') !== url.origin ||
      request.headers.get('sec-fetch-site') === 'cross-site') return reply(403, 'Origin not allowed');
  if (request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1') return reply(204);
  if (/bot\b|crawler|spider|headless|preview|scanner/i.test(request.headers.get('user-agent') || '')) return reply(204);
  if (limited(request)) return reply(429, 'Please try later');
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return reply(415, 'Expected JSON');

  let input;
  try { input = await readJSON(request); }
  catch (error) { return reply(error.message === 'size' ? 413 : 400, 'Invalid request'); }
  if (!input || typeof input !== 'object' || Array.isArray(input) || !PAGES.has(input.page_path)) return reply(400, 'Invalid page');
  if (input.application_ref != null &&
      (typeof input.application_ref !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(input.application_ref))) return reply(400, 'Invalid reference');

  // New Supabase secret keys go in apikey, not an Authorization JWT header.
  let database;
  try { database = new URL(env.SUPABASE_URL); } catch { return reply(503, 'Tracking unavailable'); }
  const key = env.SUPABASE_SECRET_KEY || '';
  if (database.protocol !== 'https:' || !database.hostname.endsWith('.supabase.co') ||
      database.username || database.password || !key.startsWith('sb_secret_')) return reply(503, 'Tracking unavailable');

  const row = {
    id: randomUUID(),
    site: 'portfolio',
    page_path: input.page_path,
    application_ref: input.application_ref ?? null,
    city: geo(request, 'x-vercel-ip-city', 150),
    region: geo(request, 'x-vercel-ip-country-region', 50),
    country: geo(request, 'x-vercel-ip-country', 2),
  };
  try {
    const result = await send(new URL('/rest/v1/website_visits', database), {
      method: 'POST',
      headers: {apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal'},
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    });
    if (!result.ok) {
      // Never log credentials, request headers, IP addresses or response bodies.
      console.error('Visit insert failed, HTTP', result.status);
      return reply(502, 'Tracking unavailable');
    }
    return reply(204);
  } catch {
    console.error('Visit insert could not be confirmed');
    return reply(502, 'Tracking unavailable');
  }
}

export default {fetch(request) { return recordVisit(request); }};
