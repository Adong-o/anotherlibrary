// App feature tours: what the app does, shown next to the app rather than as a list of icons. One design points at a phone from both sides;
// the other is a bento of six tiles, each with a small live picture of the feature (notifications arriving, a streak filling in, widgets, sync, privacy, colours).
import { T } from '../engine/copy.mjs';
import { h, icon, head, HEAD_CSS, HEAD_CENTER_CSS, SCREEN_CSS, CYCLE_CSS, APX_CYCLE, EASE, cycle, ph } from './_app-kit.mjs';

const CALLS = [
  ['bell', 'Reminders that adapt', 'Nudges arrive when you usually finish a habit, not at a fixed hour, and they stay quiet once it is done.'],
  ['flame', 'Streaks with grace', 'Miss a day and spend a grace day. The streak survives, and so does the habit.'],
  ['layout-grid', 'Widgets for your home screen', 'Check things off from the home screen without opening the app at all.'],
  ['lock', 'Private by default', 'Your habits stay on your phone unless you choose to sync them.'],
];
const item = ([ic, t, d], k) => h('li.apx-co__item', { style: `--k: ${k}` }, h('span.apx-co__ic', {}, icon(ic, { size: 22 })), h('div.apx-co__tx', {}, h('h3.apx-co__t', {}, t), h('p.apx-co__d', {}, d)));

export default [
  {
    id: 'appsite-features-callouts', name: 'Phone with features pointing at it', anchor: 'features',
    blurb: 'One large phone in the middle that cycles through the app screens, with two features on each side joined to it by thin lines that draw in and end in a pulsing dot. On a phone the features simply follow the picture.',
    tags: ['features', 'callouts', 'phone', 'diagram', 'lines', 'app', 'motion'], h: 860,
    build: () => h('section', {},
      h('div.al-container', {},
        head('What it does', 'Small features that earn their place', 'Every part of the app is there because it makes the next day easier than the last.', { center: true }),
        h('div.apx-co', {},
          h('ul.apx-co__col.apx-co__col--l', {}, CALLS.slice(0, 2).map((c, k) => item(c, k))),
          h('div.apx-co__stage', {}, ph(cycle())),
          h('ul.apx-co__col.apx-co__col--r', {}, CALLS.slice(2).map((c, k) => item(c, k + 2)))))),
    css: `
      padding-block: var(--al-section-y); overflow: clip;
      ${HEAD_CSS}
      ${HEAD_CENTER_CSS}
      ${SCREEN_CSS}
      ${CYCLE_CSS}
      .apx-co { --z: .55; --gap: 3.5rem; display: grid; gap: 2rem; }
      .apx-co__stage { order: -1; position: relative; display: grid; place-items: center; justify-self: center; isolation: isolate; }
      .apx-co__stage::before { content: ''; position: absolute; z-index: -1; inset: 6% -14%; border-radius: 50%; background: radial-gradient(closest-side, var(--al-accent-soft), transparent); }
      .apx-co__col { display: grid; gap: 1.25rem; margin: 0; padding: 0; list-style: none; }
      .apx-co__item { position: relative; display: flex; align-items: start; gap: 1rem; }
      .apx-co__ic { display: grid; place-items: center; flex: none; width: 2.75rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .apx-co__tx { min-width: 0; }
      .apx-co__t { margin: 0 0 .25rem; font: 700 1.125rem/1.3 var(--al-font-display); }
      .apx-co__d { margin: 0; color: var(--al-muted); line-height: 1.55; }
      @media (min-width: 36em) { .apx-co { --z: .7; } .apx-co__col { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; } }
      @media (min-width: 62em) {
        .apx-co { --z: .85; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: var(--gap); align-items: center; }
        .apx-co__stage { order: 0; }
        .apx-co__col { grid-template-columns: 1fr; gap: clamp(3rem, 9vw, 7rem); }
        .apx-co__col--l .apx-co__item { flex-direction: row-reverse; text-align: end; }
        .apx-co__item::before, .apx-co__item::after { content: ''; position: absolute; top: 1.375rem; }
        .apx-co__item::after { width: var(--gap); height: var(--al-hair); background: var(--al-border-strong); }
        .apx-co__item::before { z-index: 1; width: .6rem; aspect-ratio: 1; margin-top: -.3rem; border-radius: 50%; background: var(--al-accent); }
        .apx-co__col--l .apx-co__item::after { left: 100%; transform-origin: left; }
        .apx-co__col--l .apx-co__item::before { left: calc(100% + var(--gap) - .3rem); }
        .apx-co__col--r .apx-co__item::after { right: 100%; transform-origin: right; }
        .apx-co__col--r .apx-co__item::before { right: calc(100% + var(--gap) - .3rem); }
      }
    `,
    motion: `
      .apx-co__col--l .apx-co__item { animation: slide-in .8s ${EASE} both; animation-delay: calc(.1s + var(--k) * .15s); }
      .apx-co__col--r .apx-co__item { animation: slide-in-end .8s ${EASE} both; animation-delay: calc(.1s + var(--k) * .15s); }
      .apx-co__stage { animation: pop .9s ${EASE} both; }
      .apx-co__stage .apx-ph { animation: apx-co-float 8s ease-in-out infinite; }
      .apx-co__item::after { animation: grow-x .7s ${EASE} both; animation-delay: calc(.6s + var(--k) * .15s); }
      .apx-co__item::before { animation: apx-co-dot 2.6s ease-out infinite; animation-delay: calc(1s + var(--k) * .4s); }
      @keyframes apx-co-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.6rem; } }
      @keyframes apx-co-dot { 0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--al-accent) 45%, transparent); } 70%, 100% { box-shadow: 0 0 0 .75rem transparent; } }
      ${APX_CYCLE()}`,
  },

  {
    id: 'appsite-features-bento', name: 'Bento of six features with live pictures', anchor: 'features',
    blurb: 'Six tiles of different sizes, each with a small moving picture of its feature: notifications arriving, a streak calendar filling in, home screen widgets, devices syncing, a lock with rings, and colour swatches that really change the card.',
    tags: ['features', 'bento', 'grid', 'tiles', 'widgets', 'interactive', 'app', 'motion'], h: 980,
    build: (c) => {
      const g = c.id('accent');
      const NOTES = [['droplets', 'Drink water', 'now'], ['dumbbell', 'Stretch before lunch', '12:10'], ['footprints', 'Evening walk', '18:30'], ['book-open', 'Read 20 pages', '21:00']];
      const SW = [['Accent', '--al-accent'], ['Secondary', '--al-accent-2'], ['Green', '--al-success'], ['Amber', '--al-warning'], ['Red', '--al-danger']];
      const tile = (key, ic, t, d, viz) => h(`article.apx-bt__tile.apx-bt__tile--${key}`, {},
        h('div.apx-bt__txt', {}, h('span.apx-bt__ic', {}, icon(ic, { size: 20 })), h('h3.apx-bt__h', {}, t), h('p.apx-bt__p', {}, d)), viz);
      return h('section', {},
        h('div.al-container', {},
          head('Features', 'Everything a habit needs. Nothing it does not.', 'Six things the app does well, and a little picture of each.'),
          h('div.apx-bt', {},
            tile('rem', 'bell', 'Reminders that learn', 'Nudges arrive when you usually finish a habit, not at a fixed hour, and they stay quiet once it is done.',
              h('ul.apx-bt__notes', { 'aria-hidden': 'true' }, NOTES.map(([ic, t, when], k) => h('li.apx-bt__note', { style: `--k: ${k}` }, h('span.apx-bt__ni', {}, icon(ic, { size: 18 })), h('span.apx-bt__nt', {}, h('b', {}, t), h('small', {}, `${T.brand} · ${when}`)))))),
            tile('str', 'flame', 'Streaks with grace', 'Miss a day and spend a grace day. The streak survives, and so does the habit.',
              h('div.apx-bt__streak', { 'aria-hidden': 'true' },
                h('p.apx-bt__big', {}, icon('flame', { size: 26 }), h('b', {}, '12'), h('span', {}, 'day streak')),
                h('div.apx-bt__dots', {}, Array.from({ length: 28 }, (_, k) => h('i', { class: k < 22 && ![4, 11, 16].includes(k) ? 'on' : null, style: `--i: ${k}` }))))),
            tile('wid', 'layout-grid', 'Widgets for your home screen', 'Check things off without opening the app at all.',
              h('div.apx-bt__home', { 'aria-hidden': 'true' },
                h('div.apx-bt__w', {}, h('span.apx-bt__wr', {}, h('b', {}, '5'))),
                h('div.apx-bt__w.apx-bt__w--count', {}, icon('flame', { size: 20 }), h('b', {}, '12'), h('small', {}, 'days')),
                h('div.apx-bt__w.apx-bt__w--next', {}, h('small', {}, 'Next up'), h('b', {}, 'Stretch before lunch'), h('small', {}, '12:10')))),
            tile('syn', 'refresh-cw', 'On every device', 'Phone, watch and tablet stay in step, even without a connection.',
              h('div.apx-bt__sync', { 'aria-hidden': 'true' },
                h('span.apx-bt__dev.apx-bt__dev--tab', {}, icon('check', { size: 16 })),
                h('span.apx-bt__dev.apx-bt__dev--ph', {}, icon('check', { size: 16 })),
                h('span.apx-bt__dev.apx-bt__dev--wa', {}, icon('check', { size: 14 })),
                h('span.apx-bt__link', {}))),
            tile('pri', 'lock', 'Private by default', 'Your habits stay on your phone unless you choose to sync them.',
              h('div.apx-bt__safe', { 'aria-hidden': 'true' },
                h('span.apx-bt__lock', {}, h('span.apx-bt__rg', {}), h('span.apx-bt__rg.apx-bt__rg--b', {}), h('span.apx-bt__lk', {}, icon('lock', { size: 26 }))),
                h('ul.apx-bt__tags', {}, ['On your device', 'No ads', 'Export anytime'].map((t) => h('li', {}, t))))),
            tile('col', 'palette', 'Make it yours', 'Pick a colour and the whole app follows.',
              h('div.apx-bt__theme', {},
                h('div.apx-bt__mini', { 'aria-hidden': 'true' }, h('span.apx-bt__mr', {}, icon('check', { size: 16 })), h('span.apx-bt__mt', {}, h('b', {}, 'Read 20 pages'), h('small', {}, 'Done today')), h('span.apx-bt__mb', {})),
                h('div.apx-bt__swatches', { role: 'radiogroup', 'aria-label': 'Accent colour' }, SW.map(([name, token], k) => h('label.apx-bt__sw', { style: `--c: var(${token})` }, h('input', { type: 'radio', name: g, checked: k === 0, 'aria-label': name }), h('span', {})))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${[0, 1, 2, 3, 4].map((k) => `&:has(.apx-bt__sw:nth-child(${k + 1}) input:checked) .apx-bt__theme { --sw: var(${['--al-accent', '--al-accent-2', '--al-success', '--al-warning', '--al-danger'][k]}); }`).join('\n      ')}
      .apx-bt { display: grid; gap: 1rem; }
      .apx-bt__tile { display: grid; align-content: space-between; gap: 1.75rem; min-width: 0; padding: clamp(1.25rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border); border-radius: calc(var(--al-radius) * 1.25); background: var(--al-surface); overflow: clip; transition: translate .3s ${EASE}, border-color .3s ease, box-shadow .3s ease; }
      .apx-bt__tile:hover { translate: 0 -.2rem; border-color: var(--al-border-strong); box-shadow: var(--al-shadow-sm); }
      .apx-bt__txt { display: grid; justify-items: start; gap: .5rem; }
      .apx-bt__txt > * { margin: 0; }
      .apx-bt__ic { display: grid; place-items: center; width: 2.5rem; aspect-ratio: 1; margin-bottom: .35rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .apx-bt__h { font: 700 1.25rem/1.25 var(--al-font-display); }
      .apx-bt__p { max-width: 34rem; color: var(--al-muted); line-height: 1.55; }
      .apx-bt__tile--rem { position: relative; }
      .apx-bt__tile--rem::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: repeating-radial-gradient(circle at 100% 0, transparent 0 2.4rem, var(--al-accent-soft) 2.4rem calc(2.4rem + var(--al-hair))); mask-image: radial-gradient(circle at 100% 0, var(--al-fg), transparent 65%); }
      .apx-bt__notes { position: relative; z-index: 1; display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; }
      .apx-bt__note { display: flex; align-items: center; gap: .75rem; max-width: 24rem; padding: .65rem .9rem .65rem .65rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-bg); box-shadow: var(--al-shadow-sm); }
      .apx-bt__note:nth-child(2) { margin-inline-start: 1.25rem; }
      .apx-bt__note:nth-child(3) { margin-inline-start: 2.5rem; }
      .apx-bt__note:nth-child(4) { margin-inline-start: 3.75rem; }
      .apx-bt__ni { display: grid; place-items: center; flex: none; width: 2.25rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
      .apx-bt__nt { display: grid; line-height: 1.3; }
      .apx-bt__nt b { font-size: .9375rem; }
      .apx-bt__nt small { color: var(--al-muted); font-size: .75rem; }
      .apx-bt__streak { display: grid; gap: 1rem; }
      .apx-bt__big { display: flex; align-items: baseline; gap: .5rem; margin: 0; }
      .apx-bt__big .al-icon { align-self: center; color: var(--al-accent); }
      .apx-bt__big b { font: 800 2.75rem/1 var(--al-font-display); }
      .apx-bt__big span { color: var(--al-muted); }
      .apx-bt__dots { display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: .35rem; }
      .apx-bt__dots i { aspect-ratio: 1; border-radius: 50%; background: var(--al-surface-2); }
      .apx-bt__dots i.on { background: var(--al-accent); }
      .apx-bt__home { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .6rem; padding: .9rem; border-radius: var(--al-radius); background: var(--al-accent-soft); }
      .apx-bt__w { display: grid; align-content: center; justify-items: center; gap: .1rem; min-height: 5.5rem; padding: .6rem; border-radius: var(--al-radius); background: var(--al-bg); box-shadow: var(--al-shadow-sm); text-align: center; }
      .apx-bt__w b { font: 800 1.375rem/1.1 var(--al-font-display); }
      .apx-bt__w small { color: var(--al-muted); font-size: .75rem; }
      .apx-bt__w--count .al-icon { color: var(--al-accent); }
      .apx-bt__w--next { grid-column: 1 / -1; min-height: 0; justify-items: start; text-align: start; }
      .apx-bt__w--next b { font-size: 1rem; }
      .apx-bt__wr { display: grid; place-items: center; width: 3.75rem; aspect-ratio: 1; border-radius: 50%; background: conic-gradient(var(--al-accent) 62%, var(--al-surface-2) 0); position: relative; }
      .apx-bt__wr::before { content: ''; position: absolute; inset: .45rem; border-radius: 50%; background: var(--al-bg); }
      .apx-bt__wr b { position: relative; font-size: 1.125rem; }
      .apx-bt__sync { position: relative; display: flex; align-items: end; justify-content: center; gap: 1rem; padding-bottom: 1.25rem; }
      .apx-bt__dev { display: grid; place-items: center; border: .125rem solid var(--al-border-strong); background: var(--al-bg); color: var(--al-success); }
      .apx-bt__dev--tab { width: 5.5rem; height: 4rem; border-radius: .6rem; }
      .apx-bt__dev--ph { width: 2.75rem; height: 5rem; border-radius: .7rem; }
      .apx-bt__dev--wa { width: 2.25rem; height: 2.5rem; border-radius: .6rem; }
      .apx-bt__link { position: absolute; inset: auto 0 0; height: 0; border-top: var(--al-hair) dashed var(--al-border-strong); }
      .apx-bt__safe { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
      .apx-bt__lock { position: relative; display: grid; place-items: center; flex: none; width: 5.5rem; aspect-ratio: 1; }
      .apx-bt__rg { position: absolute; inset: 0; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; }
      .apx-bt__rg--b { inset: .6rem; }
      .apx-bt__lk { position: relative; display: grid; place-items: center; width: 3.25rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); }
      .apx-bt__tags { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0; padding: 0; list-style: none; }
      .apx-bt__tags li { padding: .3rem .75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-size: .8125rem; font-weight: 600; }
      .apx-bt__theme { --sw: var(--al-accent); display: grid; gap: 1rem; }
      .apx-bt__mini { position: relative; display: flex; align-items: center; gap: .75rem; padding: .8rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-bg); box-shadow: var(--al-shadow-sm); overflow: hidden; }
      .apx-bt__mr { display: grid; place-items: center; flex: none; width: 2.25rem; aspect-ratio: 1; border-radius: 50%; background: var(--sw); color: var(--al-bg); transition: background .3s ease; }
      .apx-bt__mt { display: grid; line-height: 1.3; }
      .apx-bt__mt b { font-size: .9375rem; }
      .apx-bt__mt small { color: var(--al-muted); font-size: .75rem; }
      .apx-bt__mb { position: absolute; inset: auto 0 0; height: .25rem; background: var(--sw); transition: background .3s ease; }
      .apx-bt__swatches { display: flex; flex-wrap: wrap; gap: .75rem; }
      .apx-bt__sw { position: relative; width: 2.25rem; aspect-ratio: 1; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 .125rem var(--al-surface), 0 0 0 .25rem transparent; cursor: pointer; transition: box-shadow .2s ease, scale .2s ease; }
      .apx-bt__sw:hover { scale: 1.1; }
      .apx-bt__sw:has(input:checked) { box-shadow: 0 0 0 .125rem var(--al-surface), 0 0 0 .25rem var(--c); }
      .apx-bt__sw:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .3rem; }
      .apx-bt__sw input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      @media (min-width: 36em) {
        .apx-bt { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .apx-bt__tile--rem, .apx-bt__tile--col { grid-column: 1 / -1; }
      }
      @media (min-width: 62em) {
        .apx-bt { grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-areas: "rem rem rem rem rem rem rem str str str str str" "rem rem rem rem rem rem rem wid wid wid wid wid" "syn syn syn syn pri pri pri pri col col col col"; }
        .apx-bt__tile--rem { grid-area: rem; } .apx-bt__tile--str { grid-area: str; } .apx-bt__tile--wid { grid-area: wid; }
        .apx-bt__tile--syn { grid-area: syn; } .apx-bt__tile--pri { grid-area: pri; } .apx-bt__tile--col { grid-area: col; }
        .apx-bt__notes { gap: .9rem; }
        .apx-bt__note { gap: 1rem; max-width: 30rem; padding: .9rem 1.2rem .9rem .9rem; }
        .apx-bt__ni { width: 2.75rem; }
        .apx-bt__nt b { font-size: 1.0625rem; }
        .apx-bt__nt small { font-size: .8125rem; }
        .apx-bt__home { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .apx-bt__w--next { grid-column: auto; }
      }
    `,
    motion: `
      .apx-bt__tile { animation: rise .8s ${EASE} both; }
      .apx-bt__tile--str { animation-delay: .08s; } .apx-bt__tile--wid { animation-delay: .16s; } .apx-bt__tile--syn { animation-delay: .24s; } .apx-bt__tile--pri { animation-delay: .32s; } .apx-bt__tile--col { animation-delay: .4s; }
      .apx-bt__note { animation: apx-bt-note 9s ease-in-out infinite both; animation-delay: calc(var(--k) * .6s); }
      .apx-bt__dots i { animation: pop .5s ${EASE} both; animation-delay: calc(.4s + var(--i) * .05s); }
      .apx-bt__w { animation: apx-bt-bob 5s ease-in-out infinite; }
      .apx-bt__w--count { animation-delay: -1.7s; } .apx-bt__w--next { animation-delay: -3.3s; }
      .apx-bt__dev .al-icon { animation: apx-bt-check 4.5s ease-in-out infinite both; }
      .apx-bt__dev--ph .al-icon { animation-delay: .5s; } .apx-bt__dev--wa .al-icon { animation-delay: 1s; }
      .apx-bt__link::after { content: ''; position: absolute; top: -.2rem; left: 0; width: .4rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); animation: apx-bt-travel 4.5s linear infinite; }
      .apx-bt__rg { animation: ping 3.2s ease-out infinite; } .apx-bt__rg--b { animation-delay: 1.6s; }
      @keyframes apx-bt-note { 0%, 3% { opacity: 0; translate: 0 -1rem; } 10%, 82% { opacity: 1; translate: 0 0; } 92%, 100% { opacity: 0; translate: 0 .5rem; } }
      @keyframes apx-bt-bob { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.3rem; } }
      @keyframes apx-bt-check { 0%, 8% { scale: 0; } 18%, 100% { scale: 1; } }
      @keyframes apx-bt-travel { to { left: calc(100% - .4rem); } }`,
  },
];
