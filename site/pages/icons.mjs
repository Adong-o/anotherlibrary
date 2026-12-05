// The icon library: every Lucide icon (ISC), searchable, with copy-ready code for each target and a download basket.
// The data (assets/icons-data.js, about 600 KB) is a classic script loaded the first time this page opens, so it also works from file://.
import { el, ico, mount, debounce, fmt, download, toast, store } from '../util.mjs';
import { setQuery } from '../router.mjs';
import { codeBlock } from '../ui/code.mjs';
import { ICON_TARGETS, iconCode, svgFile, spriteFile } from '../../src/engine/icon-export.mjs';
import { zipFiles } from '../../src/engine/zip.mjs';
import { copyText } from '../util.mjs';

const PAGE = 240;
const LICENSE = `Lucide icons, ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

A few icons are derived from Feather (MIT License, Copyright (c) 2013-present Cole Bemis).
Full notice: https://github.com/lucide-icons/lucide/blob/main/LICENSE
`;

const num = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const svg = (markup) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${markup}</svg>`;

function loadData() {
  if (window.__ALIB_ICONS) return Promise.resolve(window.__ALIB_ICONS);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = new URL('assets/icons-data.js', document.baseURI).href;
    s.onload = () => (window.__ALIB_ICONS ? resolve(window.__ALIB_ICONS) : reject(new Error('empty')));
    s.onerror = () => reject(new Error('load'));
    document.head.append(s);
  });
}

export default function page(ctx) {
  const q0 = ctx.query;
  const state = {
    q: q0.get('q') || '', cat: q0.get('cat') || '', active: q0.get('i') || '',
    size: num(store.get('icons.size', 28), 14, 64, 28), stroke: num(store.get('icons.stroke', 2), 0.5, 3, 2),
    shown: PAGE, rows: [], byName: new Map(), list: [], cats: [], basket: new Set(store.get('icons.basket', [])),
  };
  let io = null;
  let alive = true;

  const root = el('div.container.container--wide.page.icons');
  const setVars = () => { root.style.setProperty('--ic-size', `${state.size}px`); root.style.setProperty('--ic-stroke', String(state.stroke)); };
  setVars();
  const sync = () => setQuery({ q: state.q, cat: state.cat, i: state.active });

  // ---- toolbar
  const search = el('input.input', { type: 'search', id: 'icon-search', placeholder: 'Search icons: arrow, cart, user…', 'aria-label': 'Search icons', autocomplete: 'off', spellcheck: 'false' });
  search.value = state.q;
  const clear = el('button.icons__clear', { type: 'button', 'aria-label': 'Clear search', hidden: !state.q, onclick: () => { search.value = ''; onSearch(); search.focus(); } }, ico('x', 16));
  const sizeOut = el('output', { for: 'icon-size' }, `${state.size}`);
  const strokeOut = el('output', { for: 'icon-stroke' }, `${state.stroke}`);
  const sizeIn = el('input', { type: 'range', id: 'icon-size', min: 14, max: 64, step: 2, 'aria-label': 'Icon size in pixels', oninput: () => { state.size = Number(sizeIn.value); sizeOut.textContent = String(state.size); store.set('icons.size', state.size); setVars(); refreshCode(); } });
  sizeIn.value = String(state.size);
  const strokeIn = el('input', { type: 'range', id: 'icon-stroke', min: 0.5, max: 3, step: 0.25, 'aria-label': 'Stroke width', oninput: () => { state.stroke = Number(strokeIn.value); strokeOut.textContent = String(state.stroke); store.set('icons.stroke', state.stroke); setVars(); refreshCode(); } });
  strokeIn.value = String(state.stroke);
  const colorIn = el('input', { type: 'color', 'aria-label': 'Preview color', oninput: () => root.style.setProperty('--ic-color', colorIn.value) });
  colorIn.value = '#16120e';
  const catsBar = el('div.icons__cats', { role: 'toolbar', 'aria-label': 'Categories' });
  const bar = el('div.icons__bar',
    el('div.icons__row',
      el('label.searchbox', ico('search', 18), search, clear),
      el('label.icons__ctl', el('span', 'Size'), sizeIn, sizeOut, el('span.icons__unit', 'px')),
      el('label.icons__ctl', el('span', 'Stroke'), strokeIn, strokeOut),
      el('label.icons__ctl', el('span', 'Color'), colorIn)),
    catsBar);

  // ---- results
  const count = el('p.icons__count', { 'aria-live': 'polite' });
  const grid = el('div.icons__grid', { onclick: (e) => { const b = e.target.closest('.icons__tile'); if (b) select(b.dataset.name); } });
  const status = el('p.icons__status', 'Loading icons…');
  const more = el('button.btn.btn--soft.icons__more', { type: 'button', hidden: true, onclick: () => showMore() }, 'Show more icons');

  // ---- basket
  const fmtSel = el('select.select.icons__fmt', { 'aria-label': 'Download format' }, ICON_TARGETS.map((t) => el('option', { value: t.id }, t.label)));
  fmtSel.value = 'svg';
  const basketCount = el('span.icons__bcount');
  const basket = el('div.icons__basket', { hidden: true },
    basketCount, fmtSel,
    el('button.btn.btn--sm.btn--primary', { type: 'button', onclick: () => downloadZip() }, ico('download', 15), 'Download .zip'),
    el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => copyText(spriteFile(entries(), { stroke: state.stroke }), 'SVG sprite copied') }, 'Copy sprite'),
    el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: () => { state.basket.clear(); saveBasket(); for (const t of grid.querySelectorAll('[data-in]')) t.removeAttribute('data-in'); renderBasket(); renderPanel(); } }, 'Clear'));

  // ---- detail panel
  const cb = codeBlock({ files: [], label: 'Icon code' });
  const panel = el('aside.icons__panel', { 'aria-label': 'Icon details' });
  const empty = el('div.icons__empty', ico('mouse-pointer-click', 28), el('p.icons__hint', 'Pick an icon to copy it as HTML, React, React Native, Svelte, a Web Component, Leptos, PHP, Flutter or a CSS mask.'));

  const entries = () => [...state.basket].map((n) => state.byName.get(n)).filter(Boolean);
  const saveBasket = () => store.set('icons.basket', [...state.basket]);

  function renderCats() {
    const chip = (id, label, n) => el('button.chip', { type: 'button', 'aria-pressed': String(state.cat === id), onclick: () => { state.cat = id; renderCats(); refilter(); sync(); } }, label, el('span.chip__n', fmt(n)));
    catsBar.replaceChildren(chip('', 'All', state.rows.length), ...state.cats.filter((c) => c[2] > 0).map((c) => chip(c[0], c[1], c[2])));
  }

  function refilter() {
    const toks = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const ci = state.cat ? state.cats.findIndex((c) => c[0] === state.cat) : -1;
    const bit = ci >= 0 ? 1 << ci : 0;
    const out = [];
    for (const r of state.rows) {
      if (bit && !(r.mask & bit)) continue;
      if (!toks.length) { out.push([0, r]); continue; }
      let score = 0, ok = true;
      for (const t of toks) {
        if (r.name === t) score += 100;
        else if (r.parts.includes(t)) score += 80;
        else if (r.name.startsWith(t)) score += 60;
        else if (r.parts.some((w) => w.startsWith(t))) score += 50;
        else if (r.words.has(t)) score += 35;
        else if (r.name.includes(t)) score += 20;
        else if (r.hay.includes(t)) score += 5;
        else { ok = false; break; }
      }
      if (ok) out.push([score, r]);
    }
    if (toks.length) out.sort((a, b) => b[0] - a[0] || (a[1].name < b[1].name ? -1 : 1));
    state.list = out.map((x) => x[1]);
    state.shown = PAGE;
    renderGrid();
  }

  const tile = (r) => `<button type="button" class="icons__tile" data-name="${r.name}" aria-label="${r.name}" aria-pressed="${r.name === state.active}"${state.basket.has(r.name) ? ' data-in="1"' : ''}>${svg(r.markup)}<span class="icons__name">${r.name}</span></button>`;
  function renderGrid() {
    grid.innerHTML = state.list.slice(0, state.shown).map(tile).join('');
    updateCount();
    more.hidden = state.list.length <= state.shown;
  }
  function showMore() {
    const from = state.shown;
    state.shown = Math.min(state.list.length, state.shown + PAGE);
    grid.insertAdjacentHTML('beforeend', state.list.slice(from, state.shown).map(tile).join(''));
    updateCount();
    more.hidden = state.list.length <= state.shown;
  }
  function updateCount() {
    const n = state.list.length;
    if (!n) { count.textContent = ''; grid.replaceChildren(el('div.icons__none', el('p', `No icons match “${state.q}”.`), el('p.muted', 'Try a shorter word, or a general one such as arrow, user, cart or chart.'))); return; }
    count.textContent = state.q || state.cat ? `${fmt(n)} icon${n === 1 ? '' : 's'} found` : `${fmt(n)} icons · Lucide ${state.version || ''}`.trim();
  }

  function select(name) {
    state.active = name;
    for (const t of grid.querySelectorAll('.icons__tile[aria-pressed="true"]')) t.setAttribute('aria-pressed', 'false');
    if (name) { const t = grid.querySelector(`.icons__tile[data-name="${CSS.escape(name)}"]`); if (t) t.setAttribute('aria-pressed', 'true'); }
    renderPanel();
    sync();
  }

  function renderPanel() {
    const r = state.byName.get(state.active);
    panel.classList.toggle('is-open', !!r);
    if (!r) { mount(panel, empty); return; }
    const inBasket = state.basket.has(r.name);
    mount(panel,
      el('div.icons__phead', el('h2.icons__pname', r.name), el('button.icon-btn.icons__close', { type: 'button', 'aria-label': 'Close icon details', onclick: () => select('') }, ico('x', 18))),
      el('div.icons__preview', { html: svg(r.markup) }),
      r.tags && el('p.icons__tags', r.tags.split(' ').slice(0, 8).map((t) => el('button.tag', { type: 'button', onclick: () => { search.value = t; onSearch(); } }, t))),
      el('div.icons__acts',
        el('button.btn.btn--sm', { type: 'button', class: inBasket ? 'btn--soft' : 'btn--primary', onclick: () => toggleBasket(r.name) }, ico(inBasket ? 'check' : 'plus', 15), inBasket ? 'In basket' : 'Add to basket'),
        el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => copyText(r.name, `${r.name} copied`) }, ico('copy', 15), 'Copy name'),
        el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => download(`${r.name}.svg`, svgFile(r.name, r.markup, { size: state.size, stroke: state.stroke }), 'image/svg+xml') }, ico('download', 15), 'SVG')),
      cb.el,
      el('p.icons__note', 'Code uses currentColor, so icons take the text color of wherever you place them.'));
    refreshCode();
  }

  function refreshCode() {
    const r = state.byName.get(state.active);
    if (!r) return;
    cb.set(ICON_TARGETS.map((t) => ({ name: t.label, lang: t.lang, code: iconCode(t.id, r.name, r.markup, { size: state.size, stroke: state.stroke }) })), undefined, true);
  }

  function toggleBasket(name) {
    if (state.basket.has(name)) state.basket.delete(name); else state.basket.add(name);
    saveBasket();
    const t = grid.querySelector(`.icons__tile[data-name="${CSS.escape(name)}"]`);
    if (t) { if (state.basket.has(name)) t.setAttribute('data-in', '1'); else t.removeAttribute('data-in'); }
    renderBasket();
    renderPanel();
  }
  function renderBasket() {
    const n = state.basket.size;
    basket.hidden = !n;
    basketCount.textContent = `${n} icon${n === 1 ? '' : 's'} in your basket`;
  }
  function downloadZip() {
    const list = entries();
    if (!list.length) return;
    const t = ICON_TARGETS.find((x) => x.id === fmtSel.value) || ICON_TARGETS[1];
    const dir = 'anotherlibrary-icons';
    const files = list.map((r) => ({ path: `${dir}/${t.id}/${t.file(r.name)}`, content: iconCode(t.id, r.name, r.markup, { size: state.size, stroke: state.stroke }) }));
    files.push({ path: `${dir}/sprite.svg`, content: spriteFile(list, { stroke: state.stroke }) });
    files.push({ path: `${dir}/LICENSE.txt`, content: LICENSE });
    files.push({ path: `${dir}/README.md`, content: `# ${list.length} icons from anotherlibrary\n\nFormat: ${t.label} (folder \`${t.id}/\`). \`sprite.svg\` holds every icon as a <symbol>:\n\n\`\`\`html\n<svg width="24" height="24"><use href="sprite.svg#${list[0].name}"/></svg>\n\`\`\`\n\nIcons are Lucide (ISC license, see LICENSE.txt). They use currentColor, so they take the text color around them.\n\n${list.map((r) => `- ${r.name}`).join('\n')}\n` });
    download(`${dir}.zip`, zipFiles(files), 'application/zip');
    toast(`${list.length} icon${list.length === 1 ? '' : 's'} downloaded as ${t.label}`);
  }

  const onSearch = () => {
    state.q = search.value.trim();
    clear.hidden = !state.q;
    refilter();
    sync();
  };
  search.addEventListener('input', debounce(onSearch, 120));
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.active) select(''); });

  function init(d) {
    state.version = d.version;
    state.cats = d.cats;
    state.rows = d.icons.map(([name, markup, tags, mask]) => ({ name, markup, tags, mask, parts: name.split('-'), words: new Set(tags.split(' ')), hay: `${name.replace(/-/g, ' ')} ${tags}` }));
    state.byName = new Map(state.rows.map((r) => [r.name, r]));
    status.remove();
    search.placeholder = `Search ${fmt(state.rows.length)} icons: arrow, cart, user…`;
    renderCats();
    refilter();
    renderBasket();
    renderPanel();
    if ('IntersectionObserver' in window) { io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting) && !more.hidden) showMore(); }, { rootMargin: '700px' }); io.observe(more); }
  }

  root.append(
    el('header.page__head', el('p.eyebrow', 'Icons'), el('h1.h1', 'Every icon you need, as code.'),
      el('p.lead', 'Over two thousand clean line icons. Search, set the size and stroke, then copy any of them for HTML, React, React Native, Svelte, Web Components, Leptos, PHP or Flutter. Free to use, ISC licensed.')),
    bar,
    el('div.icons__layout', el('div.icons__main', count, basket, grid, status, more), panel));
  mount(panel, empty);
  loadData().then((d) => { if (alive) init(d); }).catch(() => {
    status.replaceChildren('The icon data could not be loaded. ', el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => location.reload() }, 'Try again'));
  });

  return {
    el: root,
    title: 'Icons',
    description: 'Search over two thousand free line icons and copy them as HTML, React, React Native, Svelte, Web Components, Leptos, PHP, Flutter or CSS. ISC licensed.',
    destroy() { alive = false; if (io) io.disconnect(); },
  };
}
