import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBrotliCompress, createGzip, constants as zlibConstants } from 'node:zlib';
import { proxySanity } from './lib/sanity.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.join(ROOT, 'site');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.wasm': 'application/wasm',
  '.riv': 'application/octet-stream',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.webmanifest', '.svg', '.xml', '.txt']);

function cacheControl(pathname) {
  if (pathname.startsWith('/_nuxt/')) return 'public, max-age=31536000, immutable';
  if (pathname === '/' || pathname.endsWith('.html') || pathname.endsWith('_payload.json')) return 'no-cache';
  if (pathname === '/custom.js' || pathname === '/custom.css') return 'no-cache';
  return 'public, max-age=3600';
}

function resolveFile(pathname) {
  const relative = pathname.replace(/^\/+/, '');
  const target = path.resolve(SITE_DIR, relative || 'index.html');
  if (target !== SITE_DIR && !target.startsWith(SITE_DIR + path.sep)) return null;
  return target;
}

function parseRange(header, size) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  if (rawStart === '' && rawEnd === '') return null;
  let start;
  let end;
  if (rawStart === '') {
    const suffix = Number(rawEnd);
    if (!Number.isFinite(suffix) || suffix <= 0) return null;
    start = Math.max(size - suffix, 0);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === '' ? size - 1 : Math.min(Number(rawEnd), size - 1);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return { invalid: true };
  return { start, end };
}

function pickEncoding(header) {
  const value = String(header || '').toLowerCase();
  if (value.includes('br')) return 'br';
  if (value.includes('gzip')) return 'gzip';
  return null;
}

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

function sendText(res, status, text, extra) {
  send(res, status, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', ...extra }, text);
}

function pipeFile(stream, res) {
  stream.on('error', () => {
    if (!res.headersSent) send(res, 500, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Internal Server Error');
    else res.destroy();
  });
  res.on('close', () => stream.destroy());
  stream.pipe(res);
}

function sanityTarget(url, pathname) {
  const pathParam = url.searchParams.get('path');
  if (pathParam) {
    const params = new URLSearchParams(url.searchParams);
    params.delete('path');
    return { path: pathParam, search: params.toString() };
  }
  if (pathname.startsWith('/api/sanity/')) {
    return { path: pathname.slice('/api/sanity'.length), search: url.search };
  }
  return null;
}

const server = createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendText(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
      return;
    }

    const url = new URL(req.url || '/', 'http://localhost');
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      sendText(res, 400, 'Bad Request');
      return;
    }
    if (pathname.includes('\0')) {
      sendText(res, 400, 'Bad Request');
      return;
    }

    if (pathname === '/api/sanity' || pathname.startsWith('/api/sanity/')) {
      const target = sanityTarget(url, pathname);
      if (!target) {
        send(res, 400, {
          ...SECURITY_HEADERS,
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        }, '{"result":null,"error":"Invalid Sanity path"}');
        return;
      }
      await proxySanity({ ...target, method: req.method }, res);
      return;
    }

    let target = resolveFile(pathname);
    if (!target) {
      sendText(res, 403, 'Forbidden');
      return;
    }

    let info = await stat(target).catch(() => null);
    if (info && info.isDirectory()) {
      target = path.join(target, 'index.html');
      info = await stat(target).catch(() => null);
    }

    if (!info || !info.isFile()) {
      // Only the home page is mirrored. Other paths stay local and return 404.
      sendText(res, 404, 'Not Found');
      return;
    }

    const ext = path.extname(target).toLowerCase();
    const etag = `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
    const headers = {
      ...SECURITY_HEADERS,
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Cache-Control': cacheControl(pathname),
      'ETag': etag,
    };

    const ifNoneMatch = String(req.headers['if-none-match'] || '');
    if (ifNoneMatch && ifNoneMatch.split(',').some((value) => value.trim() === etag)) {
      send(res, 304, { ...SECURITY_HEADERS, 'Cache-Control': headers['Cache-Control'], 'ETag': etag });
      return;
    }

    const range = req.headers.range ? parseRange(String(req.headers.range), info.size) : null;
    if (range && range.invalid) {
      send(res, 416, { ...headers, 'Content-Range': `bytes */${info.size}` });
      return;
    }

    if (range) {
      const length = range.end - range.start + 1;
      res.writeHead(206, {
        ...headers,
        'Content-Range': `bytes ${range.start}-${range.end}/${info.size}`,
        'Content-Length': length,
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      pipeFile(createReadStream(target, { start: range.start, end: range.end }), res);
      return;
    }

    const encoding = req.method === 'GET' && info.size >= 1024 && COMPRESSIBLE.has(ext)
      ? pickEncoding(req.headers['accept-encoding'])
      : null;

    if (encoding) {
      res.writeHead(200, { ...headers, 'Content-Encoding': encoding, 'Vary': 'Accept-Encoding' });
      const file = createReadStream(target);
      const compressor = encoding === 'br'
        ? createBrotliCompress({ params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 4 } })
        : createGzip({ level: 6 });
      file.on('error', () => res.destroy());
      compressor.on('error', () => res.destroy());
      res.on('close', () => file.destroy());
      file.pipe(compressor).pipe(res);
      return;
    }

    res.writeHead(200, { ...headers, 'Content-Length': info.size });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    pipeFile(createReadStream(target), res);
  } catch (error) {
    console.error('Request failed:', error);
    if (!res.headersSent) sendText(res, 500, 'Internal Server Error');
    else res.destroy();
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Ethiack mirror running at http://${HOST}:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
