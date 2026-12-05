// The API core: plain functions from plain arguments to plain data.
// The HTTP handler, the static JSON build, the JavaScript SDK and the CLI all call these, so the four can never disagree.
// Nothing in here touches the network, the disk or the clock, and nothing keeps state between calls.
//
// Every function takes the same loose option bags a URL query string can carry (strings are fine) and validates them,
// so a typo is a clear ApiError with a code and the valid values instead of a silent default.
import * as E from '../engine/index.mjs';
import { NATIVE_READY } from '../engine/native/index.mjs';
import { SITE } from '../../site/config.mjs';
import pkg from '../../package.json' with { type: 'json' };
import { ApiError } from './errors.mjs';
import { str, clean, clip, flag, given, pageOf } from './search.mjs';

export const API = 'v1';
export const VERSION = pkg.version;
export const LIMITS = { page: 200, pageDefault: 50, sections: 60, bodyBytes: 1000000, name: 60, text: 80 };
export const LEVELS = ['exact', 'short'];
export const MODES = ['light', 'dark'];
export const COPIES = ['lorem', 'sample'];
export const NATIVE_TARGETS = [
  { id: 'reactnative', name: 'React Native', short: 'React Native' },
  { id: 'flutter', name: 'Flutter', short: 'Flutter' },
];

export { ApiError };
const bad = (code, message, extra) => new ApiError(400, code, message, extra);
const missing = (code, message, extra) => new ApiError(404, code, message, extra);
const notReady = (what) => new ApiError(501, 'target_not_available', `${what} export is not available yet. Web targets: ${E.TARGETS.map((t) => t.id).join(', ')}.`, { valid: E.TARGETS.map((t) => t.id) });

// ---- small helpers ----------------------------------------------------------------------------------------------------------------
export { flag };
const same = (a, b) => a.toLowerCase() === b.toLowerCase();

/** A small seeded random generator (mulberry32), so ?seed=42 always returns the same site. */
export function rng(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- reference lists --------------------------------------------------------------------------------------------------------------
const famCount = new Map();
const count = (family) => {
  if (!famCount.size) for (const l of E.LAYOUTS) famCount.set(l.family, (famCount.get(l.family) || 0) + 1);
  return famCount.get(family) || 0;
};

export function groups() {
  return E.GROUPS.map((g) => {
    const fams = E.FAMILIES.filter((f) => f.group === g.id && count(f.id));
    return { id: g.id, name: g.name, blurb: g.blurb, icon: g.icon, families: fams.length, layouts: fams.reduce((n, f) => n + count(f.id), 0) };
  }).filter((g) => g.layouts);
}

export function families(o = {}) {
  const group = str(o.group);
  if (group && !E.GROUPS.some((g) => g.id === group)) throw missing('unknown_group', `No group "${clip(group)}". See GET /groups.`, { valid: E.GROUPS.map((g) => g.id) });
  return E.FAMILIES.filter((f) => (!group || f.group === group) && (flag(o.all) || count(f.id)))
    .map((f) => ({ id: f.id, name: f.name, group: f.group, icon: f.icon, blurb: f.blurb, count: count(f.id) }));
}

const SWATCH = ['bg', 'surface', 'fg', 'muted', 'border', 'accent', 'accentFg', 'accent2'];
const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
export function styles() {
  return E.STYLES.map((s) => ({ id: s.id, name: s.name, tagline: s.tagline, fonts: { ...s.fonts }, light: pick(s.light, SWATCH), dark: pick(s.dark, SWATCH) }));
}

export function colorways() {
  return E.COLORWAYS.map((c) => ({ id: c.id, name: c.name, mood: c.mood, light: { ...c.light }, dark: { ...c.dark } }));
}

export function targets() {
  return [
    ...E.TARGETS.map((t) => ({ id: t.id, name: t.name, short: t.short, kind: 'web', available: true })),
    ...NATIVE_TARGETS.map((t) => ({ ...t, kind: 'app', available: NATIVE_READY })),
  ];
}

export function presets() {
  return [...E.WEB_PRESETS.map((p) => [p, 'web']), ...E.APP_PRESETS.map((p) => [p, 'app'])].map(([p, kind]) => ({
    id: p.id, name: p.name, kind, blurb: p.blurb, industry: p.industry || '', sections: p.sections.map((s) => (typeof s === 'string' ? s : `${s.family}:${s.role}`)), brands: [...(p.brands || [])],
    ready: E.resolveSections(p, () => 0.5).length,
  }));
}

export function info() {
  const phone = E.LAYOUTS.filter((l) => (E.getFamily(l.family) || {}).group === 'mobile').length;
  return {
    name: SITE.name, tagline: SITE.tagline, version: VERSION, api: API, license: SITE.license || 'MIT', repository: SITE.repo,
    counts: {
      designs: E.totalDesigns(), layouts: E.LAYOUTS.length, families: families().length, groups: groups().length, styles: E.STYLES.length, modes: 2,
      colorways: E.COLORWAYS.length, targets: E.TARGETS.length, animated: E.animatedCount(), phone,
    },
    note: 'A design is a layout in one style and one mode: layouts x styles x 2. The slop style is never counted or served.',
  };
}

// ---- the design index -------------------------------------------------------------------------------------------------------------
let INDEX;
const item = (l) => {
  const f = E.getFamily(l.family) || {};
  return { id: l.id, name: l.name, family: l.family, category: f.name || l.family, group: f.group || '', blurb: l.blurb, tags: [...(l.tags || [])], ...(l.author ? { author: { name: l.author.name, ...(l.author.url ? { url: l.author.url } : {}) } } : {}), animated: !!l.motion, phone: f.group === 'mobile' };
};
const index = () => INDEX || (INDEX = E.LAYOUTS.map(item));

/** Every design as a flat list (used by the static JSON build). */
export const allLayouts = () => index().map((x) => ({ ...x, tags: [...x.tags] }));

/** A page of designs. Filters: family, group, tag, q (every word must match), animated, phone. Pages: limit (max 200) and cursor (from the previous page's `next`). */
export function layouts(o = {}) {
  const family = str(o.family), group = str(o.group);
  if (family && !E.getFamily(family)) throw missing('unknown_family', `No category "${clip(family)}". See GET /families.`, { valid: families({ all: true }).map((f) => f.id) });
  if (group && !E.GROUPS.some((g) => g.id === group)) throw missing('unknown_group', `No group "${clip(group)}". See GET /groups.`, { valid: E.GROUPS.map((g) => g.id) });
  return pageOf(index(), o, { max: LIMITS.page, dflt: LIMITS.pageDefault });
}

const layoutOf = (id) => {
  const l = E.getLayout(str(id));
  if (!l) throw missing('unknown_layout', `No design with the id "${clip(str(id))}". Search with GET /layouts?q=...`);
  return l;
};

/** Links are relative to the API base. The static build passes its own file names. */
export const links = (id, kind = 'http') => (kind === 'static'
  ? { self: `layouts/${id}.json`, prompt: `prompts/${id}.md`, promptShort: `prompts/${id}.short.md` }
  : { self: `layouts/${id}`, code: `layouts/${id}/code`, prompt: `layouts/${id}/prompt`, promptShort: `layouts/${id}/prompt?level=short`, preview: `layouts/${id}/preview` });

/** One design with everything you can ask of it. */
export function layout(id, o = {}) {
  const l = layoutOf(id), it = item(l);
  return {
    ...it,
    styles: E.STYLES.map((s) => s.id), modes: [...MODES], designs: E.STYLES.length * MODES.length,
    targets: E.TARGETS.map((t) => t.id), nativeTargets: it.phone ? NATIVE_TARGETS.map((t) => ({ id: t.id, available: NATIVE_READY })) : [],
    related: index().filter((x) => x.family === l.family && x.id !== l.id).map((x) => x.id).slice(0, 12),
    links: links(l.id, o.static ? 'static' : 'http'),
  };
}

// ---- looks: style, mode, colorway and the few overrides a URL can carry -----------------------------------------------------------
const SLOP_MSG = 'The slop style is a joke that only exists in the website preview. It is never available through the API, the SDK or the CLI.';
const isSlopName = (s) => /^slop(-|$)/i.test(s);

function targetOf(v) {
  const alias = { next: 'nextjs', 'next.js': 'nextjs', webcomponents: 'wc', 'web-components': 'wc', native: 'wc', leptos: 'rust', vanilla: 'html', js: 'html', rn: 'reactnative', 'react-native': 'reactnative' };
  let t = str(v).toLowerCase() || 'html';
  t = alias[t] || t;
  if (E.TARGETS.some((x) => x.id === t)) return t;
  if (NATIVE_TARGETS.some((x) => x.id === t)) throw notReady(NATIVE_TARGETS.find((x) => x.id === t).name);
  throw bad('unknown_target', `Unknown target "${clip(t)}". Use one of: ${E.TARGETS.map((x) => x.id).join(', ')}.`, { valid: E.TARGETS.map((x) => x.id) });
}
export const targetId = targetOf;

function colorwayOf(v) {
  const cw = str(v);
  if (!cw) return '';
  const hit = E.COLORWAYS.find((c) => same(c.id, cw));
  if (!hit) throw bad('unknown_colorway', `Unknown colorway "${clip(cw)}". See GET /colorways.`, { valid: E.COLORWAYS.map((c) => c.id) });
  return hit.id;
}

function styleOf(v) {
  const s = str(v);
  if (!s) return E.STYLES[0].id;
  if (isSlopName(s)) throw bad('slop_not_available', SLOP_MSG);
  const hit = E.STYLES.find((x) => same(x.id, s));
  if (!hit) throw bad('unknown_style', `Unknown style "${clip(s)}". See GET /styles.`, { valid: E.STYLES.map((x) => x.id) });
  return hit.id;
}

const hexOf = (v, what) => {
  const s = str(v), hx = E.color.normHex(s.startsWith('#') ? s : `#${s}`);
  if (!hx) throw bad('invalid_color', `${what} must be a hex color such as 0f766e or #0f766e.`);
  return hx;
};
const radiusOf = (v) => {
  const n = Number(v);
  if (!(n >= 0 && n <= 3)) throw bad('invalid_radius', 'radius must be a number from 0 to 3 (1 is the style default).');
  return n;
};

/** One validated look. Throws ApiError for anything unknown, and always for the slop style. */
export function look(o = {}) {
  let style = str(o.style), mode = str(o.mode).toLowerCase();
  if (!style && given(o.key)) { const [s, m] = E.splitKey(str(o.key)); style = s; mode = mode || m; }
  style = styleOf(style);
  mode = mode || 'light';
  if (!MODES.includes(mode)) throw bad('invalid_mode', 'mode must be "light" or "dark".', { valid: MODES });
  const colorway = colorwayOf(o.colorway ?? o.cw);
  const overrides = {};
  if (colorway) overrides.byMode = { light: E.colorwayColors(colorway, 'light', style), dark: E.colorwayColors(colorway, 'dark', style) };
  if (given(o.accent)) { const hx = hexOf(o.accent, 'accent'); overrides.colors = { accent: hx, accentFg: E.color.readableOn(hx) }; }
  if (given(o.radius)) { const r = radiusOf(o.radius); if (r !== 1) overrides.radiusScale = r; }
  const copy = str(o.copy).toLowerCase() || 'lorem';
  if (!COPIES.includes(copy)) throw bad('invalid_copy', 'copy must be "lorem" or "sample".', { valid: COPIES });
  const brand = clip(clean(str(o.brand)), LIMITS.name) || 'Brand';
  return { style, mode, colorway, overrides, copy, brand, motion: flag(o.motion), key: `${style}-${mode}` };
}

function make(id, o) {
  const l = layoutOf(id), lk = look(o);
  const b = E.build(l.id, { key: lk.key, overrides: lk.overrides, copy: lk.copy, brand: lk.brand });
  if (E.isSlop(b)) throw bad('slop_not_available', SLOP_MSG);
  return { b, lk };
}
const summary = (id, lk, extra = {}) => ({ layout: id, style: lk.style, mode: lk.mode, colorway: lk.colorway, motion: lk.motion, copy: lk.copy, ...extra });

// ---- code, prompt, preview --------------------------------------------------------------------------------------------------------
/** Source files for one design in one target and look: { layout, target, style, mode, ..., files: [{ name, lang, code, note? }] }. */
export function code(id, o = {}) {
  const target = targetOf(o.target), { b, lk } = make(id, o);
  const files = E.emit(b, target, { motion: lk.motion }).map((f) => ({ name: f.name, lang: f.lang, code: f.code, ...(f.note ? { note: f.note } : {}) }));
  return summary(b.layout.id, lk, { target, files });
}

/** One file out of a code() result: matches the full name or just the part after the last slash. */
export function pickFile(files, name) {
  const want = str(name), hit = files.find((f) => f.name === want) || files.find((f) => f.name.split('/').pop() === want);
  if (!hit) throw missing('unknown_file', `This target has no file "${clip(want)}".`, { files: files.map((f) => f.name) });
  return hit;
}

/** The AI prompt for a design: exact (every value, so the result matches) or short (the brief). */
export function prompt(id, o = {}) {
  const target = targetOf(o.target), level = str(o.level).toLowerCase() || 'exact';
  if (!LEVELS.includes(level)) throw bad('invalid_level', 'level must be "exact" or "short".', { valid: LEVELS });
  const { b, lk } = make(id, o);
  return E.promptFor(b, { target, level, motion: lk.motion });
}

/** A complete HTML page of one design, for an iframe. Fonts come from Google Fonts; photos hotlink the Unsplash CDN. */
export function preview(id, o = {}) {
  const { b, lk } = make(id, o);
  const script = flag(o.script) || ['modal', 'drawers', 'toasts'].includes(b.layout.family);
  return E.previewDoc(b, { fontsHref: b.fontsUrl || 'data:text/css,', script, motion: lk.motion });
}

// ---- whole sites ------------------------------------------------------------------------------------------------------------------
const SITE_MODES = ['light', 'dark', 'both'];
function cleanOverrides(ov) {
  if (!given(ov)) return {};
  if (typeof ov !== 'object' || Array.isArray(ov)) throw bad('invalid_overrides', 'overrides must be an object: { colors, fonts, radiusScale }.');
  const out = {};
  if (given(ov.colors)) {
    if (typeof ov.colors !== 'object' || Array.isArray(ov.colors)) throw bad('invalid_overrides', 'overrides.colors must be an object of hex colors.');
    out.colors = {};
    for (const [k, v] of Object.entries(ov.colors)) {
      if (!E.COLOR_KEYS.includes(k)) throw bad('invalid_overrides', `Unknown color "${clip(k)}". Colors: ${E.COLOR_KEYS.join(', ')}.`, { valid: E.COLOR_KEYS });
      out.colors[k] = hexOf(v, `overrides.colors.${k}`);
    }
    if (out.colors.accent && !out.colors.accentFg) out.colors.accentFg = E.color.readableOn(out.colors.accent);
  }
  if (given(ov.fonts)) {
    if (typeof ov.fonts !== 'object' || Array.isArray(ov.fonts)) throw bad('invalid_overrides', 'overrides.fonts must be an object: { display, body, mono }.');
    out.fonts = {};
    for (const [k, v] of Object.entries(ov.fonts)) {
      if (!['display', 'body', 'mono'].includes(k)) throw bad('invalid_overrides', `Unknown font role "${clip(k)}". Roles: display, body, mono.`);
      if (!E.FONT_FAMILIES.includes(String(v))) throw bad('unknown_font', `Unknown font "${clip(String(v))}".`, { valid: E.FONT_FAMILIES });
      out.fonts[k] = String(v);
    }
  }
  if (given(ov.radiusScale)) out.radiusScale = radiusOf(ov.radiusScale);
  return out;
}

/** Validate and normalise a site spec (the JSON body of POST /sites). Returns exactly what the engine needs and nothing else. */
export function spec(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw bad('invalid_spec', 'Send a JSON object: { "name": "Lumen", "target": "react", "style": "plain", "mode": "light", "sections": [{ "layout": "hero-centered" }] }.');
  const kind = str(raw.kind) || 'web';
  if (kind !== 'web' && kind !== 'app') throw bad('invalid_kind', 'kind must be "web" or "app".');
  if (kind === 'app' && !NATIVE_READY) throw notReady('Mobile app (React Native and Flutter)');
  const target = targetOf(raw.target), style = styleOf(raw.style);
  const mode = str(raw.mode).toLowerCase() || 'light';
  if (!SITE_MODES.includes(mode)) throw bad('invalid_mode', 'mode must be "light", "dark" or "both".', { valid: SITE_MODES });
  const copy = str(raw.copy).toLowerCase() || 'lorem';
  if (!COPIES.includes(copy)) throw bad('invalid_copy', 'copy must be "lorem" or "sample".', { valid: COPIES });
  const industry = str(raw.industry);
  if (industry && !E.INDUSTRIES[industry]) throw bad('unknown_industry', `Unknown industry "${clip(industry)}".`, { valid: Object.keys(E.INDUSTRIES) });
  if (!Array.isArray(raw.sections) || !raw.sections.length) throw bad('invalid_spec', 'sections must be a list with at least one { "layout": "<id>" }. Find ids with GET /layouts.');
  if (raw.sections.length > LIMITS.sections) throw bad('too_many_sections', `A site can have at most ${LIMITS.sections} sections.`);
  const seen = new Set();
  const sections = raw.sections.map((s, i) => {
    const id = str(typeof s === 'string' ? s : s && s.layout);
    if (!id) throw bad('invalid_spec', `sections[${i}] needs a "layout" id.`);
    if (!E.getLayout(id)) throw bad('unknown_layout', `sections[${i}]: no design with the id "${clip(id)}". Search with GET /layouts?q=...`);
    if (seen.has(id)) throw bad('duplicate_section', `"${id}" is used twice. Each section can appear once per page.`);
    seen.add(id);
    const out = { layout: id };
    if (s && typeof s === 'object' && given(s.style)) out.key = `${styleOf(s.style)}-${mode === 'dark' ? 'dark' : 'light'}`;
    return out;
  });
  const overrides = cleanOverrides(raw.overrides);
  const colorway = colorwayOf(raw.colorway ?? raw.cw);
  if (colorway) overrides.byMode = { light: E.colorwayColors(colorway, 'light', style), dark: E.colorwayColors(colorway, 'dark', style) };
  const name = clip(clean(str(raw.name)), LIMITS.name) || 'My site';
  return {
    name, kind, target, style, mode, sections, overrides, copy, industry, motion: raw.motion === undefined || raw.motion === '' ? true : flag(raw.motion), auth: flag(raw.auth), ...E.detailsOf(raw),
    ...(given(raw.description) ? { description: clip(clean(str(raw.description)), 200) } : {}),
  };
}

const wrap = async (fn) => {
  try { return await fn(); } catch (e) {
    if (e instanceof ApiError) throw e;
    throw bad('invalid_spec', e && e.message ? String(e.message) : 'The site could not be built from this spec.');
  }
};

/** The project as files: { name, folder, target, files: [{ path, content }] }. Includes README.md, LICENSE, CREDITS.md and the AI prompts (PROMPT.md and PROMPT.exact.md). */
export async function site(raw) {
  const s = spec(raw);
  return wrap(async () => {
    const p = await E.makeProject(s);
    return { name: p.name, folder: p.folder, target: p.target, files: p.files };
  });
}

/** The project as a zip: { name, folder, filename, files, bytes: Uint8Array }. */
export async function siteZip(raw) {
  const p = await site(raw);
  return { name: p.name, folder: p.folder, filename: `${p.folder}.zip`, files: p.files.length, bytes: E.zipFiles(p.files) };
}

const modeOfSite = (s) => (s.mode === 'dark' ? 'dark' : 'light');
const buildSections = (s) => s.sections.map((sec) => E.build(sec.layout, { key: sec.key || `${s.style}-${modeOfSite(s)}`, overrides: s.overrides, copy: s.copy, brand: s.name, industry: s.industry, both: s.mode === 'both' }));

/** The AI prompt for a whole site: the brief, then one section prompt per layout, in page order. level: short (default) or exact. */
export function sitePrompt(raw, o = {}) {
  const s = spec(raw), level = str(o.level ?? (raw && raw.level)).toLowerCase() || 'short';
  if (!LEVELS.includes(level)) throw bad('invalid_level', 'level must be "exact" or "short".', { valid: LEVELS });
  return wrap(() => E.promptForSite(buildSections(s), { name: s.name, target: s.target, level, motion: s.motion, mode: s.mode }));
}

/** One HTML page with every section, for an iframe. */
export function sitePreview(raw) {
  const s = spec(raw), fonts = new Set();
  for (const sec of s.sections) {
    const [st] = sec.key ? E.splitKey(sec.key) : [s.style];
    for (const f of Object.values(E.resolveTokens(E.getStyle(st), modeOfSite(s), s.overrides)._fontNames)) fonts.add(f);
  }
  return wrap(() => E.siteDoc(s, { fontsHref: E.googleFontsUrl([...fonts]) }));
}

/** A random site spec, ready to POST to /sites. Never the slop style. The same seed always gives the same site. */
export function random(o = {}) {
  const kind = str(o.kind) || 'web';
  if (kind !== 'web' && kind !== 'app') throw bad('invalid_kind', 'kind must be "web" or "app".');
  if (kind === 'app' && !NATIVE_READY) throw notReady('Mobile app (React Native and Flutter)');
  const preset = str(o.preset);
  if (preset && !E.getPreset(preset)) throw missing('unknown_preset', `No site preset "${clip(preset)}". See GET /presets.`, { valid: presets().map((p) => p.id) });
  const seed = str(o.seed) ? clip(str(o.seed), 40) : String(Math.floor(Math.random() * 1e9));
  const r = E.randomSite({ kind, preset: preset || undefined, rnd: rng(seed) });
  return { name: r.name, kind, preset: r.preset, industry: r.industry, target: 'html', style: r.style, mode: r.mode, ...(r.cw ? { colorway: r.cw } : {}), sections: r.sections, motion: true, copy: r.copy || 'lorem', seed };
}
