// Code languages: the list, the remembered choice, helpers, and the language slider used by the home page, the library and the component page.
//   const s = langSlider({ items: langsFor(false), value: 'react', onChange: (id, dir) => ... });  s.el  s.set('svelte')
import { el, ico } from '../util.mjs';
import { emit } from '../../src/engine/index.mjs';
import { emitNative } from '../../src/engine/native/index.mjs';

const KEY = 'al:lang';
const WEB = [['react', 'React'], ['nextjs', 'Next.js'], ['svelte', 'Svelte'], ['html', 'HTML, CSS, JS'], ['php', 'PHP'], ['rust', 'Rust (Leptos)'], ['wc', 'Web Components']];
const NAT = [['reactnative', 'React Native'], ['flutter', 'Flutter']];
const mk = (rows) => rows.map(([id, label]) => ({ id, label }));
export const isNativeLang = (id) => NAT.some((n) => n[0] === id);
/** The languages for a component: phone screens also get React Native and Flutter (first). */
export const langsFor = (phone = false) => mk(phone ? [...NAT, ...WEB] : WEB);
export const langLabel = (id) => (mk([...WEB, ...NAT]).find((l) => l.id === id) || { label: id }).label;

/** The remembered language (per browser), valid for this kind of component. */
export function getLang(phone = false) {
  let v = '';
  try { v = localStorage.getItem(KEY) || ''; } catch { /* storage can be blocked */ }
  return langsFor(phone).some((l) => l.id === v) ? v : (phone ? 'reactnative' : 'react');
}
export function setLang(id) { try { localStorage.setItem(KEY, id); } catch { /* ignore */ } }

/** Code files for a build in one language (React Native and Flutter are read from the rendered screen, so they are async). */
export async function codeFor(b, target, opts = {}) { return isNativeLang(target) ? emitNative(b, target, opts) : emit(b, target, opts); }

const COMMENT = (f) => (['html', 'svelte', 'php', 'xml'].includes(f.lang) ? `<!-- ${f.name} -->` : f.lang === 'css' ? `/* ${f.name} */` : f.lang === 'plain' ? `# ${f.name}` : `// ${f.name}`);
export const joinFiles = (files) => (files.length === 1 ? files[0].code : files.map((f) => COMMENT(f) + '\n' + f.code).join('\n\n'));

const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
/** A short horizontal slide for content that just changed language. dir: 1 = from the right, -1 = from the left. */
export function slide(node, dir = 1) {
  if (reduced() || !node.animate) return;
  node.animate([{ opacity: 0, transform: `translateX(${dir * 20}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
}

export function langSlider({ items, value, onChange, label = 'Language or framework' }) {
  let list = items, cur = value;
  const thumbEl = el('span.lslide__thumb', { 'aria-hidden': 'true' });
  const track = el('div.lslide__track', { role: 'tablist', 'aria-label': label }, thumbEl);
  const prev = el('button.lslide__nav', { type: 'button', 'aria-label': 'Earlier languages', onclick: () => by(-1) }, ico('chevron-left', 18));
  const next = el('button.lslide__nav', { type: 'button', 'aria-label': 'More languages', onclick: () => by(1) }, ico('chevron-right', 18));
  const root = el('div.lslide', prev, track, next);
  const tabs = () => [...track.querySelectorAll('.lslide__tab')];
  const by = (d) => track.scrollBy({ left: d * track.clientWidth * 0.7, behavior: reduced() ? 'auto' : 'smooth' });
  const edges = () => {
    const max = track.scrollWidth - track.clientWidth;
    root.classList.toggle('fits', max <= 2);
    root.classList.toggle('is-start', track.scrollLeft <= 2);
    root.classList.toggle('is-end', track.scrollLeft >= max - 2);
  };
  const place = (instant) => {
    const t = tabs().find((x) => x.dataset.id === cur);
    if (!t) return;
    if (instant) thumbEl.style.transition = 'none';
    thumbEl.style.width = t.offsetWidth + 'px';
    thumbEl.style.transform = `translateX(${t.offsetLeft}px)`;
    if (instant) { void thumbEl.offsetWidth; thumbEl.style.transition = ''; }
    const want = t.offsetLeft - (track.clientWidth - t.offsetWidth) / 2;
    if (track.scrollWidth > track.clientWidth + 2) track.scrollTo({ left: Math.max(0, want), behavior: instant || reduced() ? 'auto' : 'smooth' });
  };
  const mark = () => tabs().forEach((t) => { const on = t.dataset.id === cur; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  function pick(id, user) {
    if (id === cur) return;
    const dir = Math.sign(list.findIndex((l) => l.id === id) - list.findIndex((l) => l.id === cur)) || 1;
    cur = id; mark(); place(false);
    if (user) onChange(id, dir);
  }
  const draw = () => {
    track.replaceChildren(thumbEl, ...list.map((l, i) => el('button.lslide__tab', {
      type: 'button', role: 'tab', 'data-id': l.id, onclick: () => pick(l.id, true),
      onkeydown: (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : e.key === 'Home' ? -99 : e.key === 'End' ? 99 : 0;
        if (!d) return;
        e.preventDefault();
        const to = list[Math.max(0, Math.min(list.length - 1, d === -99 ? 0 : d === 99 ? list.length - 1 : i + d))];
        pick(to.id, true); tabs().find((x) => x.dataset.id === to.id).focus();
      },
    }, l.label)));
    mark(); requestAnimationFrame(() => { place(true); edges(); });
  };
  track.addEventListener('scroll', edges, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(() => { place(true); edges(); }).observe(track);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { place(true); edges(); });
  draw();
  return Object.assign(root, { set(id) { if (id !== cur) { cur = id; mark(); place(false); } }, setItems(next, v) { list = next; cur = v || cur; draw(); }, get value() { return cur; } });
}
