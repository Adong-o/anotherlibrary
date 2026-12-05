// The API end to end: core, HTTP handler, OpenAPI, Node server, static JSON build, SDK (local, HTTP and static) and the CLI.
//   node tests/api.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as E from '../src/engine/index.mjs';
import * as core from '../src/api/core.mjs';
import { createHandler } from '../src/api/handler.mjs';
import { ROUTES } from '../src/api/routes.mjs';
import { openapi } from '../src/api/openapi.mjs';
import { createServer } from '../api/server.mjs';
import { createClient, ApiError } from '../sdk/anotherlibrary.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let fails = 0;
const ok = (c, m) => { console.log(`${c ? 'ok   ' : 'FAIL '}${m}`); if (!c) fails++; };
const rejects = async (p, status, code, m) => {
  try { await p; ok(false, `${m} (did not reject)`); } catch (e) { ok(e && e.status === status && e.code === code, `${m} -> ${e && e.status} ${e && e.code}`); }
};
const throwsApi = (fn, status, code, m) => { try { fn(); ok(false, `${m} (did not throw)`); } catch (e) { ok(e instanceof core.ApiError && e.status === status && e.code === code, `${m} -> ${e.status} ${e.code}`); } };
const tmp = (n) => fs.mkdtempSync(path.join(os.tmpdir(), `al-api-${n}-`));
const zipNames = (u8) => {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let e = u8.length - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  const n = dv.getUint16(e + 10, true), names = [];
  let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < n; i++) { const len = dv.getUint16(p + 28, true); names.push(new TextDecoder().decode(u8.subarray(p + 46, p + 46 + len))); p += 46 + len + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true); }
  return names;
};

const LAYOUTS = E.LAYOUTS.length, SPEC = { name: 'Lumen', target: 'react', style: 'plain', mode: 'both', sections: [{ layout: 'nav-simple' }, { layout: 'hero-centered' }, { layout: 'footer-minimal' }] };

// ---- core ----------------------------------------------------------------------------------------------------------------------------
{
  const info = core.info();
  ok(info.counts.designs === E.totalDesigns() && info.counts.layouts === LAYOUTS, `info: ${info.counts.designs} designs from ${info.counts.layouts} layouts`);
  ok(core.styles().length === E.STYLES.length && !core.styles().some((s) => /slop/i.test(s.id)), 'styles: every style, never slop');
  ok(core.colorways().length === E.COLORWAYS.length && core.targets().filter((t) => t.available).length === E.TARGETS.length, 'colorways and targets listed');
  ok(core.presets().length === E.WEB_PRESETS.length + E.APP_PRESETS.length, 'presets listed');

  const heroes = core.layouts({ family: 'hero', limit: 500 });
  ok(heroes.count > 0 && heroes.items.every((x) => x.family === 'hero') && heroes.count === heroes.total, 'layouts: family filter');
  const p1 = core.layouts({ limit: 5 }), p2 = core.layouts({ limit: 5, cursor: p1.next });
  ok(p1.count === 5 && p1.next === '5' && p2.items[0].id !== p1.items[0].id && p2.cursor === '5', 'layouts: pages with cursor');
  ok(core.layouts({ limit: 500 }).limit === 200, 'layouts: limit is capped at 200');
  const found = core.layouts({ q: 'pricing' });
  ok(found.total > 0 && found.items[0].id.includes('pricing'), `layouts: search finds pricing first (${found.items[0].id})`);
  ok(core.layouts({ q: 'zzqx' }).total === 0 && core.layouts({ q: 'pricing zzqx' }).total === 0, 'layouts: every word must match');
  ok(core.layouts({ animated: 'true' }).total === E.animatedCount() && core.layouts({ phone: '1' }).items.every((x) => x.phone), 'layouts: animated and phone filters');
  throwsApi(() => core.layouts({ family: 'nope' }), 404, 'unknown_family', 'layouts: unknown family');
  throwsApi(() => core.layouts({ group: 'nope' }), 404, 'unknown_group', 'layouts: unknown group');
  throwsApi(() => core.layouts({ limit: 0 }), 400, 'invalid_parameter', 'layouts: limit 0');
  throwsApi(() => core.layout('nope'), 404, 'unknown_layout', 'layout: unknown id');
  const one = core.layout('hero-centered');
  ok(one.designs === E.STYLES.length * 2 && !one.related.includes('hero-centered') && one.links.code === 'layouts/hero-centered/code', 'layout: detail and links');
  ok(core.layout('hero-centered', { static: true }).links.prompt === 'prompts/hero-centered.md', 'layout: static links');

  // the slop style is never reachable
  for (const bad of [{ style: 'slop' }, { style: 'SLOP' }, { key: 'slop-dark' }, { style: 'slop-light' }]) throwsApi(() => core.code('hero-centered', bad), 400, 'slop_not_available', `slop refused: ${JSON.stringify(bad)}`);
  throwsApi(() => core.prompt('hero-centered', { style: 'slop' }), 400, 'slop_not_available', 'slop refused in prompt');
  throwsApi(() => core.preview('hero-centered', { style: 'slop' }), 400, 'slop_not_available', 'slop refused in preview');
  throwsApi(() => core.spec({ ...SPEC, style: 'slop' }), 400, 'slop_not_available', 'slop refused in a site');
  throwsApi(() => core.spec({ ...SPEC, sections: [{ layout: 'hero-centered', style: 'slop' }] }), 400, 'slop_not_available', 'slop refused per section');
  ok(!JSON.stringify(core.random({ seed: 'a' })).includes('slop') && Array.from({ length: 60 }, (_, i) => core.random({ seed: i })).every((r) => r.style !== 'slop'), 'random never picks slop');

  throwsApi(() => core.code('hero-centered', { style: 'nope' }), 400, 'unknown_style', 'unknown style');
  throwsApi(() => core.code('hero-centered', { mode: 'sepia' }), 400, 'invalid_mode', 'invalid mode');
  throwsApi(() => core.code('hero-centered', { colorway: 'nope' }), 400, 'unknown_colorway', 'unknown colorway');
  throwsApi(() => core.code('hero-centered', { target: 'cobol' }), 400, 'unknown_target', 'unknown target');
  throwsApi(() => core.code('hero-centered', { target: 'flutter' }), 501, 'target_not_available', 'flutter is not available yet');
  throwsApi(() => core.code('hero-centered', { accent: 'red;}</style><script>x</script>' }), 400, 'invalid_color', 'accent is validated');
  throwsApi(() => core.code('hero-centered', { radius: 9 }), 400, 'invalid_radius', 'radius is validated');
  throwsApi(() => core.code('hero-centered', { copy: 'x' }), 400, 'invalid_copy', 'copy is validated');
  throwsApi(() => core.prompt('hero-centered', { level: 'x' }), 400, 'invalid_level', 'level is validated');

  const r = core.code('hero-centered', { target: 'react', style: 'aurora', mode: 'dark', colorway: 'teal', accent: '0f766e', radius: '1.5', motion: '1', copy: 'sample', brand: 'Acme' });
  ok(r.files.length >= 2 && r.mode === 'dark' && r.colorway === 'teal' && r.motion === true && r.files.some((f) => /0f766e/i.test(f.code)), 'code: look options reach the files');
  const moving = core.layouts({ animated: 'true', limit: 1 }).items[0].id;
  ok(core.code(moving, { motion: true }).files.some((f) => /@keyframes/.test(f.code)) && !core.code(moving).files.some((f) => /@keyframes/.test(f.code)), `code: animation only when asked (${moving})`);
  ok(core.code('hero-centered', { target: 'react', mode: 'dark' }).files[1].code !== core.code('hero-centered', { target: 'react', mode: 'light' }).files[1].code, 'code: dark differs from light');
  ok(core.pickFile(r.files, r.files[0].name).code === r.files[0].code, 'pickFile by name');
  const hostile = core.preview('hero-centered', { brand: '<script>alert(1)</script>' });
  ok(!hostile.includes('<script>alert(1)'), 'preview: a hostile brand is neutralised');
  ok(core.preview('modal-confirm', {}) && core.preview('hero-centered').startsWith('<!doctype html>'), 'preview is a full page');

  // every design answers in every web target and both prompt levels
  let bad = 0;
  for (const l of E.LAYOUTS) {
    try {
      const html = core.code(l.id, { target: 'html' }), react = core.code(l.id, { target: 'react' });
      const s = core.prompt(l.id, { level: 'short' }), x = core.prompt(l.id);
      if (!html.files.length || !react.files.length || !s.startsWith('# Build') || x.length <= s.length) bad++;
    } catch (e) { bad++; console.log('  ', l.id, e.message); }
  }
  ok(bad === 0, `all ${LAYOUTS} designs give code and both prompts`);
  const tgt = E.TARGETS.map((t) => t.id);
  ok(['hero-centered', 'nav-simple', 'faq-two-column'].filter((id) => E.getLayout(id)).every((id) => tgt.every((t) => core.code(id, { target: t }).files.every((f) => f.code.length > 50))), 'every web target emits real files');

  const spec = core.spec(SPEC);
  ok(spec.sections.length === 3 && spec.mode === 'both' && spec.overrides && !('slop' in spec), 'spec: normalised');
  throwsApi(() => core.spec(null), 400, 'invalid_spec', 'spec: not an object');
  throwsApi(() => core.spec({ sections: [] }), 400, 'invalid_spec', 'spec: needs sections');
  throwsApi(() => core.spec({ sections: [{ layout: 'nope' }] }), 400, 'unknown_layout', 'spec: unknown layout');
  throwsApi(() => core.spec({ sections: [{ layout: 'hero-centered' }, { layout: 'hero-centered' }] }), 400, 'duplicate_section', 'spec: duplicate section');
  throwsApi(() => core.spec({ sections: Array.from({ length: 61 }, () => ({ layout: 'hero-centered' })) }), 400, 'too_many_sections', 'spec: too many sections');
  throwsApi(() => core.spec({ ...SPEC, overrides: { colors: { accent: 'url(x)' } } }), 400, 'invalid_color', 'spec: bad override color');
  throwsApi(() => core.spec({ ...SPEC, overrides: { colors: { nope: '#fff' } } }), 400, 'invalid_overrides', 'spec: unknown override key');
  throwsApi(() => core.spec({ ...SPEC, overrides: { fonts: { display: 'Comic Neue 9000' } } }), 400, 'unknown_font', 'spec: unknown font');
  throwsApi(() => core.spec({ ...SPEC, kind: 'app' }), 501, 'target_not_available', 'spec: app sites are not available yet');
  throwsApi(() => core.spec({ ...SPEC, mode: 'sepia' }), 400, 'invalid_mode', 'spec: mode');

  const site = await core.site(SPEC);
  const names = site.files.map((f) => f.path);
  ok(site.folder === 'lumen' && names.includes('lumen/README.md') && names.includes('lumen/PROMPT.md') && names.includes('lumen/PROMPT.exact.md') && names.includes('lumen/LICENSE'), 'site: project with README, LICENSE and both prompts');
  const zip = await core.siteZip(SPEC);
  ok(zip.filename === 'lumen.zip' && zipNames(zip.bytes).length === site.files.length, `siteZip: ${zip.files} files in lumen.zip`);
  const sp = await core.sitePrompt(SPEC, {});
  ok(sp.includes('Build the website "Lumen"') && sp.includes('Section 3 of 3'), 'sitePrompt: brief and one prompt per section');
  ok((await core.sitePrompt(SPEC, { level: 'exact' })).length > sp.length, 'sitePrompt: exact is longer');
  const sv = core.sitePreview(SPEC);
  ok((await sv).startsWith('<!doctype html>'), 'sitePreview: a full page');
  for (const target of ['html', 'svelte', 'php', 'rust', 'wc', 'nextjs']) {
    const s = await core.site({ ...SPEC, target });
    ok(s.files.length > 5 && s.files.every((f) => typeof f.content === 'string' && f.content.length), `site: ${target} project (${s.files.length} files)`);
  }
  ok(JSON.stringify(core.random({ seed: 7 })) === JSON.stringify(core.random({ seed: 7 })) && core.random({ seed: 7 }).sections.length >= 3, 'random: deterministic with a seed');
  const rs = core.random({ seed: 11, preset: 'saas' });
  ok(rs.preset === 'saas' && (await core.site(rs)).files.length > 5, 'random: a preset spec builds a site');
  throwsApi(() => core.random({ preset: 'nope' }), 404, 'unknown_preset', 'random: unknown preset');
  throwsApi(() => core.random({ kind: 'app' }), 501, 'target_not_available', 'random: app is not available yet');
}

// ---- HTTP handler ---------------------------------------------------------------------------------------------------------------------
const handle = createHandler();
const call = (p, init) => handle(new Request(`http://api.test${p}`, init));
const post = (p, body, extra = {}) => call(p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body), ...extra });
{
  const r = await call('/api/v1/layouts?family=pricing&limit=3&pretty=1');
  const b = await r.json();
  ok(r.status === 200 && /application\/json/.test(r.headers.get('content-type')) && b.count === 3 && b.next === '3', 'GET /layouts');
  ok(r.headers.get('access-control-allow-origin') === '*' && r.headers.get('x-content-type-options') === 'nosniff' && !!r.headers.get('etag'), 'CORS, nosniff and ETag headers');
  const again = await call('/api/v1/layouts?family=pricing&limit=3&pretty=1', { headers: { 'if-none-match': r.headers.get('etag') } });
  ok(again.status === 304 && (await again.text()) === '', '304 with If-None-Match');
  const head = await call('/api/v1/styles', { method: 'HEAD' });
  ok(head.status === 200 && (await head.text()) === '' && !!head.headers.get('etag'), 'HEAD has headers and no body');
  const opt = await call('/api/v1/layouts', { method: 'OPTIONS' });
  ok(opt.status === 204 && /POST/.test(opt.headers.get('access-control-allow-methods')), 'OPTIONS preflight');
  ok((await (await call('/api/v1')).json()).endpoints.length === ROUTES.length && (await (await call('/api/v1/')).json()).counts.layouts === LAYOUTS, 'index lists every route');
  const trail = await call('/api/v1/styles/');
  ok(trail.status === 200, 'trailing slash is fine');

  for (const route of ['styles', 'colorways', 'targets', 'families', 'groups', 'presets']) {
    const rr = await call(`/api/v1/${route}`);
    ok(rr.status === 200 && Array.isArray(await rr.json()), `GET /${route}`);
  }
  const d = await (await call('/api/v1/layouts/hero-centered')).json();
  ok(d.id === 'hero-centered' && d.styles.length === E.STYLES.length, 'GET /layouts/{id}');
  const c = await call('/api/v1/layouts/hero-centered/code?target=svelte&style=editorial&mode=dark');
  const cj = await c.json();
  ok(c.status === 200 && cj.target === 'svelte' && cj.files[0].name === 'HeroCentered.svelte', 'GET /layouts/{id}/code');
  const f = await call('/api/v1/layouts/hero-centered/code?target=html&file=index.html');
  ok(f.status === 200 && /^text\/plain/.test(f.headers.get('content-type')) && (await f.text()).startsWith('<!doctype html>'), 'single file is text/plain, never text/html');
  const pr = await call('/api/v1/layouts/hero-centered/prompt?level=short&target=react');
  ok(pr.status === 200 && /markdown/.test(pr.headers.get('content-type')) && (await pr.text()).includes('React'), 'GET /layouts/{id}/prompt');
  const pv = await call('/api/v1/layouts/hero-centered/preview?style=aurora&mode=dark');
  const csp = pv.headers.get('content-security-policy') || '';
  ok(pv.status === 200 && /text\/html/.test(pv.headers.get('content-type')) && /default-src 'none'/.test(csp) && /form-action 'none'/.test(csp), 'GET /layouts/{id}/preview with a strict CSP');
  const rnd = await call('/api/v1/random');
  ok(rnd.status === 200 && rnd.headers.get('cache-control') === 'no-store', 'GET /random is never cached without a seed');
  ok(JSON.stringify(await (await call('/api/v1/random?seed=5')).json()) === JSON.stringify(await (await call('/api/v1/random?seed=5')).json()), 'GET /random?seed is repeatable');

  const z = await post('/api/v1/sites', SPEC);
  const zb = new Uint8Array(await z.arrayBuffer());
  ok(z.status === 200 && z.headers.get('content-type') === 'application/zip' && /lumen\.zip/.test(z.headers.get('content-disposition')) && zipNames(zb).includes('lumen/PROMPT.md'), 'POST /sites returns a zip with the prompts');
  const zf = path.join(tmp('zip'), 'lumen.zip');
  fs.writeFileSync(zf, zb);
  const unzip = spawnSync('unzip', ['-tq', zf]);
  ok(unzip.error ? true : unzip.status === 0, unzip.error ? 'POST /sites zip (unzip not installed, skipped integrity test)' : 'POST /sites zip passes unzip -t');
  const sj = await (await post('/api/v1/sites?format=json', SPEC)).json();
  ok(sj.folder === 'lumen' && sj.files.some((x) => x.path === 'lumen/README.md'), 'POST /sites?format=json');
  const sp = await post('/api/v1/sites/prompt?level=short', SPEC);
  ok(sp.status === 200 && /markdown/.test(sp.headers.get('content-type')) && (await sp.text()).includes('Section 1 of 3'), 'POST /sites/prompt');
  const spv = await post('/api/v1/sites/preview', SPEC);
  ok(spv.status === 200 && /text\/html/.test(spv.headers.get('content-type')) && !!spv.headers.get('content-security-policy'), 'POST /sites/preview');

  // errors are JSON with a code, and match the status
  const probe = async (p, init, status, code, m) => { const e = await call(p, init); const b2 = await e.json().catch(() => ({})); ok(e.status === status && b2.error && b2.error.code === code, `${m} -> ${e.status} ${b2.error && b2.error.code}`); };
  await probe('/api/v1/layouts/nope', undefined, 404, 'unknown_layout', 'unknown design');
  await probe('/api/v1/zzz', undefined, 404, 'not_found', 'unknown route');
  await probe('/elsewhere', undefined, 404, 'not_found', 'outside the base path');
  await probe('/api/v1/layouts', { method: 'POST' }, 405, 'method_not_allowed', 'POST to a GET route');
  await probe('/api/v1/sites', { method: 'GET' }, 405, 'method_not_allowed', 'GET to a POST route');
  await probe('/api/v1/sites', { method: 'POST', body: 'x' }, 415, 'unsupported_media_type', 'POST without JSON');
  await probe('/api/v1/sites', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{' }, 400, 'invalid_json', 'broken JSON');
  await probe('/api/v1/sites', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sections: [{ layout: 'hero-centered' }, { layout: 'hero-centered' }] }) }, 400, 'duplicate_section', 'duplicate section');
  await probe('/api/v1/sites', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...SPEC, style: 'slop' }) }, 400, 'slop_not_available', 'slop site');
  await probe('/api/v1/sites', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ x: 'y'.repeat(LIMITS_BODY()) }) }, 413, 'body_too_large', 'huge body');
  await probe('/api/v1/layouts/hero-centered/code?style=slop', undefined, 400, 'slop_not_available', 'slop code');
  await probe('/api/v1/layouts/hero-centered/code?target=flutter', undefined, 501, 'target_not_available', 'flutter');
  await probe('/api/v1/layouts/hero-centered/code?file=nope.txt', undefined, 404, 'unknown_file', 'unknown file');
  await probe('/api/v1/layouts/%E0%A4%A/code', undefined, 400, 'invalid_path', 'bad percent encoding');

  const mounted = createHandler({ base: '/x/y' });
  ok((await mounted(new Request('http://api.test/x/y/styles'))).status === 200 && (await mounted(new Request('http://api.test/api/v1/styles'))).status === 404, 'a custom base path');
  const nocors = createHandler({ cors: false });
  ok(!(await nocors(new Request('http://api.test/api/v1/styles'))).headers.get('access-control-allow-origin'), 'CORS can be turned off');
}
function LIMITS_BODY() { return core.LIMITS.bodyBytes + 10; }

// ---- OpenAPI ---------------------------------------------------------------------------------------------------------------------------
{
  const doc = openapi(), ops = [];
  for (const [p, item] of Object.entries(doc.paths)) for (const [m, op] of Object.entries(item)) ops.push([p, m, op]);
  ok(doc.openapi === '3.1.0' && doc.info.version === core.VERSION && ops.length === ROUTES.length, `openapi: ${ops.length} operations for ${ROUTES.length} routes`);
  ok(new Set(ops.map((o) => o[2].operationId)).size === ops.length, 'openapi: unique operation ids');
  const refs = []; JSON.stringify(doc, (k, v) => { if (k === '$ref') refs.push(v); return v; });
  ok(refs.length > 5 && refs.every((r) => doc.components.schemas[r.replace('#/components/schemas/', '')]), `openapi: ${refs.length} references all resolve`);
  ok(ops.every(([p, , op]) => (p.match(/\{(\w+)\}/g) || []).every((n) => op.parameters.some((x) => x.in === 'path' && x.name === n.slice(1, -1) && x.required))), 'openapi: every path parameter is declared');
}

// ---- Node server, static JSON build and the SDK ------------------------------------------------------------------------------------
const listen = (server) => new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
const siteDir = tmp('site');
fs.writeFileSync(path.join(siteDir, 'index.html'), '<!doctype html><title>home</title>');
fs.writeFileSync(path.join(siteDir, '.secret'), 'nope');
fs.mkdirSync(path.join(siteDir, 'sub'));
fs.writeFileSync(path.join(siteDir, 'sub', 'index.html'), 'sub page');
{
  const srv = createServer({ site: siteDir });
  const port = await listen(srv), u = (p) => `http://127.0.0.1:${port}${p}`;
  const s = await fetch(u('/api/v1/styles'));
  ok(s.status === 200 && s.headers.get('access-control-allow-origin') === '*' && (await s.json()).length === E.STYLES.length, 'server: API over HTTP');
  ok((await (await fetch(u('/'))).text()).includes('<title>home</title>') && (await (await fetch(u('/sub/'))).text()) === 'sub page', 'server: serves the site next to the API');
  ok((await fetch(u('/.secret'))).status === 404 && (await fetch(u('/..%2f..%2fetc%2fpasswd'))).status === 404 && (await fetch(u('/%2e%2e/package.json'))).status === 404, 'server: dotfiles and path traversal are refused');
  const zr = await fetch(u('/api/v1/sites'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(SPEC) });
  ok(zr.status === 200 && zipNames(new Uint8Array(await zr.arrayBuffer())).includes('lumen/index.html'), 'server: POST /sites over HTTP');
  ok((await fetch(u('/api/v1/sites'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status === 400, 'server: validation errors over HTTP');
  ok((await fetch(u('/nothing'))).status === 404, 'server: unknown path');

  // SDK: local engine against the HTTP API, answer for answer
  const local = createClient(), http = createClient({ baseUrl: u('/api/v1') });
  ok(local.mode === 'local' && http.mode === 'http', 'sdk: modes');
  const ids = async (c, o) => (await c.layouts(o)).map((x) => x.id).join(',');
  ok((await ids(local, { family: 'hero' })) === (await ids(http, { family: 'hero' })) && (await ids(local, { family: 'hero' })).length > 0, 'sdk: layouts(family) matches over HTTP');
  ok((await local.layouts()).length === LAYOUTS && (await http.layouts()).length === LAYOUTS, `sdk: layouts() pages through all ${LAYOUTS}`);
  ok((await local.layouts({ limit: 7 })).length === 7 && (await http.layouts({ limit: 7 })).length === 7, 'sdk: layouts({ limit }) caps the total');
  const look = { target: 'svelte', style: 'aurora', mode: 'dark', colorway: 'teal' };
  const lc = await local.code('hero-centered', look), hc = await http.code('hero-centered', look);
  ok(lc.length === hc.length && lc.every((f, i) => f.name === hc[i].name && f.code === hc[i].code), 'sdk: code() is identical locally and over HTTP');
  ok((await local.prompt('hero-centered', { level: 'short' })) === (await http.prompt('hero-centered', { level: 'short' })), 'sdk: prompt() is identical');
  ok((await local.preview('hero-centered')) === (await http.preview('hero-centered')), 'sdk: preview() is identical');
  ok(JSON.stringify(await local.random({ seed: 3 })) === JSON.stringify(await http.random({ seed: 3 })), 'sdk: random(seed) is identical');
  const ls = await local.site(SPEC), hs = await http.site(SPEC);
  ok(ls.files.map((f) => f.path).join() === hs.files.map((f) => f.path).join() && ls.files.every((f, i) => f.content === hs.files[i].content), 'sdk: site() is identical');
  const zl = local.zip(ls);
  ok(zipNames(zl).length === ls.files.length && zipNames(await http.siteZip(SPEC)).length === ls.files.length, 'sdk: zip() and siteZip()');
  ok((await local.sitePrompt(SPEC)) === (await http.sitePrompt(SPEC)) && (await local.sitePreview(SPEC)) === (await http.sitePreview(SPEC)), 'sdk: sitePrompt() and sitePreview()');
  const out = tmp('write');
  const w = await local.write(ls, out);
  ok(w.files === ls.files.length && fs.existsSync(path.join(out, 'package.json')) && fs.existsSync(path.join(out, 'src', 'App.jsx')), 'sdk: write() puts the project in the folder');
  await rejects(local.write({ folder: 'x', files: [{ path: '../evil.txt', content: 'x' }] }, out), 400, 'unsafe_path', 'sdk: write() refuses paths outside the folder');
  ok(!fs.existsSync(path.join(out, '..', 'evil.txt')), 'sdk: nothing was written outside');
  for (const c of [local, http]) {
    await rejects(c.code('hero-centered', { style: 'slop' }), 400, 'slop_not_available', `sdk (${c.mode}): slop is refused`);
    await rejects(c.layout('nope'), 404, 'unknown_layout', `sdk (${c.mode}): unknown design`);
    await rejects(c.code('hero-centered', { target: 'flutter' }), 501, 'target_not_available', `sdk (${c.mode}): flutter is not available yet`);
  }
  await rejects(createClient({ baseUrl: 'http://127.0.0.1:9/api/v1' }).styles(), 0, 'network_error', 'sdk: an unreachable API is a network_error');
  srv.close();
}
{
  // the static JSON build, then the SDK reading it
  const out = tmp('static');
  execFileSync(process.execPath, [path.join(root, 'tools/build-api.mjs'), '--out', out, '--no-handler'], { stdio: 'pipe' });
  const api = path.join(out, 'api/v1'), read = (f) => JSON.parse(fs.readFileSync(path.join(api, f), 'utf8'));
  ok(fs.readdirSync(path.join(api, 'layouts')).length === LAYOUTS && read('layouts.json').total === LAYOUTS, `static: layouts.json and ${LAYOUTS} detail files`);
  ok(fs.readdirSync(path.join(api, 'prompts')).length === LAYOUTS * 2 && fs.readFileSync(path.join(api, 'prompts/hero-centered.md'), 'utf8').startsWith('# Build'), 'static: two prompts per design');
  ok(read('index.json').static === true && read('index.json').counts.designs === E.totalDesigns() && read('styles.json').length === E.STYLES.length, 'static: index, styles');
  ok(read('layouts/hero-centered.json').links.prompt === 'prompts/hero-centered.md' && read('openapi.json').openapi === '3.1.0', 'static: detail links and openapi.json');
  const llms = fs.readFileSync(path.join(out, 'llms.txt'), 'utf8'), full = fs.readFileSync(path.join(out, 'llms-full.txt'), 'utf8');
  ok(llms.startsWith('# anotherlibrary') && llms.includes('prompts/{id}.md') && full.includes('`hero-centered`') && full.length > llms.length, 'static: llms.txt and llms-full.txt');
  ok(/Access-Control-Allow-Origin: \*/.test(fs.readFileSync(path.join(out, '_headers'), 'utf8')), 'static: _headers allows CORS');
  ok(!fs.readdirSync(path.join(api, 'layouts')).some((f) => /slop/.test(f)) && !JSON.stringify(read('styles.json')).includes('slop'), 'static: no slop anywhere');

  const srv = createServer({ site: out, base: '/dynamic/v9' }); // a different base, so /api/v1/*.json falls through to the files
  const port = await listen(srv);
  const st = createClient({ baseUrl: `http://127.0.0.1:${port}/api/v1`, static: true }), local = createClient();
  ok(st.mode === 'static' && (await st.layouts({ family: 'hero' })).map((x) => x.id).join() === (await local.layouts({ family: 'hero' })).map((x) => x.id).join(), 'sdk static: layouts(family)');
  ok((await st.layouts({ q: 'pricing' }))[0].id === (await local.layouts({ q: 'pricing' }))[0].id && (await st.layouts()).length === LAYOUTS, 'sdk static: search and paging run in the client');
  ok((await st.layout('hero-centered')).id === 'hero-centered' && (await st.styles()).length === E.STYLES.length && (await st.info()).static === true, 'sdk static: layout(), styles(), info()');
  ok((await st.families({ group: 'marketing' })).every((f) => f.group === 'marketing'), 'sdk static: families(group)');
  ok((await st.prompt('hero-centered')) === (await local.prompt('hero-centered')) && (await st.prompt('hero-centered', { level: 'short' })) === (await local.prompt('hero-centered', { level: 'short' })), 'sdk static: default-look prompts equal the live ones');
  await rejects(st.prompt('hero-centered', { style: 'aurora' }), 501, 'static_mode', 'sdk static: a custom look needs the engine');
  await rejects(st.code('hero-centered'), 501, 'static_mode', 'sdk static: code() needs the engine');
  await rejects(st.site(SPEC), 501, 'static_mode', 'sdk static: site() needs the engine');
  await rejects(st.layout('nope'), 404, 'not_found', 'sdk static: a missing file is an error');
  srv.close();

  // the Node server shows the static files in the same place as the live routes
  const both = createServer({ site: out });
  const bport = await listen(both), bu = (p) => `http://127.0.0.1:${bport}${p}`;
  const sf = await fetch(bu('/api/v1/layouts.json'));
  ok(sf.status === 200 && sf.headers.get('access-control-allow-origin') === '*' && (await sf.json()).total === LAYOUTS, 'server: static JSON next to the live routes');
  ok((await (await fetch(bu('/api/v1/prompts/hero-centered.md'))).text()).startsWith('# Build') && /markdown/.test((await fetch(bu('/api/v1/prompts/hero-centered.short.md'))).headers.get('content-type')), 'server: static prompts');
  ok(Array.isArray((await (await fetch(bu('/api/v1/styles'))).json())) && (await fetch(bu('/api/v1/layouts/hero-centered/code?target=react'))).status === 200, 'server: live routes still answer');
  ok((await fetch(bu('/llms.txt'))).status === 200 && (await fetch(bu('/api/v1/layouts/nope.json'))).status === 404, 'server: llms.txt, and a missing static file is a 404');
  both.close();
}

// ---- CLI ---------------------------------------------------------------------------------------------------------------------------------
{
  const cli = (...args) => spawnSync(process.execPath, [path.join(root, 'bin/anotherlibrary.mjs'), ...args], { encoding: 'utf8', cwd: tmp('cwd') });
  const j = (r) => JSON.parse(r.stdout);
  ok(cli('--version').stdout.trim() === core.VERSION, 'cli: --version');
  ok(/Usage: anotherlibrary/.test(cli('--help').stdout) && cli().status === 0, 'cli: help');
  const list = cli('list', '--family', 'pricing', '--json');
  ok(list.status === 0 && j(list).length === core.layouts({ family: 'pricing' }).total && j(list)[0].family === 'pricing', 'cli: list --json');
  ok(/pricing-three-plain/.test(cli('list', '--q', 'plans highlighted').stdout), 'cli: list --q');
  ok(/designs    48/.test(cli('show', 'pricing-three-plain').stdout), 'cli: show');
  for (const c of ['families', 'groups', 'styles', 'colorways', 'targets', 'presets']) ok(cli(c).status === 0 && cli(c, '--json').stdout.trim().startsWith('['), `cli: ${c}`);
  const code = cli('code', 'hero-centered', '--target', 'svelte', '--file', 'HeroCentered.svelte');
  ok(code.status === 0 && code.stdout === core.code('hero-centered', { target: 'svelte' }).files[0].code, 'cli: code --file prints exactly the file');
  const cdir = tmp('code');
  ok(cli('code', 'hero-centered', '--target', 'react', '--out', cdir).status === 0 && fs.existsSync(path.join(cdir, 'HeroCentered.jsx')) && fs.existsSync(path.join(cdir, 'hero-centered.css')), 'cli: code --out writes every file');
  ok(cli('prompt', 'hero-centered', '--level', 'short').stdout.trim() === core.prompt('hero-centered', { level: 'short' }).trim(), 'cli: prompt');
  ok(cli('preview', 'hero-centered', '--mode', 'dark').stdout.startsWith('<!doctype html>'), 'cli: preview');
  const sdir = path.join(tmp('site'), 'lumen'), zf = path.join(tmp('zipout'), 'l.zip');
  const built = cli('site', '--sections', 'nav-simple,hero-centered,footer-minimal', '--name', 'Lumen', '--target', 'html', '--mode', 'both', '--out', sdir, '--zip', zf);
  ok(built.status === 0 && fs.existsSync(path.join(sdir, 'index.html')) && fs.existsSync(path.join(sdir, 'PROMPT.md')) && zipNames(new Uint8Array(fs.readFileSync(zf))).includes('lumen/index.html'), 'cli: site --out --zip');
  ok(cli('site', '--sections', 'nav-simple', '--out', sdir).status === 2 && cli('site', '--sections', 'nav-simple', '--out', sdir, '--force').status === 0, 'cli: refuses a non-empty folder unless --force');
  ok(/Section 1 of/.test(cli('site', '--preset', 'saas', '--seed', '7', '--prompt').stdout), 'cli: site --prompt');
  const rnd = cli('random', '--seed', '9');
  ok(rnd.status === 0 && j(rnd).sections.length >= 3 && j(rnd).seed === '9', 'cli: random prints a spec');
  const rdir = path.join(tmp('rnd'), 'x');
  ok(cli('random', '--seed', '9', '--target', 'react', '--out', rdir).status === 0 && fs.existsSync(path.join(rdir, 'package.json')), 'cli: random --out builds it');
  const slop = cli('code', 'hero-centered', '--style', 'slop');
  ok(slop.status === 1 && /slop/.test(slop.stderr) && !slop.stdout, 'cli: slop is refused');
  ok(cli('nope').status === 2 && cli('code').status === 2 && cli('site').status === 2, 'cli: usage errors exit with 2');
  ok(cli('code', 'hero-centered', '--target', 'flutter').status === 1, 'cli: unavailable target exits with 1');
}

fs.rmSync(siteDir, { recursive: true, force: true });
console.log(fails ? `\n${fails} FAILED` : '\nall api tests passed');
process.exit(fails ? 1 : 0);
