// The edit model. A person changes words, removes elements (icons included), swaps or removes photos and relinks buttons;
// all of it is stored as one small JSON object and applied to the layout's element tree before anything is emitted, so the
// code in every language, the CSS (unused rules disappear), the prompt and the exported project always match what they see.
//
//   edit = { t: { '0.2.1:t0': 'New words' },       text, keyed by element path + text index
//            rm: ['0.3'],                           removed elements
//            img: { '0.1': { id } | { url, alt, by, page, source, sourceUrl } },   replaced photos
//            alt: { '0.1': 'Alt text' }, href: { '0.4': '#contact' },
//            icons (false drops every icon),
//            credits: 'hide' }                      visually hide photo credit labels (they stay in the markup)
//
// Paths count element children only: the root is 'r', its third element child is 'r.2'. They are taken from the layout as it
// was built, so removing one element never renumbers the others.
import { isEl } from './tree.mjs';
import { resolvePic, swapFigure } from './photos.mjs';

export const emptyEdit = () => ({ t: {}, rm: [], img: {}, alt: {}, href: {}, icons: true, credits: 'show' });
export function cleanEdit(e) {
  const o = { ...emptyEdit(), ...(e || {}) };
  for (const k of ['t', 'img', 'alt', 'href']) o[k] = { ...(o[k] || {}) };
  o.rm = [...new Set(o.rm || [])];
  return o;
}
export const editCount = (e) => !e ? 0 : Object.keys(e.t || {}).length + (e.rm || []).length + Object.keys(e.img || {}).length + Object.keys(e.alt || {}).length + Object.keys(e.href || {}).length + (e.icons === false ? 1 : 0) + (e.credits === 'hide' ? 1 : 0);
export const isEdited = (e) => editCount(e) > 0;

const NO_MARK = new Set(['html', 'head', 'body', 'style', 'script', 'title', 'meta', 'link']);
const has = (n, c) => new RegExp(`(^|\\s)${c}(\\s|$)`).test((n.a && n.a.class) || '');

/** Merge adjacent strings and drop empty ones, so every string child is exactly one text node in the page. */
function norm(n) {
  if (!isEl(n)) return n;
  const c = [];
  for (const k of n.c) {
    if (typeof k === 'string') { if (!k) continue; if (typeof c[c.length - 1] === 'string') c[c.length - 1] += k; else c.push(k); } else c.push(norm(k));
  }
  return { t: n.t, a: n.a, c };
}

/**
 * Apply an edit to a layout tree. Returns a new tree (the input is not changed).
 * opts.mark adds data-e (element path) to every element that can be selected, and data-sec to the root: used by the editor in previews only.
 */
export function applyEdits(tree, edit, { mark = false, sec = 0 } = {}) {
  const e = cleanEdit(edit);
  const rm = new Set(e.rm);
  const dropIcons = e.icons === false;

  const visit = (n, path, inSvg) => {
    if (path !== 'r' && rm.has(path)) return null;
    if (dropIcons && n.t === 'svg' && has(n, 'al-icon')) return null;

    if (n.t === 'figure' && has(n, 'al-photo')) {
      let fig = n;
      if (e.img[path]) { const pic = resolvePic(e.img[path]); if (pic) fig = swapFigure(n, pic); }
      const kids = fig.c.map((k) => {
        if (!isEl(k)) return k;
        let a = k.a;
        if (k.t === 'img' && e.alt[path] !== undefined) a = { ...a, alt: e.alt[path] };
        if (k.t === 'figcaption' && e.credits === 'hide' && !has(k, 'al-photo__credit--hide')) a = { ...a, class: `${a.class || ''} al-photo__credit--hide`.trim() };
        return a === k.a ? k : { ...k, a };
      });
      return { t: fig.t, a: { ...fig.a, ...(mark ? { 'data-e': path } : {}) }, c: kids };
    }

    const svg = inSvg || n.t === 'svg';
    const a = { ...n.a };
    if (n.t === 'a' && e.href[path] !== undefined) a.href = e.href[path];
    if (mark) {
      if (path === 'r') a['data-sec'] = String(sec);
      else if (!inSvg && !NO_MARK.has(n.t)) a['data-e'] = path;
    }
    const kids = [];
    let ti = 0, ei = 0;
    for (const k of n.c) {
      if (typeof k === 'string') {
        const v = e.t[`${path}:t${ti}`]; ti++;
        const s = v === undefined ? k : v;
        if (s) kids.push(s);
      } else {
        const out = visit(k, `${path}.${ei}`, svg); ei++;
        if (out) kids.push(out);
      }
    }
    // an icon tile left with nothing in it goes too
    if (dropIcons && has(n, 'al-ico') && !kids.length) return null;
    return { t: n.t, a, c: kids };
  };

  const root = norm(tree);
  return visit(root, 'r', false) || root;
}

/** Every piece of text in a built tree with its key, for the "Text" list in the editor. [{ key, text, tag }] */
export function textsOf(tree) {
  const out = [];
  const go = (n, path) => {
    if (!isEl(n)) return;
    let ti = 0, ei = 0;
    for (const k of n.c) {
      if (typeof k === 'string') { if (k.trim()) out.push({ key: `${path}:t${ti}`, text: k, tag: n.t }); ti++; } else go(k, `${path}.${ei++}`);
    }
  };
  go(norm(tree), 'r');
  return out;
}
