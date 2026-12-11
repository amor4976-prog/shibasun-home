// Read-only, fixed-destination proxy. No credentials, cookies, booking writes or cache.
const UPSTREAM = 'https://shibagram.onrender.com/api/public/slots?type=visit&includeFull=1';
export async function onRequest({ request }) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Booking-Route': 'same-origin-v1' };
  if (request.method !== 'GET') return new Response('{}', { status: 405, headers: { ...headers, Allow: 'GET' } });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const upstream = await fetch(UPSTREAM, {
      headers: { Accept: 'application/json' }, cache: 'no-store', redirect: 'manual', signal: controller.signal,
    });
    if (upstream.status >= 300 && upstream.status < 400) throw new Error('upstream_redirect');
    for (const key of ['X-Booking-Error', 'X-Request-Id', 'Retry-After', 'Server-Timing']) {
      const value = upstream.headers.get(key);
      if (value) headers[key] = value;
    }
    const data = await upstream.json();
    if (upstream.ok && (!data || !Array.isArray(data.slots))) throw new Error('invalid_response');
    return new Response(JSON.stringify(data), { status: upstream.status, headers });
  } catch {
    return new Response(JSON.stringify({ error: '空き状況を取得できませんでした。再度お試しください。' }), {
      status: 502, headers: { ...headers, 'X-Booking-Error': controller.signal.aborted ? 'proxy_timeout' : 'proxy_upstream' },
    });
  } finally { clearTimeout(timer); }
}
