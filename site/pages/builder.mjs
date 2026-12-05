// Website generator ("WordPress for code"): pick what you are making, shape the sections, style it, download the project in any language.
//   1 Start     preset cards (or "Surprise me"), site name
//   2 Sections  one layout per section, swap for an alternative, reorder, remove, add
//   3 Look      style, colorway, light / dark / both, animation, text, fonts and shape
//   4 Export    language, the zip (code for every section + README + the AI prompts), copy prompt
// The preview is one iframe built by the engine (siteDoc). Slop is preview only and never leaves the page.
import { el, mount, ico, store, pick, seeded, slug, download, copyText, toast, debounce } from '../util.mjs';
import { STYLES, COLORWAYS, colorwayColors, getLayout, getFamily, makeProject, siteDoc, zipFiles, totalDesigns, build, cleanEdit, editCount, INDUSTRIES } from '../../src/engine/index.mjs';
import { NATIVE_READY } from '../../src/engine/native/index.mjs';
import { setQuery } from '../router.mjs';
import { seg, toggle, rangeField, fontSelect, slopSwitch, slopPanel } from '../ui/controls.mjs';
import { langSlider, langsFor, langLabel, setLang, getLang } from '../ui/langs.mjs';
import { thumb, docFrame } from '../ui/preview.mjs';
import { createEditor } from '../ui/editor.mjs';
import { presetsFor, getPreset, resolveSections, randomSite, catalog, layoutsOf, sameRole } from '../data/presets.mjs';

const RUN = {
  html: 'Open index.html. No build step.', wc: 'Open index.html. No build step.', react: 'npm install, then npm run dev', nextjs: 'npm install, then npm run dev',
  svelte: 'npm install, then npm run dev', php: 'php -S localhost:8000', rust: 'trunk serve --open', reactnative: 'npx expo start', flutter: 'flutter run',
};
const DEVICES = [{ id: 'phone', label: 'Phone', icon: 'smartphone', title: 'Phone, 390px' }, { id: 'tablet', label: 'Tablet', icon: 'tablet', title: 'Tablet, 768px' }, { id: 'laptop', label: 'Laptop', icon: 'laptop', title: 'Laptop, 1280px' }];
const WIDTH = { phone: 390, tablet: 768, laptop: 1280 };
const SLOP_MSG = 'Slop is view only: it is never downloaded, copied or put in a prompt.';
const EMPTY = '<!doctype html><meta charset="utf-8"><body style="margin:0;display:grid;place-items:center;min-height:70vh;font:15px/1.5 system-ui,sans-serif;color:#6b6760;background:#faf9f7;text-align:center;padding:2rem">Add a section to see your page.';
const errDoc = (m) => `<!doctype html><meta charset="utf-8"><body style="font:14px system-ui;padding:1.5rem;color:#a00">The preview could not be built: ${String(m).replace(/</g, '&lt;').slice(0, 300)}`;

function initial(q) {
  const saved = (!q.toString() && store.get('gen', null)) || {};
  const get = (k) => (q.has(k) ? q.get(k) : saved[k]);
  const kind = get('kind') === 'app' && NATIVE_READY ? 'app' : 'web';
  const ids = String(get('s') || '').split(',').filter((id) => getLayout(id));
  const pid = presetsFor(kind).some((p) => p.id === get('p')) ? get('p') : (kind === 'app' ? 'fitness-app' : 'saas');
  const savedEdits = store.get('gen-edits', {}) || {};
  const sections = (ids.length ? [...new Set(ids)].map((layout) => ({ layout })) : (pid === 'blank' ? [] : resolveSections(getPreset(pid), seeded(11)))).map((s) => (savedEdits[s.layout] ? { ...s, edit: cleanEdit(savedEdits[s.layout]) } : s));
  const langs = langsFor(kind === 'app').filter((l) => (kind === 'app' ? ['reactnative', 'flutter'].includes(l.id) : !['reactnative', 'flutter'].includes(l.id)));
  const lang = get('lang');
  return {
    kind, preset: pid, industry: (get('ind') && INDUSTRIES[get('ind')] ? get('ind') : ((getPreset(pid) || {}).industry || '')), name: String(get('n') || '').slice(0, 40) || (kind === 'app' ? 'Stride' : 'Lumen'), sections,
    style: STYLES.some((s) => s.id === get('style')) ? get('style') : 'plain', mode: ['light', 'dark', 'both'].includes(get('mode')) ? get('mode') : 'light',
    cw: COLORWAYS.some((c) => c.id === get('cw')) ? get('cw') : '', fonts: {}, radius: 1, motion: q.get('motion') !== '0', copy: get('copy') === 'sample' ? 'sample' : 'lorem',
    target: langs.some((l) => l.id === lang) ? lang : (langs.some((l) => l.id === getLang(kind === 'app')) ? getLang(kind === 'app') : langs[0].id),
    slop: false, device: window.innerWidth < 760 ? 'phone' : 'laptop', pv: 'light', view: 'build', openSwap: '',
    email: String(saved.email || '').slice(0, 120), phone: String(saved.phone || '').slice(0, 30), street: String(saved.street || '').slice(0, 60), city: String(saved.city || '').slice(0, 60),
  };
}

export default function page({ query }) {
  const st = initial(query);
  let alive = true;
  const nm = () => st.name.trim() || 'My site';
  const key = () => `${st.style}-${st.mode === 'dark' ? 'dark' : 'light'}`;
  const overrides = () => {
    const o = {};
    if (st.cw) o.byMode = { light: colorwayColors(st.cw, 'light', st.style), dark: colorwayColors(st.cw, 'dark', st.style) };
    if (Object.keys(st.fonts).length) o.fonts = { ...st.fonts };
    if (st.radius !== 1) o.radiusScale = st.radius;
    return Object.keys(o).length ? o : undefined;
  };
  const spec = (mode = st.mode) => ({ name: nm(), kind: st.kind, target: st.target, style: st.style, mode, sections: st.sections.map((s) => ({ layout: s.layout, edit: s.edit })), overrides: overrides(), motion: st.motion, copy: st.copy, industry: st.industry || undefined, email: st.email || undefined, phone: st.phone || undefined, street: st.street || undefined, city: st.city || undefined });
  const used = () => new Set(st.sections.map((s) => s.layout));
  const langItems = () => langsFor(st.kind === 'app').filter((l) => (st.kind === 'app' ? ['reactnative', 'flutter'].includes(l.id) : !['reactnative', 'flutter'].includes(l.id)));

  const save = debounce(() => {
    setQuery({ kind: st.kind === 'app' ? 'app' : '', p: st.preset, s: st.sections.map((x) => x.layout).join(',') || (st.preset === 'blank' ? '' : undefined), n: st.name, style: st.style === 'plain' ? '' : st.style, mode: st.mode === 'light' ? '' : st.mode, cw: st.cw, motion: st.motion ? '' : '0', copy: st.copy === 'sample' ? 'sample' : '', lang: st.target });
    store.set('gen', { kind: st.kind, p: st.preset, s: st.sections.map((x) => x.layout).join(','), n: st.name, style: st.style, mode: st.mode, cw: st.cw, motion: st.motion, copy: st.copy, lang: st.target, email: st.email, phone: st.phone, street: st.street, city: st.city });
  }, 250);

  // ---- preview ---------------------------------------------------------------------------------------------------------------
  const frame = docFrame({ device: st.device });
  let token = 0, pendingSel = '';
  const saveEdits = debounce(() => store.set('gen-edits', Object.fromEntries(st.sections.filter((x) => x.edit && editCount(x.edit)).map((x) => [x.layout, x.edit]))), 300);
  const trees = () => st.sections.map((x) => build(x.layout, { key: `${st.style}-${st.mode === 'dark' ? 'dark' : 'light'}`, copy: st.copy, brand: nm(), industry: st.industry, edit: x.edit }).tree);
  const ed = createEditor({
    sections: () => st.sections.map((_, i) => i),
    get: (i) => (st.sections[i] && st.sections[i].edit) || cleanEdit(), set: (i, e) => { if (st.sections[i]) st.sections[i].edit = e; saveEdits(); },
    frame: () => frame.frame, name: () => frame.name,
    render: (sel) => { pendingSel = sel || ''; drawPreview(); },
    changed: () => { cache.k = ''; ed.setCredits(trees()); if (files.open) drawFiles(); },
    setMode: () => { pendingSel = ''; drawPreview(); },
  });
  async function drawPreview() {
    const my = ++token;
    let html = EMPTY;
    if (st.sections.length) { try { html = await siteDoc(spec(st.mode === 'both' ? st.pv : st.mode), { slop: st.slop, editor: ed.on ? { sel: pendingSel } : null }); ed.setCredits(trees()); } catch (e) { html = errDoc(e && e.message); } }
    if (my === token && alive) frame.set(html);
  }
  const drawPreviewSoon = debounce(drawPreview, 120);

  // ---- 1 start ---------------------------------------------------------------------------------------------------------------
  const nameInput = el('input.input', { type: 'text', id: 'gen-name', value: st.name, maxlength: '40', autocomplete: 'off', spellcheck: 'false', placeholder: 'Your site name', oninput: () => { st.name = nameInput.value; changed({ names: true }); } });
  const kindSeg = NATIVE_READY ? seg([{ id: 'web', label: 'Website', icon: 'globe' }, { id: 'app', label: 'Mobile app', icon: 'smartphone' }], st.kind, (k) => setKind(k), { label: 'What are you making' }) : null;
  const presetGrid = el('div.gen-presets', { role: 'group', 'aria-label': 'What are you making' });
  const drawPresets = () => {
    let last = '';
    presetGrid.replaceChildren(...presetsFor(st.kind).flatMap((p) => {
      const btn = el('button.gen-preset', { type: 'button', 'aria-pressed': String(st.preset === p.id), title: p.blurb, onclick: () => choosePreset(p.id) }, ico(p.icon, 18), el('span', p.name));
      const head = p.group && p.group !== last ? [el('p.gen-presets__h', p.group)] : [];
      last = p.group || last;
      return [...head, btn];
    }));
  };

  function choosePreset(id, rnd) {
    const p = getPreset(id);
    st.preset = id; st.sections = resolveSections(p, rnd); st.openSwap = ''; st.industry = p.industry || ''; if (typeof industrySel !== 'undefined') industrySel.value = st.industry;
    if (!st.nameTouched) { st.name = pick(p.brands); nameInput.value = st.name; }
    if (p.kit) {
      // A kit starts from the trade's own look, speaks its language and moves.
      if (p.look) { st.style = p.look.style; st.mode = p.look.mode; st.cw = ''; st.fonts = {}; st.radius = 1; }
      st.copy = p.copy || 'sample'; st.motion = true;
      try { modeSeg.set(st.mode); copySeg.set(st.copy); motionSw.set(true); drawStyles(); drawCw(); drawLook(); } catch (e) { /* controls not built yet */ }
    }
    drawPresets(); changed({ sections: true });
  }
  function setKind(k) {
    st.kind = k; st.nameTouched = false;
    const list = langItems(); st.target = list.some((l) => l.id === st.target) ? st.target : getLang(k === 'app');
    if (!list.some((l) => l.id === st.target)) st.target = list[0].id;
    slider.setItems(list, st.target); kindSeg.set(k);
    choosePreset(presetsFor(k)[0].id); drawCatalog();
  }
  const surprise = el('button.btn.btn--primary', { type: 'button', onclick: () => {
    const r = randomSite({ kind: st.kind });
    Object.assign(st, { preset: r.preset, industry: r.industry || '', name: r.name, sections: r.sections, style: r.style, mode: r.mode, cw: r.cw, fonts: {}, radius: 1, openSwap: '', nameTouched: false, slop: false });
    if (r.copy) { st.copy = r.copy; st.motion = true; copySeg.set(st.copy); motionSw.set(true); }
    nameInput.value = st.name; industrySel.value = st.industry; slopSw.set(false); slopDx.set(null); modeSeg.set(st.mode); drawPresets(); drawStyles(); drawCw(); drawLook(); changed({ sections: true });
  } }, ico('dices', 18), 'Surprise me');

  // ---- 2 sections ------------------------------------------------------------------------------------------------------------
  const list = el('ol.gen-secs');
  const thumbs = [];
  const thumbOpts = (id) => ({ id, key: key(), overrides: overrides(), copy: st.copy, brand: nm(), industry: st.industry || undefined });
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= st.sections.length) return; [st.sections[i], st.sections[j]] = [st.sections[j], st.sections[i]]; changed({ sections: true }); };
  const iconBtn = (icon, label, fn, disabled) => el('button.btn.btn--ghost.btn--icon.btn--sm', { type: 'button', 'aria-label': label, title: label, disabled: !!disabled, onclick: fn }, ico(icon, 16));
  function drawSections() {
    thumbs.length = 0;
    const taken = used();
    const rows = st.sections.flatMap((s, i) => {
      const l = getLayout(s.layout), f = getFamily(l.family);
      const alts = sameRole(l).filter((a) => a.id !== l.id && !taken.has(a.id)); // the same part of the page: a hero swaps with heroes, not with a navigation bar
      const open = st.openSwap === l.id;
      const th = thumb({ ...thumbOpts(l.id), width: (f && f.tw) || 1280 }); thumbs.push([l.id, th]);
      const row = el('li.gen-sec', { class: { 'is-open': open } },
        el('span.gen-sec__n', String(i + 1)),
        el('div.gen-sec__thumb', th),
        el('div.gen-sec__txt', el('b', f ? f.name : l.family), el('span', l.name)),
        el('div.gen-sec__act',
          el('button.btn.btn--sm.btn--ghost.gen-swap', { type: 'button', 'aria-expanded': String(open), disabled: !alts.length, title: alts.length ? `${alts.length} other ${alts.length === 1 ? 'layout' : 'layouts'} in this category` : 'No other layouts in this category yet', onclick: () => { st.openSwap = open ? '' : l.id; drawSections(); } }, ico('repeat', 15), el('span', 'Swap'), alts.length ? el('i', String(alts.length)) : null),
          iconBtn('arrow-up', `Move ${l.name} up`, () => move(i, -1), i === 0), iconBtn('arrow-down', `Move ${l.name} down`, () => move(i, 1), i === st.sections.length - 1),
          iconBtn('x', `Remove ${l.name}`, () => { st.sections.splice(i, 1); st.openSwap = ''; changed({ sections: true }); })));
      if (!open) return [row];
      const panel = el('li.gen-alts', el('p.gen-alts__h', `Other ${f ? f.name.toLowerCase() : 'layouts'}`),
        el('div.gen-alts__grid', alts.map((a) => el('button.gen-alt', { type: 'button', title: `Use ${a.name}`, onclick: () => { st.sections[i] = { layout: a.id }; st.openSwap = ''; changed({ sections: true }); } }, thumb({ ...thumbOpts(a.id), width: (f && f.tw) || 1280 }), el('span', a.name)))));
      return [row, panel];
    });
    mount(list, rows.length ? rows : el('li.gen-none', 'No sections yet. Add one below, or pick a type above.'));
    summary.textContent = `${st.sections.length} ${st.sections.length === 1 ? 'section' : 'sections'}`;
  }
  const refreshThumbs = () => thumbs.forEach(([id, t]) => t.update(thumbOpts(id)));
  const addSel = el('select.select', { id: 'gen-add', 'aria-label': 'Add a section', onchange: () => {
    const fam = addSel.value; addSel.value = '';
    const ls = layoutsOf(fam); if (!ls.length) return;
    const taken = used(), next = ls.find((l) => !taken.has(l.id)) || null;
    if (!next) { toast('Every layout in that category is already on the page', 'warn'); return; }
    const at = st.sections.length && getLayout(st.sections[st.sections.length - 1].layout).family === 'footer' && fam !== 'footer' ? st.sections.length - 1 : st.sections.length;
    st.sections.splice(at, 0, { layout: next.id }); changed({ sections: true });
    requestAnimationFrame(() => { const n = list.children[at]; if (n && n.scrollIntoView) n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  } });
  function drawCatalog() {
    mount(addSel, el('option', { value: '' }, 'Add a section…'), catalog(st.kind).map((g) => el('optgroup', { label: g.group.name }, g.families.map((f) => el('option', { value: f.id }, `${f.name} (${f.count})`)))));
  }
  const reroll = el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Pick different layouts for the same type of site', onclick: () => choosePreset(st.preset) }, ico('shuffle', 15), 'Re-roll layouts');
  const summary = el('span.gen-count');

  // ---- 3 look ----------------------------------------------------------------------------------------------------------------
  const styleGrid = el('div.styles.gen-styles', { role: 'listbox', 'aria-label': 'Design style' });
  const drawStyles = () => styleGrid.replaceChildren(...STYLES.map((s) => {
    const p = s[st.mode === 'dark' ? 'dark' : 'light'];
    return el('button.style', { type: 'button', role: 'option', 'aria-selected': String(s.id === st.style), title: s.tagline, onclick: () => { st.style = s.id; drawStyles(); drawCw(); drawLook(); changed({ look: true }); } },
      el('span.style__sw', { style: { '--c1': p.bg, '--c2': p.surface, '--c3': p.accent, '--c4': p.fg } }, el('i'), el('i'), el('i')), el('span.style__name', s.name));
  }));
  const cwGrid = el('div.cwgrid', { role: 'group', 'aria-label': 'Colorway' });
  const drawCw = () => cwGrid.replaceChildren(...[{ id: '', name: 'Style default' }, ...COLORWAYS].map((c) => {
    const m = st.mode === 'dark' ? 'dark' : 'light', p = c.id ? colorwayColors(c.id, m) : STYLES.find((s) => s.id === st.style)[m];
    return el('button.cwbtn', { type: 'button', title: c.name, 'aria-pressed': String(st.cw === c.id), onclick: () => { st.cw = c.id; drawCw(); changed({ look: true }); } },
      el('span.cwbtn__sw', { style: { '--a': p.accent, '--b': p.accent2, '--c': p.accentFg } }, el('i'), el('i')), el('span', c.name));
  }));
  const modeHint = el('p.gen-hint');
  const modeSeg = seg([{ id: 'light', label: 'Light', icon: 'sun' }, { id: 'dark', label: 'Dark', icon: 'moon' }, { id: 'both', label: 'Both', icon: 'contrast', title: 'Light and dark, the visitor chooses' }], st.mode, (m) => { st.mode = m; drawStyles(); drawCw(); drawLook(); changed({ look: true }); }, { label: 'Color mode' });
  const pvSeg = seg([{ id: 'light', label: 'Light', icon: 'sun' }, { id: 'dark', label: 'Dark', icon: 'moon' }], st.pv, (m) => { st.pv = m; drawPreviewSoon(); }, { label: 'Preview as', small: true });
  function drawLook() {
    modeHint.textContent = st.mode === 'both' ? 'Both palettes are in the code. The page follows the visitor\'s system setting and remembers their choice.' : '';
    modeHint.hidden = st.mode !== 'both'; pvBox.hidden = st.mode !== 'both';
  }
  const motionSw = toggle('Animation', st.motion, (on) => { st.motion = on; changed({ look: true }); }, { hint: 'On by default: headings and items rise in, photos settle, cards and buttons respond.' });
  const industrySel = el('select.select', { 'aria-label': 'Photos and sample words', onchange: () => { st.industry = industrySel.value; changed({ look: true }); } }, el('option', { value: '' }, 'Photos: follow the site type'), Object.entries(INDUSTRIES).map(([id, v]) => el('option', { value: id, selected: st.industry === id }, 'Photos: ' + v.name)));
  const copySeg = seg([{ id: 'lorem', label: 'Lorem ipsum' }, { id: 'sample', label: 'Sample text' }], st.copy, (v) => { st.copy = v; changed({ look: true }); }, { label: 'Placeholder text', small: true });
  const fonts = el('div.gen-fields');
  for (const [k, label] of [['display', 'Headings'], ['body', 'Body'], ['mono', 'Code']]) {
    const f = fontSelect(label, '', (v) => { if (v) st.fonts[k] = v; else delete st.fonts[k]; changed({ look: true }); });
    f.querySelector('select').prepend(el('option', { value: '' }, 'Style default')); f.querySelector('select').value = ''; fonts.append(f);
  }
  const radius = rangeField('Corner radius', { min: 0, max: 2, step: 0.05, value: 1, format: (v) => Math.round(v * 100) + '%' }, (v) => { st.radius = v; changed({ look: true }); });

  // ---- 4 export --------------------------------------------------------------------------------------------------------------
  const slider = langSlider({ items: langItems(), value: st.target, onChange: (id) => { st.target = id; setLang(id); drawRun(); save(); } });
  const runLine = el('p.gen-run');
  const drawRun = () => { runLine.replaceChildren(el('b', langLabel(st.target) + ': '), el('code', RUN[st.target] || '')); };
  const slopDx = slopPanel();
  const slopSw = slopSwitch(false, (on) => { st.slop = on; slopDx.set(on ? 'all' : null); drawExport(); drawPreviewSoon(); });
  const note = el('p.gen-note');
  const zipBtn = el('button.btn.btn--primary.btn--lg', { type: 'button', onclick: () => makeZip() }, ico('download', 18), 'Download .zip');
  const promptBtn = el('button.btn.btn--soft', { type: 'button', title: 'Copy the exact prompt: any AI can rebuild this site from it', onclick: () => copyPrompt('exact') }, ico('sparkles', 16), 'Copy prompt');
  const exactBtn = el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => copyPrompt('exact') }, ico('sparkles', 15), 'Copy exact prompt');
  const shortBtn = el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'The specification only, without the reference code', onclick: () => copyPrompt('short') }, 'Short version');
  const files = el('details.fold', el('summary', 'What is in the zip'), el('ul.gen-files'));
  function drawExport() {
    const none = !st.sections.length;
    zipBtn.disabled = st.slop || none; promptBtn.disabled = shortBtn.disabled = exactBtn.disabled = st.slop || none;
    note.textContent = st.slop ? SLOP_MSG : none ? 'Add at least one section.' : '';
    note.hidden = !note.textContent;
  }
  const cache = { k: '', p: null };
  async function project() {
    if (st.slop) throw new Error(SLOP_MSG);
    const k = JSON.stringify(spec()); if (cache.k === k && cache.p) return cache.p;
    const p = await makeProject(spec()); cache.k = k; cache.p = p; return p;
  }
  async function makeZip() {
    zipBtn.disabled = true; const t0 = performance.now();
    try {
      const p = await project();
      download(`${p.folder}.zip`, zipFiles(p.files.map((f) => ({ path: f.path, content: f.content }))), 'application/zip');
      toast(`${p.files.length} files in ${((performance.now() - t0) / 1000).toFixed(1)} s. Unzip it and open README.md.`);
      drawFiles(p);
    } catch (e) { toast(String((e && e.message) || e), 'warn'); }
    drawExport();
  }
  async function copyPrompt(level) {
    try {
      const p = await project(), f = p.files.find((x) => x.path.endsWith(level === 'exact' ? '/PROMPT.exact.md' : '/PROMPT.md'));
      if (!f) throw new Error('This project has no prompt yet.');
      copyText(f.content, 'Prompt copied. Paste it into any AI to rebuild this site.');
    } catch (e) { toast(String((e && e.message) || e), 'warn'); }
  }
  async function drawFiles(p) {
    try { p = p || await project(); } catch { return; }
    const ul = files.querySelector('ul'), rel = p.files.map((f) => f.path.slice(p.folder.length + 1)).sort();
    mount(ul, rel.slice(0, 60).map((r) => el('li', el('code', r))), rel.length > 60 ? el('li.gen-files__more', `and ${rel.length - 60} more`) : null);
    files.querySelector('summary').textContent = `What is in the zip (${rel.length} files)`;
  }
  files.addEventListener('toggle', () => { if (files.open) drawFiles(); });

  // ---- change handling -------------------------------------------------------------------------------------------------------
  function changed(what = {}) {
    if (what.names) { refreshThumbsSoon(); }
    if (what.sections) drawSections();
    if (what.look) refreshThumbs();
    if (what.sections || what.look || what.names || what.details) { drawExport(); drawPreviewSoon(); save(); cache.k = ''; if (files.open) drawFiles(); }
  }
  const refreshThumbsSoon = debounce(refreshThumbs, 300);
  nameInput.addEventListener('input', () => { st.nameTouched = true; });

  // ---- your details: replace the placeholders in forms, buttons and footers ----------------------------------------------------
  const detail = (key, label, ph, type, ac) => el('div.gen-field', el('label', { for: `gen-${key}` }, label),
    el('input.input', { type, id: `gen-${key}`, value: st[key] || '', maxlength: key === 'email' ? '120' : '60', placeholder: ph, autocomplete: ac, spellcheck: 'false', oninput: (e) => { st[key] = e.target.value; changed({ details: true }); } }));
  const detailsFold = el('details.fold', el('summary', 'Contact details (optional)'),
    el('p.gen-hint', 'They replace the placeholders in every booking form, button and footer. Booking forms open an email to this address.'),
    detail('email', 'Email for requests', 'you@yourbusiness.com', 'email', 'email'), detail('phone', 'Phone', '+1 555 012 3456', 'tel', 'tel'),
    detail('street', 'Street', '48 Market Street', 'text', 'street-address'), detail('city', 'City and postcode', 'Riverside, 20100', 'text', 'off'));

  // ---- layout ----------------------------------------------------------------------------------------------------------------
  const panel = (n, title, hint, ...body) => el('section.gen-panel', el('h2.gen-panel__h', el('span.gen-n', String(n)), title), hint && el('p.gen-panel__p', hint), ...body);
  const deviceSeg = seg(DEVICES, st.device, (d) => { st.device = d; frame.setDevice(d); }, { label: 'Preview width', small: true });
  const pvBox = el('div.gen-pv', el('span', 'Preview as'), pvSeg);
  const side = el('div.gen__side',
    panel(1, 'What are you making?', 'Pick a type and we choose the sections. Or press the dice for a whole random site.', kindSeg, presetGrid,
      el('div.gen-row', surprise), el('div.gen-field', el('label', { for: 'gen-name' }, 'Site name'), nameInput), detailsFold),
    panel(2, 'Sections', 'Each section is its own component. Swap it for another layout from the same category, reorder, remove or add.',
      el('div.gen-row.gen-row--between', summary, reroll), list, el('div.gen-add', addSel)),
    panel(3, 'Look', 'The style sets surfaces, type and shape. A colorway recolors any style.',
      el('div.gen-sub', el('h3', 'Color mode'), modeSeg, modeHint),
      el('div.gen-sub', el('h3', 'Style'), styleGrid), el('div.gen-sub', el('h3', 'Colorway'), cwGrid),
      el('div.gen-sub', el('h3', 'Content'), copySeg, industrySel, motionSw),
      el('details.fold', el('summary', 'Fonts and shape'), fonts, radius)),
    panel(4, 'Get the code', 'The zip holds the whole site, a README, an MIT license and a prompt an AI can use to rebuild it.',
      slider, runLine,
      el('div.gen-sub', el('h3', 'AI prompt'), el('p.gen-hint', 'Paste it into any AI to rebuild this exact site. The zip also holds both versions.'), el('div.gen-row', exactBtn, shortBtn)),
      el('div.gen-sub', slopSw, slopDx), files));
  const bar = el('div.gen-bar', note, el('div.gen-bar__btns', zipBtn, promptBtn));
  const tabs = seg([{ id: 'build', label: 'Build', icon: 'sliders-horizontal' }, { id: 'preview', label: 'Preview', icon: 'eye' }], st.view, (v) => { st.view = v; root.dataset.view = v; window.scrollTo({ top: 0 }); }, { label: 'Show' });
  const view = el('div.gen__view',
    el('div.gen-vbar', deviceSeg, pvBox, el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Full screen', 'aria-label': 'Full screen preview', onclick: () => { const n = frame.el; (n.requestFullscreen || (() => {})).call(n); } }, ico('maximize', 15))),
    ed.el,
    el('div.gen-stage', frame.el), ed.credits,
    el('p.gen-vnote', 'A preview of the page you will download. Section links scroll; forms and outside links are switched off here.'));
  const root = el('div.gen', { 'data-view': st.view }, el('div.gen__tabs', tabs), side, view, bar);

  drawPresets(); drawCatalog(); drawStyles(); drawCw(); drawLook(); drawRun(); drawSections(); drawExport(); drawPreview();
  return {
    title: 'Website generator',
    description: `Generate a whole responsive website in seconds. Pick sections, style them, download clean code for HTML, React, Next.js, Svelte, PHP, Rust or Web Components. ${totalDesigns().toLocaleString('en-US')} designs, MIT licensed.`,
    el: el('div.container.container--wide.gen-page',
      el('header.gen-head', el('p.eyebrow', 'Website generator'), el('h1.h1', 'A whole website, as code you own.'),
        el('p.lead', 'Choose what you are making, shape the sections, style them and download the project. React, Next.js, Svelte, HTML, PHP, Rust or Web Components, with a prompt that rebuilds it in any AI.')),
      root),
    destroy() { alive = false; frame.destroy(); },
  };
}
