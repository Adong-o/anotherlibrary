// App screenshot showcases: the app's screens shown one by one, either as a row you swipe through or as a phone you change by choosing a tab.
import { h, icon, head, HEAD_CSS, SCREEN_CSS, CYCLE_CSS, EASE, screen, cycle, ph } from './_app-kit.mjs';

const SHOTS = [
  ['Today', 'house', 'Everything planned for today on one calm screen, with a ring that fills as you tick things off.'],
  ['Plan', 'calendar', 'Move habits to the days and times that suit you, and let a reminder find you there.'],
  ['Streaks', 'flame', 'Watch a streak grow, and spend a grace day when life gets in the way.'],
  ['Insights', 'chart-column', 'A weekly summary of what is working, in numbers you can act on.'],
];

export default [
  {
    id: 'appsite-screens-reel', name: 'Swipeable row of app screens', anchor: 'screens',
    blurb: 'A row of four phones with a number, a title and a line under each, that you swipe or scroll through and that snaps into place. Where the browser allows it, the phone nearest the middle grows and the ones at the edges fade as you move.',
    tags: ['screenshots', 'gallery', 'phones', 'carousel', 'scroll-snap', 'scroll-driven', 'app', 'motion'], h: 780,
    build: () => h('section', {},
      h('div.al-container', {}, head('Screens', 'Four screens, one calm day', 'Swipe through the app. There is nothing on them you do not need.')),
      h('div.apx-rl__track', { role: 'region', 'aria-label': 'App screens, scroll sideways', tabindex: '0' },
        SHOTS.map(([t, , d], k) => h('figure.apx-rl__item', { style: `--k: ${k}` },
          ph(screen(k)),
          h('figcaption.apx-rl__cap', {}, h('span.apx-rl__n', {}, `0${k + 1}`), h('b', {}, t), h('span.apx-rl__d', {}, d))))),
      h('div.al-container', {}, h('p.apx-rl__hint', {}, icon('arrow-right', { size: 16 }), 'Swipe or scroll sideways'))),
    css: `
      padding-block: var(--al-section-y); overflow: clip;
      ${HEAD_CSS}
      ${SCREEN_CSS}
      .apx-rl__track { --z: .6; --pad: max(var(--al-gutter), calc((100% - var(--al-max)) / 2)); display: flex; gap: clamp(1rem, 3vw, 2rem); padding: 1rem var(--pad) 2.5rem; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--pad); scrollbar-width: none; overscroll-behavior-x: contain; }
      .apx-rl__track::-webkit-scrollbar { display: none; }
      .apx-rl__track:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: -.125rem; }
      .apx-rl__item { flex: none; display: grid; align-content: start; gap: 1.1rem; margin: 0; scroll-snap-align: center; }
      .apx-rl__item:nth-child(even) { margin-top: calc(var(--z) * 3rem); }
      .apx-rl__cap { display: grid; gap: .3rem; max-width: calc(var(--z) * 21.5rem); }
      .apx-rl__n { color: var(--al-accent-ink); font: 700 .8125rem/1 var(--al-font-mono); letter-spacing: .08em; }
      .apx-rl__cap b { font: 700 1.125rem/1.3 var(--al-font-display); }
      .apx-rl__d { color: var(--al-muted); font-size: .9375rem; line-height: 1.5; }
      .apx-rl__hint { display: flex; align-items: center; justify-content: center; gap: .5rem; margin: 0; color: var(--al-muted); font-size: .875rem; }
      @media (min-width: 36em) { .apx-rl__track { --z: .7; } }
      @media (min-width: 62em) { .apx-rl__track { --z: .72; } }
      @media (min-width: 80em) { .apx-rl__track { --z: .74; justify-content: safe center; } .apx-rl__hint { display: none; } }
    `,
    motion: `
      .apx-rl__item { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .12s); }
      @supports (animation-timeline: view()) {
        .apx-rl__item .apx-ph { animation: apx-rl-focus linear both; animation-timeline: view(inline); animation-range: cover 0% cover 100%; }
        .apx-rl__item:first-child .apx-ph { animation-name: apx-rl-first; }
        .apx-rl__item:last-child .apx-ph { animation-name: apx-rl-last; }
      }
      .apx-rl__hint .al-icon { animation: apx-rl-nudge 1.8s ease-in-out infinite; }
      @keyframes apx-rl-focus { 0%, 100% { scale: .86; opacity: .5; } 50% { scale: 1; opacity: 1; } }
      @keyframes apx-rl-first { 0%, 50% { scale: 1; opacity: 1; } 100% { scale: .86; opacity: .5; } }
      @keyframes apx-rl-last { 0% { scale: .86; opacity: .5; } 50%, 100% { scale: 1; opacity: 1; } }
      @keyframes apx-rl-nudge { 0%, 100% { translate: 0 0; } 50% { translate: .4rem 0; } }`,
  },

  {
    id: 'appsite-screens-tabs', name: 'Phone that changes with the tab you choose', anchor: 'screens',
    blurb: 'Four tabs on one side, each with an icon and a title; the chosen one opens a sentence about the screen. On the other side a phone in a soft panel crossfades to that screen. Works with a click, a tap or the arrow keys.',
    tags: ['screenshots', 'tabs', 'phone', 'crossfade', 'interactive', 'app', 'motion'], h: 800,
    build: (c) => {
      const g = c.id('screen');
      return h('section', {},
        h('div.al-container', {},
          head('Screens', 'See what a day looks like', 'Choose a screen and the phone follows.'),
          h('div.apx-tb', {},
            h('div.apx-tb__tabs', { role: 'radiogroup', 'aria-label': 'Choose a screen' },
              SHOTS.map(([t, ic, d], k) => h('label.apx-tb__tab', { style: `--k: ${k}` },
                h('input', { type: 'radio', name: g, checked: k === 0 }),
                h('span.apx-tb__ic', {}, icon(ic, { size: 20 })),
                h('span.apx-tb__body', {}, h('b', {}, t), h('span.apx-tb__more', {}, h('span', {}, d)))))),
            h('div.apx-tb__stage', {}, ph(cycle())))));
    },
    css: `
      padding-block: var(--al-section-y); overflow: clip;
      ${HEAD_CSS}
      ${SCREEN_CSS}
      ${CYCLE_CSS}
      ${[0, 1, 2, 3].map((k) => `&:has(.apx-tb__tab:nth-child(${k + 1}) input:checked) .apx-cyc__s:nth-child(${k + 1}) { opacity: 1; translate: 0 0; }`).join('\n      ')}
      &:not(:has(.apx-tb__tab:first-child input:checked)) .apx-cyc__s:first-child { opacity: 0; translate: 0 -.9rem; }
      .apx-cyc__s { transition: opacity .4s ease, translate .5s ${EASE}; }
      .apx-cyc__s:not(:first-child) { translate: 0 .9rem; }
      .apx-tb { display: grid; gap: 1.5rem; align-items: center; }
      .apx-tb__tabs { display: grid; gap: .5rem; }
      .apx-tb__tab { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 0 1rem; align-items: start; padding: .85rem 1.1rem; border: var(--al-hair) solid transparent; border-radius: var(--al-radius); cursor: pointer; transition: background .25s ease, border-color .25s ease, box-shadow .25s ease; }
      .apx-tb__tab:hover { background: var(--al-surface-2); }
      .apx-tb__tab:has(input:checked) { border-color: var(--al-border-strong); background: var(--al-surface); box-shadow: var(--al-shadow-sm); }
      .apx-tb__tab:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .apx-tb__tab input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .apx-tb__ic { position: relative; display: grid; place-items: center; width: 2.5rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-muted); transition: background .25s ease, color .25s ease; }
      .apx-tb__tab:has(input:checked) .apx-tb__ic { background: var(--al-accent); color: var(--al-accent-fg); }
      .apx-tb__body { display: grid; min-width: 0; }
      .apx-tb__body b { display: flex; align-items: center; min-height: 2.5rem; font: 700 1.125rem/1.2 var(--al-font-display); }
      .apx-tb__more { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s ${EASE}; }
      .apx-tb__more > span { min-height: 0; overflow: hidden; color: var(--al-muted); line-height: 1.55; }
      .apx-tb__tab:has(input:checked) .apx-tb__more { grid-template-rows: 1fr; }
      .apx-tb__stage { --z: .55; order: -1; position: relative; display: grid; justify-items: center; align-items: start; height: calc(var(--z) * 34rem + 2rem); padding-top: 2rem; overflow: clip; border-radius: calc(var(--al-radius) * 1.5); background: var(--al-accent-soft); }
      @media (min-width: 36em) { .apx-tb__stage { --z: .72; } }
      @media (min-width: 62em) { .apx-tb { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: clamp(2rem, 6vw, 5rem); } .apx-tb__stage { --z: .8; order: 0; } }
    `,
    motion: `
      .apx-tb__tab { animation: slide-in .7s ${EASE} both; animation-delay: calc(var(--k) * .1s); }
      .apx-tb__stage { animation: pop .8s ${EASE} both .15s; }
      .apx-tb__stage .apx-ph { animation: apx-tb-float 7s ease-in-out infinite; }
      .apx-tb__tab:has(input:checked) .apx-tb__ic::after { content: ''; position: absolute; inset: 0; border: .125rem solid var(--al-accent); border-radius: inherit; animation: ping 2.2s ease-out infinite; }
      @keyframes apx-tb-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.6rem; } }`,
  },
];
