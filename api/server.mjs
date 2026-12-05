#!/usr/bin/env node
// A small Node server: the API under /api/v1, and the website (or any folder) as static files next to it.
//
//   node api/server.mjs [--port 8787] [--host 127.0.0.1] [--site <dir>] [--no-site] [--base /api/v1]
//
// The same handler (src/api/handler.mjs) runs on Workers, Deno, Bun and Vercel: see docs/API.md.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHandler } from '../src/api/handler.mjs';
import { LIMITS } from '../src/api/core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.zip': 'application/zip', '.map': 'application/json',
};

/** Resolve a URL path inside dir. Dotfiles, node_modules and anything outside dir are refused. */
function resolveStatic(dir, urlPath) {
  let p;
  try { p = decodeURIComponent(urlPath.split('?')[0]); } catch { return null; }
  if (p.includes('\0')) return null;
  const parts = p.split('/').filter(Boolean);
  if (parts.some((s) => s === '..' || s.startsWith('.') || s === 'node_modules')) return null;
  let file = path.join(dir, ...parts);
  if (!file.startsWith(dir)) return null;
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); } catch { return null; }
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => { size += c.length; if (size <= LIMITS.bodyBytes + 1) chunks.push(c); else req.pause(); if (size > LIMITS.bodyBytes + 1) resolve(Buffer.concat(chunks)); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/** Build (but do not start) the server. Pass site: a directory to serve next to the API, or null for the API only. */
export function createServer({ site = null, base = '/api/v1' } = {}) {
  const handle = createHandler({ base });
  const prefix = `/${String(base).replace(/^\/+|\/+$/g, '')}`;
  const serveFile = (req, res, file, api) => {
    res.writeHead(200, {
      'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff',
      ...(api ? { 'access-control-allow-origin': '*' } : {}),
    });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(file).pipe(res);
  };
  return http.createServer(async (req, res) => {
    try {
      const pathname = (req.url || '/').split('?')[0];
      const isApi = pathname === prefix || pathname.startsWith(`${prefix}/`), readOnly = req.method === 'GET' || req.method === 'HEAD';
      // Files win over routes when the path names a file (api/v1/layouts.json, api/v1/prompts/hero-centered.md): the API's own paths never have an extension.
      if (site && readOnly && (!isApi || path.extname(pathname))) {
        const file = resolveStatic(site, pathname);
        if (file) return serveFile(req, res, file, isApi);
      }
      if (isApi) {
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) { if (Array.isArray(v)) v.forEach((x) => headers.append(k, x)); else if (v !== undefined) headers.set(k, v); }
        const request = new Request(`http://${req.headers.host || 'localhost'}${req.url}`, { method: req.method, headers, body: readOnly ? undefined : await readBody(req) });
        const response = await handle(request);
        res.writeHead(response.status, Object.fromEntries(response.headers));
        res.end(Buffer.from(await response.arrayBuffer()));
        return undefined;
      }
      res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' });
      res.end(`${JSON.stringify({ error: { code: 'not_found', message: `Nothing here. The API lives under ${prefix}.` } })}\n`);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
      res.end(`${JSON.stringify({ error: { code: 'internal_error', message: 'Something went wrong on the server.' } })}\n`);
    }
    return undefined;
  });
}

function main(argv) {
  const get = (name, dflt) => { const i = argv.indexOf(`--${name}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : dflt; };
  if (argv.includes('--help') || argv.includes('-h')) {
    console.log('Usage: node api/server.mjs [--port 8787] [--host 127.0.0.1] [--site <dir>] [--no-site] [--base /api/v1]');
    return;
  }
  const port = Number(get('port', process.env.PORT || 8787)), host = get('host', process.env.HOST || '127.0.0.1'), base = get('base', '/api/v1');
  const siteDir = argv.includes('--no-site') ? null : path.resolve(get('site', root));
  const server = createServer({ site: siteDir && fs.existsSync(path.join(siteDir, 'index.html')) ? siteDir : null, base });
  server.listen(port, host, () => {
    const shown = host === '0.0.0.0' || host === '::' ? 'localhost' : host;
    console.log(`anotherlibrary API   http://${shown}:${port}${base}/`);
    if (siteDir && fs.existsSync(path.join(siteDir, 'index.html'))) console.log(`website              http://${shown}:${port}/`);
    console.log('Press Ctrl+C to stop.');
  });
  const stop = () => server.close(() => process.exit(0));
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
