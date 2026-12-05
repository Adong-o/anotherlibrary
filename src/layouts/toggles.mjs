import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { specRows, SPEC_CSS, OVERLAY_INPUT } from './_ui-kit.mjs';

const P = 'tog';
const SWITCH = `
  .tog-switch { position: relative; display: inline-flex; flex: none; --_w: 2.75rem; --_h: 1.5rem; }
  .tog-switch input { position: absolute; inset: -.5rem -.25rem; width: calc(100% + .5rem); height: calc(100% + 1rem); margin: 0; opacity: 0; cursor: pointer; z-index: 1; }
  .tog-track { position: relative; display: block; width: var(--_w); height: var(--_h); border-radius: 999px; background: var(--al-border-strong); transition: background-color .2s ease; }
  .tog-track::after { content: ''; position: absolute; inset-block-start: calc((var(--_h) - var(--_h) * .75) / 2); inset-inline-start: calc((var(--_h) - var(--_h) * .75) / 2); width: calc(var(--_h) * .75); height: calc(var(--_h) * .75); border-radius: 50%; background: var(--al-bg); box-shadow: var(--al-shadow-sm); transition: translate .2s ease; }
  .tog-switch input:checked + .tog-track { background: var(--al-accent); }
  .tog-switch input:checked + .tog-track::after { translate: calc(var(--_w) - var(--_h)) 0; background: var(--al-accent-fg); }
  .tog-switch input:focus-visible + .tog-track { outline: 2px solid var(--al-ring); outline-offset: 2px; }
  .tog-switch input:disabled { cursor: not-allowed; }
  .tog-switch input:disabled + .tog-track { opacity: .45; }`;
const sw = (c, key, o = {}) => h(`${o.wrap || 'label'}.tog-switch`, { class: o.cls }, h('input', { type: 'checkbox', role: 'switch', name: c.id(key), checked: !!o.on, disabled: !!o.off, 'aria-labelledby': o.by, 'aria-label': o.label || (o.wrap || o.by ? undefined : 'Toggle') }), h('span.tog-track', { 'aria-hidden': 'true' }));
const BOX = `
  .tog-check { position: relative; display: flex; align-items: flex-start; gap: .75rem; cursor: pointer; }
  .tog-check input { position: absolute; width: 1.25rem; height: 1.25rem; margin: 0; opacity: 0; cursor: pointer; }
  .tog-box { display: grid; place-items: center; flex: none; width: 1.25rem; height: 1.25rem; margin-top: .125rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: max(calc(var(--al-radius-sm) - 2px), 0px); background: var(--al-surface); color: var(--al-accent-fg); transition: background-color .15s ease, border-color .15s ease; }
  .tog-box .al-icon { opacity: 0; scale: .5; transition: opacity .15s ease, scale .15s ease; }
  .tog-check input:checked + .tog-box { background: var(--al-accent); border-color: var(--al-accent); }
  .tog-check input:checked + .tog-box .al-icon { opacity: 1; scale: 1; }
  .tog-check input:focus-visible + .tog-box { outline: 2px solid var(--al-ring); outline-offset: 2px; }
  .tog-t { display: block; font-weight: 600; line-height: 1.35; }
  .tog-d { display: block; font-size: .875rem; color: var(--al-muted); line-height: 1.4; }`;
const OPTS = [['Product updates', 'News about features and improvements.', true], ['Security alerts', 'Sign-ins from new devices and password changes.', true], ['Weekly digest', 'A summary of activity every Monday morning.', false], ['Marketing tips', 'Occasional guides, never more than twice a month.', false]];

export default [
  {
    id: 'toggles-switch-list', name: 'Settings switch list',
    blurb: 'A settings card of rows, each with a title, a one-line description and a native switch on the right, separated by hairlines and wired for keyboard and screen readers.',
    tags: ['switch', 'settings', 'list'],
    build: (c) => h('div.al-card', {}, h('ul.tog-rows', {}, [['Email notifications', 'Receive an email when someone mentions you.', true], ['Push notifications', 'Get alerts on your phone and desktop.', true], ['Weekly summary', 'A digest of what happened in your projects.', false], ['Two-factor sign-in', 'Ask for a code when signing in on a new device.', true]].map(([t, d, on], i) =>
      h('li', {}, h('span.tog-text', {}, h('span.tog-t', { id: c.id(`t${i}`) }, t), h('span.tog-d', { id: c.id(`d${i}`) }, d)), sw(c, `s${i}`, { on, by: c.id(`t${i}`) }))))),
    css: `
      width: min(100%, 32rem); padding: .5rem clamp(1rem, 4vw, 1.5rem);
      .tog-rows { display: grid; margin: 0; padding: 0; list-style: none; }
      .tog-rows li { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 1rem; }
      .tog-rows li + li { border-top: var(--al-hair) solid var(--al-border); }
      .tog-text { display: grid; gap: .15rem; min-width: 0; }
      .tog-t { font-weight: 600; } .tog-d { font-size: .875rem; color: var(--al-muted); }
      ${SWITCH}`,
  },
  {
    id: 'toggles-switch-styles', name: 'Switch sizes and states',
    blurb: 'Switches in small, default and large, with side labels, a square variant and disabled on and off states, driven by a few custom properties.',
    tags: ['switch', 'sizes', 'states'],
    build: (c) => h('div', {}, specRows(P, [
      ['Sizes', sw(c, 'a', { on: true, cls: 'tog-sm', label: 'Small' }), sw(c, 'b', { on: true, label: 'Default' }), sw(c, 'c', { on: true, cls: 'tog-lg', label: 'Large' })],
      ['Labeled', h('label.tog-lab', {}, sw(c, 'd', { wrap: 'span', label: 'Airplane mode' }), 'Airplane mode'), h('label.tog-lab', {}, 'Dark mode', sw(c, 'e', { on: true, wrap: 'span', label: 'Dark mode' }))],
      ['Square', sw(c, 'f', { on: true, cls: 'tog-sq', label: 'Square on' }), sw(c, 'g', { cls: 'tog-sq', label: 'Square off' })],
      ['Disabled', sw(c, 'h', { on: true, off: true, label: 'Disabled on' }), sw(c, 'i', { off: true, label: 'Disabled off' })],
    ])),
    css: `${SPEC_CSS(P)}
      ${SWITCH}
      .tog-sm { --_w: 2.125rem; --_h: 1.125rem; }
      .tog-lg { --_w: 3.5rem; --_h: 2rem; }
      .tog-sq .tog-track, .tog-sq .tog-track::after { border-radius: var(--al-radius-sm); }
      .tog-lab { display: inline-flex; align-items: center; gap: .75rem; font-weight: 500; }`,
  },
  {
    id: 'toggles-checkbox-group', name: 'Checkbox group with descriptions',
    blurb: 'A fieldset of custom checkboxes with titles and descriptions, a mixed select-all row on top and clear checked, unchecked and focus states.',
    tags: ['checkbox', 'group', 'fieldset'],
    build: (c) => h('div.al-card', {}, h('fieldset.tog-fs', {}, h('legend.tog-lg-t', {}, 'Notify me about'),
      h('label.tog-check.tog-all', {}, h('input', { type: 'checkbox', name: c.id('all') }), h('span.tog-box.tog-mixed', { 'aria-hidden': 'true' }, icon('minus', { size: 14 })), h('span.tog-t', {}, 'Select all')),
      OPTS.map(([t, d, on], i) => h('label.tog-check', {}, h('input', { type: 'checkbox', name: c.id(`o${i}`), checked: on }), h('span.tog-box', { 'aria-hidden': 'true' }, icon('check', { size: 14 })), h('span', {}, h('span.tog-t', {}, t), h('span.tog-d', {}, d)))))),
    css: `
      width: min(100%, 30rem); padding: clamp(1.1rem, 4vw, 1.5rem);
      .tog-fs { display: grid; gap: 1rem; margin: 0; padding: 0; border: 0; min-width: 0; }
      .tog-lg-t { padding: 0; margin-bottom: .25rem; font-weight: 700; font-size: 1.0625rem; }
      .tog-all { padding-bottom: 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .tog-mixed { background: var(--al-accent); border-color: var(--al-accent); }
      .tog-mixed .al-icon { opacity: 1; scale: 1; }
      ${BOX}`,
  },
  {
    id: 'toggles-radio-cards', name: 'Radio cards',
    blurb: 'Three selectable plan cards built on real radio inputs: the checked card gets an accent border, a soft fill and a filled indicator, with price and one-line pitch.',
    tags: ['radio', 'cards', 'plans'],
    build: (c) => h('div', {}, h('fieldset.tog-cards', {}, h('legend.al-sr', {}, 'Choose a plan'),
      [0, 1, 2].map((i) => { const t = T.tier(i); return h('label.tog-card', {}, h('input', { type: 'radio', name: c.id('plan'), value: t.name.toLowerCase(), checked: i === 1 }),
        h('span.tog-card__top', {}, h('span.tog-t', {}, t.name), h('span.tog-dot', { 'aria-hidden': 'true' }, icon('check', { size: 12 }))),
        h('span.tog-price', {}, `$${t.price[0]}`, h('small', {}, ' /mo')), h('span.tog-d', {}, t.blurb)); }))),
    css: `
      width: min(100%, 44rem);
      .tog-cards { display: grid; gap: .875rem; margin: 0; padding: 0; border: 0; min-width: 0; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); }
      .tog-card { position: relative; display: grid; align-content: start; gap: .5rem; padding: 1.1rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); cursor: pointer; transition: border-color .15s ease, background-color .15s ease, box-shadow .15s ease; }
      .tog-card input { ${OVERLAY_INPUT} }
      .tog-card:hover { border-color: var(--al-border-strong); }
      .tog-card:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); box-shadow: 0 0 0 1px var(--al-accent); }
      .tog-card:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .tog-card__top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
      .tog-t { font-weight: 600; }
      .tog-dot { display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; color: transparent; }
      .tog-card:has(input:checked) .tog-dot { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .tog-price { font-size: 1.75rem; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; }
      .tog-price small { font-size: .875rem; font-weight: 500; color: var(--al-muted); letter-spacing: 0; }
      .tog-d { font-size: .875rem; color: var(--al-muted); line-height: 1.4; }`,
  },
  {
    id: 'toggles-radio-list', name: 'Radio list with details',
    blurb: 'Delivery options as one bordered list of radio rows with a custom round indicator, a title, a note and the price aligned right.',
    tags: ['radio', 'list', 'shipping'],
    build: (c) => h('div.al-card', {}, h('fieldset.tog-list', {}, h('legend.tog-lg-t', {}, 'Delivery speed'),
      [['Standard', '3 to 5 business days', 'Free'], ['Express', 'Arrives in 2 days', '$9'], ['Same day', 'Order before 2 pm', '$19']].map(([t, d, p], i) =>
        h('label.tog-row', {}, h('input', { type: 'radio', name: c.id('speed'), value: t.toLowerCase(), checked: i === 1 }), h('span.tog-radio', { 'aria-hidden': 'true' }),
          h('span.tog-text', {}, h('span.tog-t', {}, t), h('span.tog-d', {}, d)), h('span.tog-p', {}, p))))),
    css: `
      width: min(100%, 28rem); padding: 0; overflow: clip;
      .tog-list { margin: 0; padding: 0; border: 0; min-width: 0; }
      .tog-lg-t { padding: 1rem 1.25rem .25rem; font-weight: 700; font-size: 1.0625rem; }
      .tog-row { position: relative; display: flex; align-items: center; gap: .9rem; padding: .95rem 1.25rem; cursor: pointer; transition: background-color .15s ease; }
      .tog-row + .tog-row { border-top: var(--al-hair) solid var(--al-border); }
      .tog-row input { position: absolute; opacity: 0; width: 1px; height: 1px; }
      .tog-radio { flex: none; width: 1.25rem; height: 1.25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); transition: border-color .15s ease, box-shadow .15s ease; }
      .tog-row:has(input:checked) { background: var(--al-accent-soft); }
      .tog-row input:checked + .tog-radio { border-color: var(--al-accent); box-shadow: inset 0 0 0 .3rem var(--al-accent); }
      .tog-row:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .tog-text { display: grid; gap: .1rem; flex: 1; min-width: 0; }
      .tog-t { font-weight: 600; } .tog-d { font-size: .875rem; color: var(--al-muted); }
      .tog-p { font-weight: 600; }`,
  },
  {
    id: 'toggles-chips', name: 'Selectable chips',
    blurb: 'Multi-select topic chips that gain a check mark and an accent tint, plus a single-select row for experience level, both wrapping to any width.',
    tags: ['chips', 'multi-select', 'filters'],
    build: (c) => h('div.al-card', {},
      h('fieldset', {}, h('legend.tog-t', {}, 'What are you into?'), h('div.tog-chips', {}, ['Design', 'Engineering', 'Product', 'Marketing', 'Data', 'Writing', 'Photography', 'Music'].map((v, i) => h('label.tog-chip', {}, h('input', { type: 'checkbox', name: c.id('topic'), value: v, checked: [0, 2, 4].includes(i) }), h('span', {}, icon('check', { size: 14 }), v))))),
      h('fieldset', {}, h('legend.tog-t', {}, 'Experience'), h('div.tog-chips', {}, ['Beginner', 'Intermediate', 'Advanced'].map((v, i) => h('label.tog-chip', {}, h('input', { type: 'radio', name: c.id('lvl'), value: v, checked: i === 1 }), h('span', {}, v)))))),
    css: `
      width: min(100%, 32rem); display: grid; gap: 1.5rem; padding: clamp(1.1rem, 4vw, 1.5rem);
      fieldset { display: grid; gap: .75rem; margin: 0; padding: 0; border: 0; min-width: 0; }
      legend { padding: 0; }
      .tog-t { font-weight: 600; }
      .tog-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
      .tog-chip { position: relative; display: inline-flex; }
      .tog-chip input { ${OVERLAY_INPUT} }
      .tog-chip span { display: inline-flex; align-items: center; gap: .35rem; min-height: 2.5rem; padding-inline: .95rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); font-size: .9375rem; transition: background-color .15s ease, border-color .15s ease, color .15s ease; }
      .tog-chip .al-icon { display: none; }
      .tog-chip input:checked + span { background: var(--al-accent-soft); border-color: var(--al-accent); color: var(--al-accent-ink); }
      .tog-chip input:checked + span .al-icon { display: inline; }
      .tog-chip input:focus-visible + span { outline: 2px solid var(--al-ring); outline-offset: 2px; }`,
  },
];
