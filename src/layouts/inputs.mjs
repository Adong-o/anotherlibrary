import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { OVERLAY_INPUT } from './_ui-kit.mjs';

const GROUP = `
  .inp-group { display: flex; align-items: stretch; min-width: 0; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); transition: border-color .15s ease; }
  .inp-group:focus-within { border-color: var(--al-accent); outline: 2px solid var(--al-ring); outline-offset: 1px; }
  .inp-group .al-input, .inp-group .al-select { flex: 1 1 auto; min-width: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; outline: 0; }
  .inp-affix { display: inline-flex; align-items: center; flex: none; padding-inline: .8rem; background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; }
  .inp-affix:first-child { border-inline-end: var(--al-hair) solid var(--al-border); border-start-start-radius: inherit; border-end-start-radius: inherit; }
  .inp-affix:last-child { border-inline-start: var(--al-hair) solid var(--al-border); border-start-end-radius: inherit; border-end-end-radius: inherit; }
  .inp-group .al-btn { border-radius: 0; border-width: 0; border-inline-start: var(--al-hair) solid var(--al-border); }`;
const GRID = 'display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));';
const field = (c, key, label, control, help) => h('div.al-field', {}, h('label.al-label', { for: c.id(key) }, label), control, help || null);
const inp = (c, key, o = {}) => h('input.al-input', { id: c.id(key), type: o.type || 'text', name: key, value: o.value, placeholder: o.ph, autocomplete: o.ac, inputmode: o.mode, ...(o.attrs || {}) });

export default [
  {
    id: 'inputs-states', name: 'Text field states',
    blurb: 'Seven text fields in their real states: default with help text, filled, focused, error with a live message, success, disabled and read-only, in a two-column grid.',
    tags: ['states', 'validation', 'labels'],
    build: (c) => h('div', {},
      field(c, 'a', 'Email', inp(c, 'a', { type: 'email', ph: T.email, ac: 'email' }), h('p.al-help', {}, 'Only used for receipts.')),
      field(c, 'b', 'Full name', inp(c, 'b', { value: 'Amina Yusuf', ac: 'name' })),
      h('div.al-field.inp-focus', {}, h('label.al-label', { for: c.id('c') }, 'Company'), inp(c, 'c', { value: 'Northgate Studio' }), h('p.al-help', {}, 'Focused')),
      h('div.al-field.inp-error', {}, h('label.al-label', { for: c.id('d') }, 'Work email'), inp(c, 'd', { type: 'email', value: 'amina@', attrs: { 'aria-invalid': 'true', 'aria-describedby': c.id('d-m') } }),
        h('p.al-help.inp-msg', { id: c.id('d-m'), role: 'alert' }, icon('circle-alert', { size: 16 }), 'Enter a complete email address.')),
      h('div.al-field.inp-ok', {}, h('label.al-label', { for: c.id('e') }, 'Username'), inp(c, 'e', { value: 'amina.y', attrs: { 'aria-describedby': c.id('e-m') } }),
        h('p.al-help.inp-msg', { id: c.id('e-m') }, icon('circle-check', { size: 16 }), 'Username is available.')),
      field(c, 'f', 'Plan', inp(c, 'f', { value: 'Business', attrs: { disabled: true } }), h('p.al-help', {}, 'Disabled')),
      field(c, 'g', 'Invite link', inp(c, 'g', { value: 'example.com/join/8fk2', attrs: { readonly: true } }), h('p.al-help', {}, 'Read-only'))),
    css: `
      width: min(100%, 44rem); ${GRID}
      .inp-focus .al-input { border-color: var(--al-accent); outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .inp-error .al-input { border-color: var(--al-danger); }
      .inp-ok .al-input { border-color: var(--al-success); }
      .inp-msg { display: flex; align-items: center; gap: .4rem; }
      .inp-error .inp-msg { color: var(--al-danger-ink); }
      .inp-ok .inp-msg { color: var(--al-success-ink); }`,
  },
  {
    id: 'inputs-affixes', name: 'Prefix, suffix and attached actions',
    blurb: 'Input groups that share one border: URL scheme and domain, currency with unit, country code select, search with a key hint and a copy field with an attached button.',
    tags: ['groups', 'prefix', 'suffix', 'attached'],
    build: (c) => h('div', {},
      field(c, 'site', 'Website', h('div.inp-group', {}, h('span.inp-affix', {}, 'https://'), inp(c, 'site', { ph: 'yourname' }), h('span.inp-affix', {}, '.example.com'))),
      field(c, 'amt', 'Amount', h('div.inp-group', {}, h('span.inp-affix', {}, '$'), inp(c, 'amt', { ph: '0.00', mode: 'decimal' }), h('span.inp-affix', {}, 'USD'))),
      field(c, 'tel', 'Phone number', h('div.inp-group', {}, h('select.al-select.inp-code', { 'aria-label': 'Country code' }, ['+1', '+44', '+49', '+254', '+81'].map((v) => h('option', { value: v }, v))), inp(c, 'tel', { type: 'tel', ph: '555 010 2030', ac: 'tel-national' }))),
      field(c, 'find', 'Search', h('div.inp-group', {}, h('span.inp-affix.inp-ico', {}, icon('search', { size: 18 })), inp(c, 'find', { type: 'search', ph: 'Search projects' }), h('span.inp-affix', {}, h('kbd.al-kbd', {}, 'Ctrl K')))),
      field(c, 'link', 'Share link', h('div.inp-group', {}, inp(c, 'link', { value: 'example.com/s/4h9d2', attrs: { readonly: true } }), h('button.al-btn.al-btn--secondary', { type: 'button' }, icon('copy', { size: 18 }), 'Copy')))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 28rem);
      ${GROUP}
      .inp-code { flex: 0 0 5.5rem; border-inline-end: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); }
      .inp-ico { padding-inline-end: 0; background: transparent; }`,
  },
  {
    id: 'inputs-floating', name: 'Floating labels',
    blurb: 'Text fields and a textarea whose label sits inside and floats up on focus or when filled, done with the placeholder-shown selector and no scripts.',
    tags: ['floating-label', 'compact', 'css-only'],
    build: (c) => {
      const f = (key, label, o = {}) => h('div.inp-float', {}, h(o.area ? 'textarea' : 'input', { id: c.id(key), name: key, type: o.area ? undefined : (o.type || 'text'), rows: o.area ? '3' : undefined, placeholder: ' ', value: o.value, autocomplete: o.ac }), h('label', { for: c.id(key) }, label));
      return h('div', {}, f('email', 'Email address', { type: 'email', ac: 'email' }), f('name', 'Full name', { value: 'Amina Yusuf', ac: 'name' }), f('pass', 'Password', { type: 'password', ac: 'new-password' }), f('msg', 'How can we help?', { area: true }));
    },
    css: `
      display: grid; gap: 1rem; width: min(100%, 26rem);
      .inp-float { position: relative; }
      .inp-float input, .inp-float textarea { display: block; width: 100%; min-height: 3.5rem; padding: 1.5rem .9rem .5rem; font: inherit; color: var(--al-fg); background: var(--al-surface); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); resize: vertical; }
      .inp-float input:focus, .inp-float textarea:focus { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); }
      .inp-float label { position: absolute; inset-inline-start: .9rem; top: 1rem; color: var(--al-muted); pointer-events: none; transform-origin: 0 0; transition: translate .15s ease, scale .15s ease, color .15s ease; }
      .inp-float :is(input, textarea):is(:focus, :not(:placeholder-shown)) + label { translate: 0 -.65rem; scale: .78; }
      .inp-float :is(input, textarea):focus + label { color: var(--al-accent-ink); }`,
  },
  {
    id: 'inputs-composer', name: 'Message composer',
    blurb: 'A reply box that behaves like one field: borderless textarea, attachment tools on the left, a live character count and a send button, with a focus ring on the whole card.',
    tags: ['textarea', 'composer', 'toolbar'],
    build: (c) => h('form.al-card', { action: '/reply', method: 'post' },
      h('label.al-sr', { for: c.id('msg') }, 'Your reply'),
      h('textarea.inp-text', { id: c.id('msg'), name: 'message', rows: '4', placeholder: 'Write a reply…' }),
      h('div.inp-bar', {},
        h('div.inp-tools', {}, [['paperclip', 'Attach file'], ['image', 'Add image'], ['at-sign', 'Mention someone'], ['smile', 'Add reaction']].map(([n, l]) => h('button.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { type: 'button', 'aria-label': l }, icon(n, { size: 18 })))),
        h('span.al-small.al-muted.inp-count', {}, '0 / 500'),
        h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, 'Send', icon('send', { size: 16 })))),
    css: `
      width: min(100%, 34rem); padding: 0; overflow: clip;
      &:focus-within { border-color: var(--al-accent); outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .inp-text { display: block; width: 100%; padding: 1rem 1.1rem .5rem; border: 0; background: transparent; color: var(--al-fg); font: inherit; resize: vertical; min-height: 6.5rem; }
      .inp-text:focus { outline: 0; }
      .inp-bar { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; padding: .5rem .6rem .6rem; border-top: var(--al-hair) solid var(--al-border); }
      .inp-tools { display: flex; gap: .15rem; margin-inline-end: auto; }
      .inp-count { margin-inline-end: .25rem; }`,
  },
  {
    id: 'inputs-selects', name: 'Selects and pickers',
    blurb: 'Native select, grouped time-zone select, a datalist combobox, a select with a leading icon and a multi-select built from chip checkboxes.',
    tags: ['select', 'combobox', 'multi-select'],
    build: (c) => h('div', {},
      field(c, 'country', 'Country', h('select.al-select', { id: c.id('country'), name: 'country', autocomplete: 'country-name' }, ['Kenya', 'Germany', 'Japan', 'Brazil', 'Canada'].map((v, i) => h('option', { value: v, selected: i === 0 }, v)))),
      field(c, 'tz', 'Time zone', h('select.al-select', { id: c.id('tz'), name: 'tz' },
        h('optgroup', { label: 'Africa' }, h('option', {}, 'Nairobi (UTC+3)'), h('option', {}, 'Lagos (UTC+1)')),
        h('optgroup', { label: 'Europe' }, h('option', {}, 'Berlin (UTC+1)'), h('option', {}, 'London (UTC+0)')))),
      field(c, 'fw', 'Framework', h('input.al-input', { id: c.id('fw'), name: 'fw', type: 'text', list: c.id('fw-l'), placeholder: 'Start typing…' }),
        h('datalist', { id: c.id('fw-l') }, ['HTML and CSS', 'React', 'Next.js', 'Svelte', 'Web Components', 'PHP', 'Rust'].map((v) => h('option', { value: v })))),
      field(c, 'lang', 'Language', h('div.inp-iconic', {}, icon('globe', { size: 18 }), h('select.al-select', { id: c.id('lang'), name: 'lang' }, ['English', 'Deutsch', 'Español', 'Kiswahili'].map((v) => h('option', {}, v))))),
      h('fieldset.inp-chips', {}, h('legend.al-label', {}, 'Interests'),
        ['Design', 'Engineering', 'Writing', 'Music', 'Travel', 'Food'].map((v, i) => h('label.inp-chip', {}, h('input', { type: 'checkbox', name: c.id('int'), value: v, checked: i === 0 || i === 3 }), h('span', {}, icon('check', { size: 14 }), v))))),
    css: `
      width: min(100%, 44rem); ${GRID}
      .inp-iconic { position: relative; display: grid; }
      .inp-iconic > .al-icon { position: absolute; inset-inline-start: .85rem; top: 50%; translate: 0 -50%; color: var(--al-muted); pointer-events: none; }
      .inp-iconic .al-select { padding-inline-start: 2.5rem; }
      .inp-chips { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; border: 0; min-width: 0; }
      .inp-chips legend { flex: 0 0 100%; margin-bottom: .1rem; }
      .inp-chip { position: relative; display: inline-flex; }
      .inp-chip input { ${OVERLAY_INPUT} }
      .inp-chip span { display: inline-flex; align-items: center; gap: .35rem; min-height: 2.5rem; padding-inline: .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); font-size: .9375rem; transition: background-color .15s ease, border-color .15s ease; }
      .inp-chip .al-icon { display: none; }
      .inp-chip input:checked + span { background: var(--al-accent-soft); border-color: var(--al-accent); color: var(--al-accent-ink); }
      .inp-chip input:checked + span .al-icon { display: inline; }
      .inp-chip input:focus-visible + span { outline: 2px solid var(--al-ring); outline-offset: 2px; }`,
  },
  {
    id: 'inputs-steppers', name: 'Number and quantity steppers',
    blurb: 'Quantity steppers with minus and plus buttons, a guests picker with two labeled rows, a weight field with a unit and a min and max price pair.',
    tags: ['number', 'stepper', 'quantity'],
    build: (c) => {
      const step = (key, v, label) => h('div.inp-step', { role: 'group', 'aria-label': label },
        h('button.al-btn.al-btn--ghost.al-btn--icon', { type: 'button', 'aria-label': `Decrease ${label}` }, icon('minus', { size: 18 })),
        h('input', { id: c.id(key), type: 'number', name: key, value: String(v), min: '0', 'aria-label': label }),
        h('button.al-btn.al-btn--ghost.al-btn--icon', { type: 'button', 'aria-label': `Increase ${label}` }, icon('plus', { size: 18 })));
      return h('div.al-card', {},
        h('div.inp-line', {}, h('div', {}, h('p.inp-t', {}, 'Adults'), h('p.al-small.al-muted', {}, 'Age 13 or above')), step('adults', 2, 'adults')),
        h('div.inp-line', {}, h('div', {}, h('p.inp-t', {}, 'Children'), h('p.al-small.al-muted', {}, 'Ages 2 to 12')), step('kids', 1, 'children')),
        h('div.inp-line', {}, h('div', {}, h('p.inp-t', {}, 'Rooms'), h('p.al-small.al-muted', {}, 'Up to 4 per booking')), step('rooms', 1, 'rooms')),
        h('div.inp-pair', {}, field(c, 'min', 'Min price', h('div.inp-group', {}, h('span.inp-affix', {}, '$'), inp(c, 'min', { type: 'number', value: '40' }))), field(c, 'max', 'Max price', h('div.inp-group', {}, h('span.inp-affix', {}, '$'), inp(c, 'max', { type: 'number', value: '220' })))));
    },
    css: `
      width: min(100%, 26rem); display: grid; gap: 1rem; padding: clamp(1.1rem, 4vw, 1.5rem);
      ${GROUP}
      .inp-line { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-bottom: 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .inp-t { margin: 0; font-weight: 600; }
      .inp-step { display: inline-flex; align-items: center; flex: none; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); }
      .inp-step input { width: 2.75rem; text-align: center; border: 0; background: transparent; color: var(--al-fg); font: inherit; font-weight: 600; appearance: textfield; -moz-appearance: textfield; }
      .inp-step input::-webkit-inner-spin-button, .inp-step input::-webkit-outer-spin-button { appearance: none; margin: 0; }
      .inp-pair { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); }`,
  },
  {
    id: 'inputs-password', name: 'Password with strength meter',
    blurb: 'A new-password field with a four-segment strength meter, a verdict label and a requirements checklist that shows which rules are met.',
    tags: ['password', 'strength', 'checklist'],
    build: (c) => h('div.al-card', {},
      h('div.al-field', {}, h('label.al-label', { for: c.id('pw') }, 'New password'),
        h('input.al-input', { id: c.id('pw'), type: 'password', name: 'password', value: 'Harbor-Lantern-42', autocomplete: 'new-password', minlength: '8', 'aria-describedby': c.id('rules') })),
      h('div.inp-meter', {}, h('div.inp-segs', { role: 'img', 'aria-label': 'Password strength: strong' }, [1, 2, 3, 4].map((n) => h('span', { class: n <= 3 ? 'inp-on' : '' }))), h('span.al-small', {}, 'Strong')),
      h('ul.inp-rules', { id: c.id('rules') }, [['12 or more characters', true], ['An uppercase letter', true], ['A number', true], ['A symbol such as ! or #', false]].map(([t, ok]) => h('li', { class: ok ? 'inp-met' : '' }, icon(ok ? 'circle-check' : 'circle', { size: 18 }), h('span', {}, t))))),
    css: `
      width: min(100%, 26rem); display: grid; gap: 1rem; padding: clamp(1.1rem, 4vw, 1.5rem);
      .inp-meter { display: flex; align-items: center; gap: .75rem; }
      .inp-segs { display: grid; grid-template-columns: repeat(4, 1fr); gap: .3rem; flex: 1; }
      .inp-segs span { height: .375rem; border-radius: 999px; background: var(--al-border); }
      .inp-segs .inp-on { background: var(--al-success); }
      .inp-rules { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; }
      .inp-rules li { display: flex; align-items: center; gap: .6rem; }
      .inp-met { color: var(--al-fg); }
      .inp-met .al-icon { color: var(--al-success-ink); }`,
  },
];
