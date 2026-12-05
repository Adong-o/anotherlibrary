// Business kit: services, price lists and menus. Each entry is (flavor) => layout.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { head, HEAD_CSS, HEAD_CENTER_CSS, bookBtn, linkBtn, money, mins, stagger, vocab } from './_biz-kit.mjs';

const N = 6;
const svc = (i) => D.svc(i);
/** The price, or the length of the visit, or an arrow when neither is known. */
const priceOf = (s) => money(s.price) || mins(s.mins) || '';
const ICON_FALLBACK = ['sparkles', 'heart', 'star', 'clock', 'check', 'gift'];
const ico = (F, i) => icon((F.icons && F.icons[i % F.icons.length]) || ICON_FALLBACK[i % ICON_FALLBACK.length]);
const sec = (kicker) => head(kicker, D.h2(0), D.p(0));

export default {
  'menu-ledger': (F) => ({
    name: 'Price ledger with leaders',
    blurb: 'A two column price list in the style of a printed menu: names, dotted leaders, prices and a line of detail, with each row drawing in.',
    tags: ['services', 'prices', 'menu', 'ledger', 'motion'], h: 760,
    optional: ['bz-row__time'],
    build: () => h('section', {},
      h('div.al-container', {},
        head(D.sells.nav, D.h2(0), D.p(0)),
        h('ul.bz-ledger', {}, Array.from({ length: N }, (_, i) => { const s = svc(i); return h('li.bz-row', {},
          h('div.bz-row__line', {}, h('h3.bz-row__name', {}, s.title), h('span.bz-row__dots', { 'aria-hidden': 'true' }), h('span.bz-row__price', {}, priceOf(s) || icon('arrow-up-right', { size: 18 }))),
          h('p.bz-row__body', {}, s.body),
          s.price && s.mins ? h('p.bz-row__time', {}, icon('clock', { size: 14 }), mins(s.mins)) : null); })),
        h('div.bz-ledger__foot', {}, bookBtn(0), h('p.al-muted', {}, D.area(0))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-ledger { display: grid; gap: 0 clamp(2rem, 6vw, 5rem); }
      .bz-row { display: grid; gap: .3rem; padding-block: 1.15rem; border-bottom: var(--al-hair) solid var(--al-border); transition: padding-inline .25s cubic-bezier(.2, .7, .2, 1); }
      .bz-row:hover { padding-inline-start: .6rem; }
      .bz-row__line { display: flex; align-items: baseline; gap: .6rem; }
      .bz-row__name { font: 600 clamp(1.15rem, 1rem + .7vw, 1.5rem)/1.15 var(--al-font-display); flex: none; max-width: 70%; }
      .bz-row__dots { flex: 1; min-width: 1rem; border-bottom: .125rem dotted var(--al-border-strong); transform: translateY(-.3em); }
      .bz-row__price { font: 700 clamp(1.15rem, 1rem + .7vw, 1.5rem)/1 var(--al-font-display); color: var(--al-accent-ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
      .bz-row__body { color: var(--al-muted); max-width: 34rem; }
      .bz-row__time { display: inline-flex; align-items: center; gap: .35rem; color: var(--al-muted); font-size: .8125rem; }
      .bz-ledger__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; margin-top: clamp(1.5rem, 4vw, 2.5rem); }
      @media (min-width: 48em) { .bz-ledger { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-row { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-row', 6, 0.08, 0.1)}
      .bz-row__dots { transform-origin: left; animation: grow-x 1s cubic-bezier(.2, .7, .2, 1) both; animation-delay: .35s; }
      @supports (animation-timeline: view()) {
        .bz-row, .bz-row__dots { animation-timeline: view(); animation-range: entry 0% entry 70%; animation-delay: 0s; }
      }`,
  }),

  'menu-picker': (F) => ({
    name: 'Pick a service, see the detail',
    blurb: 'A list of services on one side and a photo, price, length and booking link for the chosen one on the other, switched with no script.',
    tags: ['services', 'picker', 'radio', 'photo', 'motion'], h: 760,
    build: (c) => h('section', {},
      h('div.al-container', {},
        head('Choose ' + D.sells.one, D.h2(0), D.p(0)),
        h('div.bz-picker', {},
          h('fieldset.bz-picker__list', {}, h('legend.al-sr', {}, 'Choose ' + D.sells.one),
            Array.from({ length: N }, (_, i) => h('label.bz-opt', {},
              h('input', { type: 'radio', name: c.id('svc'), value: String(i), checked: i === 0 }),
              h('span.bz-opt__n', {}, String(i + 1).padStart(2, '0')),
              h('span.bz-opt__t', {}, svc(i).title),
              h('span.bz-opt__p', {}, priceOf(svc(i)))))),
          h('div', {}, Array.from({ length: N }, (_, i) => { const s = svc(i); return h('article.bz-panel', {},
            photo({ theme: 'portrait', n: i * 2 + 1, cls: 'bz-panel__ph', sizes: '(min-width: 62rem) 40vw, 90vw', w: 900 }),
            h('div.bz-panel__text', {},
              h('h3.al-h3', {}, s.title),
              h('p.al-lead', {}, s.body),
              h('p.bz-panel__facts', {}, s.price ? h('b', {}, money(s.price)) : null, s.mins ? h('span', {}, icon('clock', { size: 16 }), mins(s.mins)) : null),
              bookBtn(0))); }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-picker { display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      .bz-picker__list { display: grid; align-content: start; border: 0; padding: 0; margin: 0; min-width: 0; }
      .bz-opt { position: relative; display: grid; grid-template-columns: 2.25rem minmax(0, 1fr) auto; align-items: baseline; gap: .6rem; min-height: 3.25rem; padding: .9rem .25rem; border-bottom: var(--al-hair) solid var(--al-border); cursor: pointer; transition: padding-inline .2s, color .2s; }
      .bz-opt input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
      .bz-opt__n { font-size: .75rem; font-weight: 700; color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .bz-opt__t { font: 600 clamp(1.05rem, .95rem + .5vw, 1.35rem)/1.2 var(--al-font-display); }
      .bz-opt__p { font-weight: 700; color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .bz-opt:hover { padding-inline-start: .6rem; }
      .bz-opt:has(input:checked) { padding-inline-start: .9rem; color: var(--al-accent-ink); box-shadow: inset .25rem 0 0 var(--al-accent); }
      .bz-opt:has(input:checked) .bz-opt__p { color: var(--al-accent-ink); }
      .bz-opt:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .bz-panel { display: none; gap: 1.25rem; align-content: start; }
      .bz-panel__ph { --al-ratio: 16 / 10; border-radius: var(--al-radius); }
      .bz-panel__text { display: grid; gap: .8rem; justify-items: start; }
      .bz-panel__facts { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.25rem; font-size: 1rem; }
      .bz-panel__facts b { font: 700 clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)/1 var(--al-font-display); color: var(--al-accent-ink); }
      .bz-panel__facts span { display: inline-flex; align-items: center; gap: .4rem; color: var(--al-muted); }
      ${Array.from({ length: N }, (_, i) => `.bz-picker:has(input[value="${i}"]:checked) .bz-panel:nth-child(${i + 1}) { display: grid; }`).join('\n      ')}
      @media (min-width: 62em) { .bz-picker { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items: start; } .bz-panel__ph { --al-ratio: 4 / 3; } }
    `,
    motion: `
      .bz-panel { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-panel__ph img { animation: drift-zoom 14s ease-in-out infinite alternate; }
      @keyframes drift-zoom { to { scale: 1.08; } }`,
  }),

  'menu-cards': (F) => ({
    name: 'Service cards with lift',
    blurb: 'Three by two cards with an icon, a short description, price and length; the most booked one is marked, and each card lifts on hover.',
    tags: ['services', 'cards', 'grid', 'icons', 'motion'], h: 780,
    build: () => h('section', {},
      h('div.al-container', {},
        head(D.sells.nav, D.h2(0), D.p(0), { center: true }),
        h('ul.bz-cards', {}, Array.from({ length: N }, (_, i) => { const s = svc(i); return h('li', {}, h('article.al-card.al-card--interactive.bz-card', {},
          i === 0 ? h('span.al-badge.al-badge--accent.bz-card__flag', {}, vocab(F).flag) : null,
          h('span.al-ico.al-ico--solid', {}, ico(F, i)),
          h('h3.al-h4', {}, s.title),
          h('p.al-muted', {}, s.body),
          h('p.bz-card__foot', {}, h('b', {}, priceOf(s)), s.price && s.mins ? h('span', {}, mins(s.mins)) : null),
          h('a.al-link.bz-card__go', { href: '#book' }, vocab(F).go, icon('arrow-right', { size: 16 })))); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${HEAD_CENTER_CSS}
      .bz-cards { display: grid; gap: clamp(.9rem, 2vw, 1.4rem); grid-template-columns: minmax(0, 1fr); }
      .bz-card { position: relative; display: grid; align-content: start; gap: .7rem; height: 100%; transition: translate .3s cubic-bezier(.2, .7, .2, 1), box-shadow .3s, border-color .3s; }
      .bz-card:hover { translate: 0 -.35rem; }
      .bz-card__flag { position: absolute; inset-block-start: 1rem; inset-inline-end: 1rem; }
      .bz-card__foot { display: flex; align-items: baseline; gap: .6rem; margin-top: .25rem; padding-top: .8rem; border-top: var(--al-hair) solid var(--al-border); }
      .bz-card__foot b { font: 700 1.5rem/1 var(--al-font-display); color: var(--al-accent-ink); }
      .bz-card__foot span { color: var(--al-muted); font-size: .875rem; }
      .bz-card__go { justify-self: start; }
      .bz-card__go .al-icon { transition: translate .2s; }
      .bz-card:hover .bz-card__go .al-icon { translate: .3rem 0; }
      @media (min-width: 40em) { .bz-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .bz-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-cards > li { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-cards > li', 6, 0.08, 0.05)}
      .bz-card .al-ico { animation: wiggle 5s 1.5s ease-in-out infinite; }
      @supports (animation-timeline: view()) { .bz-cards > li { animation-timeline: view(); animation-range: entry 0% entry 60%; animation-delay: 0s; } }`,
  }),

  'menu-board': (F) => ({
    name: 'Chalkboard menu',
    blurb: 'An inverted board in two columns, with double rules, small caps names and prices flush right, written onto the board line by line.',
    tags: ['menu', 'board', 'inverted', 'prices', 'motion'], h: 760,
    build: () => h('section', {},
      h('div.al-container', {},
        h('div.bz-board', {},
          h('header.bz-board__head', {}, h('p.bz-board__kicker', {}, D.kicker), h('h2.bz-board__title', {}, D.h2(0))),
          h('ul.bz-board__list', {}, Array.from({ length: N }, (_, i) => { const s = svc(i); return h('li.bz-item', {},
            h('div.bz-item__line', {}, h('h3.bz-item__name', {}, s.title), h('span.bz-item__price', {}, priceOf(s))),
            h('p.bz-item__body', {}, s.body)); })),
          h('p.bz-board__note', {}, D.area(0) + ' · ' + D.area(1) + ' · ' + D.area(2))))),
    css: `
      padding-block: var(--al-section-y);
      .bz-board { padding: clamp(1.5rem, 5vw, 3.5rem); border-radius: var(--al-radius); background: var(--al-fg); color: var(--al-bg); outline: .1875rem solid var(--al-fg); outline-offset: .5rem; }
      .bz-board__head { display: grid; justify-items: center; gap: .6rem; padding-bottom: 1.5rem; margin-bottom: 1.5rem; border-bottom: .1875rem double color-mix(in oklab, var(--al-bg) 55%, transparent); text-align: center; }
      .bz-board__kicker { font-size: .75rem; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; opacity: .75; }
      .bz-board__title { font: 700 clamp(2rem, 1.2rem + 3.5vw, 3.75rem)/1 var(--al-font-display); text-transform: uppercase; letter-spacing: .04em; }
      .bz-board__list { display: grid; gap: 1.1rem clamp(2rem, 6vw, 4.5rem); }
      .bz-item { display: grid; gap: .2rem; }
      .bz-item__line { display: flex; align-items: baseline; gap: .75rem; justify-content: space-between; }
      .bz-item__name { font: 700 clamp(1.05rem, .95rem + .5vw, 1.3rem)/1.2 var(--al-font-display); text-transform: uppercase; letter-spacing: .05em; }
      .bz-item__price { font: 700 1.2rem/1 var(--al-font-display); white-space: nowrap; font-variant-numeric: tabular-nums; }
      .bz-item__body { font-size: .9375rem; opacity: .75; max-width: 28rem; }
      .bz-board__note { margin-top: 1.75rem; padding-top: 1.25rem; border-top: .1875rem double color-mix(in oklab, var(--al-bg) 55%, transparent); text-align: center; font-size: .8125rem; letter-spacing: .14em; text-transform: uppercase; opacity: .8; }
      @media (min-width: 48em) { .bz-board__list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-item { animation: wipe .9s cubic-bezier(.3, .6, .2, 1) both; }
      ${stagger('.bz-item', 6, 0.14, 0.15)}
      .bz-board__title { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }`,
  }),

  'menu-flash': (F) => ({
    name: 'Flash sheet of tilted tiles',
    blurb: 'A sheet of tiles pinned at slight angles, each with a numbered photo, a name and a price tag, that straighten and lift on hover.',
    tags: ['catalogue', 'tiles', 'photos', 'tilt', 'motion'], h: 860,
    build: () => h('section', {},
      h('div.al-container', {},
        head(D.sells.nav, D.h2(0), D.p(0)),
        h('ul.bz-sheet', {}, Array.from({ length: N }, (_, i) => { const s = svc(i); return h('li.bz-tile', {},
          h('article.bz-tile__in', {},
            h('span.bz-tile__no', {}, 'No. ' + String(i + 1).padStart(2, '0')),
            photo({ theme: 'portrait', n: i * 2 + 2, cls: 'bz-tile__ph', sizes: '(min-width: 64rem) 28vw, (min-width: 40rem) 45vw, 90vw', w: 700 }),
            h('span.bz-tile__t', {}, s.title),
            h('a.bz-tile__p', { href: '#book' }, priceOf(s) || 'Ask'))); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-sheet { display: grid; gap: clamp(1rem, 2.4vw, 1.75rem); grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .bz-tile { rotate: -1.2deg; transition: rotate .35s cubic-bezier(.2, .7, .2, 1), translate .35s; }
      .bz-tile:nth-child(even) { rotate: 1.4deg; }
      .bz-tile:nth-child(3n) { rotate: -.4deg; }
      .bz-tile:hover { rotate: 0deg; translate: 0 -.4rem; }
      .bz-tile__in { position: relative; display: grid; gap: .5rem; padding: .6rem .6rem .85rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); box-shadow: var(--al-shadow-sm); height: 100%; }
      .bz-tile__ph { --al-ratio: 1; border-radius: calc(var(--al-radius-sm) - .125rem); }
      .bz-tile__no { position: absolute; inset-block-start: 1.1rem; inset-inline-start: 1.1rem; z-index: 2; padding: .15rem .5rem; border-radius: 999px; background: var(--al-bg); font-size: .6875rem; font-weight: 800; letter-spacing: .06em; }
      .bz-tile__t { font: 600 clamp(.95rem, .85rem + .5vw, 1.2rem)/1.2 var(--al-font-display); padding-inline: .25rem; }
      .bz-tile__p { justify-self: start; text-decoration: none; margin-inline: .25rem; padding: .2rem .7rem; border-radius: 999px; background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; font-size: .9375rem; font-variant-numeric: tabular-nums; }
      @media (min-width: 40em) { .bz-sheet { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-tile { animation: am-pop .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-tile', 6, 0.09, 0.05)}`,
  }),

  'index-list': (F) => ({
    name: 'Numbered index',
    blurb: 'Large numbered rows with a one line description and an arrow; the row under the pointer slides, tints and reveals its action.',
    tags: ['services', 'index', 'numbered', 'rows', 'motion'], h: 700,
    build: () => h('section', {},
      h('div.al-container.bz-index', {},
        h('div.bz-index__side', {}, h('p.al-kicker', {}, D.kicker), h('h2.al-h2', {}, D.h2(0)), h('p.al-lead', {}, D.p(0)), bookBtn(0)),
        h('ol.bz-index__list', {}, Array.from({ length: N }, (_, i) => { const s = svc(i); return h('li', {}, h('a.bz-line', { href: '#book' },
          h('span.bz-line__n', {}, String(i + 1).padStart(2, '0')),
          h('span.bz-line__t', {}, h('b', {}, s.title), h('span', {}, s.body)),
          h('span.bz-line__p', {}, priceOf(s)),
          h('span.bz-line__go', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 22 })))); })))),
    css: `
      padding-block: var(--al-section-y);
      .bz-index { display: grid; gap: clamp(2rem, 5vw, 4rem); }
      .bz-index__side { display: grid; gap: 1rem; justify-items: start; align-content: start; }
      .bz-index__list { border-top: var(--al-hair) solid var(--al-border-strong); }
      .bz-line { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr) auto; gap: .25rem 1rem; align-items: baseline; padding: 1.1rem .5rem; border-bottom: var(--al-hair) solid var(--al-border); transition: background-color .25s, padding-inline .25s cubic-bezier(.2, .7, .2, 1); }
      .bz-line:hover, .bz-line:focus-visible { background: var(--al-accent-soft); padding-inline: 1.1rem .5rem; }
      .bz-line__n { font-size: .8125rem; font-weight: 700; color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .bz-line__t { display: grid; gap: .15rem; }
      .bz-line__t b { font: 600 clamp(1.2rem, 1rem + 1vw, 1.8rem)/1.1 var(--al-font-display); }
      .bz-line__t span { color: var(--al-muted); font-size: .9375rem; }
      .bz-line__p { font-weight: 700; color: var(--al-accent-ink); font-variant-numeric: tabular-nums; }
      .bz-line__go { display: none; transition: translate .25s; }
      @media (min-width: 62em) {
        .bz-index { grid-template-columns: minmax(0, .8fr) minmax(0, 1.4fr); align-items: start; }
        .bz-index__side { position: sticky; inset-block-start: 6rem; }
        .bz-line { grid-template-columns: 3rem minmax(0, 1fr) auto 2rem; }
        .bz-line__go { display: block; opacity: 0; }
        .bz-line:hover .bz-line__go { opacity: 1; translate: .25rem -.25rem; }
      }
    `,
    motion: `
      .bz-index__list > li { animation: slide-in .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-index__list > li', 6, 0.08, 0.1)}
      @supports (animation-timeline: view()) { .bz-index__list > li { animation-timeline: view(); animation-range: entry 0% entry 60%; animation-delay: 0s; } }`,
  }),
};
