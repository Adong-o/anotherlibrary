// Assembles the final CSS for one component: tokens, base, the atoms it actually uses,
// the style's overlay rules for those atoms, and the layout's own CSS, all scoped under
// `.al-<id>` with native CSS nesting.
//
// Every layout has two copies: the static CSS (`css`) and the animation that can be added on top
// (`motionCss`, from the layout's `motion` string and from atoms such as the marquee).
import { parse, print, hoistKeyframes, renameKeyframes, shake } from './cssutil.mjs';
import { BASE, ATOMS as CORE } from './atoms-core.mjs';
import { ATOMS_UI } from './atoms-ui.mjs';
import { ATOMS_MOBILE } from './atoms-mobile.mjs';
import { MOTION_FRAMES } from './motion.mjs';
import { autoMotionCss } from './automotion.mjs';
import { TOKEN_GROUPS, DERIVED, cssVar, googleFontsUrl } from './tokens.mjs';
import { classesOf, walk } from './tree.mjs';

export const ATOMS = [...CORE, ...ATOMS_UI, ...ATOMS_MOBILE];

const GROUP_NOTE = {
  Colors: 'Colors: edit these to restyle everything',
  Type: 'Type', Shape: 'Shape', Effects: 'Effects', Layout: 'Layout',
};

export function tokenItems(t) {
  const items = [];
  for (const [group, keys] of TOKEN_GROUPS) {
    items.push({ k: 'comment', text: GROUP_NOTE[group] });
    for (const k of keys) if (t[k] !== undefined) items.push({ k: 'decl', text: `${cssVar(k)}: ${t[k]}` });
  }
  items.push({ k: 'comment', text: 'Derived from the colors above' });
  for (const [k, v] of Object.entries(DERIVED)) items.push({ k: 'decl', text: `${cssVar(k)}: ${t[k] ?? v}` });
  items.push({ k: 'decl', text: `color-scheme: ${t._mode === 'dark' ? 'dark' : 'light'}` });
  return items;
}

/** The design tokens as one stylesheet, e.g. for the `tokens.css` of a generated project. */
export function tokensCss(t, selector = ':root') {
  return print([{ k: 'rule', sel: selector, items: tokenItems(t) }], 0, false) + '\n';
}

export function usedAtoms(tree) {
  const cls = [...classesOf(tree)];
  return ATOMS.filter((a) => cls.some((c) => a.test.test(c)));
}

/** Names used by `animation` / `animation-name` declarations anywhere in a rule list. */
function referencedFrames(list, out = new Set()) {
  for (const x of list) {
    if (x.k === 'decl' && /^animation(-name)?\s*:/.test(x.text)) x.text.replace(/[\w-]+/g, (w) => out.add(w));
    if (x.items) referencedFrames(x.items, out);
  }
  return out;
}

/**
 * Returns { css, motionCss, fonts, fontsUrl } for a component.
 * host: true puts tokens on :host (Web Component) so page CSS can override them.
 * withTokens: false leaves the custom properties out (a project defines them once in tokens.css).
 */
export function buildCss({ layout, rootClass, tokens, tree, style, host = false, withTokens = true, altTokens = null }) {
  const atoms = usedAtoms(tree);
  const root = [];
  const rules = [];
  const o = style.o || {};
  const classes = classesOf(tree);
  const tags = new Set(); walk(tree, (n) => tags.add(n.t));
  const sh = (css) => shake(parse(css), classes, tags);
  rules.push(...sh(BASE));
  for (const a of atoms) { rules.push(...sh(a.css)); if (o[a.id]) rules.push(...sh(o[a.id])); }
  if (o['*']) rules.push(...sh(o['*']));
  // rules that only matter when the markup uses a certain attribute (keeps exports free of unused selectors)
  let hasHidden = false, hasAuthError = false;
  walk(tree, (n) => { if (n.a.hidden) hasHidden = true; if (n.a['data-auth-error']) hasAuthError = true; });
  if (hasHidden) rules.push(...parse('[hidden] { display: none !important; }'));
  if (hasAuthError) rules.push(...parse('.al-help[data-auth-error] { color: var(--al-danger-ink); font-weight: 600; } .al-help[data-auth-error][data-kind="ok"] { color: var(--al-success-ink); }'));
  rules.push(...parse(layout.css || ''));
  let [frames, rest] = hoistKeyframes(rules);
  const referenced = referencedFrames(rest);
  frames = frames.filter((f) => referenced.has(f.prelude.trim()));
  renameKeyframes(frames, rest, rootClass);
  // everything that is a declaration at the top of base/atoms/layout goes first (printer does this)
  const top = [];
  if (host) top.push({ k: 'rule', sel: ':host', items: [{ k: 'decl', text: 'display: block' }, ...(withTokens ? tokenItems(tokens) : [])] });
  else if (withTokens) root.push(...tokenItems(tokens));
  root.push(...rest);
  top.push({ k: 'rule', sel: `.${rootClass}`, items: root });
  if (altTokens && withTokens) {
    // the other color mode, applied when <html data-theme="..."> says so (see theme.js)
    const same = new Set(tokenItems(tokens).filter((i) => i.k === 'decl').map((i) => i.text));
    const diff = tokenItems(altTokens).filter((i) => i.k === 'decl' && !same.has(i.text));
    top.push({ k: 'rule', sel: host ? `:host([data-theme="${altTokens._mode}"])` : `:root[data-theme="${altTokens._mode}"] .${rootClass}`, items: diff });
  }
  const isFrames = (x) => x.k === 'at' && /keyframes$/.test(x.name);
  // Svelte prunes selectors it cannot match statically ([aria-pressed="true"], [data-kind="ok"]...), so its copy
  // lives in a :global block. Everything is already namespaced under .al-<id>, so nothing leaks.
  const globalize = (list) => [...list.filter(isFrames).map((f) => ({ ...f, prelude: '-global-' + f.prelude.trim() })), { k: 'rule', sel: ':global', items: list.filter((x) => !isFrames(x)) }];
  const itemsAll = [...frames, ...top];
  const css = print(itemsAll, 0, false) + '\n';
  const svelteCss = print(globalize(itemsAll), 0, false) + '\n';

  // ---- the animated copy: atom motion + the layout's `motion` string, scoped the same way
  const mrules = [];
  for (const a of atoms) if (a.motion) mrules.push(...sh(a.motion));
  if (!layout.noAutoMotion) mrules.push(...parse(autoMotionCss(tree, layout.motion || '')));
  if (layout.motion) mrules.push(...parse(layout.motion));
  let motionCss = '', svelteMotionCss = '';
  if (mrules.length) {
    const [own, mrest] = hoistKeyframes(mrules);
    const have = new Set(own.map((f) => f.prelude.trim()));
    const pool = [...own, ...parse(MOTION_FRAMES).filter((f) => !have.has(f.prelude.trim()))];
    const used = referencedFrames(mrest);
    const mframes = pool.filter((f) => used.has(f.prelude.trim()));
    renameKeyframes(mframes, mrest, rootClass);
    const calm = { k: 'at', name: 'media', prelude: '(prefers-reduced-motion: reduce)', items: [{ k: 'rule', sel: '&, & *, & *::before, & *::after', items: [{ k: 'decl', text: 'animation: none !important' }, { k: 'decl', text: 'transition: none !important' }] }] };
    const mItems = [...mframes, { k: 'rule', sel: `.${rootClass}`, items: [{ k: 'decl', text: 'overflow-x: clip' }, ...mrest, calm] }];
    motionCss = print(mItems, 0, false) + '\n';
    svelteMotionCss = print(globalize(mItems), 0, false) + '\n';
  }

  const fonts = [tokens._fontNames.display, tokens._fontNames.body];
  if (css.includes('var(--al-font-mono)')) fonts.push(tokens._fontNames.mono);
  return { css, motionCss, svelteCss, svelteMotionCss, fonts: [...new Set(fonts)], fontsUrl: googleFontsUrl(fonts) };
}
