import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(ROOT, 'site');

const required = [
  'index.html',
  'custom.js',
  'custom.css',
  '_payload.json',
  '_nuxt',
  'fonts',
  'images',
  'files',
  'ethiack',
  'assets/rive/rive.wasm',
  'favicon.svg',
];

const missing = required.filter((entry) => !existsSync(path.join(site, entry)));
if (missing.length > 0) {
  console.error('Mirror is incomplete. Missing: ' + missing.join(', '));
  process.exit(1);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

// Link policy: only the "Made by" credit may leave the site.
const html = readFileSync(path.join(site, 'index.html'), 'utf8');
const anchorRe = /<a\b[^>]*?\bhref="([^"]*)"[^>]*>/gi;
let madeByCount = 0;
const badLinks = [];
for (const match of html.matchAll(anchorRe)) {
  const tag = match[0];
  const href = match[1];
  if (/\bdata-made-by="1"/.test(tag) || /^\s*Made by\b/i.test(tag)) {
    madeByCount += 1;
    if (href !== 'https://github.com/Akinmoldun/') badLinks.push(`${tag} -> ${href}`);
    continue;
  }
  if (!href.startsWith('#')) badLinks.push(href);
}
if (madeByCount !== 1) fail(`Expected 1 "Made by" link in site/index.html, found ${madeByCount}.`);
if (badLinks.length > 0) fail('Links that leave the site: ' + badLinks.join(', '));
if (!html.includes('href="/custom.css"') || !html.includes('src="/custom.js"')) {
  fail('site/index.html must load /custom.css and /custom.js.');
}

function walk(dir) {
  let count = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const inner = walk(full);
      count += inner.count;
      bytes += inner.bytes;
    } else {
      count += 1;
      bytes += statSync(full).size;
    }
  }
  return { count, bytes };
}

const { count, bytes } = walk(site);
console.log(`Mirror OK: ${count} files, ${(bytes / (1024 * 1024)).toFixed(1)} MB in site/`);
