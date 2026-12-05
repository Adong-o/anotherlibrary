// Static lint for layouts: tree rules (accessibility, valid nesting, namespacing) and CSS rules
// (tokens only, mobile first, no raw colors). Returns [{ level: 'error' | 'warn', msg }].
import { walk, classesOf, VOID } from '../src/engine/tree.mjs';
import { ATOMS } from '../src/engine/css.mjs';
import { parse, declarations } from '../src/engine/cssutil.mjs';
import { FAMILIES } from '../src/layouts/families.mjs';

const ATOM_CLASSES = new Set();
for (const a of ATOMS) for (const m of a.css.matchAll(/\.(al-[\w-]+)/g)) ATOM_CLASSES.add(m[1]);
const PART_CLASSES = new Set(['on', 'soft', 'k', 's', 'c']); // emitted by engine parts (mock UI, code)
const ROOT_TAGS = new Set(['section', 'header', 'footer', 'div', 'nav', 'aside', 'main', 'article', 'form']);
const BLOCKS_IN_P = new Set(['div', 'ul', 'ol', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'section', 'article', 'aside', 'table', 'form', 'hr', 'pre', 'blockquote', 'header', 'footer', 'nav', 'figure', 'details', 'dl', 'fieldset']);
// Class and id names that content blockers (ad, cookie and annoyance lists) hide on sight. A layout that uses them would
// vanish for people with a blocker, in the library and in the code they export.
const BLOCKED_WORD = /(^|-)(ad|ads|adv|advert|advertisement|sponsor|sponsored|promo|popup|popups|cookie|cookies|consent|gdpr|adsbox|adblock)(-|$)/i;
// Markup an app screen may use if it is going to be converted to React Native and Flutter.
const NATIVE_TAGS = new Set(['section', 'img', 'header', 'footer', 'nav', 'main', 'article', 'aside', 'div', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'a', 'button', 'label', 'input', 'textarea', 'small', 'b', 'strong', 'em', 'time', 'svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'g', 'form']);
const NAMED = /\b(white|black|red|blue|green|gray|grey|orange|yellow|purple|pink|brown|cyan|magenta|navy|teal|silver|gold|maroon|lime|aqua|olive|indigo|violet|crimson|coral|salmon|tan|ivory|beige)\b/;

export function lintLayout(layout, tree, rootClass) {
  const out = [];
  const err = (msg) => out.push({ level: 'error', msg });
  const warn = (msg) => out.push({ level: 'warn', msg });
  const fam = FAMILIES.find((f) => f.id === layout.family);
  const prefix = fam.prefix + '-';

  const isNative = !!fam.native;
  // ---------- metadata
  if (typeof layout.blurb !== 'string' || layout.blurb.length < 40 || layout.blurb.length > 240) err('blurb is required: one sentence, 40-240 characters, describing this design (it becomes the search text and the page description)');
  else if (/lorem|ipsum/i.test(layout.blurb)) err('blurb must not contain lorem ipsum');
  if (BLOCKED_WORD.test(layout.id)) err(`layout id "${layout.id}" contains a word content blockers hide (ad, promo, popup, cookie, consent, sponsor...); rename it`);
  if (!Array.isArray(layout.tags) || layout.tags.length < 2) warn('add 2-5 tags');
  else if (layout.tags.some((t) => !/^[a-z0-9][a-z0-9-]*$/.test(t))) err('tags must be lowercase words (a-z, 0-9, hyphen)');

  // ---------- tree
  if (!ROOT_TAGS.has(tree.t)) err(`root <${tree.t}> not allowed; use one of ${[...ROOT_TAGS].join(', ')}`);
  const rootLocal = (tree.a.class || '').split(/\s+/).filter((c) => c && !c.startsWith('al-'));
  if (rootLocal.length) err(`root element must not carry local classes (${rootLocal.join(', ')}); style the root with top-level declarations in css`);
  const ids = new Map();
  const refs = [];
  const labelFor = new Set();
  const h1s = [];
  let order = [];
  walk(tree, (n, parent) => {
    const inPhoto = n.t === 'img' && parent && ((parent.t === 'figure' && /(^|\s)al-photo(\s|$)/.test(parent.a.class || '')) || (parent.t === 'span' && /(^|\s)al-avatar(\s|$)/.test(String(parent.a.class || '').replace(/,/g, ' '))));
    if (['script', 'style', 'iframe', 'object', 'embed', 'link', 'meta', 'img', 'video', 'audio', 'canvas'].includes(n.t) && !inPhoto) err(`<${n.t}> is not allowed (use photo(), ph(), mock() or svg)`);
    if (inPhoto) { if (!('alt' in n.a)) err('photo <img> needs alt'); if (!/^https:\/\//.test(n.a.src || '')) err('photo <img> needs an https src'); }
    for (const [k, v] of Object.entries(n.a)) {
      if (/^on/i.test(k)) err(`inline handler ${k} not allowed`);
      if (k === 'href' && (v === '#' || v === '' || /^javascript:/i.test(v))) err(`href="${v}" is not allowed; use a real anchor like #pricing or /signup`);
      if (k === 'style' && /#[0-9a-f]{3,8}\b|rgb|hsl/i.test(v)) err('inline style must not contain colors');
      if (k === 'id') { if (ids.has(v)) err(`duplicate id ${v}`); ids.set(v, n); if (!v.startsWith(rootClass)) err(`id "${v}" must come from c.id() (prefix ${rootClass})`); }
      if (['for', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'popovertarget', 'list'].includes(k)) v.split(/\s+/).forEach((x) => refs.push([k, x]));
      if (k === 'for') labelFor.add(v);
    }
    if (isNative && !NATIVE_TAGS.has(n.t)) err(`<${n.t}> is not native-safe (app screens are exported to React Native and Flutter; allowed: ${[...NATIVE_TAGS].slice(0, 22).join(' ')} ...)`);
    if (isNative && (n.a.popover !== undefined || n.a['popovertarget'] !== undefined)) err('popovers are not native-safe in app screens; draw the sheet or dialog open');
    if (n.t === 'a' && !n.a.href) err('<a> needs href');
    if (n.t === 'button' && !n.a.type) err('<button> needs type="button" or "submit"');
    if (n.t === 'input' && !n.a.type) err('<input> needs type');
    if (n.t === 'svg' && n.a.role === 'img' && !n.a['aria-label']) err('svg role="img" needs aria-label');
    if (n.t === 'details' && n.c[0]?.t !== 'summary') err('<details> must start with <summary>');
    if (n.t === 'li' && !['ul', 'ol'].includes(parent?.t)) err('<li> must be a direct child of ul/ol');
    if ((n.t === 'ul' || n.t === 'ol') && n.c.some((c) => typeof c === 'string' || c.t !== 'li')) err(`<${n.t}> children must all be <li>`);
    if (n.t === 'tr' && !['thead', 'tbody', 'tfoot'].includes(parent?.t)) err('<tr> must sit inside thead/tbody/tfoot');
    if (n.t === 'p' && n.c.some((c) => typeof c !== 'string' && BLOCKS_IN_P.has(c.t))) err('<p> cannot contain block elements (the browser would split it)');
    if (parent && ['a', 'button'].includes(parent.t) && ['a', 'button'].includes(n.t)) err(`<${n.t}> inside <${parent.t}> is invalid`);
    if (n.t === 'label' && parent?.t === 'label') err('nested labels');
    if (n.t === 'h1') h1s.push(n);
    if (/^h[1-6]$/.test(n.t)) order.push(Number(n.t[1]));
    if (n.a.popover !== undefined && !n.a.id) err('popover needs an id');
    if (n.a.popover !== undefined && !n.a.role) warn('popover should have role="dialog" (or menu)');
    for (const c of n.c) if (typeof c === 'string' && /undefined|NaN|\[object/.test(c)) err(`bad text "${c.slice(0, 40)}"`);
  });
  for (const [k, x] of refs) if (!ids.has(x)) err(`${k}="${x}" points at a missing id`);
  if (h1s.length > 1) err('more than one <h1>');
  if (h1s.length && !layout.pageLevel && !['hero', 'empty', 'auth', 'blog', 'app', 'contact', 'team'].includes(layout.family)) warn('<h1> in a section layout; sections usually start at <h2>');
  for (let i = 1; i < order.length; i++) if (order[i] - order[i - 1] > 1) { warn(`heading level jumps from h${order[i - 1]} to h${order[i]}`); break; }

  // accessible names for form controls
  walk(tree, (n, parent) => {
    if (!['input', 'select', 'textarea'].includes(n.t)) return;
    if (['hidden', 'submit', 'button', 'reset'].includes(n.a.type)) return;
    const named = n.a['aria-label'] || n.a['aria-labelledby'] || (n.a.id && labelFor.has(n.a.id));
    let inLabel = false; walk(tree, (m) => { if (m.t === 'label' && m.c.includes(n)) inLabel = true; });
    if (!named && !inLabel) err(`<${n.t}${n.a.type ? ` type=${n.a.type}` : ''}> has no accessible name (label[for], wrapping label or aria-label)`);
  });

  // classes
  const tail = new Set();
  const cls = classesOf(tree);
  for (const c of cls) {
    if (c.startsWith('al-')) { if (!ATOM_CLASSES.has(c) && c !== rootClass) err(`unknown atom class ${c} (typo?)`); continue; }
    if (PART_CLASSES.has(c)) continue;
    if (!c.startsWith(prefix)) err(`local class "${c}" must start with "${prefix}"`);
    if (BLOCKED_WORD.test(c)) err(`class "${c}" contains a word content blockers hide (ad, promo, popup, cookie, consent, sponsor...); rename it`);
    tail.add(c);
  }

  // ---------- css
  let items;
  const cssSrc = layout.css + '\n' + (layout.motion || '');
  try { items = parse(cssSrc); } catch (e) { err('css parse failed: ' + e.message); return out; }
  const open = (cssSrc.match(/\{/g) || []).length, close = (cssSrc.match(/\}/g) || []).length;
  if (open !== close) err(`css braces unbalanced ({=${open} }=${close})`);
  const selText = [];
  const collect = (list) => { for (const x of list) { if (x.k === 'rule') selText.push(x.sel); if (x.items) collect(x.items); } };
  collect(items);
  for (const { text, chain } of declarations(items)) {
    const m = /^([^:]+):\s*([\s\S]*)$/.exec(text); if (!m) continue;
    const prop = m[1].trim().toLowerCase(); const val = m[2];
    const where = `${chain.join(' ').slice(0, 40) || ':root'} { ${prop} }`;
    const stripped = val.replace(/var\(--[\w-]+/g, 'var(');
    if (/!important/.test(val)) err(`!important in ${where}`);
    if (!/^(-webkit-)?mask/.test(prop)) { // mask gradients may use #000 as an alpha mask
      if (/#[0-9a-f]{3,8}\b/i.test(stripped) || /\b(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\(/i.test(stripped) || /(^|[\s,(])color\(/i.test(stripped)) err(`raw color in ${where}: ${val.slice(0, 50)}`);
      else if (/^(color|background|background-color|border|border-color|outline|fill|stroke|box-shadow|text-shadow|border-top|border-bottom|border-left|border-right|background-image|accent-color|caret-color)$/.test(prop) && NAMED.test(stripped.replace(/color-mix\([^)]*\)/g, ''))) err(`named color in ${where}: ${val.slice(0, 50)}`);
    }
    if (prop === 'font-size' && /\d+px/.test(val)) err(`font-size in px (${where}); use rem/em/clamp`);
    if (prop === 'font-family' && !/var\(--al-font/.test(val)) err(`font-family must use var(--al-font-*) (${where})`);
    if (prop === 'font' && /\d+(px|rem)?\s*\/?[\d.]*\s+["'a-zA-Z]/.test(val) && !/var\(--al-font/.test(val)) err(`font shorthand needs var(--al-font-*) (${where})`);
    if ((prop === 'width' || prop === 'min-width') && /^\d{3,}px$/.test(val.trim()) && parseFloat(val) >= 320) err(`fixed ${prop}: ${val} (${where}); use max-width, min() or rem`);
    if (prop === 'border-radius' && /(^|\s)\d*\.?\d+px/.test(val) && !/^(0|999+px|9999px)/.test(val.trim()) && !/var\(--al-radius/.test(val)) err(`border-radius px literal (${where}); use var(--al-radius*)`);
    if (isNative && chain.length) { // top-level declarations style the preview wrapper around the phone, which is not exported to native
      if (prop === 'display' && /grid/.test(val)) err(`display: ${val.trim()} in ${where}: app screens are flexbox only (React Native and Flutter have no grid)`);
      if (/^grid|^column|^float$|^clip-path$|^backdrop-filter$|^mix-blend-mode$|^writing-mode$|^content$|^-webkit-mask|^mask/.test(prop)) err(`${prop} in ${where} is not native-safe`);
      if (prop === 'position' && /sticky|fixed/.test(val)) err(`position: ${val.trim()} in ${where} is not native-safe (use absolute inside the screen, or flex)`);
    }
    if (prop === 'transition' && /^all\b/.test(val.trim())) warn(`transition: all in ${where}`);
    if (prop === 'position' && /fixed/.test(val)) warn(`position: fixed in ${where} (breaks inside previews and containers)`);
    if (prop === 'z-index' && Math.abs(parseInt(val, 10)) > 100) warn(`z-index ${val} in ${where}`);
    if (prop === 'height' && /^\d{3,}px$/.test(val.trim())) warn(`fixed height ${val} in ${where}`);
  }
  if (isNative) for (const sel of selText) if (/::?(before|after|marker|first-line|first-letter)/.test(sel)) err(`pseudo-element in "${sel.slice(0, 40)}": app screens are exported to native code, so every visible thing must be a real element`);
  const atRules = []; const walkAt = (list) => { for (const x of list) { if (x.k === 'at') atRules.push(x); if (x.items) walkAt(x.items); } }; walkAt(items);
  for (const a of atRules) {
    if (a.name === 'media' && /max-width|max-height/.test(a.prelude)) err(`@media ${a.prelude}: author mobile first with min-width`);
    if (a.name === 'media' && /\d+px/.test(a.prelude)) warn(`@media ${a.prelude}: prefer em breakpoints (40em, 48em, 64em)`);
    if (['import', 'font-face', 'property'].includes(a.name)) err(`@${a.name} is not allowed in a layout`);
  }
  if (/url\(\s*['"]?https?:/i.test(cssSrc)) err('remote url() in css');
  if (layout.motion && /(^|[^\w-])(rise|fade|pop)\b/.test('') ) warn('');
  // dead / unstyled classes (warnings)
  const cssClasses = new Set(); for (const s of selText) for (const m of s.matchAll(/\.([a-z][\w-]*)/g)) cssClasses.add(m[1]);
  // `optional: ['x-y']` lists classes whose element only appears for some content (for example a duration that a trade does not have).
  const optional = new Set(layout.optional || []);
  for (const c of cssClasses) if (!c.startsWith('al-') && !cls.has(c) && !PART_CLASSES.has(c) && !optional.has(c)) warn(`css targets .${c} but no element has it`);
  for (const c of tail) if (!cssClasses.has(c)) warn(`class ${c} is used but never styled`);
  return out;
}
