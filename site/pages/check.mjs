// Design checker (/check): "do we already have this design?"
// Paste the HTML and CSS of a design, or pick one from the library. The closest designs appear beside it, with the reasons and a live preview of each.
// Everything runs in this page; nothing is uploaded. The same engine runs in the terminal: npx anotherlibrary similar --file my-design.html
import { el, ico, copyText } from '../util.mjs';
import { href, query } from '../router.mjs';
import { SITE } from '../config.mjs';
import { LAYOUTS, FAMILIES, getLayout, getFamily } from '../../src/engine/index.mjs';
import { fingerprintHtml, libraryFingerprints, nearest, verdictOf, THRESHOLDS } from '../../src/engine/fingerprint.mjs';
import { verdictText, reportMarkdown, pct } from '../../src/engine/similar-report.mjs';
import { docFrame, previewHtml, thumb } from '../ui/preview.mjs';
import { seg } from '../ui/controls.mjs';
import { EXAMPLES } from '../data/check-examples.mjs';

let LIB = null;
const library = () => LIB || (LIB = libraryFingerprints(LAYOUTS));
const MAX_CHARS = 300000;
const MIN_SHINGLES = 12;

// The pasted design runs in a sandboxed frame: scripts and inline handlers are stripped, and a content policy blocks everything but styles, images and fonts.
const CSP = "default-src 'none'; img-src https: data: blob:; media-src https: data:; style-src 'unsafe-inline' https:; font-src https: data:; script-src 'unsafe-inline'";
const HEIGHT_JS = "(function(){function s(){try{parent.postMessage({adH:document.documentElement.scrollHeight,name:window.name},'*')}catch(e){}}addEventListener('load',s);addEventListener('resize',s);if(window.ResizeObserver)new ResizeObserver(s).observe(document.documentElement);s()})()";
function yoursDoc(html, css) {
  const safe = html
    .replace(/<script[\s\S]*?<\/script\s*>/gi, '').replace(/<script[^>]*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src|action|formaction)\s*=\s*(["']?)\s*javascript:[^"'>\s]*/gi, '$1=$2about:blank');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${CSP}"><base target="_blank"><style>*,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#16120e;background:#fff}img,svg,video{max-width:100%}</style><style>${css.replace(/<\/style/gi, '<\\/style')}</style></head><body>${safe}<script>${HEIGHT_JS}</script></body></html>`;
}

const TONE_ICON = { duplicate: 'copy', close: 'git-compare', new: 'sparkles' };

export default function page() {
  const q = query();
  const fromId = q.get('id') && getLayout(q.get('id')) ? q.get('id') : '';
  const st = { mode: fromId ? 'pick' : 'paste', html: '', css: '', name: '', pick: fromId, device: window.innerWidth < 760 ? 'phone' : 'laptop', matches: [], sel: 0, verdict: '', note: '', yours: '', yoursLabel: '' };

  // ------------------------------------------------------------------ inputs
  const htmlBox = el('textarea.textarea', { id: 'chk-html', rows: 9, spellcheck: 'false', autocomplete: 'off', placeholder: '<section class="hero">\n  <h1>…</h1>\n</section>', oninput: () => { st.html = htmlBox.value; later(); } });
  const cssBox = el('textarea.textarea', { id: 'chk-css', rows: 6, spellcheck: 'false', autocomplete: 'off', placeholder: '.hero { display: grid; … }', oninput: () => { st.css = cssBox.value; later(); } });
  const nameBox = el('input.input', { id: 'chk-name', type: 'text', maxlength: '60', placeholder: 'Calm week hero', autocomplete: 'off', oninput: () => { st.name = nameBox.value.trim(); drawActions(); } });
  const pickBox = el('select.select', { id: 'chk-pick', onchange: () => { st.pick = pickBox.value; run(); } },
    el('option', { value: '' }, 'Choose a design…'),
    FAMILIES.filter((f) => LAYOUTS.some((l) => l.family === f.id)).map((f) => el('optgroup', { label: f.name }, LAYOUTS.filter((l) => l.family === f.id).map((l) => el('option', { value: l.id }, l.name)))));
  pickBox.value = st.pick;

  let timer = 0;
  const later = () => { clearTimeout(timer); timer = setTimeout(run, 650); };

  const paste = el('div.chk__form',
    el('div.field', el('label', { for: 'chk-html' }, 'HTML'), htmlBox, el('p.hint', 'One section or screen. A whole page works too.')),
    el('div.field', el('label', { for: 'chk-css' }, 'CSS (optional)'), cssBox, el('p.hint', 'Anything inside <style> in the HTML is read as well.')),
    el('div.field', el('label', { for: 'chk-name' }, 'Name (optional)'), nameBox),
    el('div.chk__btns',
      el('button.btn.btn--primary', { type: 'button', onclick: () => { clearTimeout(timer); run(); } }, ico('scan-search', 16), 'Check it'),
      el('button.btn.btn--ghost', { type: 'button', onclick: clear }, ico('rotate-ccw', 16), 'Clear')),
    el('div.chk__ex', el('span', 'Try an example:'), EXAMPLES.map((e) => el('button.chip', { type: 'button', onclick: () => useExample(e) }, e.label))));
  const pick = el('div.chk__form',
    el('div.field', el('label', { for: 'chk-pick' }, 'A design from the library'), pickBox, el('p.hint', 'See which other designs are built like it. Useful before you start a new one, and for finding near copies.')));

  const modes = seg([{ id: 'paste', label: 'Paste code', icon: 'file-code' }, { id: 'pick', label: 'From the library', icon: 'layers' }], st.mode, (m) => { st.mode = m; drawMode(); run(); }, { label: 'What to check' });
  const input = el('section.card.chk__in', el('div.chk__modes', modes), paste, pick);
  const drawMode = () => { paste.hidden = st.mode !== 'paste'; pick.hidden = st.mode !== 'pick'; };

  function useExample(e) { htmlBox.value = e.html; cssBox.value = e.css; nameBox.value = e.name; Object.assign(st, { html: e.html, css: e.css, name: e.name, mode: 'paste' }); modes.set('paste'); drawMode(); clearTimeout(timer); run(); }
  function clear() { htmlBox.value = cssBox.value = nameBox.value = ''; Object.assign(st, { html: '', css: '', name: '', matches: [], verdict: '', note: '' }); draw(); }

  // ------------------------------------------------------------------ comparison frames
  const yours = docFrame({ device: st.device });
  yours.frame.setAttribute('sandbox', 'allow-scripts'); // the pasted design never shares an origin with this site
  const theirs = docFrame({ device: st.device });
  const devices = seg([{ id: 'phone', label: 'Phone', icon: 'smartphone' }, { id: 'laptop', label: 'Laptop', icon: 'laptop' }], st.device, (d) => { st.device = d; yours.setDevice(d); theirs.setDevice(d); }, { label: 'Preview width', small: true });

  // ------------------------------------------------------------------ run
  function run() {
    const lib = library();
    st.note = '';
    if (st.mode === 'pick') {
      const me = lib.find((l) => l.id === st.pick);
      if (!me) { st.matches = []; st.verdict = ''; return draw(); }
      st.matches = nearest(me.fp, lib, { limit: 6, skip: [me.id] });
      st.yours = previewHtml({ id: me.id, key: 'plain-light', copy: 'lorem' }); st.yoursLabel = me.name;
    } else {
      if (!st.html.trim()) { st.matches = []; st.verdict = ''; return draw(); }
      if (st.html.length + st.css.length > MAX_CHARS) { st.matches = []; st.verdict = ''; st.note = 'That is a lot of code. Paste one section or one screen at a time.'; return draw(); }
      const fp = fingerprintHtml(st.html, st.css);
      if (fp.size < MIN_SHINGLES) { st.matches = []; st.verdict = ''; st.note = 'Paste a little more. We need a few nested elements (a heading, some text, a button or two) to have something to compare.'; return draw(); }
      st.matches = nearest(fp, lib, { limit: 6 });
      st.yours = yoursDoc(st.html, st.css); st.yoursLabel = st.name || 'Your design';
    }
    st.verdict = st.matches.length ? verdictOf(st.matches[0].score) : 'new';
    st.sel = 0;
    draw();
  }

  // ------------------------------------------------------------------ output
  const out = el('div.chk__out', { 'aria-live': 'polite' });
  const cmp = el('section.chk__cmp', { hidden: true });

  function intro() {
    return el('section.card.chk__intro',
      el('h2.h4', 'How the check works'),
      el('p.muted', 'We compare how a design is built, not how it is colored. Renaming classes, changing words, adding wrapper elements or switching colors does not hide a copy.'),
      el('ul.ticks',
        [['Structure', 'which parts sit inside which, and in what order (most of the weight)'], ['Layout rules', 'grid or flex, columns, sticky parts, gradients, scrollers, animation'], ['Parts', 'how many headings, buttons, images, list items and form fields']]
          .map(([b, t]) => el('li', ico('check', 16), el('span', el('b', b), ' ', t)))),
      el('p.muted', `${pct(THRESHOLDS.duplicate)} or more counts as the same design, ${pct(THRESHOLDS.close)} to ${pct(THRESHOLDS.duplicate)} as close. The previews decide: look at them side by side.`));
  }

  function bar(label, v) { return el('div.bar', el('span.bar__l', label), el('span.bar__t', el('span.bar__f', { style: { '--v': Math.round(v * 100) } })), el('span.bar__n', pct(v))); }

  function verdictCard() {
    const top = st.matches[0], t = verdictText(st.verdict, top);
    return el('section.verdict', { 'data-v': st.verdict },
      el('span.verdict__ico', ico(TONE_ICON[st.verdict], 22)),
      el('div.verdict__txt', el('h2.h3', t.title), el('p', t.body)),
      top && el('div.bars', bar('Overall', top.score), bar('Structure', top.structure), top.rules === null ? null : bar('Layout rules', top.rules), bar('Parts', top.content)),
      top && top.rules === null && el('p.hint.verdict__note', 'No CSS was found, so layout rules are left out. Paste the CSS too for a fuller comparison.'),
      el('div.chk__btns', actions()));
  }
  function actions() {
    const body = reportMarkdown({ name: st.mode === 'paste' ? st.name : st.yoursLabel, verdict: st.verdict, matches: st.matches, siteUrl: SITE.url });
    const title = `Design: ${(st.mode === 'paste' ? st.name : st.yoursLabel) || 'new idea'}`;
    const issue = `${SITE.repo}/issues/new?title=${encodeURIComponent(title)}&labels=design&body=${encodeURIComponent(body.slice(0, 1800))}`;
    return [
      el('button.btn.btn--soft.btn--sm', { type: 'button', onclick: () => copyText(body, 'Report copied. Paste it into your pull request.') }, ico('copy', 15), 'Copy report'),
      el('a.btn.btn--ghost.btn--sm', { href: issue, target: '_blank', rel: 'noopener' }, ico('git-pull-request', 15), 'Open an issue'),
      el('a.btn.btn--ghost.btn--sm', { href: href('/contribute') }, ico('plus', 15), 'How to add a design'),
    ];
  }
  function drawActions() { if (st.matches.length) { const host = out.querySelector('.verdict .chk__btns'); if (host) host.replaceChildren(...actions()); } }

  function matchList() {
    return el('section.chk__matches', el('h2.h4', 'Closest designs'),
      el('ol.matches', st.matches.map((m, i) => el('li', el('button.match', { type: 'button', 'aria-pressed': String(i === st.sel), onclick: () => { st.sel = i; drawMatches(); drawCompare(); } },
        thumb({ id: m.id, key: 'plain-light', copy: 'lorem' }),
        el('span.match__t', el('b', m.name), el('small', (getFamily(m.family) || {}).name || m.family),
          el('span.match__bar', el('span', { style: { '--v': Math.round(m.score * 100) } })),
          el('span.match__n', pct(m.score), m.verdict !== 'new' && el('em', { 'data-v': m.verdict }, m.verdict === 'duplicate' ? 'same design' : 'close'))))))));
  }
  function drawMatches() { out.querySelectorAll('.match').forEach((b, i) => b.setAttribute('aria-pressed', String(i === st.sel))); }

  function drawCompare() {
    const m = st.matches[st.sel];
    cmp.hidden = !m;
    if (!m) return;
    yours.set(st.yours);
    theirs.set(previewHtml({ id: m.id, key: 'plain-light', copy: 'lorem' }));
    cmpCap.replaceChildren(
      el('div', el('b', m.name), el('span.muted', ` · ${pct(m.score)} alike`)),
      el('a.btn.btn--ghost.btn--sm', { href: href(`/c/${m.id}`) }, 'Open this design', ico('arrow-right', 15)));
    reasons.replaceChildren(...(m.reasons.length ? m.reasons : ['Little in common beyond being in the same category.']).map((r) => el('li', ico('check', 14), el('span', r))));
    yoursCap.textContent = st.yoursLabel;
  }
  const yoursCap = el('b', '');
  const cmpCap = el('div.cmp__cap');
  const reasons = el('ul.ticks.cmp__why');
  cmp.append(
    el('header.cmp__head', el('h2.h3', 'Side by side'), devices),
    el('div.cmp',
      el('figure.cmp__fig', el('figcaption.cmp__cap', el('div', yoursCap, el('span.muted', ' · yours'))), el('div.cmp__view', yours.el)),
      el('figure.cmp__fig', cmpCap, el('div.cmp__view', theirs.el), el('div.cmp__why-wrap', el('p.label', 'What they share'), reasons))));

  function draw() {
    if (st.verdict && st.matches.length) { out.replaceChildren(verdictCard(), matchList()); drawCompare(); }
    else { out.replaceChildren(st.note ? el('p.callout.callout--warn', ico('triangle-alert', 18), el('span', st.note)) : null, intro()); cmp.hidden = true; }
  }

  drawMode();
  if (st.mode === 'pick') run(); else draw();
  const root = el('div.container.page',
    el('header.page__head', el('p.eyebrow', 'Design checker'), el('h1.h1', 'Is it already here?'),
      el('p.lead', 'Paste a design, or pick one from the library. We show the closest designs we have beside it, so you can see for yourself before you build or send one.')),
    el('div.chk', input, out), cmp);
  return { el: root, title: 'Design checker', destroy() { clearTimeout(timer); yours.destroy(); theirs.destroy(); } };
}
