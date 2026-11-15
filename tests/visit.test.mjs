import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {recordVisit} from '../api/visit.mjs';

const env = {VERCEL_ENV: 'production', SUPABASE_URL: 'https://test.supabase.co', SUPABASE_SECRET_KEY: 'sb_secret_TEST_ONLY'};
let seq = 0;
function request(data = {page_path: '/', application_ref: 'job-001'}, headers = {}, options = {}) {
  return new Request('https://my-portfolio-xi-virid-42.vercel.app/api/visit', {
    method: 'POST', headers: {origin: 'https://my-portfolio-xi-virid-42.vercel.app', 'content-type': 'application/json',
      'x-vercel-forwarded-for': 'test-' + ++seq, ...headers}, body: JSON.stringify(data), ...options,
  });
}
const noWrite = async () => { throw new Error('Unexpected network call'); };

test('stores only allowed fields and header-derived coarse geo; secret never returned', async () => {
  let row;
  const result = await recordVisit(request({page_path: '/', application_ref: 'job-001',
    site: 'svgforge', city: 'spoofed', raw_ip: 'do not store', cookie: 'do not store', secret: 'do not store'},
    {'x-vercel-ip-city': 'S%C3%A3o%20Paulo', 'x-vercel-ip-country': 'BR', 'x-vercel-ip-country-region': 'SP'}),
    env, async (url, options) => {
      assert.equal(String(url), 'https://test.supabase.co/rest/v1/website_visits');
      assert.equal(options.method, 'POST');
      assert.equal(options.headers.apikey, env.SUPABASE_SECRET_KEY);
      assert.equal(options.headers.Authorization, undefined);
      row = JSON.parse(options.body);
      return new Response(null, {status: 201});
    });
  assert.equal(result.status, 204);
  assert.equal(await result.text(), '');
  assert.equal(row.site, 'portfolio');
  assert.equal(row.city, 'São Paulo');
  assert.equal(row.country, 'BR');
  assert.deepEqual(Object.keys(row).sort(), ['id', 'site', 'page_path', 'application_ref', 'city', 'region', 'country'].sort());
});

test('rejects non-POST, cross-origin and malformed data before any write', async () => {
  assert.equal((await recordVisit(new Request('https://my-portfolio-xi-virid-42.vercel.app/api/visit'), env, noWrite)).status, 405);
  assert.equal((await recordVisit(request({}, {origin: 'https://evil.example'}), env, noWrite)).status, 403);
  for (const body of [null, [], {page_path: '/private'}, {page_path: '/', application_ref: 'email@example.com'}]) {
    assert.equal((await recordVisit(request(body), env, noWrite)).status, 400);
  }
  assert.equal((await recordVisit(request({}, {'content-type': 'text/plain'}), env, noWrite)).status, 415);
  assert.equal((await recordVisit(request({page_path: '/', junk: 'x'.repeat(1100)}), env, noWrite)).status, 413);
});

test('preview, kill switch, privacy signals and known bots do not write', async () => {
  for (const config of [{...env, VERCEL_ENV: 'preview'}, {...env, PORTFOLIO_VISITS: 'off'}]) {
    assert.equal((await recordVisit(request(), config, noWrite)).status, 204);
  }
  for (const header of [{'sec-gpc': '1'}, {dnt: '1'}, {'user-agent': 'Googlebot'}]) {
    assert.equal((await recordVisit(request(undefined, header), env, noWrite)).status, 204);
  }
});

test('missing config and failed inserts return errors without exposing credentials', async () => {
  assert.equal((await recordVisit(request(), {VERCEL_ENV: 'production'}, noWrite)).status, 503);
  const result = await recordVisit(request(), env, async () => new Response('SECRET DATABASE DETAILS', {status: 403}));
  assert.equal(result.status, 502);
  assert.equal(await result.text(), '{"error":"Tracking unavailable"}');
});

test('per-instance quota rejects repeated submissions from the same connection', async () => {
  const send = async () => new Response(null, {status: 201});
  for (let i = 0; i < 20; i++) {
    assert.equal((await recordVisit(request(undefined, {'x-vercel-forwarded-for': 'quota-test'}), env, send)).status, 204);
  }
  assert.equal((await recordVisit(request(undefined, {'x-vercel-forwarded-for': 'quota-test'}), env, noWrite)).status, 429);
});

function client({privacy = false, visible = true, host = 'my-portfolio-xi-virid-42.vercel.app', path = '/', search = '?ref=job-002&email=DO_NOT_SEND'} = {}) {
  const scheduled = new Map(), calls = [], listeners = new Map(); let id = 0;
  const context = {
    location: {hostname: host, pathname: path, search},
    navigator: {globalPrivacyControl: privacy},
    document: {visibilityState: visible ? 'visible' : 'hidden',
      addEventListener: (name, callback) => listeners.set(name, callback),
      removeEventListener: name => listeners.delete(name)},
    URLSearchParams,
    setTimeout: fn => { scheduled.set(++id, fn); return id; },
    clearTimeout: key => scheduled.delete(key),
    fetch: (...args) => { calls.push(args); return Promise.resolve(); },
  };
  vm.runInNewContext(readFileSync(new URL('../visits.js', import.meta.url), 'utf8'), context);
  return {context, calls, scheduled, listeners};
}
test('browser sends one visible page view and only the approved application ref', () => {
  const c = client();
  for (const fn of c.scheduled.values()) fn();
  assert.equal(c.calls.length, 1);
  assert.equal(c.calls[0][0], '/api/visit');
  assert.deepEqual(JSON.parse(c.calls[0][1].body), {page_path: '/', application_ref: 'job-002'});
  for (const fn of c.scheduled.values()) fn();
  assert.equal(c.calls.length, 1);
});
test('browser skips private signals, local hosts and hidden documents', () => {
  for (const config of [{privacy: true}, {host: 'localhost'}, {visible: false}]) {
    const c = client(config);
    assert.equal(c.scheduled.size, 0); assert.equal(c.calls.length, 0);
  }
});


test('UX HTML link produces a valid portfolio event; unrelated URL data never reaches the database', async () => {
  const c = client({path: '/ux-portfolio.html', search: '?ref=job-003&email=DO_NOT_SEND'});
  for (const fn of c.scheduled.values()) fn();
  assert.equal(c.calls.length, 1);
  let row;
  const result = await recordVisit(request(JSON.parse(c.calls[0][1].body)), env, async (_, options) => {
    row = JSON.parse(options.body);
    return new Response(null, {status: 201});
  });
  assert.equal(result.status, 204);
  assert.equal(row.site, 'portfolio');
  assert.equal(row.page_path, '/ux-portfolio');
  assert.equal(row.application_ref, 'job-003');
  assert.equal(row.city, null);
  assert.equal(JSON.stringify(row).includes('DO_NOT_SEND'), false);
});

test('leaving a tab before the delay cancels collection until visible again', () => {
  const c = client();
  assert.equal(c.scheduled.size, 1);
  c.context.document.visibilityState = 'hidden';
  c.listeners.get('visibilitychange')();
  assert.equal(c.scheduled.size, 0);
  assert.equal(c.calls.length, 0);
  c.context.document.visibilityState = 'visible';
  c.listeners.get('visibilitychange')();
  for (const fn of c.scheduled.values()) fn();
  assert.equal(c.calls.length, 1);
  assert.equal(c.listeners.has('visibilitychange'), false);
});
