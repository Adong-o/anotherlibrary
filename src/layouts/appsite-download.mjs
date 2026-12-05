// App download sections: the last step. One is a big accent panel with a code to scan and a phone rising out of the bottom; the other is a slim band.
import { T } from '../engine/copy.mjs';
import { storeButtons } from '../engine/parts.mjs';
import { h, icon, stars, qr, screenCss, EASE, screen, ph } from './_app-kit.mjs';

export default [
  {
    id: 'appsite-download-panel', name: 'Bold download panel with a scan code and a peeking phone', anchor: 'download',
    blurb: 'A large panel in the accent colour with a big headline, two store buttons and a small print line, a white card with a code to scan (on wide screens) and a phone rising from the bottom edge. Soft circles drift behind it.',
    tags: ['download', 'cta', 'app', 'store', 'qr', 'panel', 'phone', 'accent', 'motion'], h: 660,
    build: () => h('section', {},
      h('div.al-container', {},
        h('div.apx-dp', {},
          h('div.apx-dp__copy', {},
            h('p.apx-dp__k', {}, 'Free on iPhone and Android'),
            h('h2.apx-dp__h', {}, 'Take the next good day with you'),
            h('p.apx-dp__lead', {}, `${T.brand} is free to download and free to start. Setting up your first habit takes about a minute.`),
            h('div.apx-dp__stores', {},
              h('a.al-btn.al-btn--lg.apx-dp__btn', { href: '#ios' }, icon('smartphone', { size: 20 }), 'Download for iPhone'),
              h('a.al-btn.al-btn--lg.apx-dp__btn.apx-dp__btn--ghost', { href: '#android' }, icon('download', { size: 20 }), 'Get it on Android')),
            h('p.apx-dp__fine', {}, icon('shield-check', { size: 16 }), 'Needs iOS 16 or Android 10. No account required.')),
          h('div.apx-dp__side', {},
            h('div.apx-dp__qr', {}, h('div.apx-dp__code', {}, qr(5)), h('p', {}, 'Scan with your phone camera')),
            h('div.apx-dp__phone', {}, ph(screen(0)))),
          h('span.apx-dp__orb.apx-dp__orb--a', { 'aria-hidden': 'true' }),
          h('span.apx-dp__orb.apx-dp__orb--b', { 'aria-hidden': 'true' })))),
    css: `
      padding-block: var(--al-section-y);
      ${screenCss([0])}
      .apx-dp { position: relative; isolation: isolate; display: grid; gap: 2rem; padding: clamp(1.75rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4rem) 0; border-radius: calc(var(--al-radius) * 1.75); background: var(--al-accent); color: var(--al-accent-fg); overflow: clip; }
      .apx-dp__copy { display: grid; align-content: center; justify-items: start; gap: 1.1rem; }
      .apx-dp__copy > * { margin: 0; }
      .apx-dp__k { font-size: .8125rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; opacity: .85; }
      .apx-dp__h { font: 800 clamp(2.25rem, 1.2rem + 4vw, 4.25rem)/1 var(--al-font-display); letter-spacing: -.04em; text-wrap: balance; }
      .apx-dp__lead { max-width: 34rem; font-size: 1.125rem; line-height: 1.55; opacity: .9; }
      .apx-dp__stores { display: flex; flex-wrap: wrap; gap: .75rem; }
      .apx-dp__btn { border: var(--al-hair) solid transparent; background: var(--al-accent-fg); color: var(--al-accent); transition: translate .25s ${EASE}, box-shadow .25s ease, background .25s ease; }
      .apx-dp__btn:hover { translate: 0 -.15rem; box-shadow: var(--al-shadow-lg); }
      .apx-dp__btn--ghost { border-color: color-mix(in oklab, var(--al-accent-fg) 60%, transparent); background: transparent; color: var(--al-accent-fg); }
      .apx-dp__btn--ghost:hover { background: color-mix(in oklab, var(--al-accent-fg) 14%, transparent); box-shadow: none; }
      .apx-dp__fine { display: flex; align-items: center; gap: .5rem; font-size: .875rem; opacity: .85; }
      .apx-dp__side { --z: .6; position: relative; display: grid; justify-items: center; align-items: end; }
      .apx-dp__qr { display: none; }
      .apx-dp__phone { display: grid; justify-items: center; align-items: start; width: 100%; height: calc(var(--z) * 20rem); overflow: clip; }
      .apx-dp__orb { position: absolute; z-index: -1; border-radius: 50%; background: color-mix(in oklab, var(--al-accent-fg) 12%, transparent); }
      .apx-dp__orb--a { top: -9rem; right: -6rem; width: 24rem; aspect-ratio: 1; }
      .apx-dp__orb--b { bottom: -6rem; left: -5rem; width: 15rem; aspect-ratio: 1; }
      @media (min-width: 36em) { .apx-dp__side { --z: .72; } }
      @media (min-width: 62em) {
        .apx-dp { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 3rem; align-items: stretch; }
        .apx-dp__copy { padding-bottom: clamp(2.5rem, 5vw, 4.5rem); }
        .apx-dp__side { --z: .8; }
        .apx-dp__phone { height: calc(var(--z) * 26rem); }
        .apx-dp__qr { position: absolute; z-index: 2; left: -1.5rem; top: 40%; display: grid; justify-items: center; gap: .6rem; width: 9.5rem; padding: .8rem; border-radius: var(--al-radius); background: var(--al-bg); color: var(--al-fg); box-shadow: var(--al-shadow-lg); rotate: -4deg; }
        .apx-dp__qr p { margin: 0; color: var(--al-muted); font-size: .75rem; line-height: 1.3; text-align: center; }
        .apx-dp__code { position: relative; width: 100%; overflow: hidden; border-radius: var(--al-radius-sm); }
      }
    `,
    motion: `
      .apx-dp__copy > * { animation: rise .8s ${EASE} both; }
      .apx-dp__copy > :nth-child(2) { animation-delay: .08s; } .apx-dp__copy > :nth-child(3) { animation-delay: .16s; } .apx-dp__copy > :nth-child(4) { animation-delay: .24s; } .apx-dp__copy > :nth-child(5) { animation-delay: .32s; }
      .apx-dp__phone .apx-ph { animation: apx-dp-up 1.2s ${EASE} both .2s; }
      .apx-dp__qr { animation: pop .7s ${EASE} both .7s; }
      .apx-dp__code::after { content: ''; position: absolute; inset-inline: 0; top: 0; height: .2rem; background: var(--al-accent); box-shadow: 0 0 .8rem .2rem var(--al-accent); animation: apx-dp-scan 3.2s ease-in-out infinite; }
      .apx-dp__orb--a { animation: apx-dp-drift 14s ease-in-out infinite; }
      .apx-dp__orb--b { animation: apx-dp-drift 18s ease-in-out infinite reverse; }
      @keyframes apx-dp-up { from { translate: 0 7rem; opacity: 0; } }
      @keyframes apx-dp-scan { 0%, 100% { top: 0; } 50% { top: calc(100% - .2rem); } }
      @keyframes apx-dp-drift { 0%, 100% { translate: 0 0; } 50% { translate: -1.5rem 1.25rem; } }`,
  },

  {
    id: 'appsite-download-band', name: 'Slim download band with app icon, rating and store buttons', anchor: 'download',
    blurb: 'One compact row in a soft panel: the app icon with a light that sweeps across it, the name and a rating, the two store buttons and a small code to scan on wide screens. It wraps neatly on a phone.',
    tags: ['download', 'cta', 'band', 'app-icon', 'rating', 'store', 'compact', 'app', 'motion'], h: 360,
    build: () => h('section', {},
      h('div.al-container', {},
        h('div.apx-db', {},
          h('div.apx-db__id', {},
            h('span.apx-db__icon', { 'aria-hidden': 'true' }, icon('flame', { size: 34 })),
            h('div.apx-db__txt', {}, h('h2.apx-db__h', {}, `Get ${T.brand}. It is free.`), h('p.apx-db__p', {}, stars(5), h('span', {}, '4.9 from 38,214 ratings')))),
          h('div.apx-db__stores', {}, storeButtons()),
          h('div.apx-db__qr', { 'aria-hidden': 'true' }, qr(2))))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4.5rem);
      .apx-db { display: grid; gap: 1.5rem; align-items: center; padding: clamp(1.25rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border); border-radius: calc(var(--al-radius) * 1.5); background: var(--al-surface); }
      .apx-db__id { display: flex; align-items: center; gap: 1.1rem; min-width: 0; }
      .apx-db__icon { position: relative; display: grid; place-items: center; flex: none; width: 4.5rem; aspect-ratio: 1; border-radius: 1.1rem; background: linear-gradient(145deg, var(--al-accent), var(--al-accent-2)); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); overflow: hidden; }
      .apx-db__txt { display: grid; gap: .25rem; min-width: 0; }
      .apx-db__h { margin: 0; font: 800 clamp(1.25rem, 1rem + 1vw, 1.75rem)/1.15 var(--al-font-display); letter-spacing: -.02em; text-wrap: balance; }
      .apx-db__p { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem .6rem; margin: 0; color: var(--al-muted); font-size: .9375rem; }
      .apx-db__stores { display: flex; flex-wrap: wrap; gap: .6rem; }
      .apx-db__qr { display: none; width: 5.5rem; }
      @media (min-width: 48em) { .apx-db { grid-template-columns: minmax(0, 1fr) auto; } }
      @media (min-width: 62em) { .apx-db { grid-template-columns: minmax(0, 1fr) auto auto; gap: 2rem; } .apx-db__qr { display: block; } }
    `,
    motion: `
      .apx-db { animation: rise .8s ${EASE} both; }
      .apx-db__icon { animation: apx-db-bob 4.5s ease-in-out infinite; }
      .apx-db__icon::after { content: ''; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 35%, color-mix(in oklab, var(--al-accent-fg) 55%, transparent) 50%, transparent 65%); translate: -120% 0; animation: apx-db-sheen 3.6s ease-in-out infinite; }
      @keyframes apx-db-bob { 0%, 100% { translate: 0 0; rotate: 0deg; } 50% { translate: 0 -.3rem; rotate: -3deg; } }
      @keyframes apx-db-sheen { 0%, 55% { translate: -120% 0; } 100% { translate: 120% 0; } }`,
  },
];
