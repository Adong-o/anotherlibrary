// Small DOM and browser helpers shared by every page. No framework: pages build real elements with el().
import { icon } from '../src/engine/icon.mjs';
import { toHtml } from '../src/engine/emit-markup.mjs';

/**
 * el('div.card.wide#id', { class: 'x', style: {...}, onclick: fn, 'aria-label': 'y', hidden: false }, ...children)
 * Props: class (string | array | {name: bool}), style (string | object, custom properties allowed), on<event> functions,
 * html (innerHTML), ref (fn called with the element), booleans (true sets the attribute, false/null skips it).
 * Children: strings, numbers, nodes, arrays (flattened); falsy values are skipped.
 */
export function el(spec, props, ...kids) {
  const plain = props && typeof props === 'object' && !Array.isArray(props) && !(props instanceof Node);
  if (!plain) { if (props !== undefined && props !== null) kids.unshift(props); props = {}; }
  const tag = (/^[a-z][\w-]*/i.exec(spec) || ['div'])[0];
  const node = document.createElement(tag);
  const classes = [...spec.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
  const id = (/#([\w-]+)/.exec(spec) || [])[1];
  if (id) node.id = id;
  for (const [k, v] of Object.entries(props)) {
    if (v === false || v === null || v === undefined) continue;
    if (k === 'class') {
      if (typeof v === 'string') classes.push(v);
      else if (Array.isArray(v)) classes.push(...v.filter(Boolean));
      else for (const [c, on] of Object.entries(v)) if (on) classes.push(c);
    } else if (k === 'style') {
      if (typeof v === 'string') node.style.cssText = v;
      else for (const [p, val] of Object.entries(v)) node.style.setProperty(p.startsWith('--') ? p : p.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()), val);
    } else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'ref') v(node);
    else if (k === 'value' || k === 'checked' || k === 'selected' || k === 'disabled') node[k] = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  if (classes.length) node.className = classes.join(' ');
  append(node, kids);
  return node;
}

function append(node, kids) {
  for (const k of kids) {
    if (Array.isArray(k)) append(node, k);
    else if (k === null || k === undefined || k === false || k === true) continue;
    else node.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}

/** Replace the children of a parent. */
export const mount = (parent, ...kids) => { parent.replaceChildren(); append(parent, kids); return parent; };

/** A Lucide icon as an SVG element. Only icons that appear as 'name' strings in site/ or src/ are bundled. */
export function ico(name, size = 18, cls = '') {
  const t = document.createElement('template');
  t.innerHTML = toHtml(icon(name, { size, class: cls }));
  return t.content.firstElementChild;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function debounce(fn, ms = 120) { let t; const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; d.cancel = () => clearTimeout(t); return d; }
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
export const uid = (p = 'id') => `${p}-${Math.random().toString(36).slice(2, 8)}`;
export const slug = (s) => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'site';
export const fmt = (n) => new Intl.NumberFormat('en-US').format(n);
export const pick = (arr, rnd = Math.random) => arr[Math.floor(rnd() * arr.length)];
export function shuffle(arr, rnd = Math.random) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** Small deterministic random generator: seeded(42)() -> 0..1 */
export function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

/** localStorage that never throws. Values are JSON. Keys are prefixed with "al:". */
export const store = {
  get(key, fallback = null) { try { const v = localStorage.getItem('al:' + key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem('al:' + key, JSON.stringify(value)); } catch { /* private mode */ } },
  del(key) { try { localStorage.removeItem('al:' + key); } catch { /* ignore */ } },
};

export function toast(message, kind = 'ok') {
  let box = document.getElementById('site-toasts');
  if (!box) { box = el('div#site-toasts', { 'aria-live': 'polite' }); document.body.append(box); }
  const t = el('div.toast', { 'data-kind': kind, role: 'status' }, message);
  box.append(t);
  setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 300); }, 2200);
}

export async function copyText(text, message = 'Copied to clipboard') {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = el('textarea', { style: 'position:fixed;opacity:0', 'aria-hidden': 'true' }); ta.value = text;
    document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch { /* ignore */ } ta.remove();
  }
  toast(message);
}

/** Save a string, Blob or Uint8Array as a file download. */
export function download(filename, data, type = 'application/octet-stream') {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const url = URL.createObjectURL(blob);
  const a = el('a', { href: url, download: filename });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
