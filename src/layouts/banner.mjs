// Announcement bars, cookie notices, promo strips and inline alerts. Dismiss uses a hidden checkbox, no script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';

const dismiss = (c) => [
  h('input.al-sr.strip-off', { type: 'checkbox', id: c.id('off') }),
  h('label.strip-x', { for: c.id('off'), 'aria-label': 'Dismiss' }, icon('x', { size: 18 }))];
const X = '.strip-x { position: relative; display: grid; place-items: center; flex: none; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .strip-x:hover { background: color-mix(in oklab, currentColor 14%, transparent); }';
const ALERTS = [['info', 'Heads up', 'A new version is available and will install tonight.', 'accent'], ['circle-check', 'Payment received', 'Thanks, your invoice for November is paid in full.', 'success'], ['triangle-alert', 'Storage almost full', 'You have used 92% of your plan. Upgrade to keep uploading.', 'warning'], ['circle-alert', 'Sync failed', 'We could not reach your calendar. Check the connection and retry.', 'danger']];
const TIME = [['02', 'Days'], ['14', 'Hours'], ['36', 'Mins']];

export default [
  {
    id: 'banner-top-announcement', name: 'Top announcement bar',
    blurb: 'A full-width accent strip with a badge, one line of news, an arrow link and a dismiss button that removes it using a hidden checkbox. Centers its text and wraps cleanly on phones.',
    tags: ['announcement', 'dismissible', 'accent', 'top-bar'],
    build: (c) => h('section', {}, h('div.strip-bar', {}, dismiss(c),
      h('p.strip-msg', {}, h('b.strip-new', {}, 'New'), T.h3(0), h('a', { href: '#news' }, 'Read more', icon('arrow-right', { size: 14 }))), h('span.strip-gap', { 'aria-hidden': 'true' }))),
    css: `
      padding: 0;
      .strip-bar { display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .35rem .5rem .35rem 1rem; background: var(--al-accent); color: var(--al-accent-fg); }
      .strip-bar:has(.strip-off:checked) { display: none; }
      .strip-msg { flex: 1 1 auto; margin: 0; font-size: .9375rem; text-align: center; text-wrap: balance; } .strip-new { margin-inline-end: .6rem; padding: .1rem .5rem; border: 1px solid currentColor; border-radius: 999px; font-size: .75rem; text-transform: uppercase; letter-spacing: .04em; }
      .strip-msg a { display: inline-flex; align-items: center; gap: .3rem; margin-inline-start: .75rem; color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
      .strip-gap { display: none; width: 2.75rem; } @media (min-width: 48em) { .strip-gap { display: block; } }
      ${X} .strip-x { order: 2; } .strip-off:focus-visible + .strip-x { outline: 2px solid currentColor; outline-offset: -2px; }
    `,
    motion: '.strip-bar { animation: drop .5s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'banner-privacy-notice', name: 'Cookie consent card',
    blurb: 'A small floating card with a cookie icon, one honest sentence and three equal-weight actions: accept, reject and settings. Dismisses without a script; actions stack on narrow screens.',
    tags: ['cookie', 'consent', 'card', 'privacy'],
    build: (c) => h('section', {}, h('div.al-container', {}, h('div.al-card.strip-notice', { role: 'region', 'aria-label': 'Cookie notice' },
      h('input.al-sr.strip-off', { type: 'checkbox', id: c.id('off') }),
      h('div.strip-notice__head', {}, h('span.al-ico', {}, icon('cookie')), h('b', {}, 'We use cookies')),
      h('p.al-small.al-muted', {}, 'We use a few cookies to keep the site working and to understand what to improve. You choose which ones to allow.'),
      h('div.strip-notice__actions', {}, h('label.al-btn.al-btn--primary', { for: c.id('off') }, 'Accept all'), h('label.al-btn.al-btn--secondary', { for: c.id('off') }, 'Reject all'), h('a.al-btn.al-btn--ghost', { href: '#cookie-settings' }, 'Settings'))))),
    css: `
      padding-block: var(--al-section-y);
      .strip-notice { display: grid; grid-template-columns: minmax(0, 1fr); gap: .85rem; width: min(100%, 26rem); margin-inline: auto; box-shadow: var(--al-shadow-lg); } .strip-notice:has(.strip-off:checked) { display: none; } .strip-notice > p { margin: 0; }
      .strip-notice__head { display: flex; align-items: center; gap: .75rem; } .strip-notice__actions { display: flex; flex-wrap: wrap; gap: .5rem; } .strip-notice__actions .al-btn { flex: 1 1 auto; cursor: pointer; }
    `,
    motion: '.strip-notice { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'banner-offer-countdown', name: 'Promo strip with countdown',
    blurb: 'A dark promotional strip with the offer, a discount code chip and a three-part countdown (days, hours, minutes) beside a call to action. The numbers are static sample values you wire up.',
    tags: ['promo', 'countdown', 'discount-code', 'sale'],
    build: () => h('section', {}, h('div.al-container', {}, h('div.strip-offer', {},
      h('div.strip-offer__text', {}, h('b', {}, 'Black Friday: 40% off all plans'), h('span.strip-code', {}, 'Use code ', h('code', {}, 'FRIDAY40'))),
      h('dl.strip-count', {}, TIME.map(([n, l]) => h('div', {}, h('dd', {}, n), h('dt', {}, l)))),
      h('a.al-btn.al-btn--inverse', { href: '#offer' }, 'Claim the offer', icon('arrow-right'))))),
    css: `
      padding-block: var(--al-section-y);
      .strip-offer { display: grid; gap: 1.1rem; align-items: center; justify-items: start; padding: clamp(1.25rem, 3vw, 1.75rem) clamp(1.25rem, 4vw, 2.25rem); border-radius: var(--al-radius); background: var(--al-fg); color: var(--al-bg); }
      @media (min-width: 64em) { .strip-offer { grid-template-columns: minmax(0, 1fr) auto auto; gap: 2rem; } }
      .strip-offer__text { display: grid; gap: .4rem; font-size: 1.0625rem; } .strip-code { color: color-mix(in oklab, var(--al-bg) 70%, transparent); font-size: .9375rem; } .strip-code code { padding: .15rem .5rem; border: 1px dashed currentColor; border-radius: var(--al-radius-sm); color: var(--al-bg); font: 600 .875rem var(--al-font-mono); }
      .strip-count { display: flex; gap: .5rem; margin: 0; } .strip-count > div { display: grid; min-width: 3.75rem; padding: .5rem .4rem; border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-bg) 14%, transparent); text-align: center; }
      .strip-count dd { order: -1; margin: 0; font: 700 1.5rem / 1.1 var(--al-font-mono); font-variant-numeric: tabular-nums; } .strip-count dt { font-size: .6875rem; text-transform: uppercase; letter-spacing: .06em; opacity: .75; }
    `,
    motion: '.strip-count dd { animation: tick 1s steps(1, end) infinite; }',
  },
  {
    id: 'banner-inline-alerts', name: 'Inline alert stack',
    blurb: 'Four inline notices in the standard states: info, success, warning and error. Each has an icon, a bold title, one line and a quiet action, tinted with the style colors and readable in dark mode.',
    tags: ['alerts', 'states', 'inline', 'feedback'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow', {}, h('ul.strip-alerts', {}, ALERTS.map(([ic, t, d, tone]) =>
      h('li', { class: ['strip-alert', `strip-alert--${tone}`], role: tone === 'danger' ? 'alert' : 'status' }, icon(ic, { size: 22 }), h('div.strip-alert__text', {}, h('b', {}, t), h('span', {}, d)), h('a.al-link', { href: '#details' }, 'Details')))))),
    css: `
      padding-block: var(--al-section-y);
      .strip-alerts { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .strip-alert { --tone: var(--al-accent-ink); display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: .5rem 1rem; padding: 1rem 1.1rem; border: var(--al-hair) solid color-mix(in oklab, var(--tone) 40%, var(--al-border)); border-radius: var(--al-radius); background: color-mix(in oklab, var(--tone) 9%, var(--al-bg)); }
      .strip-alert > .al-icon { margin-top: .1rem; color: var(--tone); } .strip-alert__text { display: grid; gap: .15rem; min-width: 0; } .strip-alert__text span { color: var(--al-muted); font-size: .9375rem; } .strip-alert .al-link { grid-column: 2; justify-self: start; font-size: .9375rem; }
      .strip-alert--accent { --tone: var(--al-accent-ink); } .strip-alert--success { --tone: var(--al-success); } .strip-alert--warning { --tone: var(--al-warning); } .strip-alert--danger { --tone: var(--al-danger); }
      @media (min-width: 40em) { .strip-alert { grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; } .strip-alert .al-link { grid-column: auto; } }
    `,
    motion: '.strip-alert { animation: slide-in .5s cubic-bezier(.2, .7, .2, 1) both; } .strip-alert:nth-child(2) { animation-delay: .07s; } .strip-alert:nth-child(3) { animation-delay: .14s; } .strip-alert:nth-child(4) { animation-delay: .21s; }',
  },
  {
    id: 'banner-sale-photo', name: 'Sale banner with photo',
    blurb: 'A rounded promotional banner with a product photograph on one side and a big offer, supporting line and shop button on the other. The photo sits above the copy on phones.',
    tags: ['sale', 'photo', 'promo', 'shop'],
    build: () => h('section', {}, h('div.al-container', {}, h('div.strip-sale', {},
      h('div.strip-sale__copy', {}, h('span.al-badge.al-badge--solid', {}, 'Limited time'), h('h2.al-h1', {}, 'Up to 40% off'), h('p.al-lead', {}, T.lead(2)), h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#shop' }, 'Shop the sale', icon('arrow-right'))),
      h('div.strip-sale__media', {}, photo({ theme: 'product', n: 1, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 56em) 45vw, 100vw' }))))),
    css: `
      padding-block: var(--al-section-y);
      .strip-sale { display: grid; align-items: stretch; overflow: hidden; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-accent-soft); }
      @media (min-width: 56em) { .strip-sale { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }
      .strip-sale__copy { display: grid; justify-items: start; align-content: center; gap: 1rem; padding: clamp(1.75rem, 5vw, 3.5rem); } .strip-sale__copy > * { margin: 0; max-width: 28rem; }
      .strip-sale__media { order: -1; min-width: 0; } @media (min-width: 56em) { .strip-sale__media { order: 0; } } .strip-sale__media .al-photo { height: 100%; min-height: 15rem; }
    `,
    motion: '.strip-sale__copy > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .strip-sale__copy > :nth-child(2) { animation-delay: .06s; } .strip-sale__copy > :nth-child(3) { animation-delay: .12s; } .strip-sale__copy > :nth-child(4) { animation-delay: .18s; }',
  },
];
