import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';

const KIND = { info: ['info', 'Heads up', 'accent'], success: ['circle-check', 'Changes saved', 'success'], warning: ['triangle-alert', 'Trial ends soon', 'warning'], danger: ['circle-alert', 'Payment failed', 'danger'] };
const TONE = (kinds = []) => `
  .alr-box { --_c: var(--al-accent); --_i: var(--al-accent-ink); }
  ${kinds.map((k) => `.alr--${k} { --_c: var(--al-${k}); --_i: var(--al-${k}-ink); }`).join('\n  ')}
  .alr-ico { flex: none; color: var(--_i); }`;
const SURFACE = 'background: color-mix(in oklab, var(--_c) 9%, var(--al-surface)); border: var(--al-hair) solid color-mix(in oklab, var(--_c) 34%, var(--al-border));';
const alert = (k, title, text, o = {}) => h('div', { class: ['alr-box', k !== 'info' && `alr--${k}`, o.cls], role: k === 'danger' ? 'alert' : 'status' }, icon(KIND[k][0], { class: 'alr-ico', size: 20 }), h('div.alr-body', {}, h('p.alr-t', {}, title || KIND[k][1]), text ? h('p.alr-p', {}, text) : null, o.after || null), o.end || null);

export default [
  {
    id: 'alerts-inline', name: 'Inline alerts',
    blurb: 'The four standard inline alerts (information, success, warning and error) with a tinted surface, matching border, icon and a title over one line of text.',
    tags: ['inline', 'status', 'stacked'],
    build: () => h('div', {}, alert('info', 'Heads up', T.p(0)), alert('success', 'Changes saved', 'Your profile is up to date.'), alert('warning', 'Your trial ends in 3 days', 'Add a payment method to keep your projects.'), alert('danger', 'Payment failed', 'We could not charge your card. Update it to avoid interruption.')),
    css: `
      display: grid; gap: .75rem; width: min(100%, 36rem);
      ${TONE(['success', 'warning', 'danger'])}
      .alr-box { display: flex; gap: .75rem; padding: .9rem 1rem; border-radius: var(--al-radius); ${SURFACE} }
      .alr-ico { margin-top: .1rem; }
      .alr-body { display: grid; gap: .15rem; min-width: 0; }
      .alr-t { margin: 0; font-weight: 600; }
      .alr-p { margin: 0; font-size: .9375rem; color: var(--al-muted); }`,
  },
  {
    id: 'alerts-callouts', name: 'Callouts with a side rule',
    blurb: 'Documentation-style callouts for a tip, a note and a warning: a thick colored side rule, a tinted body, a bold label and a follow-up link.',
    tags: ['callout', 'docs', 'side-rule'],
    build: () => h('div', {},
      alert('success', 'Tip', 'Press Ctrl K anywhere to open the command menu and jump to any page.', { cls: 'alr-side', after: h('a.al-link.al-small', { href: '/docs/shortcuts' }, 'See all shortcuts') }),
      alert('info', 'Note', 'Environment variables are read at build time, so redeploy after changing them.', { cls: 'alr-side' }),
      alert('warning', 'Warning', 'Deleting a workspace removes every project and cannot be undone.', { cls: 'alr-side', after: h('a.al-link.al-small', { href: '/docs/backups' }, 'Back up first') })),
    css: `
      display: grid; gap: 1rem; width: min(100%, 38rem);
      ${TONE(['success', 'warning'])}
      .alr-side { display: flex; gap: .75rem; padding: .9rem 1.1rem; border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--_c) 8%, var(--al-surface)); border-inline-start: .25rem solid var(--_c); }
      .alr-ico { margin-top: .1rem; }
      .alr-body { display: grid; gap: .3rem; min-width: 0; }
      .alr-t { margin: 0; font-weight: 700; color: var(--_i); }
      .alr-p { margin: 0; font-size: .9375rem; }`,
  },
  {
    id: 'alerts-banners', name: 'Full-width banners',
    blurb: 'Edge-to-edge page banners with an action and a working dismiss button that hides the bar with a hidden checkbox, no JavaScript.',
    tags: ['banner', 'dismissible', 'actions'],
    build: (c) => {
      const bar = (k, key, text, action) => h('div', { class: ['alr-box', 'alr-bar', k !== 'info' && `alr--${k}`], role: 'status' },
        h('input.alr-off', { type: 'checkbox', id: c.id(key), 'aria-label': `Dismiss banner: ${text}` }),
        icon(KIND[k][0], { class: 'alr-ico', size: 18 }), h('p.alr-t', {}, text, ' ', action), h('label.alr-x', { for: c.id(key) }, icon('x', { size: 18 }), h('span.al-sr', {}, 'Dismiss')));
      return h('div', {}, bar('info', 'a', 'Version 2.4 is out with faster builds.', h('a.al-link', { href: '/changelog' }, 'Read the changelog')), bar('success', 'b', 'Your domain is verified and live.', h('a.al-link', { href: '/domains' }, 'View site')), bar('danger', 'c', 'Your card expires this month.', h('a.al-link', { href: '/billing' }, 'Update payment')));
    },
    css: `
      display: grid; gap: .5rem; width: min(100%, 52rem);
      ${TONE(['success', 'danger'])}
      .alr-bar { position: relative; display: flex; align-items: center; gap: .75rem; padding: .6rem 1rem; border-radius: var(--al-radius-sm); ${SURFACE} }
      .alr-bar:has(.alr-off:checked) { display: none; }
      .alr-off { position: absolute; inset-inline-end: .5rem; width: 2.25rem; height: 2.25rem; margin: 0; opacity: 0; cursor: pointer; z-index: 1; }
      .alr-t { flex: 1; margin: 0; font-size: .9375rem; font-weight: 500; min-width: 0; }
      .alr-x { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; margin-inline-end: -.5rem; border-radius: var(--al-radius-sm); color: var(--_i); }
      .alr-bar:hover .alr-x, .alr-off:focus-visible + .alr-ico + .alr-t + .alr-x { background: color-mix(in oklab, var(--_c) 14%, transparent); }`,
  },
  {
    id: 'alerts-error-summary', name: 'Form error summary',
    blurb: 'An accessible validation summary above a form: a danger alert listing every problem as a link to its field, then the invalid fields with inline messages.',
    tags: ['form', 'validation', 'errors'],
    build: (c) => h('form.al-card', { action: '/signup', method: 'post' },
      h('div', { class: 'alr-box alr--danger', role: 'alert', tabindex: '-1' }, icon('circle-alert', { class: 'alr-ico', size: 20 }), h('div.alr-body', {}, h('p.alr-t', {}, 'There are 2 problems with your form'),
        h('ul.alr-list', {}, h('li', {}, h('a.al-link', { href: '#' + c.id('email') }, 'Enter a valid email address')), h('li', {}, h('a.al-link', { href: '#' + c.id('pw') }, 'Password must be at least 8 characters'))))),
      h('div.al-field', {}, h('label.al-label', { for: c.id('email') }, 'Email'), h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', value: 'amina@', 'aria-invalid': 'true', 'aria-describedby': c.id('em') }), h('p.al-help.alr-m', { id: c.id('em') }, icon('circle-alert', { size: 16 }), 'Enter a valid email address.')),
      h('div.al-field', {}, h('label.al-label', { for: c.id('pw') }, 'Password'), h('input.al-input', { id: c.id('pw'), type: 'password', name: 'password', value: 'abc', 'aria-invalid': 'true', 'aria-describedby': c.id('pm') }), h('p.al-help.alr-m', { id: c.id('pm') }, icon('circle-alert', { size: 16 }), 'Use at least 8 characters.')),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Create account')),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 28rem); padding: clamp(1.1rem, 4vw, 1.5rem);
      ${TONE(['danger'])}
      .alr-box { display: flex; gap: .75rem; padding: .9rem 1rem; border-radius: var(--al-radius-sm); ${SURFACE} }
      .alr-ico { margin-top: .1rem; }
      .alr-body { display: grid; gap: .4rem; }
      .alr-t { margin: 0; font-weight: 700; color: var(--_i); }
      .alr-list { margin: 0; padding-inline-start: 1.1rem; display: grid; gap: .2rem; font-size: .9375rem; }
      .al-input[aria-invalid="true"] { border-color: var(--al-danger); }
      .alr-m { display: flex; align-items: center; gap: .4rem; color: var(--al-danger-ink); }`,
  },
  {
    id: 'alerts-compact', name: 'Compact notices',
    blurb: 'Slim one-line notices for trials, updates, offline mode and saved state, each with a small icon and an inline link, button or timestamp.',
    tags: ['compact', 'inline', 'one-line'],
    build: () => h('div', {},
      h('div', { class: 'alr-box alr-row alr--warning', role: 'status' }, icon('clock', { class: 'alr-ico', size: 18 }), h('p.alr-t', {}, 'Your trial ends in 3 days.'), h('a.al-link', { href: '/billing' }, 'Upgrade')),
      h('div', { class: 'alr-box alr-row', role: 'status' }, icon('refresh-cw', { class: 'alr-ico', size: 18 }), h('p.alr-t', {}, 'A new version is available.'), h('button.al-btn.al-btn--soft.al-btn--sm', { type: 'button' }, 'Refresh')),
      h('div', { class: 'alr-box alr-row alr--danger', role: 'alert' }, icon('wifi-off', { class: 'alr-ico', size: 18 }), h('p.alr-t', {}, 'You are offline. Changes will sync when you reconnect.')),
      h('div', { class: 'alr-box alr-pill alr--success', role: 'status' }, icon('check', { class: 'alr-ico', size: 16 }), 'Saved just now')),
    css: `
      display: grid; gap: .6rem; justify-items: start; width: min(100%, 34rem);
      ${TONE(['success', 'warning', 'danger'])}
      .alr-row { display: flex; align-items: center; gap: .65rem; width: 100%; padding: .5rem .5rem .5rem .9rem; border-radius: var(--al-radius-sm); ${SURFACE} }
      .alr-row .alr-t { flex: 1; margin: 0; font-size: .9375rem; min-width: 0; }
      .alr-pill { display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .8rem; border-radius: 999px; font-size: .8125rem; font-weight: 600; color: var(--_i); ${SURFACE} }`,
  },
  {
    id: 'alerts-announcement', name: 'Announcement card with photo',
    blurb: 'A product announcement card: a real photograph on one side, a short pitch with a primary and a ghost action on the other, and a dismiss button in the corner.',
    tags: ['announcement', 'photo', 'dismissible'],
    build: () => h('div.al-card', {}, photo({ theme: 'workspace', n: 3, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 40em) 16rem, 100vw', w: 800 }),
      h('div.alr-copy', {}, h('span.al-badge.al-badge--accent', {}, 'New'), h('p.alr-h', {}, 'Shared workspaces are here'), h('p.alr-p', {}, T.p(2)),
        h('div.alr-acts', {}, h('a.al-btn.al-btn--primary.al-btn--sm', { href: '/tour' }, 'Take the tour'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Maybe later'))),
      h('button.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm.alr-close', { type: 'button', 'aria-label': 'Dismiss announcement' }, icon('x', { size: 18 }))),
    css: `
      position: relative; display: grid; width: min(100%, 40rem); padding: 0; overflow: clip;
      @media (min-width: 40em) { grid-template-columns: 15rem minmax(0, 1fr); }
      .alr-copy { display: grid; align-content: center; justify-items: start; gap: .6rem; padding: clamp(1.1rem, 4vw, 1.75rem); }
      .alr-h { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -.01em; line-height: 1.25; }
      .alr-p { margin: 0; color: var(--al-muted); font-size: .9375rem; }
      .alr-acts { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .4rem; }
      .alr-close { position: absolute; inset-block-start: .5rem; inset-inline-end: .5rem; background: color-mix(in oklab, var(--al-surface) 80%, transparent); }`,
  },
];
