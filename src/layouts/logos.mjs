// Logo clouds: social proof strips, bordered grids, marquee, split statement, stat with portraits. Brand names are invented placeholders.
import { h } from '../engine/tree.mjs';
import { T } from '../engine/copy.mjs';
import { avatars, stars, logos, marquee } from '../engine/parts.mjs';

const CELLS = (n, start = 0) => logos(n, start).map((l) => h('li', {}, l));
const GRID = `
      .logos-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--al-hair); margin: 0; padding: 0; overflow: hidden; list-style: none; background: var(--al-border); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .logos-grid > li { display: grid; place-items: center; min-height: 5.5rem; padding: 1rem; background: var(--al-bg); }
      @media (min-width: 40em) { .logos-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }`;

export default [
  {
    id: 'logos-strip', name: 'Single row strip',
    blurb: 'A small caption above one row of six muted wordmarks that wraps cleanly on narrow screens. The quietest proof you can place directly under a hero.',
    tags: ['strip', 'muted', 'caption', 'compact'],
    build: () => h('section', {}, h('div.al-container.logos-in', {}, h('p.al-small.al-muted.logos-cap', {}, 'Trusted by teams at'), h('ul.logos-row', {}, CELLS(6)))),
    css: `
      padding-block: clamp(2rem, 5vw, 3.5rem);
      .logos-in { display: grid; justify-items: center; gap: 1.5rem; } .logos-cap { margin: 0; text-align: center; }
      .logos-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.25rem 2.5rem; margin: 0; padding: 0; list-style: none; }
      .logos-row .al-logo { color: var(--al-muted); transition: color .2s ease; } .logos-row .al-logo:hover { color: var(--al-fg); }
    `,
  },
  {
    id: 'logos-grid-bordered', name: 'Bordered grid',
    blurb: 'Six logos in cells divided by hairlines, two across on phones and three on tablets. Reads as a confident customer wall without any cards or shadows.',
    tags: ['grid', 'bordered', 'cells', 'customers'],
    build: () => h('section', {}, h('div.al-container.logos-in', {}, h('h2.al-h3.logos-title', {}, 'Powering teams of every size'), h('ul.logos-grid', {}, CELLS(6)))),
    css: `
      padding-block: var(--al-section-y);
      .logos-in { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); } .logos-title { margin: 0; text-align: center; }${GRID}
      @media (min-width: 64em) { .logos-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
    `,
  },
  {
    id: 'logos-marquee', name: 'Scrolling marquee',
    blurb: 'Eight wordmarks in a single track that scrolls sideways with soft faded edges and pauses on hover when animation is on. Wraps into a tidy centered cluster when still.',
    tags: ['marquee', 'animated', 'full-width', 'proof'],
    build: () => h('section', {}, h('div.logos-wide', {}, h('p.al-small.al-muted.logos-cap', {}, 'Trusted by teams at'), marquee(logos(8)))),
    css: `
      padding-block: clamp(2rem, 5vw, 3.5rem);
      .logos-wide { display: grid; gap: 1.5rem; } .logos-cap { margin: 0; text-align: center; }
    `,
    motion: '.logos-cap { animation: fade .8s ease both; }',
  },
  {
    id: 'logos-caption-split', name: 'Statement with logo grid',
    blurb: 'A short statement and supporting line on the left and a bordered three-by-two logo grid on the right. Stacks on phones and keeps the grid readable down to 320px.',
    tags: ['split', 'statement', 'grid', 'bordered'],
    build: () => h('section', {}, h('div.al-container.logos-split', {},
      h('div.logos-copy', {}, h('h2.al-h2', {}, T.h2(3)), h('p.al-lead', {}, T.lead(2))), h('ul.logos-grid', {}, CELLS(6, 2)))),
    css: `
      padding-block: var(--al-section-y);
      .logos-split { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .logos-split { grid-template-columns: minmax(0, .9fr) minmax(0, 1.2fr); } }
      .logos-copy { display: grid; gap: 1rem; min-width: 0; } .logos-copy > * { margin: 0; }${GRID}
    `,
  },
  {
    id: 'logos-stat-centered', name: 'Stat with portraits and logos',
    blurb: 'A centered big number with a row of customer portraits and a star rating, followed by a quiet logo line. Combines head count, quality and brand proof in a single glance.',
    tags: ['stat', 'avatars', 'rating', 'centered'],
    build: () => h('section', {}, h('div.al-container.logos-stat', {},
      avatars(5, 1), h('p.logos-num', {}, '2,300+'), h('p.al-lead', {}, 'teams ship faster with us every week'), h('div.logos-rate', {}, stars(5), h('span.al-small.al-muted', {}, 'Rated 4.9 from 1,800 reviews')),
      h('ul.logos-row', {}, CELLS(5, 1)))),
    css: `
      padding-block: var(--al-section-y);
      .logos-stat { display: grid; justify-items: center; gap: 1rem; text-align: center; } .logos-stat > p { margin: 0; }
      .logos-num { font: var(--al-h-weight) clamp(3rem, 2rem + 5vw, 5.5rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .logos-rate { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem .75rem; }
      .logos-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.25rem 2.5rem; margin: 1.25rem 0 0; padding: 1.75rem 0 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); width: min(100%, 52rem); }
      .logos-row .al-logo { color: var(--al-muted); }
    `,
    motion: '.logos-stat > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .logos-stat > :nth-child(2) { animation-delay: .06s; } .logos-stat > :nth-child(3) { animation-delay: .12s; }',
  },
];
