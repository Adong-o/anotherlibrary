// The remote half of the SDK. Talks to the HTTP API (https://your-domain.com/api/v1) or, with { static: true }, to the static JSON files.
// There is no design engine in here: this file, and the browser bundle built from it (assets/sdk.js), stay small and run in
// browsers, Node 18+, Deno and Bun.
import { ApiError } from '../src/api/errors.mjs';
import { pageOf, str, given } from '../src/api/search.mjs';
import { zipFiles } from '../src/engine/zip.mjs';

export { ApiError };

const enc = encodeURIComponent;
const qs = (o = {}) => {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) { if (v === undefined || v === null || v === '' || v === false) continue; u.set(k, v === true ? '1' : String(v)); }
  const s = u.toString();
  return s ? `?${s}` : '';
};

/** A project as a zip (Uint8Array). site is what site() returns: { files: [{ path, content }] }. */
export const zip = (site, options) => zipFiles(site.files, options);

/** Gather pages into one array. fetchPage(options) returns { items, next }. options.limit caps the total (default: everything that matches). */
export async function collect(fetchPage, o = {}) {
  const want = given(o.limit) ? Number(o.limit) : Infinity, items = [];
  let cursor = o.cursor;
  do {
    const page = await fetchPage({ ...o, limit: Math.min(200, want - items.length), cursor });
    items.push(...page.items);
    cursor = page.next;
  } while (cursor && items.length < want);
  return items;
}

export function createRemote({ baseUrl, static: isStatic = false, fetch: fetchFn, headers } = {}) {
  if (!baseUrl) throw new TypeError('A baseUrl is needed, for example "https://your-domain.com/api/v1".');
  const base = `${String(baseUrl).replace(/\/+$/, '')}/`;
  const doFetch = fetchFn || ((...a) => globalThis.fetch(...a));
  const cache = new Map();

  async function request(path, init = {}, as = 'json') {
    let res;
    try { res = await doFetch(base + path, { ...init, headers: { ...(headers || {}), ...(init.headers || {}) } }); } catch (e) { throw new ApiError(0, 'network_error', `Could not reach ${base}${path}: ${e && e.message ? e.message : e}`); }
    if (!res.ok) {
      let err; try { err = (await res.json()).error; } catch (e) { /* the body is not JSON */ }
      const extra = err && Object.fromEntries(Object.entries(err).filter(([k]) => k !== 'code' && k !== 'message'));
      throw new ApiError(res.status, (err && err.code) || 'http_error', (err && err.message) || `${res.status} ${res.statusText} for ${base}${path}`, extra && Object.keys(extra).length ? extra : undefined);
    }
    return as === 'json' ? res.json() : as === 'bytes' ? new Uint8Array(await res.arrayBuffer()) : res.text();
  }
  const once = (path) => { if (!cache.has(path)) cache.set(path, request(path).catch((e) => { cache.delete(path); throw e; })); return cache.get(path); };
  const staticOnly = (what) => new ApiError(501, 'static_mode', `${what} needs the HTTP API or the local engine. This client reads static JSON files, which hold the lists and the prompts for the default look.`);
  const live = (what, fn) => (...a) => (isStatic ? Promise.reject(staticOnly(what)) : fn(...a));
  const post = (path, spec, as) => request(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(spec) }, as);
  const ref = (name) => () => (isStatic ? once(`${name}.json`) : request(name));

  const api = {
    mode: isStatic ? 'static' : 'http',
    baseUrl: base,
    info: () => (isStatic ? once('index.json') : request('')),
    layoutsPage: async (o = {}) => (isStatic ? pageOf((await once('layouts.json')).items, o) : request(`layouts${qs(o)}`)),
    layouts: (o = {}) => collect(api.layoutsPage, o),
    layout: (id) => (isStatic ? once(`layouts/${enc(id)}.json`) : request(`layouts/${enc(id)}`)),
    families: async (o = {}) => (isStatic ? (await once('families.json')).filter((f) => !o.group || f.group === o.group) : request(`families${qs(o)}`)),
    groups: ref('groups'),
    styles: ref('styles'),
    colorways: ref('colorways'),
    targets: ref('targets'),
    presets: ref('presets'),
    code: live('code()', async (id, o = {}) => (await request(`layouts/${enc(id)}/code${qs(o)}`)).files),
    prompt: async (id, o = {}) => {
      if (!isStatic) return request(`layouts/${enc(id)}/prompt${qs(o)}`, {}, 'text');
      if (Object.keys(o).some((k) => k !== 'level' && given(o[k]))) throw staticOnly('A prompt with your own look');
      const level = str(o.level) || 'exact';
      if (level !== 'exact' && level !== 'short') throw new ApiError(400, 'invalid_level', 'level must be "exact" or "short".');
      return request(`prompts/${enc(id)}${level === 'short' ? '.short' : ''}.md`, {}, 'text');
    },
    preview: live('preview()', (id, o = {}) => request(`layouts/${enc(id)}/preview${qs(o)}`, {}, 'text')),
    random: live('random()', (o = {}) => request(`random${qs(o)}`)),
    site: live('site()', (spec) => post('sites?format=json', spec)),
    siteZip: live('siteZip()', (spec) => post('sites', spec, 'bytes')),
    sitePrompt: live('sitePrompt()', (spec, o = {}) => post(`sites/prompt${qs(o)}`, spec, 'text')),
    sitePreview: live('sitePreview()', (spec) => post('sites/preview', spec, 'text')),
    zip,
  };
  return api;
}
