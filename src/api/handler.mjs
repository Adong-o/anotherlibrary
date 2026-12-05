// A fetch-standard HTTP handler: (Request) => Promise<Response>.
// Uses only web APIs (Request, Response, URL, TextEncoder, crypto.subtle), so it runs on Node 22+, Deno, Bun, Cloudflare Workers and Vercel.
//
//   const handle = createHandler({ base: '/api/v1' });
//   export default { fetch: handle };
//
// Behavior: JSON in and out, open CORS, weak ETags with 304, a small response cache, a body size limit and JSON errors with a code.
import { ROUTES } from './routes.mjs';
import { ApiError, LIMITS, VERSION } from './core.mjs';

const enc = new TextEncoder();
const TYPES = { json: 'application/json; charset=utf-8', markdown: 'text/markdown; charset=utf-8', text: 'text/plain; charset=utf-8', html: 'text/html; charset=utf-8', zip: 'application/zip' };
// Previews are full pages served from the API's own origin: no network except fonts and photos, no forms, no base tags.
const PREVIEW_CSP = "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com data:; font-src https://fonts.gstatic.com data:; img-src https: data:; media-src https:; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'";

function compile(routes) {
  return routes.map((r) => {
    const names = [];
    const re = new RegExp(`^${r.path.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{(\w+)\}/g, (_, n) => { names.push(n); return '([^/]+)'; })}$`);
    return { ...r, re, names };
  });
}

async function etagOf(bytes) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-1', bytes));
  let s = '';
  for (let i = 0; i < 10; i++) s += d[i].toString(16).padStart(2, '0');
  return `W/"${s}"`;
}
const weak = (t) => t.trim().replace(/^W\//, '');
const matches = (header, etag) => !!header && (header.trim() === '*' || header.split(',').some((t) => weak(t) === weak(etag)));

function encode(result, pretty) {
  if (result.json !== undefined) return { bytes: enc.encode(`${JSON.stringify(result.json, null, pretty ? 2 : 0)}\n`), type: TYPES.json };
  if (result.html !== undefined) return { bytes: enc.encode(result.html), type: TYPES.html, csp: true };
  if (result.text !== undefined) return { bytes: enc.encode(result.text), type: result.type === 'text/markdown' ? TYPES.markdown : TYPES.text, name: result.filename };
  return { bytes: result.bytes, type: result.type || 'application/octet-stream', name: result.filename };
}

export function createHandler(opts = {}) {
  const prefix = (() => { const p = String(opts.base ?? '/api/v1').replace(/^\/+|\/+$/g, ''); return p ? `/${p}` : ''; })();
  const routes = compile(opts.routes || ROUTES);
  const allow = opts.cors === false ? null : typeof opts.cors === 'string' ? opts.cors : '*';
  const maxCache = opts.cacheSize ?? 200;
  const cache = new Map();

  const cors = () => (allow ? {
    'access-control-allow-origin': allow, 'access-control-allow-methods': 'GET, HEAD, POST, OPTIONS', 'access-control-allow-headers': 'content-type, if-none-match',
    'access-control-expose-headers': 'etag, content-disposition, content-length', 'access-control-max-age': '86400',
  } : {});
  const base = () => ({ ...cors(), 'x-content-type-options': 'nosniff', 'x-anotherlibrary-version': VERSION });

  const fail = (e) => {
    const err = e instanceof ApiError ? e : new ApiError(500, 'internal_error', 'Something went wrong on the server.');
    if (!(e instanceof ApiError)) console.error(e);
    const headers = { ...base(), 'content-type': TYPES.json, 'cache-control': 'no-store' };
    if (err.headers) Object.assign(headers, err.headers);
    return new Response(`${JSON.stringify(err.toJSON(), null, 2)}\n`, { status: err.status, headers });
  };

  async function readBody(request) {
    const length = Number(request.headers.get('content-length') || 0);
    if (length > LIMITS.bodyBytes) throw new ApiError(413, 'body_too_large', `The request body is limited to ${LIMITS.bodyBytes} bytes.`);
    const type = request.headers.get('content-type') || '';
    if (!/json/i.test(type)) throw new ApiError(415, 'unsupported_media_type', 'Send the spec as JSON with the header "content-type: application/json".');
    const text = await request.text();
    if (text.length > LIMITS.bodyBytes) throw new ApiError(413, 'body_too_large', `The request body is limited to ${LIMITS.bodyBytes} bytes.`);
    try { return JSON.parse(text); } catch (e) { throw new ApiError(400, 'invalid_json', 'The request body is not valid JSON.'); }
  }

  async function compute(route, ctx, request) {
    const body = route.method === 'POST' ? await readBody(request) : undefined;
    const result = await route.run({ ...ctx, body });
    const out = encode(result, ctx.query.pretty === '1' || ctx.query.pretty === 'true');
    const noStore = route.cache === 'none' || result.cache === 'none';
    const headers = { ...base(), 'content-type': out.type, 'cache-control': noStore ? 'no-store' : 'public, max-age=3600, stale-while-revalidate=86400' };
    if (out.csp) { headers['content-security-policy'] = PREVIEW_CSP; headers['referrer-policy'] = 'no-referrer'; }
    if (out.name) headers['content-disposition'] = `${out.type === TYPES.text ? 'inline' : 'attachment'}; filename="${out.name.replace(/[^\w.-]+/g, '_')}"`;
    const entry = { status: 200, headers, bytes: out.bytes };
    if (route.method === 'GET' && !noStore) entry.etag = await etagOf(out.bytes);
    return entry;
  }

  return async function handle(request) {
    try {
      const method = request.method.toUpperCase();
      const url = new URL(request.url);
      if (method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors(), 'cache-control': 'public, max-age=86400' } });
      const path = url.pathname.replace(/\/+$/, '') || '/';
      if (prefix && path !== prefix && !path.startsWith(`${prefix}/`)) throw new ApiError(404, 'not_found', `Nothing here. The API lives under ${prefix}. Try GET ${prefix}/`);
      const rel = prefix ? path.slice(prefix.length) || '/' : path;
      let route = null, params = {}, other = [];
      for (const r of routes) {
        const m = r.re.exec(rel);
        if (!m) continue;
        if (r.method === method || (method === 'HEAD' && r.method === 'GET')) {
          route = r;
          params = Object.fromEntries(r.names.map((n, i) => { try { return [n, decodeURIComponent(m[i + 1])]; } catch (e) { throw new ApiError(400, 'invalid_path', 'The path is not valid URL encoding.'); } }));
          break;
        }
        other.push(r.method);
      }
      if (!route) {
        if (other.length) { const e = new ApiError(405, 'method_not_allowed', `${method} is not allowed here. Use ${[...new Set(other)].join(', ')}.`); e.headers = { allow: [...new Set([...other, ...(other.includes('GET') ? ['HEAD'] : []), 'OPTIONS'])].join(', ') }; throw e; }
        throw new ApiError(404, 'not_found', `No endpoint for ${method} ${rel}. See GET ${prefix}/ for the list.`);
      }
      const q = Object.fromEntries(url.searchParams);
      const ctx = { method: route.method, path: rel, params, query: q, url };
      const key = route.method === 'GET' ? `${rel}?${url.searchParams}` : '';
      let entry = key ? cache.get(key) : null;
      if (entry) { cache.delete(key); cache.set(key, entry); } else {
        entry = await compute(route, ctx, request);
        if (key && entry.etag && maxCache > 0) { cache.set(key, entry); if (cache.size > maxCache) cache.delete(cache.keys().next().value); }
      }
      const headers = { ...entry.headers };
      if (entry.etag) {
        headers.etag = entry.etag;
        if (matches(request.headers.get('if-none-match'), entry.etag)) { delete headers['content-type']; return new Response(null, { status: 304, headers }); }
      }
      return new Response(method === 'HEAD' ? null : entry.bytes, { status: entry.status, headers });
    } catch (e) {
      return fail(e);
    }
  };
}

export default createHandler;
