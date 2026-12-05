import { h } from '../engine/tree.mjs';

const line = (w, o = '') => h('span', { class: `skel-b skel-line${o}`, style: `width:${w}` });
const box = (cls, style) => h('span', { class: `skel-b ${cls}`, style });
const root = (label, ...kids) => h('div', { role: 'status', 'aria-busy': 'true' }, h('span.al-sr', {}, label), kids);
const BASE = `
      .skel-b { display: block; background: var(--al-border); border-radius: var(--al-radius-sm); }
      .skel-line { height: .75rem; border-radius: 999px; }`;
const MOTION = '.skel-b { background-image: linear-gradient(90deg, var(--al-border) 0%, var(--al-surface-2) 50%, var(--al-border) 100%); background-size: 200% 100%; animation: shimmer 1.4s linear infinite; }';

export default [
  {
    id: 'skeletons-cards', name: 'Card grid loading',
    blurb: 'Three placeholder cards with an image block, three text lines and a small author row, reflowing from three columns to one while content loads.',
    tags: ['cards', 'grid', 'loading'],
    build: () => root('Loading cards', [0, 1, 2].map(() => h('div.al-card.skel-card', {}, box('skel-img'), h('div.skel-body', {}, line('85%'), line('100%'), line('62%'), h('div.skel-meta', {}, box('skel-dot'), line('45%')))))),
    css: `
      display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); gap: 1rem; width: min(100%, 56rem);${BASE}
      .skel-card { display: grid; padding: 0; overflow: clip; }
      .skel-img { aspect-ratio: 16 / 10; border-radius: 0; }
      .skel-body { display: grid; gap: .65rem; padding: 1.1rem; }
      .skel-meta { display: flex; align-items: center; gap: .75rem; margin-top: .5rem; }
      .skel-dot { flex: none; width: 2rem; height: 2rem; border-radius: 50%; }`,
    motion: MOTION,
  },
  {
    id: 'skeletons-list', name: 'List loading',
    blurb: 'Rows with a round avatar placeholder, two text lines of different lengths and a short trailing block, separated by hairlines like a real list.',
    tags: ['list', 'avatar', 'rows'],
    build: () => root('Loading list', h('div.al-card.skel-list', {}, [['58%', '36%', '3rem'], ['72%', '44%', '2.5rem'], ['50%', '30%', '3.5rem'], ['66%', '40%', '2.75rem'], ['60%', '34%', '3rem']].map(([a, b, c]) =>
      h('div.skel-row', {}, box('skel-dot'), h('div.skel-body', {}, line(a), line(b, ' skel-line--thin')), box('skel-pill', `width:${c}`))))),
    css: `
      width: min(100%, 30rem);${BASE}
      .skel-list { padding: .35rem 1rem; }
      .skel-row { display: flex; align-items: center; gap: .9rem; padding-block: .85rem; }
      .skel-row + .skel-row { border-top: var(--al-hair) solid var(--al-border); }
      .skel-dot { flex: none; width: 2.75rem; height: 2.75rem; border-radius: 50%; }
      .skel-body { display: grid; flex: 1; gap: .55rem; min-width: 0; }
      .skel-line--thin { height: .6rem; opacity: .75; }
      .skel-pill { flex: none; height: 1.5rem; border-radius: 999px; }`,
    motion: MOTION,
  },
  {
    id: 'skeletons-table', name: 'Table loading',
    blurb: 'A table frame with a header strip and five rows of column placeholders whose widths vary, so it looks like data rather than a stack of identical bars.',
    tags: ['table', 'rows', 'data'],
    build: () => root('Loading table', h('div.al-card.skel-table', {},
      h('div.skel-head', {}, [40, 55, 35, 45].map((w) => line(`${w}%`, ' skel-line--thin'))),
      [[70, 45, 30, 55], [55, 60, 25, 40], [80, 38, 35, 50], [62, 52, 28, 46], [74, 42, 32, 58]].map((r) => h('div.skel-tr', {}, r.map((w) => line(`${w}%`)))))),
    css: `
      width: min(100%, 40rem);${BASE}
      .skel-table { display: grid; padding: 0; overflow: clip; }
      .skel-head, .skel-tr { display: grid; grid-template-columns: 1.4fr 1.6fr 1fr 1.2fr; align-items: center; gap: 1rem; padding: .9rem 1.1rem; }
      .skel-head { background: var(--al-surface-2); border-bottom: var(--al-border-w) solid var(--al-border); }
      .skel-tr + .skel-tr { border-top: var(--al-hair) solid var(--al-border); }
      .skel-line--thin { height: .6rem; opacity: .8; }`,
    motion: MOTION,
  },
  {
    id: 'skeletons-profile', name: 'Profile loading',
    blurb: 'A profile page placeholder: cover strip, a round avatar overlapping it, name and handle lines, a bio paragraph and three stat blocks above two button shapes.',
    tags: ['profile', 'cover', 'stats'],
    build: () => root('Loading profile', h('div.al-card.skel-profile', {}, box('skel-cover'), h('div.skel-inner', {}, box('skel-avatar'), line('48%', ' skel-line--lg'), line('30%'), h('div.skel-bio', {}, line('100%'), line('92%'), line('64%')),
      h('div.skel-stats', {}, [0, 1, 2].map(() => box('skel-stat'))), h('div.skel-btns', {}, box('skel-btn'), box('skel-btn skel-btn--ghost'))))),
    css: `
      width: min(100%, 26rem);${BASE}
      .skel-profile { padding: 0; overflow: clip; }
      .skel-cover { aspect-ratio: 3 / 1; border-radius: 0; }
      .skel-inner { display: grid; gap: .7rem; padding: 0 1.25rem 1.25rem; }
      .skel-avatar { width: 5rem; height: 5rem; margin-top: -2.5rem; border: 4px solid var(--al-surface); border-radius: 50%; }
      .skel-line--lg { height: 1.1rem; margin-top: .35rem; }
      .skel-bio { display: grid; gap: .55rem; margin-block: .5rem; }
      .skel-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; }
      .skel-stat { height: 3.25rem; }
      .skel-btns { display: flex; gap: .6rem; margin-top: .4rem; }
      .skel-btn { width: 6.5rem; height: 2.5rem; border-radius: var(--al-radius-btn); }
      .skel-btn--ghost { opacity: .6; }`,
    motion: MOTION,
  },
  {
    id: 'skeletons-article', name: 'Article loading',
    blurb: 'A reading page placeholder with a two-line headline, an author and date row, a wide hero image block and several paragraphs of different lengths.',
    tags: ['article', 'text', 'hero'],
    build: () => root('Loading article', h('div.skel-article', {}, line('90%', ' skel-line--xl'), line('62%', ' skel-line--xl'),
      h('div.skel-by', {}, box('skel-dot'), h('div.skel-body', {}, line('28%'), line('18%', ' skel-line--thin'))),
      box('skel-hero'),
      [[100, 96, 100, 88, 54], [100, 92, 97, 60]].map((p) => h('div.skel-para', {}, p.map((w) => line(`${w}%`)))))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 38rem);${BASE}
      .skel-article { display: contents; }
      .skel-line--xl { height: 1.6rem; }
      .skel-line--thin { height: .6rem; opacity: .75; }
      .skel-by { display: flex; align-items: center; gap: .8rem; }
      .skel-dot { flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; }
      .skel-body { display: grid; flex: 1; gap: .5rem; min-width: 0; }
      .skel-hero { aspect-ratio: 16 / 9; }
      .skel-para { display: grid; gap: .7rem; }`,
    motion: MOTION,
  },
  {
    id: 'skeletons-dashboard', name: 'Dashboard loading',
    blurb: 'A dashboard shell placeholder: four small metric tiles, a large chart area with bar stubs of varying height and a side list, matching the real layout.',
    tags: ['dashboard', 'chart', 'tiles'],
    build: () => root('Loading dashboard', h('div.skel-tiles', {}, [0, 1, 2, 3].map(() => h('div.al-card.skel-tile', {}, line('50%', ' skel-line--thin'), line('70%', ' skel-line--xl'), line('36%', ' skel-line--thin')))),
      h('div.skel-main', {}, h('div.al-card.skel-chart', {}, line('30%'), h('div.skel-bars', {}, [48, 72, 40, 86, 60, 94, 52, 78].map((v) => box('skel-bar', `height:${v}%`)))),
        h('div.al-card.skel-side', {}, line('40%'), [0, 1, 2, 3].map(() => h('div.skel-row', {}, box('skel-dot'), h('div.skel-body', {}, line('80%'), line('50%', ' skel-line--thin'))))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 62rem);${BASE}
      .skel-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); gap: 1rem; }
      .skel-tile { display: grid; gap: .8rem; padding: 1.1rem; }
      .skel-line--thin { height: .6rem; opacity: .75; } .skel-line--xl { height: 1.4rem; }
      .skel-main { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr)); gap: 1rem; }
      .skel-chart { display: grid; gap: 1.25rem; padding: 1.25rem; }
      .skel-bars { display: flex; align-items: flex-end; gap: .6rem; height: 11rem; }
      .skel-bar { flex: 1; border-radius: var(--al-radius-sm) var(--al-radius-sm) 0 0; }
      .skel-side { display: grid; align-content: start; gap: 1rem; padding: 1.25rem; }
      .skel-row { display: flex; align-items: center; gap: .8rem; }
      .skel-dot { flex: none; width: 2.25rem; height: 2.25rem; border-radius: 50%; }
      .skel-body { display: grid; flex: 1; gap: .5rem; min-width: 0; }`,
    motion: MOTION,
  },
];
