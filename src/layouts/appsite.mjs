// App site heroes: the first screen of a mobile app's website. Each one shows the app in a different way: a fan of phones that cycle through screens,
// a code to scan beside two phones and a notification, or a giant line of type with a phone rising out of the bottom edge.
import { T } from '../engine/copy.mjs';
import { avatars, storeButtons } from '../engine/parts.mjs';
import { h, icon, stars, qr, EASE, SCREEN_CSS, CYCLE_CSS, APX_CYCLE, screen, cycle, ph } from './_app-kit.mjs';

const bob = (n = 'bob') => `@keyframes apx-${n} { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.7rem; } }`;

export default [
  {
    id: 'appsite-hero-orbit', name: 'App hero with a fan of three phones', pageLevel: true,
    blurb: 'A headline, a short pitch, two store buttons and a rating line beside three phones fanned out, the middle one in front and cycling through the app screens. Small cards for a streak, a finished goal and a weekly gain float around them.',
    tags: ['hero', 'app', 'phones', 'mockup', 'store', 'rating', 'floating', 'motion'], h: 800,
    build: () => {
      const chip = (m, ic, b, s) => h(`div.apx-or__chip.apx-or__chip--${m}`, {}, h('span.apx-or__ci', {}, icon(ic, { size: 20 })), h('span.apx-or__ct', {}, h('b', {}, b), h('small', {}, s)));
      return h('section', {},
        h('div.al-container.apx-or', {},
          h('div.apx-or__copy', {},
            h('p.al-kicker', {}, 'Free on iPhone and Android'),
            h('h1.al-h1', {}, 'Make good days a habit'),
            h('p.al-lead', {}, `${T.brand} turns the things you want to do every day into one calm plan. Check them off, keep your streak and watch the weeks add up.`),
            h('div.apx-or__cta', {}, storeButtons({ lg: true })),
            h('div.apx-or__proof', {}, avatars(4), stars(5), h('span', {}, h('b', {}, '4.9'), ' from 38,000 ratings'))),
          h('div.apx-or__stage', {},
            h('div.apx-or__slot.apx-or__slot--l', {}, ph(screen(1))),
            h('div.apx-or__slot.apx-or__slot--r', {}, ph(screen(2))),
            h('div.apx-or__slot.apx-or__slot--c', {}, ph(cycle())),
            chip('a', 'flame', '12 day streak', 'Personal best'),
            chip('b', 'circle-check', 'Goal reached', '8 of 8 done today'),
            chip('c', 'trending-up', '+12% this week', 'Up from last week'))));
    },
    css: `
      padding-block: clamp(2.5rem, 7vw, 6rem) clamp(3.5rem, 9vw, 8rem); overflow: clip;
      ${SCREEN_CSS}
      ${CYCLE_CSS}
      .apx-or { display: grid; gap: clamp(2.5rem, 6vw, 3.5rem); align-items: center; }
      .apx-or__copy { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; }
      .apx-or__copy > * { margin: 0; }
      .apx-or__cta { display: flex; flex-wrap: wrap; gap: .75rem; }
      .apx-or__proof { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .9rem; color: var(--al-muted); font-size: .9375rem; }
      .apx-or__proof b { color: var(--al-fg); }
      .apx-or__stage { --z: .5; --sp: 6.5; position: relative; display: grid; place-items: center; isolation: isolate; }
      .apx-or__stage::before { content: ''; position: absolute; z-index: -1; inset: 6% 0; border-radius: 50%; background: radial-gradient(closest-side, var(--al-accent-soft), transparent); }
      .apx-or__slot { grid-area: 1 / 1; }
      .apx-or__slot--l { translate: calc(var(--z) * var(--sp) * -1rem) calc(var(--z) * 3rem); rotate: -8deg; }
      .apx-or__slot--r { translate: calc(var(--z) * var(--sp) * 1rem) calc(var(--z) * 3rem); rotate: 8deg; }
      .apx-or__slot--c { z-index: 1; }
      .apx-or__chip { position: absolute; z-index: 2; zoom: .85; display: flex; align-items: center; gap: .6rem; padding: .5rem .95rem .5rem .5rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-lg); }
      .apx-or__chip--a { top: 8%; left: 0; }
      .apx-or__chip--b { top: 46%; right: 0; }
      .apx-or__chip--c { bottom: 6%; left: 3%; }
      .apx-or__ci { display: grid; place-items: center; flex: none; width: 2.25rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
      .apx-or__ct { display: grid; line-height: 1.25; }
      .apx-or__ct b { font-size: .9375rem; }
      .apx-or__ct small { color: var(--al-muted); font-size: .75rem; }
      @media (min-width: 36em) { .apx-or__stage { --z: .72; --sp: 9.5; } .apx-or__chip { zoom: 1; } }
      @media (min-width: 62em) { .apx-or { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .apx-or__stage { --z: .8; } .apx-or__chip--a { left: -12%; } .apx-or__chip--b { right: -3%; } }
      @media (min-width: 80em) { .apx-or__stage { --z: .9; } }
    `,
    motion: `
      .apx-or__copy > * { animation: rise .8s ${EASE} both; }
      .apx-or__copy > :nth-child(2) { animation-delay: .08s; } .apx-or__copy > :nth-child(3) { animation-delay: .16s; } .apx-or__copy > :nth-child(4) { animation-delay: .24s; } .apx-or__copy > :nth-child(5) { animation-delay: .32s; }
      .apx-or__slot { animation: rise 1s ${EASE} both; }
      .apx-or__slot--c { animation-delay: .15s; } .apx-or__slot--l { animation-delay: .35s; } .apx-or__slot--r { animation-delay: .45s; }
      .apx-or__slot .al-device { animation: apx-or-bob 7s ease-in-out infinite; }
      .apx-or__slot--l .al-device { animation-delay: -2.3s; } .apx-or__slot--r .al-device { animation-delay: -4.6s; }
      .apx-or__chip { animation: pop .6s ${EASE} both, apx-or-bob 6s ease-in-out infinite; }
      .apx-or__chip--a { animation-delay: .9s, 1.2s; } .apx-or__chip--b { animation-delay: 1.05s, 2.6s; } .apx-or__chip--c { animation-delay: 1.2s, 3.4s; }
      .apx-or__stage::before { animation: apx-or-breathe 8s ease-in-out infinite; }
      ${bob('or-bob')}
      @keyframes apx-or-breathe { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: 1.07; opacity: .75; } }
      ${APX_CYCLE()}`,
  },

  {
    id: 'appsite-hero-scan', name: 'App hero with a scan card and a notification', pageLevel: true,
    blurb: 'A short headline and a card with a code to scan (a light sweeps over it) and the two store buttons, beside two overlapping phones. A dark notification slides down over them, and a dashed ring turns slowly in the background.',
    tags: ['hero', 'app', 'qr', 'scan', 'phones', 'notification', 'store', 'motion'], h: 800,
    build: () => h('section', {},
      h('div.al-container.apx-sc', {},
        h('div.apx-sc__copy', {},
          h('p.al-kicker', {}, 'Get the app'),
          h('h1.al-h1', {}, 'Plan the day. Keep the streak.'),
          h('p.al-lead', {}, 'One calm screen for everything you want to do today, and reminders that nudge instead of nag.'),
          h('div.apx-sc__card', {},
            h('div.apx-sc__qr', {}, qr(7)),
            h('div.apx-sc__txt', {},
              h('p', {}, h('b', {}, 'Scan to download'), 'Point your camera at the code, or pick your store.'),
              h('div.apx-sc__stores', {}, h('a.al-btn.al-btn--primary.al-btn--sm', { href: '#ios' }, icon('smartphone', { size: 16 }), 'iPhone'), h('a.al-btn.al-btn--secondary.al-btn--sm', { href: '#android' }, icon('download', { size: 16 }), 'Android')))),
          h('ul.apx-sc__ticks', {}, ['Free to start', 'No account needed', 'Works offline'].map((t) => h('li', {}, icon('circle-check', { size: 18 }), t)))),
        h('div.apx-sc__stage', {},
          h('span.apx-sc__ring', { 'aria-hidden': 'true' }),
          h('div.apx-sc__slot.apx-sc__slot--b', {}, ph(screen(1))),
          h('div.apx-sc__slot.apx-sc__slot--f', {}, ph(cycle([0, 2, 3, 1]))),
          h('p.apx-sc__toast', {}, h('span.apx-sc__ti', {}, icon('check', { size: 18 })), h('span.apx-sc__tt', {}, h('b', {}, 'Nice work'), h('small', {}, '5 of 8 done today')))))),
    css: `
      padding-block: clamp(2.5rem, 7vw, 6rem); overflow: clip;
      ${SCREEN_CSS}
      ${CYCLE_CSS}
      .apx-sc { display: grid; gap: clamp(2.5rem, 6vw, 3.5rem); align-items: center; }
      .apx-sc__copy { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; }
      .apx-sc__copy > * { margin: 0; }
      .apx-sc__card { display: grid; grid-template-columns: 7rem minmax(0, 1fr); gap: 1rem 1.25rem; align-items: center; width: 100%; max-width: 32rem; padding: .9rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-sm); }
      .apx-sc__qr { position: relative; overflow: hidden; border-radius: var(--al-radius-sm); }
      .apx-sc__txt { display: grid; gap: .7rem; min-width: 0; }
      .apx-sc__txt > p { margin: 0; color: var(--al-muted); font-size: .9375rem; line-height: 1.45; }
      .apx-sc__txt b { display: block; color: var(--al-fg); font: 700 1.0625rem/1.3 var(--al-font-display); }
      .apx-sc__stores { display: flex; flex-wrap: wrap; gap: .5rem; }
      .apx-sc__ticks { display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; }
      .apx-sc__ticks li { display: inline-flex; align-items: center; gap: .4rem; }
      .apx-sc__ticks .al-icon { color: var(--al-success); }
      .apx-sc__stage { --z: .5; position: relative; display: grid; place-items: center; padding-top: 3.75rem; isolation: isolate; }
      .apx-sc__ring { position: absolute; z-index: -1; inset: 50% auto auto 50%; width: min(100%, 32rem); aspect-ratio: 1; translate: -50% -46%; border: var(--al-hair) dashed var(--al-border-strong); border-radius: 50%; }
      .apx-sc__slot { grid-area: 1 / 1; }
      .apx-sc__slot--b { translate: calc(var(--z) * 6.5rem) calc(var(--z) * -2rem); }
      .apx-sc__slot--f { z-index: 1; translate: calc(var(--z) * -5.5rem) calc(var(--z) * 2.5rem); }
      .apx-sc__toast { position: absolute; z-index: 3; top: 0; inset-inline: 0; width: max-content; max-width: 100%; margin: 0 auto; display: flex; align-items: center; gap: .65rem; padding: .6rem 1rem .6rem .6rem; border-radius: var(--al-radius); background: var(--al-fg); color: var(--al-bg); box-shadow: var(--al-shadow-lg); }
      .apx-sc__ti { display: grid; place-items: center; flex: none; width: 2rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); }
      .apx-sc__tt { display: grid; line-height: 1.25; }
      .apx-sc__tt b { font-size: .9375rem; }
      .apx-sc__tt small { font-size: .8125rem; opacity: .75; }
      @media (min-width: 36em) { .apx-sc__stage { --z: .7; } .apx-sc__card { grid-template-columns: 8rem minmax(0, 1fr); } }
      @media (min-width: 62em) { .apx-sc { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); } .apx-sc__stage { --z: .78; } }
      @media (min-width: 80em) { .apx-sc__stage { --z: .88; } }
    `,
    motion: `
      .apx-sc__copy > * { animation: rise .8s ${EASE} both; }
      .apx-sc__copy > :nth-child(2) { animation-delay: .08s; } .apx-sc__copy > :nth-child(3) { animation-delay: .16s; } .apx-sc__copy > :nth-child(4) { animation-delay: .24s; } .apx-sc__copy > :nth-child(5) { animation-delay: .32s; }
      .apx-sc__slot--b { animation: rise 1s ${EASE} both .25s; } .apx-sc__slot--f { animation: rise 1s ${EASE} both .1s; }
      .apx-sc__slot .al-device { animation: apx-sc-bob 7s ease-in-out infinite; } .apx-sc__slot--b .al-device { animation-delay: -3s; }
      .apx-sc__ring { animation: spin-slow 60s linear infinite; }
      .apx-sc__qr::after { content: ''; position: absolute; inset-inline: 0; top: 0; height: .2rem; background: var(--al-accent); box-shadow: 0 0 .8rem .2rem var(--al-accent); animation: apx-sc-scan 3.2s ease-in-out infinite; }
      .apx-sc__toast { animation: apx-sc-toast 8s ease-in-out infinite both; }
      ${bob('sc-bob')}
      @keyframes apx-sc-scan { 0%, 100% { top: 0; } 50% { top: calc(100% - .2rem); } }
      @keyframes apx-sc-toast { 0%, 4% { opacity: 0; translate: 0 -1.25rem; } 10%, 62% { opacity: 1; translate: 0 0; } 70%, 100% { opacity: 0; translate: 0 -.75rem; } }
      ${APX_CYCLE(14)}`,
  },

  {
    id: 'appsite-hero-type', name: 'App hero with giant type and a rising phone', pageLevel: true,
    blurb: 'Very large centred type with a highlighter sweep, a pitch and two store buttons, then one big phone rising out of the bottom edge. Four proof pills (rating, downloads, editor pick, offline) float around it.',
    tags: ['hero', 'app', 'big-type', 'phone', 'centered', 'pills', 'highlight', 'motion'], h: 820,
    build: () => {
      const PILLS = [['star', '4.9 rating', 8, 16], ['download', '2M+ downloads', 13, 52], ['award', 'Editor’s choice', 70, 10], ['wifi-off', 'Works offline', 66, 46]];
      return h('section', {},
        h('div.al-container.apx-ty', {},
          h('p.apx-ty__new', {}, h('b', {}, 'New'), 'Widgets for your home screen'),
          h('h1.al-h1.apx-ty__h', {}, h('span.apx-ty__l', {}, 'Do the thing.'), h('span.apx-ty__l', {}, h('span.apx-ty__em', {}, 'Every day.'))),
          h('p.apx-ty__lead', {}, `${T.brand} keeps your habits in one place, reminds you at the right time and shows you how far you have come.`),
          h('div.apx-ty__cta', {}, storeButtons({ lg: true })),
          h('div.apx-ty__stage', {},
            h('ul.apx-ty__pills', {}, PILLS.map(([ic, t, x, y], k) => h('li.apx-ty__pill', { style: `--x: ${x}%; --y: ${y}%; --k: ${k}` }, icon(ic, { size: 18 }), t))),
            h('div.apx-ty__crop', {}, ph(cycle([0, 3, 2, 1]))))));
    },
    css: `
      padding-block: clamp(2.5rem, 6vw, 5rem) 0; overflow: clip; text-align: center;
      ${SCREEN_CSS}
      ${CYCLE_CSS}
      .apx-ty { display: grid; justify-items: center; gap: 1.25rem; }
      .apx-ty > * { margin: 0; }
      .apx-ty__new { display: inline-flex; align-items: center; gap: .6rem; padding: .3rem .95rem .3rem .3rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-size: .875rem; font-weight: 600; }
      .apx-ty__new b { padding: .15rem .6rem; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font-size: .6875rem; letter-spacing: .08em; text-transform: uppercase; }
      .apx-ty__h { font: 800 min(9.5rem, 13.2vw)/.92 var(--al-font-display); letter-spacing: -.045em; }
      .apx-ty__l { display: block; }
      .apx-ty__em { background: linear-gradient(var(--al-accent-soft), var(--al-accent-soft)) 0 74% / 100% .3em no-repeat; }
      .apx-ty__lead { max-width: 38rem; color: var(--al-muted); font-size: clamp(1.0625rem, 1rem + .4vw, 1.25rem); line-height: 1.55; text-wrap: balance; }
      .apx-ty__cta { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
      .apx-ty__stage { --z: .62; display: grid; justify-items: center; gap: 1.5rem; width: 100%; margin-top: .75rem; }
      .apx-ty__pills { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; padding: 0; list-style: none; }
      .apx-ty__pill { display: inline-flex; align-items: center; gap: .5rem; min-height: 2.5rem; padding: .35rem .95rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); box-shadow: var(--al-shadow-sm); font-size: .875rem; font-weight: 600; white-space: nowrap; }
      .apx-ty__pill .al-icon { color: var(--al-accent-ink); }
      .apx-ty__crop { display: grid; justify-items: center; align-items: start; width: 100%; height: calc(var(--z) * 29rem); overflow: clip; mask-image: linear-gradient(var(--al-fg) 76%, transparent); }
      @media (min-width: 36em) { .apx-ty__stage { --z: .72; } }
      @media (min-width: 62em) {
        .apx-ty__stage { --z: .85; position: relative; }
        .apx-ty__pills { position: absolute; z-index: 2; inset: 0; display: block; pointer-events: none; }
        .apx-ty__pill { position: absolute; left: var(--x); top: var(--y); }
      }
    `,
    motion: `
      .apx-ty__new { animation: drop .7s ${EASE} both; }
      .apx-ty__l { animation: rise .9s ${EASE} both .05s; } .apx-ty__l + .apx-ty__l { animation-delay: .17s; }
      .apx-ty__em { animation: apx-ty-mark 1.1s ${EASE} both .9s; }
      .apx-ty__lead, .apx-ty__cta { animation: rise .8s ${EASE} both .3s; } .apx-ty__cta { animation-delay: .4s; }
      .apx-ty__crop > .apx-ph { animation: apx-ty-up 1.3s ${EASE} both .45s; }
      .apx-ty__pill { animation: pop .6s ${EASE} both, apx-ty-bob 6s ease-in-out infinite; animation-delay: calc(1s + var(--k) * .14s), calc(1.6s + var(--k) * .5s); }
      @keyframes apx-ty-mark { from { background-size: 0 .3em; } }
      @keyframes apx-ty-up { from { translate: 0 9rem; opacity: 0; } }
      ${bob('ty-bob')}
      ${APX_CYCLE(14)}`,
  },
];
