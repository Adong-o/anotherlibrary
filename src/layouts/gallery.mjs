// Galleries: masonry, hover captions, thumbnail picker, mosaic, filmstrip. All pictures are real, credited photographs.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';

const SET = [['architecture', 0, '4 / 5'], ['interior', 1, '1 / 1'], ['nature', 0, '4 / 3'], ['travel', 2, '3 / 4'], ['cafe', 1, '1 / 1'], ['workspace', 2, '4 / 3'], ['fashion', 0, '4 / 5'], ['food', 1, '3 / 2']];
const TITLES = ['Studio light', 'Quiet corners', 'Open air', 'Long weekends', 'Morning cup', 'Desk setup', 'New season', 'Shared table'];
const shot = (i, sizes, o = {}) => photo({ theme: SET[i % 8][0], n: SET[i % 8][1], ratio: o.fill ? undefined : (o.ratio || SET[i % 8][2]), sizes, cls: o.cls, eager: o.eager });
const head = (i) => h('header.gal-head', {}, h('h2.al-h2', {}, T.sec('gallery', i)), h('p.al-lead', {}, T.secLead('gallery', i)));
const HEAD = '.gal-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .gal-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .gal-head > * { margin: 0; }';
const PICK = [0, 1, 2, 3];
const PICK_CSS = PICK.map((_, i) => { const n = i + 1; return `
      .gal-pick:has(.gal-r${n}:checked) .gal-pane--${n} { display: block; }
      .gal-pick:has(.gal-r${n}:checked) .gal-thumb:nth-child(${n}) { border-color: var(--al-accent); opacity: 1; }
      .gal-pick:has(.gal-r${n}:focus-visible) .gal-thumb:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');

export default [
  {
    id: 'gallery-masonry', name: 'Masonry wall',
    blurb: 'Eight photographs of mixed proportions flowing into two columns on phones and three on desktop, each kept whole. The classic wall that lets tall and wide images sit together.',
    tags: ['masonry', 'columns', 'mixed-ratio', 'photo'],
    build: () => h('section', {}, h('div.al-container.gal-wrap', {}, head(1), h('ul.gal-cols', {}, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => h('li', {}, shot(i, '(min-width: 56em) 30vw, 50vw')))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .gal-cols { columns: 2; column-gap: .75rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 56em) { .gal-cols { columns: 3; column-gap: 1rem; } }
      .gal-cols > li { margin: 0 0 .75rem; break-inside: avoid; } @media (min-width: 56em) { .gal-cols > li { margin-bottom: 1rem; } } .gal-cols .al-photo { width: 100%; }
    `,
    motion: '.gal-cols > li { animation: fade .8s ease both; } .gal-cols > li:nth-child(2n) { animation-delay: .1s; } .gal-cols > li:nth-child(3n) { animation-delay: .2s; }',
  },
  {
    id: 'gallery-hover-captions', name: 'Grid with sliding captions',
    blurb: 'A tidy three-by-two grid of equal photographs. A title and category slide up over each picture on hover or keyboard focus, and stay visible on touch screens.',
    tags: ['grid', 'captions', 'hover', 'links'],
    build: () => h('section', {}, h('div.al-container.gal-wrap', {}, head(0),
      h('ul.gal-grid', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li.gal-item', {}, shot(i, '(min-width: 56em) 30vw, (min-width: 40em) 45vw, 100vw', { ratio: '4 / 3' }),
        h('a.gal-link', { href: `#photo-${i + 1}`, 'aria-label': TITLES[i] }), h('span.gal-cap', {}, h('b', {}, TITLES[i]), h('span.al-small', {}, ['Interiors', 'Places', 'Workspaces'][i % 3]))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .gal-grid { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .gal-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 56em) { .gal-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .gal-item { position: relative; overflow: hidden; border-radius: var(--al-radius); } .gal-link { position: absolute; inset: 0; z-index: 1; } .gal-item:has(.gal-link:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 3px; }
      .gal-item .al-photo { width: 100%; transition: scale .5s cubic-bezier(.2, .7, .2, 1); } .gal-item:hover .al-photo { scale: 1.04; }
      .gal-cap { position: absolute; inset: auto 0 0 0; z-index: 3; display: grid; gap: .1rem; padding: 2.5rem 1rem .9rem; background: linear-gradient(to top, color-mix(in oklab, var(--al-fg) 72%, transparent), transparent); color: var(--al-bg); pointer-events: none; } .gal-cap .al-small { opacity: .85; }
      @media (hover: hover) { .gal-cap { translate: 0 100%; opacity: 0; transition: translate .3s cubic-bezier(.2, .7, .2, 1), opacity .3s ease; } .gal-item:hover .gal-cap, .gal-item:has(.gal-link:focus-visible) .gal-cap { translate: 0 0; opacity: 1; } }
    `,
  },
  {
    id: 'gallery-thumb-picker', name: 'Large view with thumbnails',
    blurb: 'One large photograph with a row of four thumbnails underneath; choosing a thumbnail swaps the large view. Built from radio inputs, so it works by keyboard and without a script.',
    tags: ['picker', 'thumbnails', 'radio', 'showcase'],
    build: (c) => h('section', {}, h('div.al-container.gal-wrap.gal-pick', {},
      PICK.map((i) => h(`input.al-sr.gal-r${i + 1}`, { type: 'radio', name: c.id('view'), id: c.id(`v${i}`), checked: i === 0 })), head(2),
      h('div.gal-stage', {}, PICK.map((i) => h(`figure.gal-pane.gal-pane--${i + 1}`, {}, shot(i * 2, '(min-width: 56em) 60vw, 100vw', { ratio: '16 / 10', eager: i === 0 }), h('figcaption.al-small.al-muted', {}, `${i + 1} of 4 · ${TITLES[i * 2]}`)))),
      h('div.gal-thumbs', { role: 'group', 'aria-label': 'Choose a photograph' }, PICK.map((i) => h('label.gal-thumb', { for: c.id(`v${i}`) }, h('span.al-sr', {}, `Show ${TITLES[i * 2]}`), shot(i * 2, '20vw', { ratio: '4 / 3' })))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .gal-pick { position: relative; } .gal-stage { max-width: 60rem; width: 100%; margin-inline: auto; } .gal-pane { display: none; margin: 0; } .gal-pane .al-photo { width: 100%; } .gal-pane figcaption { margin-top: .6rem; text-align: center; }
      .gal-thumbs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .6rem; width: min(100%, 36rem); margin-inline: auto; }
      .gal-thumb { position: relative; display: block; overflow: hidden; border: 2px solid transparent; border-radius: var(--al-radius-sm); opacity: .65; cursor: pointer; transition: opacity .2s ease, border-color .2s ease; } .gal-thumb:hover { opacity: 1; }
      ${PICK_CSS}
    `,
    motion: '.gal-pane { animation: fade .4s ease both; }',
  },
  {
    id: 'gallery-mosaic', name: 'Mosaic with a hero tile',
    blurb: 'A six-tile mosaic where one large photograph spans two rows and columns beside four smaller ones and a wide strip. Dense and editorial; collapses to two columns on phones.',
    tags: ['mosaic', 'bento-like', 'hero-tile', 'dense'],
    build: () => h('section', {}, h('div.al-container.gal-wrap', {}, head(1),
      h('ul.gal-mosaic', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li', {}, shot(i, i === 0 ? '(min-width: 56em) 50vw, 100vw' : '(min-width: 56em) 25vw, 50vw', { fill: true, cls: 'al-photo--fill' })))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .gal-mosaic { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 9rem; grid-auto-flow: dense; gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .gal-mosaic > li { min-width: 0; min-height: 0; } .gal-mosaic .al-photo { width: 100%; height: 100%; min-height: 0; border-radius: var(--al-radius); }
      .gal-mosaic > li:nth-child(1) { grid-column: span 2; grid-row: span 2; } .gal-mosaic > li:nth-child(6) { grid-column: span 2; }
      @media (min-width: 56em) { .gal-mosaic { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 11rem; gap: 1rem; } }
    `,
  },
  {
    id: 'gallery-filmstrip', name: 'Scrolling filmstrip',
    blurb: 'A single row of tall photographs with captions that scrolls sideways with snapping and shows the next image peeking in. Swipe on touch, scroll or tab on desktop; no script.',
    tags: ['carousel', 'scroll-snap', 'filmstrip', 'captions'],
    build: () => h('section', {}, h('div.al-container.gal-wrap', {}, head(0),
      h('div.gal-strip', { role: 'region', 'aria-label': 'Photo strip', tabindex: '0' }, [0, 1, 2, 3, 4, 5].map((i) => h('figure.gal-frame', {}, shot(i, '(min-width: 56em) 28vw, 78vw', { ratio: '4 / 5' }), h('figcaption', {}, h('b', {}, TITLES[i]), h('span.al-small.al-muted', {}, `0${i + 1} / 06`))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .gal-strip { display: flex; gap: 1rem; padding-bottom: .75rem; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: thin; } .gal-strip:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .gal-frame { display: grid; flex: 0 0 min(78%, 20rem); gap: .6rem; min-width: 0; margin: 0; scroll-snap-align: start; } .gal-frame .al-photo { width: 100%; } .gal-frame figcaption { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
    `,
  },
];
