import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { specRows, SPEC_CSS, OVERLAY_INPUT } from './_ui-kit.mjs';

const P = 'btn';
const b = (v, label, o = {}) => h('button.al-btn', { type: 'button', class: [`al-btn--${v}`, o.size && `al-btn--${o.size}`, o.cls], ...(o.attrs || {}) }, o.lead ? icon(o.lead) : null, label, o.trail ? icon(o.trail) : null);
const ib = (name, label, v = 'secondary', cls = '') => h('button.al-btn.al-btn--icon', { type: 'button', class: [`al-btn--${v}`, cls], 'aria-label': label }, icon(name));
const JOIN = (sel) => `
  ${sel} { display: inline-flex; max-width: 100%; }
  ${sel} > .al-btn { border-radius: 0; flex: 0 1 auto; min-width: 0; padding-inline: clamp(.5rem, 3vw, 1rem); }
  ${sel} > .al-btn + .al-btn { margin-inline-start: calc(var(--al-border-w) * -1); }
  ${sel} > .al-btn:first-child { border-start-start-radius: var(--al-radius-btn); border-end-start-radius: var(--al-radius-btn); }
  ${sel} > .al-btn:last-child { border-start-end-radius: var(--al-radius-btn); border-end-end-radius: var(--al-radius-btn); }
  ${sel} > .al-btn[aria-pressed="true"] { --_bg: var(--al-accent-soft); --_fg: var(--al-accent-ink); --_bd: var(--al-accent); position: relative; z-index: 1; }`;
const VARS = [['primary', 'Primary'], ['secondary', 'Secondary'], ['soft', 'Soft'], ['ghost', 'Ghost'], ['danger', 'Danger']];

export default [
  {
    id: 'buttons-variants', name: 'Variants and sizes',
    blurb: 'Five button variants (primary, secondary, soft, ghost and danger), each in small, default and large, laid out as a labeled specimen board that wraps cleanly on phones.',
    tags: ['variants', 'sizes', 'specimen'],
    build: () => h('div', {}, specRows(P, VARS.map(([v, name]) => [name, b(v, 'Button', { size: 'sm' }), b(v, 'Button'), b(v, 'Button', { size: 'lg' })]))),
    css: SPEC_CSS(P),
  },
  {
    id: 'buttons-icons', name: 'Icons and icon-only',
    blurb: 'Buttons with leading and trailing icons, a row of square icon-only buttons with accessible names and a round set for media and compose actions.',
    tags: ['icons', 'icon-only', 'round'],
    build: () => h('div', {}, specRows(P, [
      ['Leading', b('primary', 'Download', { lead: 'download' }), b('secondary', 'New project', { lead: 'plus' }), b('soft', 'Send', { lead: 'send' })],
      ['Trailing', b('primary', 'Continue', { trail: 'arrow-right' }), b('secondary', 'Open', { trail: 'external-link' }), b('ghost', 'Options', { trail: 'chevron-down' })],
      ['Icon only', ib('settings', 'Settings'), ib('bell', 'Notifications', 'ghost'), ib('share-2', 'Share'), ib('heart', 'Favorite', 'soft'), ib('trash-2', 'Delete', 'ghost'), ib('ellipsis', 'More actions')],
      ['Round', ib('plus', 'Add', 'primary', 'btn-round'), ib('play', 'Play', 'secondary', 'btn-round'), ib('mic', 'Record', 'soft', 'btn-round'), ib('x', 'Close', 'ghost', 'btn-round')],
    ])),
    css: `${SPEC_CSS(P)}
      .btn-round { border-radius: 999px; }`,
  },
  {
    id: 'buttons-states', name: 'Interaction states',
    blurb: 'Default, hover, focus, pressed, disabled and loading states of primary, secondary and ghost buttons side by side, so every state can be checked at a glance.',
    tags: ['states', 'loading', 'disabled', 'focus'],
    build: () => {
      const row = (label, v) => [label,
        b(v, 'Default'), b(v, 'Hover', { cls: 'btn-hover' }), b(v, 'Focus', { cls: 'btn-focus' }),
        b(v, 'Pressed', { cls: 'btn-press', attrs: { 'aria-pressed': 'true' } }), b(v, 'Disabled', { attrs: { disabled: true } }),
        h('button.al-btn', { type: 'button', class: `al-btn--${v}`, disabled: true, 'aria-busy': 'true' }, h('span.btn-spin', { 'aria-hidden': 'true' }), 'Loading')];
      return h('div', {}, specRows(P, [row('Primary', 'primary'), row('Secondary', 'secondary'), row('Ghost', 'ghost')]));
    },
    css: `${SPEC_CSS(P, '52rem')}
      .btn-hover { filter: brightness(1.07); }
      .al-btn--ghost.btn-hover { background: var(--al-surface-2); filter: none; }
      .btn-focus { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .btn-press { transform: translateY(1px); filter: brightness(.94); }
      .btn-spin { width: 1rem; height: 1rem; border-radius: 50%; border: 2px solid currentColor; border-inline-end-color: transparent; }`,
    motion: '.btn-spin { animation: spin .7s linear infinite; }',
  },
  {
    id: 'buttons-groups', name: 'Groups and split button',
    blurb: 'Joined button groups for range and formatting choices plus a split button whose chevron opens a native details menu, all sharing one continuous border.',
    tags: ['group', 'split', 'toolbar'],
    build: () => h('div', {}, specRows(P, [
      ['Segmented', h('div.btn-join', { role: 'group', 'aria-label': 'Range' }, b('secondary', 'Day'), b('secondary', 'Week', { attrs: { 'aria-pressed': 'true' } }), b('secondary', 'Month'), b('secondary', 'Year'))],
      ['Icon bar', h('div.btn-join', { role: 'group', 'aria-label': 'Text formatting' }, ib('bold', 'Bold'), ib('italic', 'Italic'), ib('underline', 'Underline'), ib('strikethrough', 'Strikethrough'))],
      ['Split', h('div.btn-split', {}, b('primary', 'Publish'),
        h('details.al-dd', {}, h('summary.al-btn.al-btn--primary.al-btn--icon', { 'aria-label': 'More publish options' }, icon('chevron-down')),
          h('div.al-dd__panel.al-dd__panel--end', {}, h('a.al-dd__item', { href: '#schedule' }, 'Schedule for later'), h('a.al-dd__item', { href: '#draft' }, 'Save as draft'), h('a.al-dd__item', { href: '#preview' }, 'Preview'))))],
    ])),
    css: `${SPEC_CSS(P)}
      ${JOIN('.btn-join')}
      .btn-split { display: inline-flex; }
      .btn-split > .al-btn { border-start-end-radius: 0; border-end-end-radius: 0; }
      .btn-split .al-dd > summary { height: 100%; border-start-start-radius: 0; border-end-start-radius: 0; margin-inline-start: 1px; }
      .btn-split .al-dd__panel { min-width: 12rem; }
      padding-bottom: 8rem;`,
  },
  {
    id: 'buttons-sign-in', name: 'Sign-in option stack',
    blurb: 'A narrow stack of full-width sign-in choices (SSO, passkey, magic link, email) separated by an "or" rule, with no third-party brand marks.',
    tags: ['auth', 'stacked', 'full-width'],
    build: () => h('div', {},
      b('secondary', 'Continue with SSO', { lead: 'building-2', cls: 'al-btn--block' }),
      b('secondary', 'Continue with passkey', { lead: 'fingerprint', cls: 'al-btn--block' }),
      b('secondary', 'Email me a magic link', { lead: 'wand-sparkles', cls: 'al-btn--block' }),
      h('p.btn-or', {}, h('span', {}, 'or')),
      b('primary', 'Continue with email', { lead: 'mail', cls: 'al-btn--block' }),
      h('p.al-small.al-muted.btn-fine', {}, 'By continuing you agree to the terms and privacy notice.')),
    css: `
      display: grid; gap: .75rem; width: min(100%, 24rem);
      .btn-or { display: flex; align-items: center; gap: .75rem; margin: .25rem 0; color: var(--al-muted); font-size: .8125rem; }
      .btn-or::before, .btn-or::after { content: ''; flex: 1; height: var(--al-hair); background: var(--al-border); }
      .btn-fine { text-align: center; margin-top: .25rem; }`,
  },
  {
    id: 'buttons-cta-pairs', name: 'Call-to-action pairs',
    blurb: 'Three ways to pair a primary and a secondary action: side by side with a reassurance line, stacked full width for phones, and a button with a quiet text link.',
    tags: ['cta', 'pairs', 'layouts'],
    build: () => h('div', {},
      h('div.al-card.btn-cta', {}, h('div.btn-acts', {}, b('primary', 'Start free trial', { size: 'lg' }), b('secondary', 'Book a demo', { size: 'lg' })), h('p.al-small.al-muted', {}, 'Free for 14 days. No credit card needed.')),
      h('div.al-card.btn-cta.btn-cta--stack', {}, b('primary', 'Create account', { cls: 'al-btn--block' }), b('secondary', 'I already have an account', { cls: 'al-btn--block' })),
      h('div.al-card.btn-cta', {}, h('div.btn-acts', {}, b('primary', 'Get started', { trail: 'arrow-right' }), h('a.al-link', { href: '/contact' }, 'Talk to sales')))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 38rem);
      .btn-cta { display: grid; gap: .75rem; justify-items: start; padding: clamp(1.25rem, 4vw, 1.75rem); }
      .btn-acts { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.25rem; }
      .btn-cta--stack { justify-items: stretch; width: min(100%, 20rem); }`,
  },
  {
    id: 'buttons-floating', name: 'Floating action buttons',
    blurb: 'Three mini screens showing a round floating action button, an extended one with a label and a speed dial that opens a stack of quick actions.',
    tags: ['fab', 'mobile', 'speed-dial'],
    build: () => {
      const line = () => [h('span.al-sk.al-sk--w70'), h('span.al-sk'), h('span.al-sk.al-sk--w50')];
      const fab = (name, label, text) => h('button.al-btn.al-btn--primary.btn-fab', { type: 'button', class: text ? 'btn-fab--ext' : '', 'aria-label': text ? undefined : label }, icon(name), text || null);
      return h('div', {},
        h('div.btn-screen', {}, line(), h('div.btn-corner', {}, fab('plus', 'New item'))),
        h('div.btn-screen', {}, line(), h('div.btn-corner.btn-corner--mid', {}, fab('pencil', 'Compose', 'Compose'))),
        h('div.btn-screen', {}, line(), h('details.btn-corner.btn-dial', { open: true },
          h('summary.al-btn.al-btn--primary.btn-fab', { 'aria-label': 'Quick actions' }, icon('plus')),
          h('div.btn-dial__items', {}, ['image', 'file-text', 'camera'].map((n, i) => h('a.al-btn.al-btn--secondary.al-btn--icon.btn-mini', { href: '#' + n, 'aria-label': ['Add photo', 'Add note', 'Open camera'][i] }, icon(n)))))));
    },
    css: `
      display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr)); width: min(100%, 48rem);
      .btn-screen { position: relative; display: grid; align-content: start; gap: .75rem; min-height: 15rem; padding: 1.25rem; background: var(--al-surface-2); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); overflow: hidden; }
      .btn-corner { position: absolute; inset-block-end: 1rem; inset-inline-end: 1rem; }
      .btn-corner--mid { inset-inline-end: 50%; translate: 50% 0; }
      .btn-fab { min-width: 3.5rem; min-height: 3.5rem; padding: 0 1rem; border-radius: 999px; box-shadow: var(--al-shadow-lg); }
      .btn-fab--ext { padding-inline: 1.4rem; }
      .btn-dial { display: grid; justify-items: center; gap: .75rem; }
      .btn-dial > summary { order: 2; }
      .btn-dial[open] > summary .al-icon { rotate: 45deg; }
      .btn-dial__items { order: 1; display: grid; gap: .6rem; }
      .btn-mini { border-radius: 999px; box-shadow: var(--al-shadow); }`,
    motion: '.btn-fab { animation: pop .5s cubic-bezier(.2, .7, .2, 1) both; } .btn-dial__items > * { animation: rise .45s cubic-bezier(.2, .7, .2, 1) both; } .btn-dial__items > :nth-child(2) { animation-delay: .06s; } .btn-dial__items > :nth-child(3) { animation-delay: .12s; }',
  },
  {
    id: 'buttons-toggle', name: 'Toggle buttons',
    blurb: 'Buttons that remember a choice with no JavaScript: text formatting toggles, Like and Follow that swap their label and icon, and a grid or list view switch.',
    tags: ['toggle', 'pressed', 'css-only'],
    build: (c) => {
      const tog = (name, ic, label, o = {}) => h('label.btn-tog', {}, h('input', { type: o.type || 'checkbox', name: c.id(name), value: o.value, checked: !!o.checked }), icon(ic),
        o.on ? [h('span.btn-off', {}, label), h('span.btn-on', {}, o.on)] : h('span.al-sr', {}, label));
      return h('div', {}, specRows(P, [
        ['Formatting', tog('bold', 'bold', 'Bold', { checked: true }), tog('italic', 'italic', 'Italic'), tog('underline', 'underline', 'Underline')],
        ['Like', tog('like', 'heart', 'Like', { on: 'Liked' }), tog('save', 'bookmark', 'Save', { on: 'Saved', checked: true })],
        ['Follow', tog('follow', 'user-plus', 'Follow', { on: 'Following' })],
        ['View', tog('view', 'layout-grid', 'Grid view', { type: 'radio', value: 'grid', checked: true }), tog('view', 'list', 'List view', { type: 'radio', value: 'list' })],
      ]));
    },
    css: `${SPEC_CSS(P)}
      .btn-tog { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-height: 2.75rem; min-width: 2.75rem; padding-inline: .85rem; border-radius: var(--al-radius-btn); border: var(--al-border-w) solid var(--al-border-strong); background: var(--al-surface); color: var(--al-fg); font-size: .9375rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease, color .15s ease; }
      .btn-tog input { ${OVERLAY_INPUT} }
      .btn-tog:has(input:checked) { background: var(--al-accent-soft); color: var(--al-accent-ink); border-color: var(--al-accent); }
      .btn-tog:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .btn-tog:has(input:checked) .al-icon { fill: currentColor; }
      .btn-on { display: none; }
      .btn-tog:has(input:checked) .btn-on { display: inline; }
      .btn-tog:has(input:checked) .btn-off { display: none; }`,
  },
  {
    id: 'buttons-links', name: 'Link styles',
    blurb: 'Text link treatments for body copy and calls to action: plain inline links, an arrow that nudges on hover, an underline that grows and a muted footer-style link row.',
    tags: ['links', 'underline', 'arrow'],
    build: () => h('div', {}, specRows(P, [
      ['Inline', h('p.btn-copy', {}, 'Before you begin, read the ', h('a.al-link', { href: '/docs' }, 'setup guide'), ' and check the ', h('a.al-link', { href: '/requirements' }, 'requirements'), '.')],
      ['Arrow', h('a.btn-arrow', { href: '/docs' }, 'Read the documentation', icon('arrow-right')), h('a.btn-arrow', { href: '/changelog' }, 'See what is new', icon('arrow-up-right'))],
      ['Underline', h('a.btn-grow', { href: '/pricing' }, 'Compare plans'), h('a.btn-grow', { href: '/customers' }, 'Customer stories')],
      ['Muted', h('a.al-link.al-link--plain', { href: '/terms' }, 'Terms'), h('a.al-link.al-link--plain', { href: '/privacy' }, 'Privacy'), h('a.al-link.al-link--plain', { href: '/status' }, 'Status')],
      ['With icon', h('a.al-link.btn-ext', { href: '/api' }, 'API reference', icon('external-link', { size: 16 })), h('a.al-link.btn-ext', { href: '/community' }, 'Join the community', icon('users', { size: 16 }))],
    ])),
    css: `${SPEC_CSS(P)}
      .btn-copy { margin: 0; max-width: 34ch; }
      .btn-arrow { display: inline-flex; align-items: center; gap: .4rem; font-weight: 600; color: var(--al-fg); }
      .btn-arrow .al-icon { transition: translate .2s ease; }
      .btn-arrow:hover .al-icon { translate: .25rem 0; }
      .btn-grow { font-weight: 600; color: var(--al-fg); background: linear-gradient(var(--al-accent), var(--al-accent)) 0 100% / 100% 2px no-repeat; padding-bottom: .15rem; transition: background-size .25s ease, color .2s ease; }
      .btn-grow:hover { background-size: 100% 100%; color: var(--al-accent-fg); }
      .btn-ext { display: inline-flex; align-items: center; gap: .35rem; }`,
  },
];
