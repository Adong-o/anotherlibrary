// The component page: code on the left (language slider), live preview on the right, then customize, AI prompt and API. Route: /c/:id
import { el, ico, fmt, copyText, download } from '../util.mjs';
import { href, query, setQuery } from '../router.mjs';
import { LAYOUTS, STYLES, COLORWAYS, COLOR_KEYS, colorwayColors, build, promptFor, getLayout, getFamily, zipFiles, cleanEdit, defaultCopy } from '../../src/engine/index.mjs';
import { NATIVE_TARGETS } from '../../src/engine/native/index.mjs';
import { SITE } from '../config.mjs';
import { liveFrame, thumb, slopKey } from '../ui/preview.mjs';
import { createEditor } from '../ui/editor.mjs';
import { codeBlock } from '../ui/code.mjs';
import { langSlider, langsFor, getLang, setLang, langLabel, codeFor, joinFiles, slide } from '../ui/langs.mjs';
import { seg, toggle, colorField, rangeField, fontSelect, stylePicker, slopSwitch, slopPanel, colorLabel } from '../ui/controls.mjs';

const EDIT_KEY = (id) => 'al-edit:' + id;
const loadEdit = (id) => { try { return cleanEdit(JSON.parse(localStorage.getItem(EDIT_KEY(id)) || 'null')); } catch { return cleanEdit(); } };
const saveEdit = (id, e) => { try { localStorage.setItem(EDIT_KEY(id), JSON.stringify(e)); } catch { /* storage can be blocked */ } };
const WIDTH = { phone: 390, tablet: 768, laptop: 1280, wide: 1600, p360: 360, p390: 390, p430: 430 };
const SLOP_MSG = 'Slop is for looking only. Turn it off to copy, download or prompt.';

function notFound(id) {
  const some = LAYOUTS.slice(0, 6);
  return {
    el: el('div.container.section', el('p.eyebrow', 'Not found'), el('h1.h2', 'There is no component called "' + id + '"'),
      el('p.lead', 'It may have been renamed. Search the library, or start from one of these.'),
      el('div.chips', el('a.btn.btn--primary', { href: href('/library') }, 'Open the library'), some.map((l) => el('a.chip', { href: href('/c/' + l.id) }, l.name)))),
    title: 'Component not found | anotherlibrary', description: 'This component does not exist. Search the anotherlibrary component library.',
  };
}

export default function detail({ params = {} } = {}) {
  const layout = getLayout(params.id);
  if (!layout) return notFound(params.id || '');
  const fam = getFamily(layout.family);
  const native = !!fam.native;
  const q = query();
  const langs = langsFor(native);
  const defaultLang = getLang(native);
  const st = {
    style: STYLES.some((s) => s.id === q.get('style')) ? q.get('style') : 'plain', mode: q.get('mode') === 'dark' ? 'dark' : 'light',
    cw: COLORWAYS.some((c) => c.id === q.get('cw')) ? q.get('cw') : '', motion: q.get('motion') !== '0', copy: q.has('copy') ? (q.get('copy') === 'sample' ? 'sample' : 'lorem') : defaultCopy(layout),
    device: WIDTH[q.get('device')] ? q.get('device') : (native ? 'p390' : 'laptop'), target: langs.some((t) => t.id === q.get('target')) ? q.get('target') : defaultLang,
    tab: ['custom', 'prompt', 'api'].includes(q.get('tab')) ? q.get('tab') : 'custom', level: q.get('level') === 'short' ? 'short' : 'exact', slop: q.get('slop') === '1',
    colors: {}, fonts: {}, radius: 1, edit: loadEdit(layout.id),
  };
  const key = () => `${st.style}-${st.mode}`;
  const overrides = () => {
    const o = {};
    if (st.cw) o.byMode = { light: colorwayColors(st.cw, 'light', st.style), dark: colorwayColors(st.cw, 'dark', st.style) };
    if (Object.keys(st.colors).length) o.colors = { ...st.colors };
    if (Object.keys(st.fonts).length) o.fonts = st.fonts;
    if (st.radius !== 1) o.radiusScale = st.radius;
    return Object.keys(o).length ? o : undefined;
  };
  const built = () => build(layout.id, { key: st.slop ? slopKey(key()) : key(), overrides: st.slop ? undefined : overrides(), copy: st.copy, brand: 'Brand', edit: st.edit });
  const sync = () => setQuery({
    style: st.style === 'plain' ? '' : st.style, mode: st.mode === 'dark' ? 'dark' : '', cw: st.cw, motion: st.motion ? '' : '0', copy: st.copy === 'sample' ? 'sample' : '',
    device: st.device === (native ? 'p390' : 'laptop') ? '' : st.device, target: st.target === defaultLang ? '' : st.target, tab: st.tab === 'custom' ? '' : st.tab, level: st.level === 'exact' ? '' : st.level, slop: st.slop ? '1' : '',
  });
  let alive = true;

  // ---- preview (right) ---------------------------------------------------------------------------------------------------
  const lf = liveFrame({ id: layout.id, key: key(), overrides: overrides(), copy: st.copy, brand: 'Brand', edit: st.edit, motion: st.motion, slop: st.slop, device: 'laptop', maxH: native ? () => window.innerHeight - 250 : undefined });
  lf.setWidth(WIDTH[st.device]);
  // the editor: words, icons, buttons, photos and blocks can be changed or removed in the preview; the code follows
  const ed = createEditor({
    get: () => st.edit, set: (sec, e) => { st.edit = e; saveEdit(layout.id, e); },
    frame: () => lf.frame, name: () => lf.name,
    render: (sel) => lf.set({ edit: st.edit, editor: ed.on, sel: sel || '' }, { keep: true }),
    changed: (soft) => { drawCode(0, true); drawPrompt(); ed.setCredits(built().tree); },
    setMode: (on) => lf.set({ editor: on, edit: st.edit, sel: '' }, { keep: true }),
  });
  const devItems = native ? [{ id: 'p360', label: '360' }, { id: 'p390', label: '390' }, { id: 'p430', label: '430' }]
    : [{ id: 'phone', label: 'Phone', icon: 'smartphone', title: 'Phone, 390px' }, { id: 'tablet', label: 'Tablet', icon: 'tablet', title: 'Tablet, 768px' }, { id: 'laptop', label: 'Laptop', icon: 'laptop', title: 'Laptop, 1280px' }, { id: 'wide', label: 'Wide', icon: 'monitor', title: 'Wide, 1600px' }];
  const widthRange = rangeField('Width', { min: 320, max: 1600, step: 10, value: lf.width, format: (v) => v + 'px' }, (v) => { lf.setWidth(v); deviceSeg.set(''); st.device = ''; });
  const deviceSeg = seg(devItems, st.device, (id) => { st.device = id; lf.setWidth(WIDTH[id]); widthRange.set(WIDTH[id]); sync(); }, { label: 'Preview width', small: true });
  const modeSeg = seg([{ id: 'light', label: 'Light', icon: 'sun', title: 'Light mode' }, { id: 'dark', label: 'Dark', icon: 'moon', title: 'Dark mode' }], st.mode, (m) => { st.mode = m; picker.set({ mode: m }); changed(); syncFields(); refreshOther(); }, { label: 'Color mode', small: true });
  const work = el('div.det-work.container.container--wide');
  const expandBtn = el('button.btn.btn--sm.btn--ghost.hide-sm', { type: 'button', 'aria-pressed': 'false', title: 'Make the preview wider', onclick: () => { const on = work.classList.toggle('is-wide'); expandBtn.setAttribute('aria-pressed', String(on)); expandBtn.replaceChildren(ico(on ? 'minimize-2' : 'maximize-2', 15), on ? 'Split view' : 'Wider'); lf.set({}); } }, ico('maximize-2', 15), 'Wider');
  const stage = el('div.det-stage' + (native ? '.is-phone' : ''),
    el('div.det-bar', deviceSeg, modeSeg, el('span.det-bar__end', expandBtn,
      el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Full screen', 'aria-label': 'Full screen preview', onclick: () => { const n = lf.el; (n.requestFullscreen || (() => {})).call(n); } }, ico('maximize', 15))), widthRange),
    ed.el, el('div.det-view', lf.el), ed.credits);

  // ---- customize ----------------------------------------------------------------------------------------------------------
  const colorFields = new Map(), fontFields = [];
  const tokens = () => built().tokens;
  const syncFields = () => { const t = tokens(); for (const [k, f] of colorFields) if (f.set && !st.colors[k]) f.set(t[k]); fontFields.forEach(([k, f]) => f.set && f.set(st.fonts[k] || t._fontNames[k])); };
  const slopDx = slopPanel();
  const showSlop = () => { stage.classList.toggle('is-slop', st.slop); slopDx.set(st.slop ? built().slopTells : null); };
  const changed = () => { lf.set({ key: st.slop ? slopKey(key()) : key(), overrides: overrides(), copy: st.copy, motion: st.motion, slop: st.slop, edit: st.edit }, { keep: true }); sync(); drawAll(); showSlop(); };
  const picker = stylePicker({ style: st.style, mode: st.mode, onChange: ({ style, mode }) => { st.style = style; st.mode = mode; modeSeg.set(mode); changed(); syncFields(); refreshOther(); } });
  const cwGrid = el('div.cwgrid', { role: 'group', 'aria-label': 'Colorway' });
  const drawCw = () => cwGrid.replaceChildren(...[{ id: '', name: 'Style default' }, ...COLORWAYS].map((c) => {
    const p = c.id ? colorwayColors(c.id, st.mode) : STYLES.find((s) => s.id === st.style)[st.mode];
    return el('button.cwbtn', { type: 'button', title: c.name, 'aria-pressed': String(st.cw === c.id), onclick: () => { st.cw = c.id; st.colors = {}; drawCw(); changed(); syncFields(); } },
      el('span.cwbtn__sw', { style: { '--a': p.accent, '--b': p.accent2, '--c': p.accentFg } }, el('i'), el('i')), el('span', c.name));
  }));
  drawCw();
  const t0 = tokens();
  const customs = el('div.det-fields');
  for (const k of COLOR_KEYS) {
    const f = colorField(colorLabel(k), t0[k], (v) => { st.colors[k] = v; changed(); }, { onReset: () => { delete st.colors[k]; changed(); syncFields(); } });
    colorFields.set(k, f); customs.append(f);
  }
  const fonts = el('div.det-fields');
  for (const [k, label] of [['display', 'Headings'], ['body', 'Body'], ['mono', 'Code']]) {
    const f = fontSelect(label, t0._fontNames[k], (v) => { st.fonts[k] = v; changed(); });
    fontFields.push([k, f]); fonts.append(f);
  }
  const radius = rangeField('Corner radius', { min: 0, max: 2, step: 0.05, value: 1, format: (v) => Math.round(v * 100) + '%' }, (v) => { st.radius = v; changed(); });
  const resetAll = el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: () => { Object.assign(st, { cw: '', colors: {}, fonts: {}, radius: 1 }); radius.set(1); drawCw(); changed(); syncFields(); } }, ico('rotate-ccw', 14), 'Reset look');
  const copySeg = seg([{ id: 'lorem', label: 'Lorem ipsum' }, { id: 'sample', label: 'Sample text' }], st.copy, (v) => { st.copy = v; changed(); refreshOther(); }, { label: 'Placeholder text', small: true });
  const motionSw = toggle('Animation', st.motion, (on) => { st.motion = on; changed(); }, { hint: 'On by default. The code carries the motion in one marked block you can delete.' });
  const slopSw = slopSwitch(st.slop, (on) => { st.slop = on; changed(); });
  const customPanel = el('div.det-panel.det-cust',
    el('section.det-sec.det-sec--wide', el('h2.det-sec__h', 'Style'), picker),
    el('section.det-sec', el('h2.det-sec__h', 'Colorway'), cwGrid),
    el('div.det-col', el('section.det-sec', el('h2.det-sec__h', 'Content'), copySeg, motionSw),
      el('details.fold', el('summary', 'Custom colors'), customs), el('details.fold', el('summary', 'Fonts and shape'), fonts, radius),
      el('div.det-row', resetAll, slopSw)));

  // ---- code (left) -----------------------------------------------------------------------------------------------------------
  const codeBox = codeBlock({ files: [], active: 0 });
  const slider = langSlider({ items: langs, value: st.target, onChange: (id, dir) => { st.target = id; setLang(id); sync(); drawCode(dir); drawPrompt(); drawApi(); } });
  let lastFiles = [];
  async function drawCode(dir = 0, soft = false) {
    const b = built(), token = (drawCode.t = (drawCode.t || 0) + 1);
    let files;
    try { files = await codeFor(b, st.target, { motion: st.motion }); } catch (e) { files = [{ name: 'error.txt', lang: 'plain', code: String((e && e.message) || e) }]; }
    if (token !== drawCode.t || !alive) return;
    lastFiles = files; if (soft) codeBox.set(files, undefined, true); else codeBox.set(files, 0); codeBox.lock(st.slop ? SLOP_MSG : '');
    zipBtn.disabled = st.slop || !files.length;
    if (dir) slide(codeBox.el, dir);
  }
  const zipBtn = el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => {
    if (st.slop || !lastFiles.length) return;
    const base = `${layout.id}-${st.target}`;
    const readme = `# ${layout.name}\n\n${layout.blurb}\n\nLanguage: ${langLabel(st.target)}. Style: ${st.style} (${st.mode}).\nMIT licensed, from anotherlibrary. Open the files and copy what you need.\n`;
    download(base + '.zip', zipFiles([...lastFiles.map((f) => ({ path: `${base}/${f.name}`, content: f.code })), { path: `${base}/README.md`, content: readme }]), 'application/zip');
  } }, ico('download', 15), 'Download .zip');
  const copyAllBtn = el('button.btn.btn--primary.btn--sm', { type: 'button', onclick: () => { if (!st.slop && lastFiles.length) copyText(joinFiles(lastFiles), langLabel(st.target) + ' code copied'); else copyText('', SLOP_MSG); } }, ico('copy', 15), 'Copy code');
  const codeCol = el('section.det-codecol', { 'aria-label': 'Code' },
    el('div.det-lang', el('h2.det-sec__h', 'Language'), slider),
    codeBox.el,
    el('div.det-foot', copyAllBtn, zipBtn, el('span.small.muted', 'MIT licensed. Free for personal and commercial use.')));

  // ---- prompt panel --------------------------------------------------------------------------------------------------------
  const promptPre = el('pre.promptbox', { tabindex: '0' });
  const sizeHint = el('span.small.muted');
  let promptText = '';
  function makePrompt() {
    if (st.slop) return '';
    const b = built();
    try { return promptFor(b, { target: st.target, level: st.level, motion: st.motion }); } catch (e) {
      const t = NATIVE_TARGETS.find((x) => x.id === st.target);
      try { return promptFor(b, { target: 'html', level: st.level, motion: st.motion }) + (t ? `\n\n## Target\nBuild this as a ${t.name} screen. Keep the layout, spacing, colors and type exactly as in the reference.` : ''); } catch (e2) { return 'The prompt could not be built for this component.'; }
    }
  }
  function drawPrompt() {
    if (st.tab !== 'prompt') return;
    promptText = makePrompt();
    promptPre.textContent = st.slop ? SLOP_MSG : promptText;
    sizeHint.textContent = st.slop ? '' : `about ${fmt(Math.round(promptText.length / 4))} tokens`;
  }
  const levelSeg = seg([{ id: 'short', label: 'Short', title: 'The specification' }, { id: 'exact', label: 'Exact', title: 'The specification plus the reference code' }], st.level, (v) => { st.level = v; sync(); drawPrompt(); }, { label: 'Prompt detail', small: true });
  const copyPromptBtn = el('button.btn.btn--primary.btn--sm', { type: 'button', onclick: () => { const t = st.slop ? '' : makePrompt(); if (t) copyText(t, 'AI prompt copied'); else copyText('', SLOP_MSG); } }, ico('copy', 15), 'Copy prompt');
  const promptPanel = el('div.det-panel', el('div.det-panel__bar', levelSeg, sizeHint, copyPromptBtn),
    el('p.det-note', 'Paste this into any AI coding tool to rebuild this component. A prompt gets an AI very close to this design. Models can still vary in small details; the Exact level includes the reference code so the result can match.'), promptPre);

  // ---- API panel ------------------------------------------------------------------------------------------------------------
  const apiBox = el('div.det-api');
  function drawApi() {
    if (st.tab !== 'api') return;
    const base = SITE.url.replace(/\/$/, '') + '/api/v1/components/' + layout.id;
    const p = new URLSearchParams({ target: st.target, style: st.style, mode: st.mode });
    if (st.cw) p.set('colorway', st.cw);
    if (!st.motion) p.set('motion', '0');
    if (st.copy === 'sample') p.set('copy', 'sample');
    const flags = `--target ${st.target} --style ${st.style} --mode ${st.mode}` + (st.cw ? ` --colorway ${st.cw}` : '') + (st.motion ? ' --motion' : '');
    const snips = [
      ['Code (JSON)', `curl "${base}/code?${p}"`], ['Code in JavaScript', `const res = await fetch("${base}/code?${p}");\nconst { files } = await res.json();`],
      ['AI prompt (text)', `curl "${base}/prompt?${p}&level=exact&format=text"`], ['Command line', `npx anotherlibrary add ${layout.id} ${flags}`],
    ];
    apiBox.replaceChildren(el('p.det-note', 'Call this component from your own tools. The same designs are on the command line (nothing to install: npx anotherlibrary add), and the JSON catalog is static. The live code and prompt endpoints run on ' + SITE.url.replace(/^https?:\/\//, '') + ' or on your own server (node api/server.mjs). See ', el('a', { href: href('/docs/api') }, 'the API docs'), '.'),
      ...snips.map(([t, s]) => el('div.snip', el('div.snip__bar', el('b', t), el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: () => copyText(s, 'Copied') }, ico('copy', 14), 'Copy')), el('pre', el('code', s)))));
  }

  // ---- tabs ---------------------------------------------------------------------------------------------------------------
  const panels = { custom: customPanel, prompt: promptPanel, api: el('div.det-panel', apiBox) };
  const tabBar = el('div.ptabs', { role: 'tablist' });
  const panelHost = el('div.det-panels');
  function drawTabs() {
    tabBar.replaceChildren(...[['custom', 'Customize', 'sliders-horizontal'], ['prompt', 'AI prompt', 'message-square'], ['api', 'API and CLI', 'terminal']].map(([id, label, ic]) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(st.tab === id), onclick: () => { st.tab = id; sync(); drawTabs(); drawPrompt(); drawApi(); } }, ico(ic, 16), label)));
    panelHost.replaceChildren(panels[st.tab]);
  }
  codeCol.append(tabBar, panelHost);

  // ---- other styles + family ------------------------------------------------------------------------------------------------
  const others = STYLES.map((s) => { const t = thumb({ id: layout.id, key: `${s.id}-${st.mode}`, copy: st.copy, brand: 'Brand' }); return { s, t, node: el('button.ostyle', { type: 'button', 'aria-label': 'Use style ' + s.name, onclick: () => { st.style = s.id; picker.set({ style: s.id }); changed(); syncFields(); refreshOther(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, t, el('span', s.name)) }; });
  const refreshOther = () => others.forEach((o) => { o.t.update({ key: `${o.s.id}-${st.mode}`, copy: st.copy }); o.node.classList.toggle('is-on', o.s.id === st.style); });
  refreshOther();
  const sibs = LAYOUTS.filter((l) => l.family === layout.family), at = sibs.findIndex((l) => l.id === layout.id);
  const prev = sibs[at - 1], next = sibs[at + 1];
  const more = sibs.filter((l) => l.id !== layout.id).slice(0, 6);

  // ---- page ------------------------------------------------------------------------------------------------------------------
  showSlop();
  work.append(el('section.det-viewcol', { 'aria-label': 'Live preview' }, stage, slopDx), codeCol);
  const root = el('div.det',
    el('header.det-head.container.container--wide',
      el('nav.det-crumbs', { 'aria-label': 'Breadcrumb' }, el('a', { href: href('/library') }, 'Library'), ico('chevron-right', 14), el('a', { href: href('/library/' + fam.id) }, fam.name), ico('chevron-right', 14), el('span', layout.name)),
      el('div.det-head__row', el('div.det-head__text', el('h1.h2', layout.name), el('p.lead', layout.blurb), layout.author && el('p.det-author', 'Designed by ', layout.author.url ? el('a', { href: layout.author.url, target: '_blank', rel: 'noopener noreferrer' }, layout.author.name) : el('b', layout.author.name))),
        el('div.det-actions', el('a.btn.btn--sm.btn--soft', { href: href('/generator', { add: layout.id, style: st.style, mode: st.mode }) }, ico('wand-sparkles', 15), 'Open in generator'),
          el('a.btn.btn--sm.btn--ghost', { href: href('/check', { id: layout.id }), title: 'See which other designs are built like this one' }, ico('scan-search', 15), 'Find similar'),
          prev && el('a.btn.btn--sm.btn--ghost', { href: href('/c/' + prev.id), rel: 'prev', title: prev.name }, ico('arrow-left', 15), 'Previous'), next && el('a.btn.btn--sm.btn--ghost', { href: href('/c/' + next.id), rel: 'next', title: next.name }, 'Next', ico('arrow-right', 15)))),
      el('div.det-meta', el('span.badge', fam.name), el('span.badge', 'Responsive'), el('span.badge.badge--accent', layout.motion ? 'Rich motion' : 'Animated'), built().hasThemeToggle && el('span.badge', 'Light and dark switch'), native && el('span.badge', 'Phone screen'),
        layout.origin === 'figma' ? el('a.badge.badge--ok', { href: href('/credits') }, 'Designed in Figma') : el('span.badge', 'Compiled pattern'), (layout.tags || []).map((t) => el('a.chip', { href: href('/library', { tag: t }) }, t)))),
    work,
    el('div.container.container--wide.det-below',
      el('section.det-block', el('h2.h4', 'This component in every style'), el('p.muted', `${STYLES.length} styles, in the ${st.mode} mode. Click one to use it.`), el('div.ostyles', others.map((o) => o.node))),
      more.length ? el('section.det-block', el('h2.h4', 'More from ' + fam.name.toLowerCase()), el('div.det-more', more.map((l) => el('a.card.card--link.card--pad', { href: href('/c/' + l.id) }, el('b', l.name), el('span.small.muted', l.blurb))))) : null));

  function drawAll() { drawCode(); drawPrompt(); drawApi(); }
  drawTabs(); drawAll(); syncFields(); ed.setCredits(built().tree);
  return {
    el: root,
    title: `${layout.name}: ${fam.name.toLowerCase()} component for React, Next.js, Svelte, PHP, Rust, HTML and Web Components${native ? ', React Native and Flutter' : ''} | anotherlibrary`,
    description: `${layout.blurb} Responsive, free (MIT), in ${STYLES.length} styles, light and dark. Copy the code or the AI prompt that rebuilds it.`,
    destroy() { alive = false; lf.destroy(); },
  };
}
