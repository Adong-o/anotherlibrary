// Static server for the website.
//   node tools/serve.mjs [--root <dir>] [--port 4173] [--strict]
// Default root is the project folder. Unknown paths without a file extension get index.html with <base href="/"> (the single page app
// fallback that path-mode routes such as /library/ need when no prerendered page exists). --strict answers 404 instead (use it on dist/).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.map': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json', '.zip': 'application/zip' };

export function serve({ root, port = 0, strict = false } = {}) {
  root = path.resolve(root || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    const rel = path.normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
    let file = path.join(root, rel);
    if (!file.startsWith(root) || /node_modules|(^|[/\\])\.(git|tmp)([/\\]|$)/.test(rel)) { res.writeHead(404); return res.end('Not found'); }
    const stat = fs.existsSync(file) ? fs.statSync(file) : null;
    if (stat && stat.isDirectory()) {
      if (!url.pathname.endsWith('/')) { res.writeHead(301, { Location: url.pathname + '/' + url.search }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      return fs.createReadStream(file).pipe(res);
    }
    const notFound = path.join(root, '404.html');
    if (strict || path.extname(url.pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not found');
    }
    const index = path.join(root, 'index.html');
    if (!fs.existsSync(index)) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' });
    res.end(fs.readFileSync(index, 'utf8').replace(/<head>/i, '<head>\n  <base href="/">'));
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => {
    const p = server.address().port;
    resolve({ server, port: p, url: `http://127.0.0.1:${p}`, close: () => new Promise((r) => server.close(r)) });
  }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const val = (n, d) => { const i = a.indexOf('--' + n); return i > -1 ? a[i + 1] : d; };
  const s = await serve({ root: val('root'), port: Number(val('port', process.env.PORT || 4173)), strict: a.includes('--strict') });
  console.log(`anotherlibrary: ${s.url}`);
}
