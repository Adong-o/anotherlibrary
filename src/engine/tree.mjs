// A tiny virtual DOM. Layouts build plain objects; every emitter (HTML, React, Svelte,
// Leptos, Web Component) walks the same tree, which is how the five targets stay identical.
//
//   element: { t: 'div', a: { class: 'x' }, c: [children] }      text: 'plain string'
//
// h('div.card#id', { 'aria-label': 'x' }, child, [child, child], null, 'text')

export const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
export const SVG_TAGS = new Set(['svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'g', 'defs', 'linearGradient', 'radialGradient', 'stop', 'clipPath', 'mask', 'use', 'text', 'tspan']);

const isNode = (x) => x && typeof x === 'object' && !Array.isArray(x) && typeof x.t === 'string';

function flat(list, out = []) {
  for (const k of list) {
    if (k === null || k === undefined || k === false || k === true) continue;
    if (Array.isArray(k)) flat(k, out);
    else if (typeof k === 'number') out.push(String(k));
    else out.push(k);
  }
  return out;
}

export function h(tag, attrs, ...kids) {
  if (attrs === undefined || attrs === null) attrs = {};
  else if (typeof attrs === 'string' || typeof attrs === 'number' || Array.isArray(attrs) || isNode(attrs)) { kids.unshift(attrs); attrs = {}; }
  const m = /^([a-zA-Z][\w-]*)((?:[.#][\w-]+)*)$/.exec(tag);
  if (!m) throw new Error(`h(): bad tag "${tag}"`);
  const a = {};
  const classes = [];
  for (const part of m[2].match(/[.#][\w-]+/g) || []) {
    if (part[0] === '.') classes.push(part.slice(1)); else a.id = part.slice(1);
  }
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class' || k === 'className') { classes.push(...[].concat(v).filter(Boolean).join(' ').split(/\s+/).filter(Boolean)); continue; }
    a[k] = v === true ? true : String(v);
  }
  const out = { t: m[1], a: {}, c: flat(kids) };
  if (classes.length) out.a.class = classes.join(' ');
  Object.assign(out.a, a);
  if (VOID.has(out.t) && out.c.length) throw new Error(`<${out.t}> is void and cannot have children`);
  return out;
}

export const isEl = isNode;

/** Visit every element (depth first). */
export function walk(node, fn, parent = null) {
  if (!isNode(node)) return;
  fn(node, parent);
  for (const k of node.c) walk(k, fn, node);
}

/** All class names used anywhere in the tree. */
export function classesOf(tree) {
  const set = new Set();
  walk(tree, (n) => { if (n.a.class) n.a.class.split(/\s+/).forEach((c) => set.add(c)); });
  return set;
}

export function clone(node) {
  if (!isNode(node)) return node;
  return { t: node.t, a: { ...node.a }, c: node.c.map(clone) };
}

/** Count elements, handy for stats and sanity checks. */
export function size(tree) { let n = 0; walk(tree, () => n++); return n; }
