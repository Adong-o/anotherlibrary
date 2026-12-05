// The editor panel for a live preview: click words to change them, remove icons, buttons, photos and whole blocks, swap photos
// (with credits), undo and reset. The preview iframe runs the in-page editor (src/engine/editor-js.mjs); this module keeps
// the edit model, shows the inspector and tells the page to regenerate the code, so the code panels follow every keystroke.
import { el, ico } from '../util.mjs';
import { cleanEdit, editCount, creditsOf } from '../../src/engine/index.mjs';
import { toggle } from './controls.mjs';
import { openPhotoPicker } from './photopicker.mjs';

const KIND_ICON = { text: 'type', button: 'mouse-pointer-click', link: 'link', icon: 'shapes', photo: 'image', block: 'square-dashed' };

/**
 * createEditor({ get(sec) -> edit, set(sec, edit), frame() -> iframe, name() -> iframe name, render(selKey), changed(soft), setMode(on), theme() })
 * Returns { el, credits(tree), on, reset() }.
 */
export function createEditor(o) {
  let on = false, info = null, typing = false;
  const past = [], future = [];
  const snap = (sec) => ({ sec, edit: JSON.stringify(cleanEdit(o.get(sec))) });
  const push = (sec) => { past.push(snap(sec)); if (past.length > 120) past.shift(); future.length = 0; typing = false; sync(); };
  const send = (m) => { const f = o.frame(); if (f && f.contentWindow) f.contentWindow.postMessage({ al: 'cmd', ...m }, '*'); };
  const total = () => (o.sections ? o.sections() : [0]).reduce((n, s) => n + editCount(o.get(s)), 0);
  const put = (sec, edit, soft) => { o.set(sec, cleanEdit(edit)); if (soft) o.changed(true); else { o.render(info ? `${info.sec}:${info.key}` : ''); o.changed(false); } sync(); };

  const toggleBtn = el('button.btn.btn--sm', { type: 'button', 'aria-pressed': 'false', onclick: () => setOn(!on) }, ico('pencil', 15), el('span', 'Edit'));
  const undoBtn = el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Undo', onclick: () => { const s = past.pop(); if (!s) return; future.push(snap(s.sec)); put(s.sec, JSON.parse(s.edit)); } }, ico('undo-2', 15), el('span.hide-sm', 'Undo'));
  const redoBtn = el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Redo', onclick: () => { const s = future.pop(); if (!s) return; past.push(snap(s.sec)); put(s.sec, JSON.parse(s.edit)); } }, ico('redo-2', 15), el('span.hide-sm', 'Redo'));
  const resetBtn = el('button.btn.btn--sm.btn--ghost', { type: 'button', title: 'Put every word, icon and photo back', onclick: () => reset() }, ico('rotate-ccw', 15), el('span', 'Reset'));
  const iconsSw = toggle('Icons', true, (v) => { const s = info ? info.sec : 0; push(s); const e = cleanEdit(o.get(s)); e.icons = v ? true : false; put(s, e); }, { hint: '' });
  const creditSw = toggle('Photo labels', true, (v) => { const s = info ? info.sec : 0; push(s); const e = cleanEdit(o.get(s)); e.credits = v ? 'show' : 'hide'; put(s, e); }, {});
  const insp = el('div.ed__insp');
  const hint = el('p.ed__hint.muted.small');
  const root = el('div.ed', { hidden: false },
    el('div.ed__bar', toggleBtn, el('span.ed__sp'), undoBtn, redoBtn, resetBtn), insp, hint,
    el('div.ed__sw', iconsSw, creditSw));

  function sync() {
    undoBtn.disabled = !past.length; redoBtn.disabled = !future.length;
    const n = total(); resetBtn.disabled = n === 0; resetBtn.lastChild.textContent = n ? `Reset (${n})` : 'Reset';
    toggleBtn.setAttribute('aria-pressed', String(on)); toggleBtn.classList.toggle('btn--primary', on); toggleBtn.classList.toggle('btn--soft', !on);
    toggleBtn.lastChild.textContent = on ? 'Done editing' : 'Edit this design';
    root.classList.toggle('is-on', on);
    const e = cleanEdit(o.get(info ? info.sec : 0));
    iconsSw.set(e.icons !== false); creditSw.set(e.credits !== 'hide');
  }
  function reset() { for (const s of (o.sections ? o.sections() : [0])) { if (editCount(o.get(s))) { push(s); o.set(s, cleanEdit()); } } info = null; o.render(''); o.changed(false); drawInsp(); sync(); }
  function setOn(v) { on = v; info = null; o.setMode(on); drawInsp(); sync(); }

  const field = (label, value, oninput, ph = '') => { const i = el('input.input.ed__in', { type: 'text', value, placeholder: ph, 'aria-label': label, oninput: () => oninput(i.value) }); return el('label.ed__f', el('span', label), i); };
  const act = (icon, label, fn, cls = '') => el('button.btn.btn--sm.btn--ghost' + cls, { type: 'button', onclick: fn }, ico(icon, 15), el('span', label));

  function drawInsp() {
    if (!on) { insp.replaceChildren(); hint.textContent = 'Turn on editing to change the words, remove icons and swap photos right in the preview. The code follows every change.'; return; }
    if (!info) { insp.replaceChildren(); hint.textContent = 'Click any word, icon, button or photo in the preview. Click it again to type. Press Delete to remove it, Esc to let go.'; return; }
    hint.textContent = info.kind === 'icon' ? 'Press Delete to remove this icon, or turn Icons off to remove them all.' : '';
    const kids = [el('span.ed__chip', ico(KIND_ICON[info.kind] || 'square', 15), info.label)];
    const sec = info.sec, key = info.key;
    const edit = (fn, soft = true) => { if (!typing) push(sec); typing = true; const e = cleanEdit(o.get(sec)); fn(e); put(sec, e, soft); };
    if ((info.kind === 'text' || info.kind === 'button' || info.kind === 'link') && info.nt === 1) {
      kids.push(field('Words', info.val, (v) => { const k = `${key}:t${info.ti}`; edit((e) => { e.t[k] = v; }); send({ cmd: 'settext', sec, key, ti: info.ti, value: v }); }));
    } else if (info.nt > 1) kids.push(el('span.ed__note.muted.small', 'Several pieces of text here. Click a word in the preview to change it.'));
    if (info.kind === 'link' || info.kind === 'button') if (info.href !== null) kids.push(field('Link', info.href, (v) => { edit((e) => { e.href[key] = v; }); send({ cmd: 'attr', sec, key, name: 'href', value: v }); }, '#contact'));
    if (info.kind === 'photo') {
      kids.push(act('image-up', 'Replace photo', () => openPhotoPicker({ theme: o.theme ? o.theme() : '', onPick: (spec) => { push(sec); const e = cleanEdit(o.get(sec)); e.img[key] = spec; put(sec, e); } })));
      kids.push(field('Alt text', info.alt || '', (v) => { edit((e) => { e.alt[key] = v; }); send({ cmd: 'attr', sec, key, name: 'alt', value: v }); }, 'Describe the photo'));
    }
    if (info.nt >= 1 && info.canText) kids.push(act('pencil', 'Type in preview', () => send({ cmd: 'text' })));
    if (info.hasParent) kids.push(act('corner-left-up', 'Select parent', () => send({ cmd: 'parent' })));
    kids.push(act('trash-2', 'Remove', () => send({ cmd: 'remove' }), '.ed__rm'));
    insp.replaceChildren(...kids);
  }

  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!on || !d || d.al !== 'edit' || d.name !== o.name()) return;
    if (d.op === 'select') { info = d.none ? null : d; typing = false; drawInsp(); sync(); }
    else if (d.op === 'text') {
      if (!typing) push(d.sec); typing = true;
      const ed = cleanEdit(o.get(d.sec)); ed.t[d.key] = d.value; o.set(d.sec, ed); o.changed(true);
      if (info && d.key === `${info.key}:t${info.ti}`) { const i = insp.querySelector('.ed__in'); if (i && document.activeElement !== i) i.value = d.value; }
      sync();
    } else if (d.op === 'text-end') typing = false;
    else if (d.op === 'remove') { push(d.sec); const ed = cleanEdit(o.get(d.sec)); if (!ed.rm.includes(d.key)) ed.rm.push(d.key); o.set(d.sec, ed); o.changed(true); info = null; drawInsp(); sync(); }
  });
  drawInsp(); sync();

  // credits list for the photos in a built tree (catalog photos and pasted images)
  const credits = el('details.ed__credits');
  const creditsApi = (trees) => {
    const rows = [].concat(trees).flatMap((t) => creditsOf(t));
    const seen = new Set(), list = rows.filter((r) => !seen.has(r.src) && seen.add(r.src));
    credits.hidden = !list.length;
    credits.replaceChildren(el('summary', ico('image', 15), `Photo credits (${list.length})`),
      el('ul', list.map((r) => el('li', el('span', r.alt || 'Photo'), ' ', r.by ? el('a', { href: r.page || '#', target: '_blank', rel: 'noopener' }, r.by) : el('span.muted', 'credit not set'), r.source ? [' on ', el('a', { href: r.sourceUrl || '#', target: '_blank', rel: 'noopener' }, r.source)] : null))),
      el('p.muted.small', 'Photos come from Unsplash (free under the Unsplash License) and are linked, not copied. Exported projects include CREDITS.md.'));
  };
  return { el: root, credits: credits, setCredits: creditsApi, get on() { return on; }, reset, selectedKey: () => (info && info.key) || '' };
}
