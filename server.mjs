// Statický server webu NiceOneFlow (bez závislostí).
// Při startu načte složku site/ do paměti, textové soubory předem zkomprimuje gzipem.
// www.niceoneflow.com přesměruje na niceoneflow.com, neznámé adresy bez přípony na úvodní stránku.
import { createServer } from 'node:http';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, relative, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';

const ROOT = new URL('./site/', import.meta.url).pathname;
const PORT = Number(process.env.PORT) || 8080;
const HOST_CANON = 'niceoneflow.com';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};
const TEXT = new Set(['.html', '.js', '.css', '.svg', '.txt', '.xml', '.json']);

const files = new Map();
(function load(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { load(p); continue; }
    const ext = extname(name).toLowerCase();
    const body = readFileSync(p);
    const url = '/' + relative(ROOT, p).split(sep).join('/');
    files.set(url, {
      body,
      gz: TEXT.has(ext) ? gzipSync(body, { level: 9 }) : null,
      type: TYPES[ext] || 'application/octet-stream',
      etag: '"' + createHash('sha1').update(body).digest('base64url').slice(0, 20) + '"',
      // HTML a skripty se mohou měnit pod stejným jménem: prohlížeč se vždy zeptá (ETag);
      // snímky v img/ rok (při změně obrázku změnit i jméno souboru), ostatní (ikony) den
      cache: ext === '.html' || ext === '.js' || ext === '.css' ? 'no-cache'
        : /^\/(img|fonts)\//.test(url) ? 'public, max-age=31536000, immutable' : 'public, max-age=86400'
    });
  }
})(ROOT);
files.set('/', files.get('/index.html'));
// prohlížeče se samy ptají na /favicon.ico: PNG pod tímhle jménem berou všechny
files.set('/favicon.ico', files.get('/favicon-32.png'));

const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN'
};

createServer((req, res) => {
  const host = (req.headers.host || '').toLowerCase().split(':')[0];
  if (host === 'www.' + HOST_CANON) {
    res.writeHead(301, { Location: 'https://' + HOST_CANON + req.url });
    return res.end();
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { path = '/'; }
  const f = files.get(path);
  if (!f) {
    // staré adresy webu (např. /logo-lab) a cokoli bez přípony → úvodní stránka
    if (!extname(path)) { res.writeHead(301, { Location: '/' }); return res.end(); }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY });
    return res.end('404 – nenalezeno');
  }
  const head = { 'Content-Type': f.type, 'Cache-Control': f.cache, ETag: f.etag, Vary: 'Accept-Encoding', ...SECURITY };
  if (req.headers['if-none-match'] === f.etag) { res.writeHead(304, head); return res.end(); }
  const gz = f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  const body = gz ? f.gz : f.body;
  if (gz) head['Content-Encoding'] = 'gzip';
  head['Content-Length'] = body.length;
  res.writeHead(200, head);
  res.end(req.method === 'HEAD' ? undefined : body);
}).listen(PORT, () => console.log(`NiceOneFlow web běží na portu ${PORT} (${files.size - 1} souborů)`));
