// The library page: browse, search and filter every component. Routes: /library and /library/:family
import { el, mount, ico, debounce, fmt, copyText } from '../util.mjs';
import { href, query, setQuery, navigate } from '../router.mjs';
import { LAYOUTS, FAMILIES, GROUPS, STYLES, COLORWAYS, colorwayColors, totalDesigns, getFamily, build, promptFor, defaultCopy } from '../../src/engine/index.mjs';
import { thumb } from '../ui/preview.mjs';
import { toggle } from '../ui/controls.mjs';
import { langsFor, getLang, setLang, langLabel, codeFor, joinFiles, isNativeLang } from '../ui/langs.mjs';

const BATCH = 24;
const POPULAR = ['hero', 'pricing', 'login', 'dashboard', 'music', 'filter', 'footer', 'modal'];
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const norm = (s) => String(s || '').toLowerCase();
const rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const famOf = (l) => getFamily(l.family);
const groupName = (id) => (GROUPS.find((g) => g.id === id) || {}).name || '';

// ---- search -------------------------------------------------------------------------------------------------------------
const index = new Map(LAYOUTS.map((l) => { const f = famOf(l); return [l.id, { name: norm(l.name), tags: (l.tags || []).map(norm), blurb: norm(l.blurb), fam: norm(f.name + ' ' + f.id), group: norm(groupName(f.group)) }]; }));
const subseq = (a, b) => { let i = 0; for (const c of b) if (c === a[i]) i++; return i === a.length; };
function scoreOf(l, q) {
  const F = index.get(l.id); let total = 0;
  for (const t of norm(q).split(/\s+/).filter(Boolean)) {
    let s = 0;
    if (F.name.startsWith(t)) s = 10; else if (F.name.split(/[\s-]+/).some((w) => w.startsWith(t))) s = 8; else if (F.name.includes(t)) s = 6;
    if (F.tags.includes(t)) s = Math.max(s, 7); else if (F.tags.some((x) => x.startsWith(t))) s = Math.max(s, 5);
    if (F.fam.includes(t)) s = Math.max(s, 4);
    if (F.blurb.includes(t)) s = Math.max(s, 3);
    if (F.group.includes(t)) s = Math.max(s, 2);
    if (!s && t.length > 2 && subseq(t, F.name)) s = 1;
    if (!s) return 0;
    total += s;
  }
  return total;
}
function mark(text, q) {
  const toks = norm(q).split(/\s+/).filter((t) => t.length > 1);
  if (!toks.length) return text;
  const parts = String(text).split(new RegExp('(' + toks.map(rx).join('|') + ')', 'i'));
  return parts.map((p, i) => (i % 2 ? el('mark', p) : p));
}

// ---- layout facts that need a build (light/dark switch), computed lazily and cached -----------------------------------------
const toggleMeta = new Map();
const hasToggle = (id) => {
  if (!toggleMeta.has(id)) { try { toggleMeta.set(id, !!build(id, { key: 'plain-light' }).hasThemeToggle); } catch { toggleMeta.set(id, false); } }
  return toggleMeta.get(id);
};

function matches(l, f, skip) {
  const fam = famOf(l);
  if (skip !== 'group' && f.group && fam.group !== f.group) return false;
  if (skip !== 'family' && f.family && l.family !== f.family) return false;
  if (skip !== 'tag' && f.tag && !(l.tags || []).includes(f.tag)) return false;
  if (skip !== 'anim' && f.anim && !l.motion) return false;
  if (skip !== 'phone' && f.phone && !fam.native) return false;
  if (skip !== 'toggle' && f.toggle && !hasToggle(l.id)) return false;
  if (skip !== 'q' && f.q && scoreOf(l, f.q) <= 0) return false;
  return true;
}
const countBy = (f, skip, key) => { const m = new Map(); for (const l of LAYOUTS) if (matches(l, f, skip)) { const ks = key(l); for (const k of [].concat(ks)) m.set(k, (m.get(k) || 0) + 1); } return m; };

export default function library({ params = {} } = {}) {
  const fixed = FAMILIES.find((f) => f.id === params.family) || null;
  const q0 = query();
  const st = {
    q: q0.get('q') || '', group: q0.get('group') || '', family: fixed ? fixed.id : (q0.get('family') || ''), tag: q0.get('tag') || '',
    anim: q0.get('anim') === '1', toggle: q0.get('toggle') === '1', phone: q0.get('phone') === '1',
    style: STYLES.some((s) => s.id === q0.get('style')) ? q0.get('style') : 'mixed',
    mode: q0.get('mode') === 'dark' ? 'dark' : 'light',
    cw: COLORWAYS.some((c) => c.id === q0.get('cw')) ? q0.get('cw') : '',
    sort: ['az', 'family', 'anim'].includes(q0.get('sort')) ? q0.get('sort') : 'featured',
    density: q0.get('density') === 'compact' ? 'compact' : 'cozy', lang: getLang(false),
  };
  let alive = true, shown = BATCH, io = null;
  const cards = new Map();
  const famCount = (id) => LAYOUTS.filter((l) => l.family === id).length;
  const designsOf = (n) => n * STYLES.length * 2;

  const sync = () => setQuery({
    q: st.q, group: st.group, family: fixed ? '' : st.family, tag: st.tag, anim: st.anim ? '1' : '', toggle: st.toggle ? '1' : '', phone: st.phone ? '1' : '',
    style: st.style === 'mixed' ? '' : st.style, mode: st.mode === 'dark' ? 'dark' : '', cw: st.cw, sort: st.sort === 'featured' ? '' : st.sort, density: st.density === 'cozy' ? '' : 'compact',
  });

  // ---- look of the previews -----------------------------------------------------------------------------------------
  const look = (l) => {
    const styleId = st.style === 'mixed' ? STYLES[hash(l.id) % STYLES.length].id : st.style;
    return { key: `${styleId}-${st.mode}`, overrides: st.cw ? { byMode: { light: colorwayColors(st.cw, 'light', styleId), dark: colorwayColors(st.cw, 'dark', styleId) } } : undefined };
  };
  // Copy buttons follow the chosen language; phone screens also offer React Native and Flutter.
  const targetFor = (l) => { const phone = !!famOf(l).native; return langsFor(phone).some((x) => x.id === st.lang) ? st.lang : getLang(phone); };
  const copyCode = async (l) => {
    const { key, overrides } = look(l), target = targetFor(l);
    try { copyText(joinFiles(await codeFor(build(l.id, { key, overrides, copy: defaultCopy(l), brand: 'Brand' }), target)), langLabel(target) + ' code copied'); } catch (e) { copyText('', 'Could not build this component'); }
  };
  const copyPrompt = (l) => {
    const { key, overrides } = look(l), t = targetFor(l);
    try { copyText(promptFor(build(l.id, { key, overrides, copy: defaultCopy(l), brand: 'Brand' }), { target: isNativeLang(t) ? 'react' : t, level: 'exact' }), 'AI prompt copied'); } catch (e) { copyText('', 'Could not build this prompt'); }
  };

  // ---- cards --------------------------------------------------------------------------------------------------------
  function card(l) {
    let c = cards.get(l.id);
    const fam = famOf(l);
    if (!c) {
      const t = thumb({ id: l.id, ...look(l), copy: defaultCopy(l), brand: 'Brand' });
      const media = el('div.lcard__media', { style: { '--ratio': String((fam.tw || 1280) / (l.h || fam.h || 760)) } }, t);
      const node = el('article.lcard', { 'data-id': l.id },
        el('a.lcard__link', { href: href('/c/' + l.id), 'aria-label': l.name + ', ' + fam.name }, media,
          el('div.lcard__body', el('h3.lcard__name', { 'data-name': '' }, l.name), el('p.lcard__blurb', { 'data-blurb': '' }, l.blurb),
            el('div.lcard__meta', el('span.badge', fam.name), el('span.badge.badge--accent', l.motion ? 'Rich motion' : 'Animated'), hasToggle(l.id) && el('span.badge', 'Light and dark switch'), fam.native && el('span.badge', 'Phone screen')))),
        el('div.lcard__actions', el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => copyCode(l), title: 'Copy the code in the language chosen in the toolbar' }, ico('copy', 15), el('span', { 'data-lang': '' }, langLabel(targetFor(l)))),
          el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => copyPrompt(l), title: 'Copy the AI prompt that rebuilds this component' }, ico('message-square', 15), 'AI prompt')));
      c = { node, thumb: t, name: node.querySelector('[data-name]'), blurb: node.querySelector('[data-blurb]'), langEl: node.querySelector('[data-lang]'), l };
      cards.set(l.id, c);
    }
    if (st.q) { c.name.replaceChildren(...[].concat(mark(l.name, st.q))); c.blurb.replaceChildren(...[].concat(mark(l.blurb, st.q))); }
    else { c.name.textContent = l.name; c.blurb.textContent = l.blurb; }
    return c.node;
  }
  const restyle = () => { for (const c of cards.values()) c.thumb.update(look(c.l)); };

  // ---- result list ---------------------------------------------------------------------------------------------------
  const anyFilter = () => !!(st.q || st.group || st.family || st.tag || st.anim || st.toggle || st.phone);
  function visible() {
    let list = LAYOUTS.filter((l) => matches(l, st));
    const order = new Map(LAYOUTS.map((l, i) => [l.id, i]));
    if (st.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (st.sort === 'family') list.sort((a, b) => FAMILIES.findIndex((f) => f.id === a.family) - FAMILIES.findIndex((f) => f.id === b.family) || order.get(a.id) - order.get(b.id));
    else if (st.sort === 'anim') list.sort((a, b) => (b.motion ? 1 : 0) - (a.motion ? 1 : 0) || order.get(a.id) - order.get(b.id));
    else if (st.q) list = list.map((l) => [l, scoreOf(l, st.q)]).sort((a, b) => b[1] - a[1] || order.get(a[0].id) - order.get(b[0].id)).map((x) => x[0]);
    return list;
  }

  const results = el('div.lib-results', { 'aria-live': 'polite' });
  const countEl = el('p.lib-count', { 'aria-live': 'polite' });
  function flip(apply) {
    const first = new Map();
    for (const [id, c] of cards) if (c.node.isConnected) first.set(id, c.node.getBoundingClientRect());
    apply();
    if (reduced() || first.size > 60 || !first.size) return;
    for (const [id, c] of cards) {
      if (!c.node.isConnected || !c.node.animate) continue;
      const a = first.get(id), b = c.node.getBoundingClientRect();
      if (a) { const dx = a.left - b.left, dy = a.top - b.top; if (dx || dy) c.node.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      else c.node.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    }
  }
  function drawResults(animate = true) {
    if (io) { io.disconnect(); io = null; }
    const list = visible();
    countEl.textContent = list.length ? `${fmt(list.length)} component${list.length === 1 ? '' : 's'}, ${fmt(designsOf(list.length))} designs` : 'No components match';
    const render = () => {
      if (!list.length) return mount(results, empty());
      if (!anyFilter() && !fixed) return mount(results, ...GROUPS.map((g) => groupSection(g)).filter(Boolean));
      const grid = el('div.lib-grid', { class: { 'is-compact': st.density === 'compact' } }, list.slice(0, shown).map(card));
      const more = list.length > shown ? el('div.lib-more', el('button.btn.btn--soft', { type: 'button', onclick: () => grow() }, `Show more (${fmt(list.length - shown)} left)`)) : null;
      const grow = () => { const from = shown; shown += BATCH; grid.append(...list.slice(from, shown).map(card)); if (shown >= list.length && more) { more.remove(); if (io) io.disconnect(); } else if (more) more.querySelector('button').textContent = `Show more (${fmt(list.length - shown)} left)`; };
      mount(results, grid, more);
      if (more && 'IntersectionObserver' in window) { io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) grow(); }, { rootMargin: '600px 0px' }); io.observe(more); }
    };
    animate ? flip(render) : render();
  }
  function groupSection(g) {
    const list = LAYOUTS.filter((l) => famOf(l).group === g.id);
    if (!list.length) return null;
    const fams = FAMILIES.filter((f) => f.group === g.id && famCount(f.id));
    return el('section.lib-group', { 'aria-labelledby': 'g-' + g.id },
      el('header.lib-group__head', el('div', el('h2.h3#g-' + g.id, ico(g.icon, 20), g.name), el('p.muted', g.blurb)),
        el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: () => set({ group: g.id }) }, `See all ${list.length}`, ico('arrow-right', 15))),
      el('div.chips', fams.map((f) => el('a.chip', { href: href('/library/' + f.id) }, f.name, el('span.chip__n', String(famCount(f.id)))))),
      el('div.lib-grid', { class: { 'is-compact': st.density === 'compact' } }, list.slice(0, 8).map(card)));
  }
  const soonFam = () => { const id = fixed ? fixed.id : st.family; return !!id && !famCount(id); };
  function empty() {
    const fixes = activeFilters().map((a) => el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: a.clear }, 'Remove: ' + a.label));
    return el('div.empty-state', el('h3.h3', soonFam() ? 'Coming soon' : 'Nothing matches that'),
      el('p.muted', soonFam() ? 'This category has no components yet. Want to add one? See Contribute.' : 'Try fewer words, or loosen a filter.'),
      el('div.lib-fixes', fixes, anyFilter() && !fixed && el('button.btn.btn--sm', { type: 'button', onclick: clearAll }, 'Clear all')));
  }

  // ---- filters, chips, rail --------------------------------------------------------------------------------------------
  function set(patch) { Object.assign(st, patch); shown = BATCH; sync(); refresh(); }
  function clearAll() { Object.assign(st, { q: '', group: '', family: fixed ? fixed.id : '', tag: '', anim: false, toggle: false, phone: false }); search.value = ''; shown = BATCH; sync(); refresh(); }
  function activeFilters() {
    const a = [];
    if (st.q) a.push({ label: `"${st.q}"`, clear: () => { search.value = ''; set({ q: '' }); } });
    if (st.group) a.push({ label: groupName(st.group), clear: () => set({ group: '', family: fixed ? st.family : '' }) });
    if (st.family && !fixed) a.push({ label: (getFamily(st.family) || { name: st.family }).name, clear: () => set({ family: '' }) });
    if (st.tag) a.push({ label: 'Tag ' + st.tag, clear: () => set({ tag: '' }) });
    if (st.anim) a.push({ label: 'Rich motion', clear: () => set({ anim: false }) });
    if (st.toggle) a.push({ label: 'Light and dark switch', clear: () => set({ toggle: false }) });
    if (st.phone) a.push({ label: 'Phone screens', clear: () => set({ phone: false }) });
    return a;
  }
  const chipsEl = el('div.lib-active', { 'aria-label': 'Active filters' });
  const drawChips = () => { const a = activeFilters(); chipsEl.hidden = !a.length; mount(chipsEl, a.map((x) => el('button.chip.is-on', { type: 'button', onclick: x.clear, 'aria-label': 'Remove filter ' + x.label }, x.label, ico('x', 14))), a.length > 1 && el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: clearAll }, 'Clear all')); };

  // Every category, in collapsible groups. Categories without layouts yet are dimmed and marked "soon".
  const rail = el('aside.lib-rail', { 'aria-label': 'Filters' });
  let railQ = '', hideSoon = false;
  const openGroups = new Set(GROUPS.filter((g) => FAMILIES.some((f) => f.group === g.id && famCount(f.id))).map((g) => g.id));
  const opt = (label, n, on, onclick, icon) => el('button.lib-opt', { type: 'button', 'aria-pressed': String(on), onclick, disabled: n === 0 && !on }, icon ? ico(icon, 15) : null, el('span.lib-opt__t', label), el('span.lib-opt__n', String(n)));
  const famOpt = (f, fc) => {
    const n = fc.get(f.id) || 0, on = st.family === f.id, soon = !famCount(f.id);
    return el('button.lib-opt', { type: 'button', class: { 'is-soon': soon }, 'aria-pressed': String(on), title: f.blurb, disabled: !soon && n === 0 && !on,
      onclick: () => (fixed ? navigate('/library/' + f.id) : set({ family: on ? '' : f.id, group: '' })) },
      ico(f.icon, 15), el('span.lib-opt__t', f.name), soon ? el('span.lib-soon', 'soon') : el('span.lib-opt__n', String(n)));
  };
  const catsEl = el('div.lib-cats'), tagsEl = el('div.lib-sec'), onlyEl = el('div.lib-sec'), applyBtn = el('button.btn.btn--primary.btn--block', { type: 'button', onclick: () => root.classList.remove('is-sheet') });
  const railSearch = el('input.input', { type: 'search', placeholder: 'Find a category', 'aria-label': 'Find a category', autocomplete: 'off', spellcheck: 'false' });
  railSearch.addEventListener('input', debounce(() => { railQ = railSearch.value.trim(); drawCats(); }, 60));
  const soonSw = toggle('Hide coming soon', false, (on) => { hideSoon = on; drawCats(); });
  function drawCats() {
    const top = rail.scrollTop, needle = norm(railQ);
    const gc = countBy(st, 'group', (l) => famOf(l).group), fc = countBy(st, 'family', (l) => l.family);
    const groups = GROUPS.map((g) => {
      let fams = FAMILIES.filter((f) => f.group === g.id && (!needle || norm(f.name + ' ' + f.id + ' ' + f.blurb).includes(needle)));
      if (hideSoon) fams = fams.filter((f) => famCount(f.id));
      if (!fams.length) return null;
      const ordered = [...fams.filter((f) => famCount(f.id)), ...fams.filter((f) => !famCount(f.id))], live = fams.filter((f) => famCount(f.id)).length;
      const d = el('details.lib-cat', { open: !!needle || openGroups.has(g.id) || st.group === g.id || fams.some((f) => f.id === st.family) },
        el('summary', { title: `${fams.length} categories, ${live} with designs` }, ico(g.icon, 16), el('span.lib-cat__t', g.name), el('span.lib-opt__n', String(gc.get(g.id) || 0))),
        el('div.lib-list', !fixed && !needle && live ? opt('Everything in this group', gc.get(g.id) || 0, st.group === g.id && !st.family, () => set({ group: st.group === g.id && !st.family ? '' : g.id, family: '' })) : null, ordered.map((f) => famOpt(f, fc))));
      d.addEventListener('toggle', () => { if (!needle) (d.open ? openGroups.add(g.id) : openGroups.delete(g.id)); });
      return d;
    }).filter(Boolean);
    mount(catsEl, fixed ? el('a.btn.btn--sm.btn--ghost', { href: href('/library') }, ico('arrow-left', 15), 'All components')
      : opt('All components', LAYOUTS.filter((l) => matches(l, st, 'group') && matches(l, st, 'family')).length, !st.group && !st.family, () => set({ group: '', family: '' }), 'layout-grid'),
      groups.length ? groups : el('p.small.muted', 'No category matches "' + railQ + '".'));
    rail.scrollTop = top;
  }
  function drawRail() {
    const tc = countBy(st, 'tag', (l) => l.tags || []);
    const tags = [...tc.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 18);
    if (st.tag && !tags.some(([t]) => t === st.tag)) tags.push([st.tag, 0]);
    const sw = (label, key) => toggle(label, st[key], (on) => set({ [key]: on }));
    drawCats();
    mount(tagsEl, el('h3.lib-sec__h', 'Tags'), el('div.chips', tags.map(([t, n]) => el('button.chip', { type: 'button', class: { 'is-on': st.tag === t }, 'aria-pressed': String(st.tag === t), onclick: () => set({ tag: st.tag === t ? '' : t }) }, t, el('span.chip__n', String(n))))));
    mount(onlyEl, el('h3.lib-sec__h', 'Show only'), sw('Rich motion', 'anim'), sw('Light and dark switch', 'toggle'), sw('Phone screens', 'phone'));
    applyBtn.textContent = `Show ${fmt(visible().length)} components`;
  }
  mount(rail,
    el('div.lib-rail__head', el('h2.h4', 'Filters'), el('button.icon-btn.lib-rail__close', { type: 'button', 'aria-label': 'Close filters', onclick: () => root.classList.remove('is-sheet') }, ico('x', 18))),
    el('div.lib-sec', el('h3.lib-sec__h', `Categories (${fmt(FAMILIES.length)})`), railSearch, soonSw, catsEl),
    tagsEl, onlyEl, el('div.lib-rail__apply', applyBtn));

  // ---- toolbar -----------------------------------------------------------------------------------------------------------
  const sel = (label, value, options, onChange) => el('label.lib-sel', el('span', label), el('select.select', { onchange: (e) => onChange(e.target.value) }, options.map(([v, t]) => el('option', { value: v, selected: v === value }, t))));
  const modeBtns = el('div.seg.seg--sm', { role: 'group', 'aria-label': 'Preview mode' });
  const densBtns = el('div.seg.seg--sm', { role: 'group', 'aria-label': 'Density' });
  const bar = el('div.lib-bar');
  function drawBar() {
    mount(modeBtns, [['light', 'Light', 'sun'], ['dark', 'Dark', 'moon']].map(([id, t, ic]) => el('button', { type: 'button', 'aria-pressed': String(st.mode === id), onclick: () => { set({ mode: id }); restyle(); } }, ico(ic, 15), t)));
    mount(densBtns, [['cozy', 'Comfortable', 'layout-grid'], ['compact', 'Compact', 'rows-3']].map(([id, t, ic]) => el('button', { type: 'button', 'aria-pressed': String(st.density === id), title: t, 'aria-label': t, onclick: () => set({ density: id }) }, ico(ic, 15))));
    mount(bar,
      el('button.btn.btn--sm.lib-filterbtn', { type: 'button', onclick: () => root.classList.add('is-sheet') }, ico('sliders-horizontal', 16), 'Filters'),
      countEl,
      el('div.lib-bar__tools',
        sel('Code', st.lang, langsFor(true).map((x) => [x.id, x.label]), (v) => { st.lang = v; setLang(v); for (const c of cards.values()) c.langEl.textContent = langLabel(targetFor(c.l)); }),
        sel('Sort', st.sort, [['featured', 'Featured'], ['az', 'A to Z'], ['family', 'Family'], ['anim', 'Rich motion first']], (v) => set({ sort: v })),
        sel('Style', st.style, [['mixed', 'Mixed'], ...STYLES.map((s) => [s.id, s.name])], (v) => { set({ style: v }); restyle(); }),
        sel('Colorway', st.cw, [['', 'Original'], ...COLORWAYS.map((c) => [c.id, c.name])], (v) => { set({ cw: v }); restyle(); }),
        modeBtns, densBtns));
  }

  // ---- header + search ---------------------------------------------------------------------------------------------------
  const search = el('input.input', { type: 'search', placeholder: 'Search hero, pricing, login, music player...', 'aria-label': 'Search components', value: st.q, autocomplete: 'off', spellcheck: 'false' });
  const onSearch = debounce(() => set({ q: search.value.trim() }), 80);
  search.addEventListener('input', onSearch);
  search.addEventListener('keydown', (e) => { if (e.key === 'Escape') { search.value = ''; set({ q: '' }); } });
  const onKey = (e) => { if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); search.focus(); } };
  document.addEventListener('keydown', onKey);
  const pop = el('div.chips.lib-pop', { 'aria-label': 'Popular searches' }, el('span.small.muted', 'Try'), POPULAR.map((p) => el('button.chip', { type: 'button', onclick: () => { search.value = p; set({ q: p }); search.focus(); } }, p)));
  const nLay = fixed ? famCount(fixed.id) : LAYOUTS.length;
  const head = el('header.lib-head.container',
    el('p.eyebrow', fixed ? 'Library' : 'Component library'),
    el('h1.h1', fixed ? fixed.name : 'Every part of a site or an app'),
    el('p.lead', fixed ? fixed.blurb : `${fmt(LAYOUTS.length)} layouts in ${fmt(STYLES.length)} styles, each in light and dark: ${fmt(totalDesigns())} designs, free to copy as React, Next.js, Svelte, PHP, Rust, HTML or Web Components.`),
    el('div.lib-search', el('label.searchbox', ico('search', 18), search, el('kbd', '/')), pop));

  const root = el('div.lib', head,
    el('div.lib-body.container.container--wide', rail, el('main.lib-main', bar, chipsEl, results)),
    el('div.lib-scrim', { onclick: () => root.classList.remove('is-sheet') }));

  function refresh(animate = true) { drawRail(); drawBar(); drawChips(); drawResults(animate); }
  refresh(false);
  // finish the light/dark facts in the background, then refresh the facet counts
  const pending = LAYOUTS.filter((l) => !toggleMeta.has(l.id));
  (function pump() { if (!alive) return; const t = performance.now(); while (pending.length && performance.now() - t < 10) hasToggle(pending.pop().id); if (pending.length) setTimeout(pump, 16); else { drawRail(); } })();

  const n = fixed ? famCount(fixed.id) : LAYOUTS.length;
  return {
    el: root,
    title: fixed ? `${fixed.name}: ${fmt(n)} layouts, ${fmt(designsOf(n))} designs | anotherlibrary` : `Component library: ${fmt(totalDesigns())} designs for websites and apps | anotherlibrary`,
    description: fixed ? `${fixed.blurb} ${fmt(n)} layouts in ${STYLES.length} styles, light and dark, as HTML, React, Next.js, Svelte, PHP, Rust and Web Components.`
      : `Browse ${fmt(LAYOUTS.length)} responsive layouts in ${STYLES.length} styles, light and dark: heroes, pricing, dashboards, sign in, filters and mobile app screens. Copy the code or the AI prompt.`,
    destroy() { alive = false; document.removeEventListener('keydown', onKey); if (io) io.disconnect(); },
  };
}
