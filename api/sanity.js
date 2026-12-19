// Vercel Serverless Function for the Sanity tag-list proxy.
// Serves GET /api/sanity?path=/v2025-07-15/data/query/production&query=...
import { proxySanity } from '../lib/sanity.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const url = new URL(req.url || '/api/sanity', 'http://localhost');
  let sanityPath = url.searchParams.get('path') || '';
  url.searchParams.delete('path');
  if (!sanityPath && url.pathname.startsWith('/api/sanity/')) {
    sanityPath = url.pathname.slice('/api/sanity'.length);
  }

  await proxySanity(
    { path: sanityPath, search: url.searchParams.toString(), method: req.method },
    res
  );
}
