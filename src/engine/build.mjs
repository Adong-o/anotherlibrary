// Registries (layouts, families, styles) and build(): one design = layout + style + mode + overrides.
import { LAYOUTS, FAMILIES, GROUPS } from '../layouts/index.mjs';
import { walk } from './tree.mjs';
import { STYLES } from '../styles/index.mjs';
import SLOP, { SLOP_ID } from '../styles/slop.mjs';
import { slopify, slopContrast, SLOP_TELLS } from './slop.mjs';
import { resolveTokens } from './tokens.mjs';
import { buildCss } from './css.mjs';
import { setCopy } from './copy.mjs';
import { applyEdits, isEdited } from './edit.mjs';
import { emit, previewDoc, TARGETS, fontsLink, fullPage, pascal, cssOf, MOTION_NOTE, hasAuthForm, extrasOf } from './emit.mjs';

export { LAYOUTS, FAMILIES, GROUPS, STYLES, SLOP, SLOP_ID, SLOP_TELLS, TARGETS, emit, previewDoc, fontsLink, fullPage, pascal, cssOf, MOTION_NOTE, hasAuthForm, extrasOf };
export { tokensCss } from './css.mjs';
export * as color from './color.mjs';
export { COLOR_KEYS, COLOR_LABELS, FONT_FAMILIES, resolveTokens, googleFontsUrl } from './tokens.mjs';
export { setCopy } from './copy.mjs';
export * from './edit.mjs';

const byId = new Map(LAYOUTS.map((l) => [l.id, l]));
const famById = new Map(FAMILIES.map((f) => [f.id, f]));
const styleById = new Map(STYLES.map((s) => [s.id, s]));
styleById.set(SLOP_ID, SLOP); // reachable by id for the joke switch only; STYLES (the library, the counts, the exports) never includes it
export const getLayout = (id) => byId.get(id);
export const getFamily = (id) => famById.get(id);
/** True for a build made with the joke style. Exporters must refuse these. */
export const isSlop = (b) => !!(b && b.styleDef && b.styleDef.slop);
export const getStyle = (id) => styleById.get(id);

/** 'aurora-dark' -> ['aurora', 'dark'] */
export const splitKey = (key) => { const m = /^(.*)-(light|dark)$/.exec(key); return m ? [m[1], m[2]] : [key, 'light']; };
export const styleKeys = () => STYLES.flatMap((s) => ['light', 'dark'].map((m) => `${s.id}-${m}`));
export const totalDesigns = () => LAYOUTS.length * STYLES.length * 2;
/** Layouts that ship an animated copy next to the static one. */
export const animatedCount = () => LAYOUTS.filter((l) => l.motion).length;

/**
 * Build one design (static CSS in .css, the optional animation in .motionCss; pass { motion: true } to emit/previewDoc/cssOf for the animated copy). opts: { style, mode, overrides: {colors, fonts, radiusScale}, copy: 'lorem'|'sample', brand }
 * Returns the tree, resolved tokens, CSS and font info. Use emit(b, target) for source files.
 */
export function build(layoutId, opts = {}) {
  const layout = byId.get(layoutId);
  if (!layout) throw new Error(`Unknown layout "${layoutId}"`);
  let { style = STYLES[0].id, mode = 'light' } = opts;
  if (opts.key) [style, mode] = splitKey(opts.key);
  const styleDef = styleById.get(style);
  if (!styleDef) throw new Error(`Unknown style "${style}"`);
  // slop is the one look with copy of its own (buzzwords, invented people), whatever was asked for; nothing else can use that copy
  setCopy({ mode: styleDef.slop ? 'slop' : (opts.copy === 'slop' ? 'lorem' : opts.copy || 'lorem'), brand: opts.brand || 'Brand', industry: opts.industry || (famById.get(layout.family) || {}).industry || '' });
  const rootClass = `al-${layout.id}`;
  let tree = layout.build({ root: rootClass, id: (n) => `${rootClass}-${n}` });
  tree.a.class = [rootClass, tree.a.class].filter(Boolean).join(' ');
  // the person's edits (words, removed elements and icons, swapped photos) are applied to the tree, so every output follows them. Slop ignores them.
  let slopTells = null;
  if (styleDef.slop) ({ tree, tells: slopTells } = slopify(tree, layout, { brand: opts.brand || 'Brand' }));
  else if (isEdited(opts.edit) || opts.mark) tree = applyEdits(tree, opts.edit, { mark: !!opts.mark, sec: opts.sec || 0 });
  const tokens = resolveTokens(styleDef, mode, opts.overrides || {});
  let hasThemeToggle = false; walk(tree, (n) => { if (n.a['data-theme-toggle']) hasThemeToggle = true; });
  const altTokens = (hasThemeToggle || opts.both) ? resolveTokens(styleDef, mode === 'dark' ? 'light' : 'dark', opts.overrides || {}) : null;
  const { css, motionCss, svelteCss, svelteMotionCss, fonts, fontsUrl } = buildCss({ layout: styleDef.slop ? { ...layout, css: `${layout.css || ''}\n${slopContrast(layout.css)}` } : layout, rootClass, tokens, tree, style: styleDef, altTokens });
  return { layout, family: famById.get(layout.family), slop: !!styleDef.slop, slopTells, styleDef, mode, rootClass, tree, tokens, altTokens, hasThemeToggle, css, motionCss, svelteCss, svelteMotionCss, hasMotion: !!motionCss, fonts, fontsUrl };
}
