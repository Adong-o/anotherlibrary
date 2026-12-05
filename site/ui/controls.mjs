// Form controls used by the component page, the generator and the home page.
import { el, ico, uid } from '../util.mjs';
import { STYLES, COLOR_LABELS, FONT_FAMILIES, SLOP_TELLS } from '../../src/engine/index.mjs';

/** Segmented control. items: strings or { id, label, icon?, title? }. Returns the element; .set(id) updates it. */
export function seg(items, value, onChange, { label = '', small = false } = {}) {
  const list = items.map((i) => (typeof i === 'string' ? { id: i, label: i } : i));
  let v = value;
  const root = el('div.seg', { role: 'group', 'aria-label': label, class: { 'seg--sm': small } });
  const draw = () => root.replaceChildren(...list.map((i) => el('button', { type: 'button', 'aria-pressed': String(i.id === v), title: i.title || false, onclick: () => { v = i.id; draw(); onChange(v); } }, i.icon && ico(i.icon, 15), i.label && el('span', i.label))));
  draw();
  return Object.assign(root, { set(next) { v = next; draw(); } });
}

/** Switch. toggle('Animation', true, (on) => ..., { hint }) */
export function toggle(label, checked, onChange, { hint = '' } = {}) {
  const id = uid('sw');
  const input = el('input', { type: 'checkbox', id, role: 'switch', checked, onchange: () => onChange(input.checked) });
  return Object.assign(el('label.switch', { for: id }, input, el('span.switch__track', el('span.switch__thumb')), el('span.switch__text', el('b', label), hint && el('small', hint))), { set(v) { input.checked = v; }, get value() { return input.checked; } });
}

const toHex = (c) => {
  const s = String(c || '').trim();
  if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase();
  const m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(s);
  return m ? `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`.toLowerCase() : '#000000';
};

/** Color picker with a hex box. colorField('Accent', '#2f5df0', (hex) => ..., { onReset }) */
export function colorField(label, value, onInput, { onReset } = {}) {
  const id = uid('cf');
  const swatch = el('input.cf__swatch', { type: 'color', id, value: toHex(value), oninput: () => { hex.value = swatch.value; onInput(swatch.value); } });
  const hex = el('input.input.cf__hex', { type: 'text', value: toHex(value), maxlength: '7', spellcheck: 'false', 'aria-label': `${label} hex value`, onchange: () => { if (/^#[0-9a-f]{6}$/i.test(hex.value.trim())) { swatch.value = hex.value.trim(); onInput(swatch.value); } else hex.value = swatch.value; } });
  return Object.assign(el('div.cf', el('label.cf__label', { for: id }, label), el('div.cf__row', swatch, hex, onReset && el('button.btn.btn--ghost.btn--icon.btn--sm', { type: 'button', 'aria-label': `Reset ${label}`, onclick: onReset }, ico('rotate-ccw', 14)))), { set(v) { swatch.value = toHex(v); hex.value = toHex(v); } });
}

export function rangeField(label, { min = 0, max = 2, step = 0.05, value = 1, format = (v) => v.toFixed(2) } = {}, onInput) {
  const id = uid('rg');
  const out = el('output.rg__out', { for: id }, format(value));
  const input = el('input', { type: 'range', id, min, max, step, value, oninput: () => { out.textContent = format(+input.value); onInput(+input.value); } });
  return Object.assign(el('div.rg', el('label', { for: id }, label), out, input), { set(v) { input.value = v; out.textContent = format(+v); } });
}

export function selectField(label, value, options, onChange) {
  const id = uid('sf');
  const opts = options.map((o) => (typeof o === 'string' ? { id: o, label: o } : o));
  const select = el('select.select', { id, onchange: () => onChange(select.value) }, opts.map((o) => el('option', { value: o.id, selected: o.id === value }, o.label)));
  return Object.assign(el('div.sf', el('label', { for: id }, label), select), { set(v) { select.value = v; } });
}

export const fontSelect = (label, value, onChange) => selectField(label, value, FONT_FAMILIES, onChange);
export const colorLabel = (key) => COLOR_LABELS[key] || key;

/** Grid of design styles with a light/dark switch. onChange({ style, mode }). .set({ style?, mode? }) */
export function stylePicker({ style, mode, onChange } = {}) {
  let s = style, m = mode;
  const grid = el('div.styles', { role: 'listbox', 'aria-label': 'Design style' });
  const draw = () => grid.replaceChildren(...STYLES.map((st) => {
    const p = st[m];
    return el('button.style', { type: 'button', role: 'option', 'aria-selected': String(st.id === s), title: st.tagline, onclick: () => { s = st.id; draw(); onChange({ style: s, mode: m }); } },
      el('span.style__sw', { style: { '--c1': p.bg, '--c2': p.surface, '--c3': p.accent, '--c4': p.fg } }, el('i'), el('i'), el('i')), el('span.style__name', st.name));
  }));
  const modeSeg = seg([{ id: 'light', label: 'Light', icon: 'sun' }, { id: 'dark', label: 'Dark', icon: 'moon' }], m, (v) => { m = v; draw(); onChange({ style: s, mode: m }); }, { label: 'Color mode' });
  draw();
  return Object.assign(el('div.stylepicker', modeSeg, grid), { set(next) { if (next.style) s = next.style; if (next.mode) m = next.mode; modeSeg.set(m); draw(); } });
}

/**
 * The taste dial: Refined (what this library makes) or Slop (what machine-made UI looks like, drawn on purpose). Slop is view only: copy, download
 * and prompts stay locked while it is on, and no exporter ever ships it.   const sw = slopSwitch(false, (on) => ...);   sw.set(false);   sw.value
 */
export function slopSwitch(on, onChange) {
  const name = uid('taste');
  let value = !!on;
  const opt = (v, label, sub) => {
    const input = el('input', { type: 'radio', name, value: v, checked: (v === 'slop') === value, onchange: () => { value = v === 'slop'; sync(); onChange(value); } });
    return { input, node: el('label.taste__opt.taste__opt--' + v, input, el('span.taste__face', el('b', label), el('small', sub))) };
  };
  const refined = opt('refined', 'Refined', 'What this library makes'), slop = opt('slop', 'Slop', 'Look, learn, do not ship');
  const hint = el('small.taste__hint');
  const root = el('fieldset.taste', el('legend.taste__label', 'Taste dial'), el('div.taste__opts', refined.node, slop.node), hint);
  const sync = () => {
    refined.input.checked = !value; slop.input.checked = value;
    hint.textContent = value ? 'View only. Slop is never copied, downloaded or put in a prompt.' : 'Flip it to see what machine-made UI looks like.';
    root.classList.toggle('is-on', value);
  };
  sync();
  return Object.assign(root, { set(v) { value = !!v; sync(); }, get value() { return value; } });
}

/**
 * The "slop spotted" panel: the tells in the design on show, and what the refined designs do instead.
 * panel.set(build(...).slopTells)   lists those tells        panel.set('all')   lists every tell        panel.set(null)   hides it
 */
export function slopPanel() {
  const list = el('ol.slopdx__list'), count = el('span.slopdx__count');
  const root = el('section.slopdx', { hidden: true, 'aria-label': 'Slop spotted' },
    el('header.slopdx__head', el('h2.slopdx__h', ico('sparkles', 16), 'Slop spotted', count), el('p', 'The tells that give machine-made UI away, and what the refined designs do instead.')),
    list, el('p.slopdx__foot', 'View only. Slop is never copied, downloaded, put in a prompt or served by the API.'));
  return Object.assign(root, {
    set(ids) {
      if (!ids) { root.hidden = true; return; }
      const shown = ids === 'all' ? SLOP_TELLS : SLOP_TELLS.filter((t) => ids.includes(t.id));
      count.textContent = ` · ${shown.length} ${shown.length === 1 ? 'tell' : 'tells'}`;
      list.replaceChildren(...shown.map((t) => el('li', el('b', t.title), el('span', el('em', 'Instead: '), t.instead))));
      root.hidden = false;
    },
  });
}
