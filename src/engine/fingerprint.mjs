// "Do we already have this design?" A fingerprint of a design and a way to compare two of them. It works on a layout of the library or on HTML + CSS
// somebody pastes in, in Node (the CLI, CI) and in the browser (the Check page), with no dependencies.
//
// A fingerprint is made of three things that survive renaming classes, rewording text, wrapping things in extra divs and changing colors:
//   structure   the shape of the markup: which kinds of element sit inside which, and in what order (hashed paths and sibling runs)
//   rules       how it is laid out in CSS: grid or flex, number of columns, sticky or absolute, gradients, blur, breakpoints...
//   content     the mix: how many headings, buttons, images, list items, form fields
// similarity() gives each as 0..1 and one score. About 0.85 and up means "we already have this".
import { VOID } from './tree.mjs';

// ---------------------------------------------------------------- parse HTML ----------------------------------------------------------------
const RAW = new Set(['script', 'style', 'textarea', 'title']);
/** A forgiving HTML parser: { t, a, c } nodes like the engine's own tree. Enough for components; not a browser. */
export function parseHtml(src) {
  const root = { t: 'root', a: {}, c: [] };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|([^<]+|<)/g;
  let m;
  while ((m = re.exec(String(src))) !== null) {
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) { // closing tag: pop to the matching open tag, if there is one
      const name = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].t === name) { stack.length = i; break; }
    } else if (m[2]) {
      const name = m[2].toLowerCase(), a = {};
      for (const at of m[3].matchAll(/([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) a[at[1].toLowerCase()] = at[2] ?? at[3] ?? at[4] ?? true;
      const node = { t: name, a, c: [] };
      top().c.push(node);
      if (RAW.has(name) && !m[4]) { // keep raw text (style, script) as one child so it can be read, and skip to the closing tag
        const end = new RegExp(`</${name}\\s*>`, 'i'); end.lastIndex = 0;
        const rest = String(src).slice(re.lastIndex), cut = rest.search(end);
        node.c.push(cut < 0 ? rest : rest.slice(0, cut));
        re.lastIndex += cut < 0 ? rest.length : cut + rest.slice(cut).match(end)[0].length;
      } else if (!VOID.has(name) && !m[4]) stack.push(node);
    } else if (m[5] && m[5].trim()) top().c.push(m[5].replace(/\s+/g, ' ').trim());
  }
  return root;
}

/** Everything inside <style> elements of a parsed document, joined. */
export function styleOf(tree) {
  const out = [];
  const walk = (n) => { if (typeof n === 'string') return; if (n.t === 'style') out.push(n.c.join('')); n.c.forEach(walk); };
  walk(tree);
  return out.join('\n');
}

// ---------------------------------------------------------------- structure -----------------------------------------------------------------
const TAG = {
  h1: 'h', h2: 'h', h3: 'h', h4: 'h', h5: 'h', h6: 'h', p: 'p', blockquote: 'p', pre: 'p',
  span: 's', strong: 's', em: 's', b: 's', i: 's', small: 's', mark: 's', code: 's', abbr: 's', time: 's', sup: 's', sub: 's', cite: 's', q: 's', kbd: 's', br: '', hr: 'rule', wbr: '',
  div: 'box', section: 'sec', article: 'sec', aside: 'sec', main: 'sec', header: 'header', footer: 'footer', nav: 'nav', figure: 'box', figcaption: 'p', details: 'box', summary: 'p', dialog: 'box', fieldset: 'box', legend: 'p',
  ul: 'list', ol: 'list', menu: 'list', li: 'item', dl: 'list', dt: 'item', dd: 'item', form: 'form', label: 's',
  img: 'media', picture: 'media', video: 'media', canvas: 'media', iframe: 'media', audio: 'media', source: '', track: '', map: 'media', object: 'media',
  input: 'field', select: 'field', textarea: 'field', output: 's', progress: 'field', meter: 'field', datalist: '', option: '', optgroup: '',
  table: 'table', thead: 'table', tbody: 'table', tfoot: 'table', tr: 'row', th: 'cell', td: 'cell', caption: 'p', colgroup: '', col: '',
  a: 'a', button: 'btn', svg: 'media',
  style: '', script: '', link: '', meta: '', title: '', head: '', noscript: '', template: '', html: 'box', body: 'box', slot: 'box',
};
const hasClass = (n, re) => typeof (n.a && n.a.class) === 'string' && re.test(n.a.class);
function kind(n) {
  const t = TAG[n.t];
  if (t === undefined) return 'box'; // custom elements and anything unknown
  if (n.t === 'a' && (hasClass(n, /(^|[\s_-])(btn|button|cta)([\s_-]|$)/i) || n.a.role === 'button')) return 'btn';
  if (n.t === 'svg') { const w = parseFloat(n.a.width || (n.a.viewbox || n.a.viewBox || '').split(/[\s,]+/)[2] || 24); return hasClass(n, /icon/i) || w <= 40 ? 'icon' : 'media'; }
  if (n.t === 'div' && n.a.role === 'button') return 'btn';
  if (n.t === 'div' && hasClass(n, /(^|[\s_-])(btn|button)([\s_-]|$)/i)) return 'btn';
  if (n.t === 'input' && /^(hidden)$/.test(n.a.type || '')) return '';
  if (n.t === 'input' && /^(checkbox|radio)$/.test(n.a.type || '')) return 'check';
  return t;
}

/** Reduce a tree to the kinds that matter: drop noise, merge text runs, skip wrapper divs that only wrap one thing. */
function simplify(node) {
  if (typeof node === 'string') return /\S/.test(node) ? 't' : null;
  const k = kind(node);
  if (k === '' ) return null;
  if (node.t === 'svg') { // the inside of a drawing is not structure, but what it is drawn with tells a bar chart from a line chart
    const used = new Set(); const seen = (n) => { if (typeof n === 'string') return; if (/^(path|rect|circle|line|polyline|polygon|ellipse|text)$/.test(n.t)) used.add(n.t); n.c.forEach(seen); }; node.c.forEach(seen);
    return { k, c: [], svg: k === 'media' ? [...used].sort().join('+') : '' };
  }
  let kids = [];
  for (const c of node.c) {
    const s = simplify(c);
    if (s === null) continue;
    if (Array.isArray(s)) kids.push(...s); else kids.push(s);
  }
  // a text run is one thing, however many nodes it came from
  kids = kids.filter((x, i) => !(x === 't' && kids[i - 1] === 't'));
  if (k === 'box' && kids.length === 1 && typeof kids[0] !== 'string') return kids[0];   // a wrapper around one element
  if (k === 'box' && kids.length === 0) return null;                                    // an empty decoration
  if (k === 's' && kids.every((x) => x === 't')) return 't';                            // inline text is text
  return { k, c: kids };
}

const hash = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; };
const nm = (x) => (typeof x === 'string' ? x : x.k);

/** Hashed paths (a>b, a>b>c) and sibling runs (parent[a+b], parent[a+b+c]) of the simplified tree. maxDepth keeps only the top of the tree (the skeleton). */
function shingles(root, maxDepth = Infinity) {
  const set = new Set();
  const visit = (n, chain, depth = 0) => {
    const name = nm(n), here = [...chain, name].slice(-3);
    if (typeof n !== 'string' && n.svg) set.add(hash(`v:${n.svg}`));
    if (chain.length) { set.add(hash(`e:${chain[chain.length - 1]}>${name}`)); if (here.length === 3) set.add(hash(`p:${here.join('>')}`)); }
    if (typeof n === 'string') return;
    const kids = n.c.map(nm);
    for (let i = 0; i < kids.length; i++) {
      if (i + 1 < kids.length) set.add(hash(`s2:${name}[${kids[i]}+${kids[i + 1]}]`));
      if (i + 2 < kids.length) set.add(hash(`s3:${name}[${kids[i]}+${kids[i + 1]}+${kids[i + 2]}]`));
    }
    if (kids.length) set.add(hash(`f:${name}[${kids[0]}..${kids[kids.length - 1]}]`));
    if (depth < maxDepth) for (const c of n.c) visit(c, [...chain, name].slice(-3), depth + 1);
  };
  visit(root, []);
  return set;
}

const ROLES = ['h', 'p', 'btn', 'a', 'media', 'icon', 'list', 'item', 'field', 'check', 'form', 'table', 'row', 'nav', 'header', 'footer', 'sec', 't'];
function roles(root) {
  const v = Object.fromEntries(ROLES.map((r) => [r, 0]));
  const visit = (n) => { const name = nm(n); if (name in v) v[name]++; if (typeof n !== 'string') n.c.forEach(visit); };
  visit(root);
  return v;
}
/** "header › list › media": the first things you see going down the markup. */
function outline(root, depth = 3, width = 6) {
  const out = [];
  const visit = (n, d) => { if (typeof n === 'string' || d > depth) return; for (const c of n.c.slice(0, width)) { if (typeof c !== 'string' && c.k !== 'box') out.push(c.k); visit(c, d + 1); } };
  visit(root, 0);
  return out.slice(0, 12);
}

// ---------------------------------------------------------------- CSS rules -----------------------------------------------------------------
/** The layout decisions in a piece of CSS, as a set of short tokens ("grid", "cols:3", "pos:sticky", "blur"...). */
export function cssTokens(css) {
  const out = new Set();
  const src = String(css || '').replace(/\/\*[\s\S]*?\*\//g, ' ');
  const has = (re, tok) => { if (re.test(src)) out.add(tok); };
  has(/display\s*:\s*(inline-)?grid/i, 'grid'); has(/display\s*:\s*(inline-)?flex/i, 'flex'); has(/flex-direction\s*:\s*column/i, 'flex:col'); has(/flex-wrap\s*:\s*wrap/i, 'wrap');
  has(/grid-template-areas/i, 'areas'); has(/position\s*:\s*sticky/i, 'pos:sticky'); has(/position\s*:\s*fixed/i, 'pos:fixed'); has(/position\s*:\s*absolute/i, 'pos:absolute');
  has(/aspect-ratio/i, 'ratio'); has(/object-fit\s*:\s*cover/i, 'cover'); has(/overflow(-x)?\s*:\s*(auto|scroll)/i, 'hscroll'); has(/scroll-snap-type/i, 'snap');
  has(/backdrop-filter/i, 'blur'); has(/(linear|radial|conic)-gradient/i, 'gradient'); has(/box-shadow/i, 'shadow'); has(/border-radius\s*:\s*(999|9999|50%|100vmax)/i, 'pill');
  has(/text-align\s*:\s*center/i, 'center'); has(/(column-count|columns)\s*:/i, 'multicol'); has(/clip-path/i, 'clip'); has(/mix-blend-mode/i, 'blend');
  has(/@keyframes|animation\s*:/i, 'anim'); has(/transform\s*:/i, 'xform'); has(/translate\s*:/i, 'xform'); has(/<progress|appearance/i, 'native');
  for (const m of src.matchAll(/grid-template-columns\s*:\s*([^;}]+)/gi)) {
    const v = m[1];
    const rep = /repeat\(\s*(\d+)\s*,/.exec(v);
    if (/auto-(fit|fill)/.test(v)) out.add('cols:auto');
    else out.add(`cols:${Math.min(6, rep ? +rep[1] : v.trim().split(/\s+(?![^(]*\))/).length)}`);
  }
  for (const m of src.matchAll(/@media[^{]*\(\s*min-width\s*:\s*([\d.]+)(em|rem|px)/gi)) {
    const px = +m[1] * (m[2] === 'px' ? 1 : 16);
    out.add(`bp:${px < 600 ? 'sm' : px < 800 ? 'md' : px < 1000 ? 'lg' : 'xl'}`);
  }
  return out;
}

// ---------------------------------------------------------------- the fingerprint -----------------------------------------------------------
/** input: a { t, a, c } tree (an engine layout tree or parseHtml output), and the CSS that goes with it. */
export function fingerprint(tree, css = '') {
  const s = simplify(tree);
  const root = s === null ? { k: 'box', c: [] } : (typeof s === 'string' ? { k: 'box', c: [s] } : s);
  const sh = shingles(root), sk = shingles(root, 3);
  return { shingles: sh, skeleton: sk, roles: roles(root), outline: outline(root), css: cssTokens(css), size: sh.size };
}
/** From pasted HTML (a snippet or a whole page) and CSS. Styles inside the HTML are included. */
export function fingerprintHtml(html, css = '') {
  const tree = parseHtml(html);
  const body = (function find(n) { if (typeof n === 'string') return null; if (n.t === 'body') return n; for (const c of n.c) { const f = find(c); if (f) return f; } return null; })(tree) || tree;
  return fingerprint(body, `${css}\n${styleOf(tree)}`);
}

const jaccard = (a, b) => { if (!a.size && !b.size) return 1; let i = 0; const [s, l] = a.size < b.size ? [a, b] : [b, a]; for (const x of s) if (l.has(x)) i++; return i / (a.size + b.size - i); };
const cosine = (a, b) => { let d = 0, na = 0, nb = 0; for (const r of ROLES) { const x = Math.sqrt(a[r]), y = Math.sqrt(b[r]); d += x * y; na += x * x; nb += y * y; } return na && nb ? d / Math.sqrt(na * nb) : 0; };

const KIND_WORD = { h: 'heading', p: 'text', a: 'link', btn: 'button', icon: 'icon', media: 'image', list: 'list', item: 'list item', field: 'field', check: 'checkbox', form: 'form', table: 'table', row: 'row', cell: 'cell', nav: 'navigation', header: 'header', footer: 'footer', sec: 'section', rule: 'divider' };

/** How alike two fingerprints are. { score, structure, rules, content, reasons } all 0..1 (rules is null when there was no CSS to compare) except reasons (plain sentences). */
export function similarity(a, b) {
  // the skeleton (the first three levels) counts more than the fine detail: a copy with a simpler mock-up or other icons is still the same design
  const structure = 0.3 * jaccard(a.shingles, b.shingles) + 0.7 * jaccard(a.skeleton, b.skeleton), content = cosine(a.roles, b.roles);
  // no CSS to read on one side (a pasted snippet without styles): leave the layout rules out instead of counting them as a mismatch
  const noCss = !a.css.size || !b.css.size, rules = noCss ? null : jaccard(a.css, b.css);
  const score = noCss ? (0.62 * structure + 0.18 * content) / 0.8 : 0.62 * structure + 0.2 * rules + 0.18 * content;
  const reasons = [];
  const ao = a.outline.join(' › '), bo = b.outline.join(' › ');
  const lead = []; for (let i = 0; i < Math.min(a.outline.length, b.outline.length) && a.outline[i] === b.outline[i]; i++) lead.push(a.outline[i]);
  if (lead.length >= 3) reasons.push(`The same order of parts: ${lead.slice(0, 6).map((k) => KIND_WORD[k] || k).join(' › ')}`);
  const cols = (f) => [...f.css].find((x) => x.startsWith('cols:'));
  if (cols(a) && cols(a) === cols(b)) reasons.push(cols(a) === 'cols:auto' ? 'Both use a self-filling grid' : `Both use a ${cols(a).slice(5)}-column grid`);
  for (const [r, label] of [['btn', 'buttons'], ['media', 'images'], ['field', 'form fields'], ['item', 'list items'], ['h', 'headings']]) {
    if (a.roles[r] && a.roles[r] === b.roles[r]) reasons.push(`The same number of ${label} (${a.roles[r]})`);
  }
  for (const [tok, label] of [['pos:sticky', 'a sticky part'], ['blur', 'blurred glass'], ['gradient', 'gradients'], ['hscroll', 'a sideways scroller'], ['snap', 'scroll snapping'], ['anim', 'animation']]) {
    if (a.css.has(tok) && b.css.has(tok)) reasons.push(`Both use ${label}`);
  }
  void ao; void bo;
  return { score, structure, rules, content, reasons: reasons.slice(0, 5) };
}

/** 0.85 and up: we already have it. 0.68 to 0.85: close, the difference has to be clear. Below: new enough. Tuned on the library itself (tools/similar.mjs --stats). */
export const THRESHOLDS = { duplicate: 0.85, close: 0.68 };
export const verdictOf = (score) => (score >= THRESHOLDS.duplicate ? 'duplicate' : score >= THRESHOLDS.close ? 'close' : 'new');

/**
 * The closest designs in a library. library: [{ id, name, family, fp }] (see libraryFingerprints). Returns the best `limit` with their scores.
 * skip: ids to leave out (a layout checked against the others).
 */
export function nearest(fp, library, { limit = 5, skip = [] } = {}) {
  const scored = [];
  // The same structure dressed for another trade is not a different design: asking about one trade set design skips its siblings too.
  const own = new Set(library.filter((l) => l.skeleton && skip.includes(l.id)).map((l) => l.skeleton));
  for (const l of library) {
    if (skip.includes(l.id) || (l.skeleton && own.has(l.skeleton))) continue;
    scored.push({ id: l.id, name: l.name, family: l.family, skeleton: l.skeleton, ...similarity(fp, l.fp) });
  }
  scored.sort((x, y) => y.score - x.score);
  // Trade sets (barbershops, salons, bakeries...) re-theme the same designs: they count as one design, with `sets` saying how many trades share it.
  const seen = new Map(), out = [];
  for (const m of scored) {
    if (m.skeleton) {
      const first = seen.get(m.skeleton);
      if (first) { first.sets += 1; continue; }
      m.sets = 1; seen.set(m.skeleton, m);
    }
    out.push(m);
  }
  return out.slice(0, limit).map((m) => ({ ...m, verdict: verdictOf(m.score) }));
}

/** Fingerprints for a list of engine layouts. Cheap: no CSS is built and nothing is rendered. */
export function libraryFingerprints(layouts) {
  return layouts.map((l) => {
    const tree = l.build({ root: `al-${l.id}`, id: (n) => `al-${l.id}-${n}` });
    return { id: l.id, name: l.name, family: l.family, skeleton: l.skeleton, fp: fingerprint(tree, l.css || '') };
  });
}
