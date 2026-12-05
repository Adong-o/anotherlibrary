// App site headers: an app icon, a handful of links and the one thing that matters, the download button. No search box, no account: this is a front door, not a dashboard.
import { T } from '../engine/copy.mjs';
import { h, icon, EASE } from './_app-kit.mjs';

const LINKS = [['Features', 'features'], ['Screens', 'screens'], ['Reviews', 'reviews'], ['Questions', 'faq']];
const links = () => LINKS.map(([t, a]) => h('li', {}, h('a', { href: `#${a}` }, t)));
const mark = () => h('span.apx-mark', { 'aria-hidden': 'true' }, icon('flame', { size: 20 }));
const MARK_CSS = `
  .apx-mark { display: grid; place-items: center; flex: none; width: 2.25rem; aspect-ratio: 1; border-radius: .6rem; background: linear-gradient(145deg, var(--al-accent), var(--al-accent-2)); color: var(--al-accent-fg); }
  .apx-brand { display: inline-flex; align-items: center; gap: .65rem; font: 800 1.1875rem/1 var(--al-font-display); letter-spacing: -.02em; }`;
const menu = (cls) => h(`details.${cls}__menu`, {},
  h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: `${cls}__open`, size: 22 }), icon('x', { class: `${cls}__close`, size: 22 })),
  h(`div.${cls}__sheet`, {}, h('ul', {}, links()), h('a.al-btn.al-btn--primary.al-btn--block', { href: '#download' }, icon('download', { size: 18 }), 'Download the app')));

export default [
  {
    id: 'appsite-nav-bar', name: 'App header with icon, rating and download button',
    blurb: 'The app icon and name on the left, four links in the middle, and on the right a rating chip and a Download button that glints now and then. On a phone it keeps the button and folds the links into a menu. Frosted and sticky.',
    tags: ['header', 'app', 'download', 'rating', 'sticky', 'frosted', 'mobile-menu', 'motion'], h: 140,
    build: () => h('header', {},
      h('div.al-container.apx-nb', {},
        h('a.apx-brand', { href: '#top' }, mark(), h('span', {}, T.brand)),
        h('nav.apx-nb__links', { 'aria-label': 'Primary' }, h('ul', {}, links())),
        h('div.apx-nb__end', {},
          h('p.apx-nb__rate', {}, icon('star', { size: 16 }), h('b', {}, '4.9'), h('span', {}, '38K ratings')),
          h('a.al-btn.al-btn--primary.al-btn--sm.apx-nb__get', { href: '#download' }, icon('download', { size: 16 }), 'Download')),
        menu('apx-nb'))),
    css: `
      position: sticky; inset-block-start: 0; z-index: 30; border-bottom: var(--al-hair) solid var(--al-border); background: color-mix(in oklab, var(--al-bg) 88%, transparent); backdrop-filter: blur(.75rem);
      ${MARK_CSS}
      .apx-nb { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: .5rem 1rem; min-height: 4.25rem; }
      .apx-nb__links { display: none; }
      .apx-nb__rate { display: none; align-items: center; gap: .35rem; margin: 0; color: var(--al-muted); font-size: .875rem; }
      .apx-nb__rate .al-icon { color: var(--al-accent); }
      .apx-nb__rate b { color: var(--al-fg); }
      .apx-nb__end { display: flex; align-items: center; gap: 1rem; }
      .apx-nb__get { position: relative; overflow: hidden; }
      .apx-nb__menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); list-style: none; cursor: pointer; transition: background .2s ease; }
      .apx-nb__menu > summary::-webkit-details-marker { display: none; }
      .apx-nb__menu > summary:hover { background: var(--al-surface-2); }
      .apx-nb__close { display: none; }
      .apx-nb__menu[open] .apx-nb__open { display: none; }
      .apx-nb__menu[open] .apx-nb__close { display: inline-block; }
      .apx-nb__sheet { position: absolute; inset-inline: 0; top: 100%; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); box-shadow: var(--al-shadow-lg); }
      .apx-nb__sheet ul { display: grid; margin: 0; padding: 0; list-style: none; }
      .apx-nb__sheet li a { display: block; padding: .8rem .25rem; border-bottom: var(--al-hair) solid var(--al-border); font-size: 1.0625rem; font-weight: 600; }
      .apx-nb__links ul { display: flex; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .apx-nb__links a { position: relative; display: block; padding: .6rem .85rem; font-size: .9375rem; font-weight: 600; }
      .apx-nb__links a::after { content: ''; position: absolute; inset-inline: .85rem; inset-block-end: .3rem; height: .125rem; background: var(--al-accent); scale: 0 1; transform-origin: left; transition: scale .35s ${EASE}; }
      .apx-nb__links a:hover::after, .apx-nb__links a:focus-visible::after { scale: 1 1; }
      @media (min-width: 48em) { .apx-nb { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); } .apx-nb__links { display: block; } .apx-nb__end { justify-self: end; } .apx-nb__menu { display: none; } }
      @media (min-width: 62em) { .apx-nb__rate { display: flex; } }
    `,
    motion: `
      .apx-nb { animation: drop .7s ${EASE} both; }
      .apx-mark { animation: apx-nb-bob 4.5s ease-in-out infinite; }
      .apx-nb__get::after { content: ''; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 35%, color-mix(in oklab, var(--al-accent-fg) 45%, transparent) 50%, transparent 65%); translate: -120% 0; animation: apx-nb-sheen 5s ease-in-out infinite 1.5s; }
      @keyframes apx-nb-bob { 0%, 100% { rotate: 0deg; } 50% { rotate: -6deg; } }
      @keyframes apx-nb-sheen { 0%, 60% { translate: -120% 0; } 100% { translate: 120% 0; } }`,
  },

  {
    id: 'appsite-nav-platform', name: 'Header with an iPhone or Android switch',
    blurb: 'The app icon with its name and a one line tagline, four links, and a small sliding switch for iPhone or Android that changes what the button beside it says. It works with no script. On a phone the switch moves into the menu as two buttons.',
    tags: ['header', 'app', 'download', 'switch', 'platform', 'segmented', 'interactive', 'sticky', 'mobile-menu'], h: 140,
    build: (c) => {
      const g = c.id('os');
      return h('header', {},
        h('div.al-container.apx-pf', {},
          h('a.apx-brand', { href: '#top' }, mark(), h('span.apx-pf__name', {}, h('b', {}, T.brand), h('small', {}, 'Habit tracker'))),
          h('nav.apx-pf__links', { 'aria-label': 'Primary' }, h('ul', {}, links())),
          h('div.apx-pf__end', {},
            h('div.apx-pf__seg', { role: 'radiogroup', 'aria-label': 'Your phone' },
              h('label.apx-pf__opt', {}, h('input', { type: 'radio', name: g, checked: true, 'aria-label': 'iPhone' }), h('span', {}, 'iPhone')),
              h('label.apx-pf__opt', {}, h('input', { type: 'radio', name: g, 'aria-label': 'Android' }), h('span', {}, 'Android'))),
            h('a.al-btn.al-btn--primary.al-btn--sm.apx-pf__get--ios', { href: '#ios' }, icon('smartphone', { size: 16 }), 'Download for iPhone'),
            h('a.al-btn.al-btn--primary.al-btn--sm.apx-pf__get--and', { href: '#android' }, icon('download', { size: 16 }), 'Get it for Android')),
          menu('apx-pf')));
    },
    css: `
      position: sticky; inset-block-start: 0; z-index: 30; border-bottom: var(--al-hair) solid var(--al-border); background: color-mix(in oklab, var(--al-bg) 90%, transparent); backdrop-filter: blur(.75rem);
      ${MARK_CSS}
      &:has(.apx-pf__opt:nth-child(2) input:checked) .apx-pf__get--ios { display: none; }
      &:has(.apx-pf__opt:nth-child(2) input:checked) .apx-pf__get--and { display: inline-flex; }
      &:has(.apx-pf__opt:nth-child(2) input:checked) .apx-pf__seg::before { translate: 100% 0; }
      .apx-pf { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: .5rem 1rem; min-height: 4.5rem; }
      .apx-pf__name { display: grid; line-height: 1.15; }
      .apx-pf__name small { color: var(--al-muted); font: 500 .75rem/1.2 var(--al-font-body); letter-spacing: 0; }
      .apx-pf__links { display: none; }
      .apx-pf__links ul { display: flex; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .apx-pf__links a { display: block; padding: .6rem .85rem; border-radius: var(--al-radius-sm); font-size: .9375rem; font-weight: 600; transition: background .2s ease; }
      .apx-pf__links a:hover { background: var(--al-surface-2); }
      .apx-pf__end { display: flex; align-items: center; gap: .75rem; }
      .apx-pf__seg { position: relative; display: none; grid-template-columns: 1fr 1fr; padding: .2rem; border-radius: var(--al-radius-chip); background: var(--al-surface-2); }
      .apx-pf__seg::before { content: ''; position: absolute; inset: .2rem auto .2rem .2rem; width: calc(50% - .2rem); border-radius: inherit; background: var(--al-bg); box-shadow: var(--al-shadow-sm); transition: translate .3s ${EASE}; }
      .apx-pf__opt { position: relative; display: grid; place-items: center; min-height: 2rem; padding-inline: .9rem; border-radius: inherit; font-size: .8125rem; font-weight: 700; cursor: pointer; }
      .apx-pf__opt input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .apx-pf__opt span { position: relative; }
      .apx-pf__opt:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .1rem; }
      .apx-pf__get--and { display: none; }
      .apx-pf__menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); list-style: none; cursor: pointer; transition: background .2s ease; }
      .apx-pf__menu > summary::-webkit-details-marker { display: none; }
      .apx-pf__menu > summary:hover { background: var(--al-surface-2); }
      .apx-pf__close { display: none; }
      .apx-pf__menu[open] .apx-pf__open { display: none; }
      .apx-pf__menu[open] .apx-pf__close { display: inline-block; }
      .apx-pf__sheet { position: absolute; inset-inline: 0; top: 100%; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); box-shadow: var(--al-shadow-lg); }
      .apx-pf__sheet ul { display: grid; margin: 0; padding: 0; list-style: none; }
      .apx-pf__sheet li a { display: block; padding: .8rem .25rem; border-bottom: var(--al-hair) solid var(--al-border); font-size: 1.0625rem; font-weight: 600; }
      @media (min-width: 36em) { .apx-pf__get--ios { display: inline-flex; } }
      @media (min-width: 48em) { .apx-pf { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); } .apx-pf__links { display: block; } .apx-pf__end { justify-self: end; } .apx-pf__menu { display: none; } }
      @media (min-width: 62em) { .apx-pf__seg { display: grid; } }
    `,
    motion: `
      .apx-pf { animation: drop .7s ${EASE} both; }
      .apx-mark { animation: apx-pf-bob 4.5s ease-in-out infinite; }
      .apx-pf__get--ios { animation: pop .5s ${EASE} both; }
      &:has(.apx-pf__opt:nth-child(2) input:checked) .apx-pf__get--and { animation: pop .4s ${EASE} both; }
      @keyframes apx-pf-bob { 0%, 100% { rotate: 0deg; } 50% { rotate: -6deg; } }`,
  },
];
