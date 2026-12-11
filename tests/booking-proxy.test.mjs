import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../functions/api/public/slots.js', import.meta.url), 'utf8');
const { onRequest } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const originalFetch = globalThis.fetch;
test('proxy uses fixed read-only destination; strips credentials and never caches', async () => {
  let called;
  globalThis.fetch = async (url, options) => { called = { url, options }; return Response.json({ slots: [] }, { headers: { 'X-Request-Id': 'test', 'Set-Cookie': 'private=value' } }); };
  const response = await onRequest({ request: new Request('https://www.shibasun.jp/api/public/slots?type=vendor&url=https://evil.test', { headers: { Cookie: 'private', Authorization: 'secret' } }) });
  assert.equal(response.status, 200); assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(response.headers.get('set-cookie'), null); assert.equal(response.headers.get('x-request-id'), 'test');
  assert.equal(called.url, 'https://shibagram.onrender.com/api/public/slots?type=visit&includeFull=1');
  assert.deepEqual(called.options.headers, { Accept: 'application/json' });
  globalThis.fetch = originalFetch;
});
test('writes are refused without contacting upstream', async () => {
  globalThis.fetch = async () => { throw Error('must not fetch'); };
  assert.equal((await onRequest({ request: new Request('https://example.test', { method: 'POST' }) })).status, 405);
  globalThis.fetch = originalFetch;
});
test('upstream failures stay failures; no stale slots', async () => {
  for (const failure of ['network', 'invalid', '503']) {
    globalThis.fetch = async () => { if (failure === 'network') throw Error(); return failure === 'invalid' ? new Response('<html>') : Response.json({ error: 'sync' }, { status: 503, headers: { 'X-Booking-Error': 'sync_unavailable' } }); };
    const response = await onRequest({ request: new Request('https://example.test') });
    assert.equal(response.status, failure === '503' ? 503 : 502);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  globalThis.fetch = originalFetch;
});
for (const page of ['index.html','reserve.html']) {
 test(page + ': same-origin then direct, bounded to two attempts', async () => {
  const html = readFileSync(new URL('../' + page, import.meta.url), 'utf8');
  const fn = html.slice(html.indexOf('async function rsvFetchSlots('), html.indexOf('async function rsvLoad()'));
  const urls = [];
  const context = vm.createContext({ SHIBAGRAM_API: 'https://backend.test', AbortController, setTimeout, clearTimeout,
    fetch: async url => { urls.push(url); if (urls.length === 1) throw new TypeError('network'); return Response.json({ slots: [] }); } });
  vm.runInContext(fn, context);
  await assert.rejects(vm.runInContext('rsvFetchSlots(1)', context));
  await vm.runInContext('rsvFetchSlots(2)', context);
  assert.deepEqual(urls, ['/api/public/slots?type=visit&includeFull=1', 'https://backend.test/api/public/slots?type=visit&includeFull=1']);
  assert.match(html, /attempts<=2/); assert.match(html, /rsvFetchSlots\(attempts\)/);
 });
}
