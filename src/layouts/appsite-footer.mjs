// App site footers: a last chance to download, and the few links people actually look for at the bottom of an app's website.
import { T } from '../engine/copy.mjs';
import { qr } from '../engine/parts.mjs';
import { h, icon, EASE } from './_app-kit.mjs';

const COLS = [
  ['The app', [['Features', '#features'], ['Screens', '#screens'], ['Reviews', '#reviews'], ['Download', '#download']]],
  ['Help', [['Questions', '#faq'], ['Contact us', `mailto:${T.email}`]]],
];
const col = ([title, items]) => h('nav.apx-ft__col', { 'aria-label': title }, h('h3.apx-ft__h', {}, title), h('ul', {}, items.map(([t, href]) => h('li', {}, h('a', { href }, t)))));
const mark = () => h('span.apx-ft__mark', { 'aria-hidden': 'true' }, icon('flame', { size: 22 }));

export default [
  {
    id: 'appsite-footer-store', name: 'App footer with store buttons and a code to scan',
    blurb: 'The app icon and name with a one line promise and both store buttons on the left, a small code to scan on wide screens, then two short columns of links to the sections and to help, and a base line with a way back to the top.',
    tags: ['footer', 'app', 'download', 'qr', 'links', 'columns', 'store'], h: 520,
    build: () => h('footer', {},
      h('div.al-container.apx-fs', {},
        h('div.apx-fs__top', {},
          h('div.apx-fs__about', {},
            h('a.apx-fs__brand', { href: '#top' }, mark(), h('span', {}, T.brand)),
            h('p.apx-fs__line', {}, 'Small habits, kept every day. Free on iPhone and Android.'),
            h('div.apx-fs__stores', {},
              h('a.al-btn.al-btn--primary', { href: '#ios' }, icon('smartphone', { size: 18 }), 'Download for iPhone'),
              h('a.al-btn.al-btn--secondary', { href: '#android' }, icon('download', { size: 18 }), 'Get it on Android'))),
          h('div.apx-fs__cols', {}, COLS.map(col), h('div.apx-fs__qr', { 'aria-hidden': 'true' }, qr(4), h('p', {}, 'Scan to download')))),
        h('div.apx-fs__base', {}, h('p', {}, `© 2026 ${T.brand}. All rights reserved.`), h('a.al-link', { href: '#top' }, 'Back to top', icon('arrow-up', { size: 16 }))))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4.5rem) 1.5rem; border-top: var(--al-hair) solid var(--al-border);
      .apx-fs { display: grid; gap: 2rem; }
      .apx-fs__top { display: grid; gap: 2.5rem; }
      .apx-fs__about { display: grid; align-content: start; justify-items: start; gap: 1.1rem; max-width: 26rem; }
      .apx-fs__about > * { margin: 0; }
      .apx-fs__brand { display: inline-flex; align-items: center; gap: .65rem; font: 800 1.1875rem/1 var(--al-font-display); letter-spacing: -.02em; }
      .apx-ft__mark { display: grid; place-items: center; flex: none; width: 2.5rem; aspect-ratio: 1; border-radius: .65rem; background: linear-gradient(145deg, var(--al-accent), var(--al-accent-2)); color: var(--al-accent-fg); }
      .apx-fs__line { color: var(--al-muted); line-height: 1.55; }
      .apx-fs__stores { display: flex; flex-wrap: wrap; gap: .6rem; }
      .apx-fs__cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1.5rem; align-items: start; }
      .apx-ft__col ul { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }
      .apx-ft__col a { display: inline-block; padding-block: .4rem; color: var(--al-muted); transition: color .2s ease, translate .25s ${EASE}; }
      .apx-ft__col a:hover { color: var(--al-fg); translate: .25rem 0; }
      .apx-ft__h { margin: 0 0 .5rem; font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
      .apx-fs__qr { display: none; }
      .apx-fs__base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.5rem; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .875rem; }
      .apx-fs__base p { margin: 0; }
      .apx-fs__base .al-link { display: inline-flex; align-items: center; gap: .4rem; }
      @media (min-width: 48em) { .apx-fs__cols { grid-template-columns: repeat(2, minmax(0, 1fr)) 7.5rem; } .apx-fs__qr { display: grid; justify-items: center; gap: .4rem; } .apx-fs__qr p { margin: 0; color: var(--al-muted); font-size: .75rem; text-align: center; } }
      @media (min-width: 62em) { .apx-fs__top { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 4rem; } }
    `,
    motion: `
      .apx-ft__mark { animation: apx-ft-bob 5s ease-in-out infinite; }
      .apx-fs__stores .al-btn { animation: rise .7s ${EASE} both; } .apx-fs__stores .al-btn:nth-child(2) { animation-delay: .1s; }
      @keyframes apx-ft-bob { 0%, 100% { rotate: 0deg; translate: 0 0; } 50% { rotate: -5deg; translate: 0 -.2rem; } }`,
  },

  {
    id: 'appsite-footer-dark', name: 'Dark footer with a big promise and store buttons',
    blurb: 'An inverted footer with one very large line, an app icon that rocks gently inside a turning ring, both store buttons, and a thin row with the name, the section links and the copyright.',
    tags: ['footer', 'dark', 'app', 'download', 'big-type', 'store', 'icon', 'motion'], h: 560,
    build: () => h('footer', {},
      h('div.al-container.apx-fd', {},
        h('div.apx-fd__top', {},
          h('div.apx-fd__copy', {},
            h('p.apx-fd__big', {}, 'Make the next good day ', h('span.apx-fd__em', {}, 'a habit.')),
            h('div.apx-fd__stores', {},
              h('a.al-btn.al-btn--lg.apx-fd__btn', { href: '#ios' }, icon('smartphone', { size: 20 }), 'Download for iPhone'),
              h('a.al-btn.al-btn--lg.apx-fd__btn.apx-fd__btn--ghost', { href: '#android' }, icon('download', { size: 20 }), 'Get it on Android'))),
          h('div.apx-fd__icon', { 'aria-hidden': 'true' }, h('span.apx-fd__ring', {}), h('span.apx-fd__tile', {}, icon('flame', { size: 56 })))),
        h('div.apx-fd__base', {},
          h('a.apx-fd__brand', { href: '#top' }, T.brand),
          h('ul.apx-fd__links', {}, [['Features', '#features'], ['Screens', '#screens'], ['Reviews', '#reviews'], ['Questions', '#faq']].map(([t, href]) => h('li', {}, h('a', { href }, t)))),
          h('p.apx-fd__legal', {}, `© 2026 ${T.brand}. All rights reserved.`)))),
    css: `
      padding-block: clamp(3rem, 8vw, 6rem) 1.75rem; background: var(--al-fg); color: var(--al-bg); overflow: clip;
      .apx-fd { display: grid; gap: clamp(2.5rem, 6vw, 4.5rem); }
      .apx-fd__top { display: grid; gap: 2.5rem; align-items: center; }
      .apx-fd__copy { display: grid; gap: 1.75rem; }
      .apx-fd__copy > * { margin: 0; }
      .apx-fd__big { font: 800 clamp(2.5rem, 1rem + 6.5vw, 6rem)/.98 var(--al-font-display); letter-spacing: -.045em; text-wrap: balance; }
      .apx-fd__em { color: var(--al-accent); }
      .apx-fd__stores { display: flex; flex-wrap: wrap; gap: .75rem; }
      .apx-fd__btn { border: var(--al-hair) solid transparent; background: var(--al-bg); color: var(--al-fg); transition: translate .25s ${EASE}, background .25s ease; }
      .apx-fd__btn:hover { translate: 0 -.15rem; }
      .apx-fd__btn--ghost { border-color: color-mix(in oklab, var(--al-bg) 50%, transparent); background: transparent; color: var(--al-bg); }
      .apx-fd__btn--ghost:hover { background: color-mix(in oklab, var(--al-bg) 12%, transparent); }
      .apx-fd__icon { position: relative; display: grid; place-items: center; width: 10rem; aspect-ratio: 1; justify-self: start; }
      .apx-fd__ring { position: absolute; inset: 0; border: var(--al-hair) dashed color-mix(in oklab, var(--al-bg) 45%, transparent); border-radius: 50%; }
      .apx-fd__tile { display: grid; place-items: center; width: 6.5rem; aspect-ratio: 1; border-radius: 1.6rem; background: linear-gradient(145deg, var(--al-accent), var(--al-accent-2)); color: var(--al-accent-fg); box-shadow: 0 1.25rem 2.5rem color-mix(in oklab, var(--al-accent) 35%, transparent); }
      .apx-fd__base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; padding-top: 1.5rem; border-top: var(--al-hair) solid color-mix(in oklab, var(--al-bg) 24%, transparent); }
      .apx-fd__brand { font: 800 1.125rem/1 var(--al-font-display); letter-spacing: -.02em; }
      .apx-fd__links { display: flex; flex-wrap: wrap; gap: .25rem 1.25rem; margin: 0; padding: 0; list-style: none; }
      .apx-fd__links a { display: inline-block; padding-block: .35rem; opacity: .75; transition: opacity .2s ease; }
      .apx-fd__links a:hover { opacity: 1; }
      .apx-fd__legal { margin: 0; font-size: .8125rem; opacity: .6; }
      @media (min-width: 62em) { .apx-fd__top { grid-template-columns: minmax(0, 1fr) auto; gap: 4rem; } .apx-fd__icon { width: 14rem; } .apx-fd__tile { width: 8.5rem; border-radius: 2.1rem; } }
    `,
    motion: `
      .apx-fd__big { animation: rise .9s ${EASE} both; }
      .apx-fd__stores { animation: rise .9s ${EASE} both .15s; }
      .apx-fd__ring { animation: spin-slow 40s linear infinite; }
      .apx-fd__tile { animation: apx-fd-rock 6s ease-in-out infinite; }
      @keyframes apx-fd-rock { 0%, 100% { rotate: -4deg; translate: 0 0; } 50% { rotate: 4deg; translate: 0 -.5rem; } }`,
  },
];
