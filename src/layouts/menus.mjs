import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';
import { OVERLAY_INPUT } from './_ui-kit.mjs';

// Rule blocks are assembled per layout so no layout ships CSS for classes it does not use.
const R = {
  dd: `.menu-dd { position: relative; display: inline-block; }
  .menu-dd > summary { list-style: none; cursor: pointer; }
  .menu-dd > summary::-webkit-details-marker { display: none; }`,
  chev: `.menu-chev { transition: rotate .2s ease; }
  .menu-dd[open] .menu-chev { rotate: 180deg; }`,
  pop: `.menu-pop { position: absolute; z-index: 20; top: calc(100% + .5rem); inset-inline-start: 50%; translate: -50% 0; width: 16rem; max-width: 90vw; padding: .4rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }`,
  end: `.menu-pop--end { inset-inline-start: auto; inset-inline-end: 0; translate: none; }`,
  start: `.menu-pop--start { inset-inline-start: 0; translate: none; }`,
  item: `.menu-item { position: relative; display: flex; align-items: center; gap: .7rem; width: 100%; min-height: 2.5rem; padding: .5rem .7rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-fg); font: inherit; font-size: .9375rem; text-align: start; cursor: pointer; }
  .menu-item:hover { background: var(--al-surface-2); }
  .menu-item:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
  .menu-item > .al-icon { flex: none; color: var(--al-muted); }`,
  kbd: `.menu-item .al-kbd { margin-inline-start: auto; }`,
  more: `.menu-more { margin-inline-start: auto; }`,
  sep: `.menu-sep { height: 1px; margin: .35rem .2rem; background: var(--al-border); }`,
  label: `.menu-label { margin: 0; padding: .5rem .7rem .25rem; font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--al-muted); }`,
  danger: `.menu-danger, .menu-danger > .al-icon { color: var(--al-danger-ink); }`,
  tick: `.menu-tick { margin-inline-start: auto; opacity: 0; }`,
};
const css = (...k) => k.map((x) => R[x]).join('\n      ');
const sep = () => h('div.menu-sep', { role: 'separator' });
const item = (ic, label, o = {}) => h('button.menu-item', { type: 'button', class: o.danger ? 'menu-danger' : '' }, ic ? icon(ic, { size: 18 }) : null, label, o.key ? h('kbd.al-kbd', {}, o.key) : null, o.more ? icon('chevron-right', { size: 16, class: 'menu-more' }) : null);

export default [
  {
    id: 'menus-dropdown-actions', name: 'Actions dropdown',
    blurb: 'A button that opens a floating action menu with icons, keyboard shortcut hints, a separator and a red destructive item at the bottom, built on a native details element.',
    tags: ['dropdown', 'actions', 'shortcuts'],
    build: () => h('div', {}, h('details.menu-dd', { open: true },
      h('summary.al-btn.al-btn--secondary', {}, 'Actions', icon('chevron-down', { size: 18, class: 'menu-chev' })),
      h('div.menu-pop', {}, item('pencil', 'Edit', { key: 'E' }), item('copy', 'Duplicate', { key: 'D' }), item('share-2', 'Share…'), item('archive', 'Archive', { key: 'A' }), sep(), item('trash-2', 'Delete', { key: '⌫', danger: true })))),
    css: `
      display: grid; justify-items: center; align-content: start; min-height: 21rem; width: min(100%, 24rem);
      ${css('dd', 'chev', 'pop', 'item', 'kbd', 'sep', 'danger')}`,
  },
  {
    id: 'menus-user-menu', name: 'Account menu',
    blurb: 'An avatar button in a top bar that opens an account panel: portrait, name and email, profile, billing and settings links, a help link and a sign out action.',
    tags: ['account', 'avatar', 'topbar'],
    build: () => h('div', {},
      h('div.menu-bar', {}, h('span.menu-brand', {}, T.brand), h('details.menu-dd', { open: true },
        h('summary.menu-avatar', { 'aria-label': 'Account menu' }, avatar(0)),
        h('div.menu-pop.menu-pop--end', {},
          h('div.menu-head', {}, avatar(0, 'lg'), h('div', {}, h('p.menu-name', {}, T.person(0).name), h('p.menu-mail', {}, 'amina@company.com'))),
          sep(), item('user', 'Profile'), item('credit-card', 'Billing'), item('settings', 'Settings'), item('life-buoy', 'Help and support'), sep(), item('log-out', 'Sign out')))),
    ),
    css: `
      min-height: 25rem; width: min(100%, 30rem);
      ${css('dd', 'pop', 'end', 'item', 'sep')}
      .menu-bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .6rem .9rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); }
      .menu-brand { font-weight: 800; letter-spacing: -.02em; }
      .menu-avatar { display: inline-flex; border-radius: 50%; }
      .menu-avatar:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .menu-head { display: flex; align-items: center; gap: .75rem; padding: .6rem .7rem; }
      .menu-head p { margin: 0; line-height: 1.3; } .menu-name { font-weight: 700; } .menu-mail { font-size: .8125rem; color: var(--al-muted); overflow-wrap: anywhere; }`,
  },
  {
    id: 'menus-context-menu', name: 'Context menu',
    blurb: 'A right-click style menu floating over a file thumbnail, with submenu arrows, shortcut keys, a starred item and a red delete action.',
    tags: ['context', 'right-click', 'files'],
    build: () => h('div', {},
      h('figure.menu-file', {}, photo({ theme: 'workspace', n: 2, ratio: '4 / 3', sizes: '12rem', w: 480 }), h('figcaption', {}, 'brand-guidelines.pdf')),
      h('div.menu-ctx', { role: 'group', 'aria-label': 'File actions' }, item('folder-open', 'Open', { key: '↵' }), item('external-link', 'Open in new tab'), item('pencil-line', 'Rename', { key: 'F2' }), item('copy', 'Duplicate'), item('folder-input', 'Move to…', { more: true }), sep(), item('star', 'Add to starred'), sep(), item('trash-2', 'Delete', { danger: true }))),
    css: `
      position: relative; min-height: 25rem; width: min(100%, 30rem);
      ${css('item', 'kbd', 'more', 'sep', 'danger')}
      .menu-file { display: grid; gap: .5rem; width: 12rem; margin: 0; }
      .menu-file figcaption { font-size: .875rem; color: var(--al-muted); }
      .menu-ctx { position: absolute; top: 5.5rem; inset-inline-start: min(6rem, calc(100% - 15rem)); z-index: 5; width: 15rem; padding: .4rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }`,
  },
  {
    id: 'menus-select', name: 'Custom select with descriptions',
    blurb: 'A select replacement where each option has an icon, a title and a hint; the chosen one shows a tick and is mirrored in the trigger, using radio inputs and :has() with no script.',
    tags: ['select', 'listbox', 'radio'],
    build: (c) => {
      const OPTS = [['Everyone', 'Anyone with the link can view', 'globe'], ['Team only', 'Only people in your workspace', 'users'], ['Invited people', 'Only people you add', 'lock']];
      const name = c.id('vis');
      return h('div', {},
        h('p.menu-q', {}, 'Who can view this project?'),
        h('details.menu-sel', { open: true },
          h('summary.menu-trigger', {}, OPTS.map(([t, d, ic], i) => h('span.menu-cur', { 'data-for': String(i) }, icon(ic, { size: 18 }), h('span', {}, h('b', {}, t), h('small', {}, d)))), icon('chevrons-up-down', { size: 18, class: 'menu-chev' })),
          h('div.menu-list', { role: 'radiogroup', 'aria-label': 'Visibility' }, OPTS.map(([t, d, ic], i) => h('label.menu-opt', {}, h('input', { type: 'radio', name, value: String(i), checked: i === 1 }), icon(ic, { size: 18 }), h('span.menu-txt', {}, h('b', {}, t), h('small', {}, d)), icon('check', { size: 18, class: 'menu-tick' }))))));
    },
    css: `
      display: grid; gap: .6rem; align-content: start; min-height: 20rem; width: min(100%, 24rem);
      .menu-q { margin: 0; font-weight: 600; }
      .menu-sel { position: relative; }
      .menu-trigger { display: flex; align-items: center; gap: .75rem; padding: .65rem .9rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); cursor: pointer; list-style: none; }
      .menu-trigger::-webkit-details-marker { display: none; }
      .menu-trigger:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .menu-cur { display: none; flex: 1; align-items: center; gap: .7rem; min-width: 0; }
      .menu-cur > .al-icon { flex: none; color: var(--al-accent-ink); }
      .menu-cur b, .menu-txt b { display: block; font-size: .9375rem; line-height: 1.3; }
      .menu-cur small, .menu-txt small { display: block; font-size: .8125rem; line-height: 1.4; color: var(--al-muted); }
      .menu-chev { flex: none; color: var(--al-muted); }
      ${[0, 1, 2].map((i) => `&:has(input[value="${i}"]:checked) .menu-cur[data-for="${i}"] { display: flex; }`).join('\n      ')}
      .menu-list { position: absolute; z-index: 20; top: calc(100% + .4rem); inset-inline: 0; padding: .4rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .menu-opt { position: relative; display: flex; align-items: center; gap: .75rem; padding: .6rem .7rem; border-radius: var(--al-radius-sm); cursor: pointer; }
      .menu-opt:hover { background: var(--al-surface-2); }
      .menu-opt:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .menu-opt input { ${OVERLAY_INPUT} }
      .menu-opt > .al-icon { flex: none; color: var(--al-muted); }
      .menu-txt { flex: 1; min-width: 0; }
      .menu-tick { flex: none; margin-inline-start: auto; opacity: 0; color: var(--al-accent-ink); }
      .menu-opt input:checked ~ .menu-tick { opacity: 1; }`,
  },
  {
    id: 'menus-view-options', name: 'View options with checks',
    blurb: 'A View dropdown with titled groups: a single choice for the layout and independent toggles for what to show, each marked with a tick, all native inputs.',
    tags: ['checkable', 'radio', 'checkbox'],
    build: (c) => {
      const g = c.id('layout');
      const pick = (kind, name, label, ic, on, value) => h('label.menu-item.menu-pick', {}, h('input', { type: kind, name, value, checked: on }), ic ? icon(ic, { size: 18 }) : null, label, icon('check', { size: 16, class: 'menu-tick' }));
      return h('div', {}, h('details.menu-dd', { open: true },
        h('summary.al-btn.al-btn--secondary', {}, icon('sliders-horizontal', { size: 18 }), 'View', icon('chevron-down', { size: 18, class: 'menu-chev' })),
        h('div.menu-pop', {},
          h('p.menu-label', {}, 'Layout'),
          [['List', 'list'], ['Board', 'layout-dashboard'], ['Calendar', 'calendar']].map(([t, ic], i) => pick('radio', g, t, ic, i === 0, t.toLowerCase())),
          sep(), h('p.menu-label', {}, 'Show'),
          [['Completed tasks', true], ['Subtasks', true], ['Labels', false]].map(([t, on], i) => pick('checkbox', c.id(`show${i}`), t, null, on, 'on')))));
    },
    css: `
      display: grid; justify-items: center; align-content: start; min-height: 24rem; width: min(100%, 24rem);
      ${css('dd', 'chev', 'pop', 'item', 'sep', 'label', 'tick')}
      .menu-pick input { ${OVERLAY_INPUT} }
      .menu-pick:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .menu-pick:has(input:checked) { background: var(--al-accent-soft); }
      .menu-pick input:checked ~ .menu-tick { opacity: 1; color: var(--al-accent-ink); }`,
  },
  {
    id: 'menus-flyout', name: 'Menu with submenu flyout',
    blurb: 'A Share menu where one item opens a nested submenu: a flyout beside the parent on wide screens and an indented inline list on phones, using nested details elements.',
    tags: ['nested', 'submenu', 'flyout'],
    build: () => h('div', {}, h('details.menu-dd', { open: true },
      h('summary.al-btn.al-btn--primary', {}, 'Share', icon('chevron-down', { size: 18, class: 'menu-chev' })),
      h('div.menu-pop.menu-pop--start', {},
        item('link', 'Copy link', { key: '⌘L' }), item('mail', 'Email…'),
        h('details.menu-sub', { open: true },
          h('summary.menu-item', {}, icon('send', { size: 18 }), 'Send to', icon('chevron-right', { size: 16, class: 'menu-more' })),
          h('div.menu-subpanel', {}, item('hash', 'A channel'), item('user', 'A teammate'), item('folder', 'A project'))),
        sep(), item('lock', 'Permissions…')))),
    css: `
      display: grid; align-content: start; min-height: 21rem; width: min(100%, 36rem);
      ${css('dd', 'chev', 'pop', 'start', 'item', 'kbd', 'more', 'sep')}
      .menu-sub > summary { list-style: none; }
      .menu-sub > summary::-webkit-details-marker { display: none; }
      .menu-sub .menu-more { transition: rotate .2s ease; rotate: 90deg; }
      .menu-subpanel { margin-inline-start: 1.1rem; padding-inline-start: .4rem; border-inline-start: var(--al-hair) solid var(--al-border); }
      @media (min-width: 40em) {
        .menu-sub { position: relative; }
        .menu-sub .menu-more { rotate: 0deg; }
        .menu-subpanel { position: absolute; top: -.4rem; inset-inline-start: calc(100% + .5rem); width: 13rem; margin: 0; padding: .4rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      }`,
  },
];
