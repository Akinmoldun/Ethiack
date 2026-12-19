// Shared Sanity tag-list proxy.
// Used by server.mjs (normal Node hosting) and api/sanity.js (Vercel).
// The browser calls /api/sanity?path=<sanity path>&<query>, so the
// request never crosses origins in the browser.

export const SANITY_ORIGIN = 'https://ah5kp358.apicdn.sanity.io';
export const SANITY_CACHE_MS = 5 * 60 * 1000;

// Only allow read queries on this project's Sanity API version.
const SANITY_PATH = /^\/v\d{4}-\d{2}-\d{2}\/data\/[a-z]+\/[A-Za-z0-9_.-]+$/;

const cache = new Map();
const MAX_CACHE_ENTRIES = 200;
const MAX_CACHE_BYTES = 1024 * 1024;

export function sanityUpstream(sanityPath, search) {
  const cleanPath = String(sanityPath || '');
  if (!SANITY_PATH.test(cleanPath)) return null;
  let query = String(search || '');
  if (query.charAt(0) === '?') query = query.slice(1);
  return SANITY_ORIGIN + cleanPath + (query ? '?' + query : '');
}

function sendJson(res, status, cacheControl, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

export async function proxySanity(options, res) {
  const {
    path: sanityPath,
    search = '',
    method = 'GET',
    cacheControl = 'public, max-age=300, stale-while-revalidate=600',
  } = options || {};

  const upstream = sanityUpstream(sanityPath, search);
  if (!upstream) {
    sendJson(res, 400, 'no-store', '{"result":null,"error":"Invalid Sanity path"}');
    return;
  }

  let status = 502;
  let body = '{"result":null,"error":"Sanity request failed"}';
  let contentType = 'application/json; charset=utf-8';

  const hit = cache.get(upstream);
  if (hit && Date.now() - hit.at < SANITY_CACHE_MS) {
    status = 200;
    body = hit.body;
  } else {
    try {
      const upstreamRes = await fetch(upstream, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      });
      status = upstreamRes.status;
      contentType = upstreamRes.headers.get('content-type') || contentType;
      body = await upstreamRes.text();
      if (upstreamRes.ok && body.length <= MAX_CACHE_BYTES) {
        if (cache.size >= MAX_CACHE_ENTRIES) cache.delete(cache.keys().next().value);
        cache.set(upstream, { at: Date.now(), body });
      }
    } catch (error) {
      console.error('Sanity proxy failed:', error && error.message ? error.message : error);
    }
  }

  res.writeHead(status, {
    'Content-Type': contentType,
    'Cache-Control': status >= 400 ? 'no-store' : cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(method === 'HEAD' ? undefined : body);
}
