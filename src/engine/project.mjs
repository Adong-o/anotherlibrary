// Website generator back end: a SPEC (what the person picked) -> a whole preview page, or a project folder as files.
// STARTER VERSION: HTML only. The exporter work extends makeProject() to every target (see src/engine/EXPORT-CONTRACT.md).
//
//   spec = {
//     name: 'Acme Studio',            // site / brand name: <title>, brand text, zip and folder name
//     kind: 'web',                    // 'web' (sections of one page) | 'app' (phone screens, React Native / Flutter)
//     target: 'html',                 // 'html' | 'react' | 'nextjs' | 'svelte' | 'php' | 'rust' | 'wc'   (app: 'reactnative' | 'flutter')
//     style: 'plain', mode: 'light',  // a style id from STYLES and 'light' | 'dark' | 'both' ('both' adds the light/dark switch)
//     sections: [{ layout: 'hero-centered', key?: 'aurora-dark', overrides?: {...} }],   // page order; key / overrides win over the site wide ones
//     overrides: { colors: {...}, fonts: {...}, radiusScale: 1 },
//     motion: false, copy: 'lorem' | 'sample', auth: false,
//   }
import { build } from './build.mjs';
import { wire } from './wire.mjs';
import { cssOf, extrasOf, TARGETS, pascal, PREVIEW_JS } from './emit.mjs';
import { EDITOR_JS, EDITOR_CSS } from './editor-js.mjs';
import { creditsOf, creditsMarkdown } from './photos.mjs';
import { googleFontsUrl } from './tokens.mjs';
import { toHtml } from './emit-markup.mjs';
import { slug } from './slug.mjs';
import { promptForSite } from './prompt.mjs';
import { WEB_EXPORTERS, projectReadme, LICENSE } from './export-web.mjs';
import { makeAppProject, appDoc } from './native/project-app.mjs';
import RECIPES from './recipes.gen.mjs';

export const SITE_TARGETS = TARGETS;

const modeOf = (spec) => (spec.mode === 'dark' ? 'dark' : 'light');
const keyOf = (spec, s) => s.key || `${spec.style}-${modeOf(spec)}`;
/** Builds every section. When the page can switch light and dark (mode "both", or any section has the switch) every section gets both palettes. */
function buildAll(spec, slop, mark = false) {
  const make = (both) => spec.sections.map((s, i) => build(s.layout, {
    key: slop ? `slop-${modeOf(spec)}` : keyOf(spec, s), overrides: s.overrides || spec.overrides, copy: spec.copy || 'lorem', brand: spec.name || 'Brand', both,
    industry: spec.industry, edit: s.edit, mark, sec: i,
  }));
  const bs = make(false);
  return wire(spec.mode === 'both' || bs.some((b) => b.hasThemeToggle) ? make(true) : bs, spec);
}

/** Page level CSS: the page color follows the first section, and the alternate palette when the page can switch. */
function pageCss(bs) {
  const f = bs[0];
  if (!f) return 'body { margin: 0; }';
  let css = `html { color-scheme: ${f.tokens._mode}; }\nbody { margin: 0; background: ${f.tokens.bg}; }\n[id] { scroll-margin-top: 4.75rem; }\n@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }`;
  if (f.altTokens) css += `\nhtml[data-theme="${f.altTokens._mode}"] { color-scheme: ${f.altTokens._mode}; }\nhtml[data-theme="${f.altTokens._mode}"] body { background: ${f.altTokens.bg}; }`;
  return css;
}

/** One HTML document with every section, for the generator's live preview (sandboxed iframe srcdoc). slop: the joke style, preview only. */
export function siteDoc(spec, { slop = false, fontsHref = 'assets/fonts/fonts.css', editor = null } = {}) {
  if (spec.kind === 'app') return appDoc(spec, { slop, fontsHref });
  const bs = buildAll(spec, slop, !!editor);
  const base = bs[0] ? bs[0].tokens : { _mode: 'light', bg: '#fff' };
  const css = bs.map((b) => cssOf(b, { motion: !!spec.motion })).join('\n');
  return `<!doctype html><html lang="en" data-base="${base._mode}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(spec.name || 'Preview')}</title><link rel="stylesheet" href="${fontsHref}"><style>${pageCss(bs)}</style><style>${css}</style></head><body>${bs.map((b) => toHtml(b.tree)).join('\n')}<script>${PREVIEW_JS}</script>${editor ? `<style>${EDITOR_CSS}</style><script>window.__ALED=${JSON.stringify(editor === true ? {} : editor).replace(/</g, '\\u003c')}</script><script>${EDITOR_JS}</script>` : ''}</body></html>`;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** The project as files. Returns { name, folder, target, files: [{ path, content }], readme } (or a Promise of it: always `await` it; app projects read rendered screens). Never ships the joke style. */
export function makeProject(spec) {
  if (spec.kind === 'app') return makeAppProject(spec);
  if (spec.slop || /^slop/.test(spec.style || '') || (spec.sections || []).some((s) => /^slop/.test(s.key || ''))) throw new Error('Slop is view-only: it is never exported.');
  const target = spec.target || 'html', exporter = WEB_EXPORTERS[target];
  if (!exporter) throw new Error(`Unknown target "${target}"`);
  if (!spec.sections || !spec.sections.length) throw new Error('Add at least one section.');
  const ids = spec.sections.map((s) => s.layout), dup = ids.find((x, i) => ids.indexOf(x) !== i);
  if (dup) throw new Error(`"${dup}" is used twice. Each section can appear once per page.`);
  const bs = buildAll(spec, false), name = spec.name || 'My site', folder = slug(name), mode = spec.mode === 'both' ? 'both' : modeOf(spec);
  const extras = new Map();
  for (const b of bs) for (const f of extrasOf(b)) extras.set(f.name, f);
  if (mode === 'both' && !extras.has('theme.js')) extras.set('theme.js', { name: 'theme.js', lang: 'js', code: RECIPES['theme/theme.js'] });
  const ctx = { spec, name, desc: spec.description || `${name}, a website built with anotherlibrary.`, folder, mode, extras, motion: !!spec.motion,
    secs: bs.map((b) => ({ b, id: b.layout.id, P: pascal(b.layout.id) })), fontsUrl: googleFontsUrl([...new Set(bs.flatMap((b) => b.fonts))]), pageCss: pageCss(bs) };
  const files = [...exporter(ctx)];
  const readme = projectReadme(ctx, target);
  files.push({ path: 'README.md', content: readme }, { path: 'LICENSE', content: LICENSE() });
  const credits = creditsMarkdown(bs.flatMap((b) => creditsOf(b.tree)).filter((r, i, all) => all.findIndex((x) => x.src === r.src) === i), { name });
  if (credits) files.push({ path: 'CREDITS.md', content: credits });
  for (const level of ['short', 'exact']) {
    try { files.push({ path: level === 'short' ? 'PROMPT.md' : 'PROMPT.exact.md', content: promptForSite(bs, { name, target, level, motion: ctx.motion, mode }) }); } catch (e) { /* prompts are a bonus: never block the project */ }
  }
  return { name, folder, target, files: files.map((f) => ({ path: `${folder}/${f.path}`, content: f.content })), readme };
}
