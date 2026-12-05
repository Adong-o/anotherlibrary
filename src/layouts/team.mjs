// Team: portrait grid, circle avatars, leadership bios, directory rows, hover overlay, hiring split. Portraits are real, credited photographs.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar } from '../engine/parts.mjs';

const P = (i) => T.person(i);
const portrait = (i, ratio, sizes, cls) => photo({ theme: 'portrait', n: i, ratio, sizes, cls });
const head = (i, center) => h('header.team-head', { class: center ? 'team-head--center' : undefined }, h('h2.al-h2', {}, T.sec('team', i)), h('p.al-lead', {}, T.secLead('team', i)));
const HEAD = '.team-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } .team-head { display: grid; gap: 1rem; max-width: 42rem; } .team-head > * { margin: 0; }';
const CENTER = '.team-head--center { justify-items: center; margin-inline: auto; text-align: center; }';
const LOCS = ['Nairobi', 'Lisbon', 'Toronto', 'Osaka', 'Bengaluru', 'Mexico City'];
const links = (i) => h('div.team-links', {}, h('a.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { href: '#mail', 'aria-label': `Email ${P(i).name}` }, icon('mail', { size: 18 })), h('a.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { href: '#site', 'aria-label': `${P(i).name} online` }, icon('link', { size: 18 })));
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .06s; } ${sel}:nth-child(3) { animation-delay: .12s; } ${sel}:nth-child(4) { animation-delay: .18s; } ${sel}:nth-child(5) { animation-delay: .24s; } ${sel}:nth-child(6) { animation-delay: .3s; }`;

export default [
  {
    id: 'team-portrait-grid', name: 'Portrait grid',
    blurb: 'Eight people as tall portrait photographs with name and role beneath, four across on desktop, two on phones. Plain and honest: the faces do the work.',
    tags: ['grid', 'portraits', 'photo', 'eight-people'],
    build: () => h('section', {}, h('div.al-container.team-wrap', {}, head(1, true),
      h('ul.team-grid', {}, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => h('li.team-card', {}, portrait(i, '4 / 5', '(min-width: 64em) 22vw, 45vw'), h('b', {}, P(i).name), h('span.al-small.al-muted', {}, P(i).role)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .team-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .team-grid { gap: 2rem 1.25rem; } } @media (min-width: 64em) { .team-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .team-card { display: grid; align-content: start; gap: .2rem; min-width: 0; } .team-card .al-photo { margin-bottom: .6rem; }
    `,
    motion: RISE('.team-card'),
  },
  {
    id: 'team-circles', name: 'Circle avatars',
    blurb: 'Six large round portraits centered in a tidy grid with name and role, two across on phones, three on tablets and six on wide screens. A friendly, compact about-us block.',
    tags: ['avatars', 'circles', 'centered', 'compact'],
    build: () => h('section', {}, h('div.al-container.team-wrap', {}, head(0, true),
      h('ul.team-circ', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li', {}, avatar(i, 'xl'), h('b', {}, P(i).name), h('span.al-small.al-muted', {}, P(i).role)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .team-circ { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .team-circ { grid-template-columns: repeat(3, minmax(0, 1fr)); } } @media (min-width: 64em) { .team-circ { grid-template-columns: repeat(6, minmax(0, 1fr)); } }
      .team-circ > li { display: grid; justify-items: center; gap: .2rem; min-width: 0; text-align: center; } .team-circ .al-avatar { width: clamp(5rem, 14vw, 7.5rem); height: clamp(5rem, 14vw, 7.5rem); margin-bottom: .6rem; font-size: 1.5rem; }
    `,
    motion: RISE('.team-circ > li'),
  },
  {
    id: 'team-leadership', name: 'Leadership with bios',
    blurb: 'Two leaders side by side, each with a large portrait, name, role, a short bio and contact links. For about pages that introduce founders properly. Stacks on phones.',
    tags: ['leadership', 'bios', 'founders', 'two-up'],
    build: () => h('section', {}, h('div.al-container.team-wrap', {}, head(2, false),
      h('div.team-duo', {}, [3, 0].map((i) => h('article.team-lead', {}, portrait(i, '1 / 1', '(min-width: 48em) 45vw, 100vw'),
        h('div.team-lead__body', {}, h('div', {}, h('h3.al-h3', {}, P(i).name), h('p.al-muted', {}, P(i).role)), h('p', {}, T.long(i)), links(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .team-duo { display: grid; gap: clamp(2rem, 5vw, 3rem); } @media (min-width: 48em) { .team-duo { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2rem, 5vw, 4rem); } }
      .team-lead { display: grid; align-content: start; gap: 1.25rem; min-width: 0; } .team-lead__body { display: grid; gap: .9rem; } .team-lead__body p { margin: 0; } .team-lead__body h3 { margin: 0; }
      .team-links { display: flex; gap: .25rem; margin-inline-start: -.6rem; }
    `,
  },
  {
    id: 'team-directory-rows', name: 'Directory rows',
    blurb: 'A scannable directory: round portrait, name and role, city and a quiet email action per row, divided by hairlines. Location tucks under the role on narrow screens.',
    tags: ['directory', 'rows', 'avatars', 'list'],
    build: () => h('section', {}, h('div.al-container.team-wrap', {}, head(1, false),
      h('ul.team-rows', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li.team-row', {}, avatar(i), h('div.team-row__who', {}, h('b', {}, P(i).name), h('span.al-small.al-muted', {}, P(i).role)),
        h('span.team-row__loc', {}, icon('map-pin', { size: 16 }), LOCS[i]), h('a.al-btn.al-btn--ghost.al-btn--icon', { href: '#mail', 'aria-label': `Email ${P(i).name}` }, icon('mail'))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .team-rows { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .team-row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .25rem 1rem; padding-block: 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .team-row__who { display: grid; min-width: 0; } .team-row__loc { display: none; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .9375rem; }
      @media (min-width: 40em) { .team-row { grid-template-columns: auto minmax(0, 1.4fr) minmax(0, 1fr) auto; } .team-row__loc { display: inline-flex; } }
    `,
    motion: RISE('.team-row'),
  },
  {
    id: 'team-hover-overlay', name: 'Photo cards with hover links',
    blurb: 'Four portrait cards with name and role over a soft scrim; email and website links appear on hover or keyboard focus. On touch screens the links are always visible.',
    tags: ['overlay', 'hover', 'photo', 'social'],
    build: () => h('section', {}, h('div.al-container.team-wrap', {}, head(0, true),
      h('ul.team-over', {}, [0, 1, 2, 3].map((i) => h('li.team-tile.al-onphoto', {}, portrait(i, '3 / 4', '(min-width: 64em) 22vw, 45vw', 'al-photo--bg'), h('div.al-scrim', { 'aria-hidden': 'true' }),
        h('div.team-tile__body.al-onphoto__body', {}, h('b', {}, P(i).name), h('span.al-small', {}, P(i).role), links(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .team-over { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 64em) { .team-over { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .team-tile { position: relative; display: grid; align-items: end; min-width: 0; overflow: hidden; border-radius: var(--al-radius); aspect-ratio: 3 / 4; }
      .team-tile__body { display: grid; gap: .1rem; padding: 1rem; } .team-tile__body > span { color: var(--al-muted); }
      .team-tile .team-links { margin: .5rem 0 0; color: var(--al-fg); } .team-tile .al-btn { color: inherit; }
      @media (hover: hover) { .team-tile .team-links { opacity: 0; translate: 0 .35rem; transition: opacity .2s ease, translate .2s ease; } .team-tile:hover .team-links, .team-tile:focus-within .team-links { opacity: 1; translate: 0 0; } }
      .team-links { display: flex; gap: .25rem; margin-inline-start: -.6rem; }
    `,
  },
  {
    id: 'team-hiring-split', name: 'We are hiring split',
    blurb: 'A short story with two numbers (people and countries) and an open-roles action on the left, a staggered mosaic of six portraits on the right. Doubles as a careers teaser.',
    tags: ['hiring', 'mosaic', 'stats', 'careers'],
    build: () => h('section', {}, h('div.al-container.team-split', {},
      h('div.team-copy', {}, h('p.al-kicker', {}, 'Join us'), h('h2.al-h2', {}, T.sec('careers', 1)), h('p.al-lead', {}, T.secLead('careers', 2)),
        h('dl.team-nums', {}, h('div', {}, h('dt', {}, 'People'), h('dd', {}, '24')), h('div', {}, h('dt', {}, 'Countries'), h('dd', {}, '11')), h('div', {}, h('dt', {}, 'Open roles'), h('dd', {}, '5'))),
        h('a.al-btn.al-btn--primary', { href: '#roles' }, 'See open roles', icon('arrow-right'))),
      h('ul.team-mosaic', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li', {}, portrait(i, '1 / 1', '(min-width: 56em) 18vw, 30vw')))))),
    css: `
      padding-block: var(--al-section-y);
      .team-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .team-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
      .team-copy { display: grid; justify-items: start; gap: 1.1rem; min-width: 0; } .team-copy > * { margin: 0; }
      .team-nums { display: flex; flex-wrap: wrap; gap: 1rem 2.5rem; margin: .5rem 0; } .team-nums dt { color: var(--al-muted); font-size: .875rem; } .team-nums dd { margin: 0; font: var(--al-h-weight) clamp(2rem, 1.5rem + 2vw, 3rem) / 1.1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .team-mosaic { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .75rem; margin: 0; padding: 0; list-style: none; } .team-mosaic > li { min-width: 0; } .team-mosaic > li:nth-child(3n + 2) { translate: 0 1.5rem; }
      .team-mosaic .al-photo { border-radius: var(--al-radius); }
    `,
    motion: '.team-mosaic > li { animation: pop .6s cubic-bezier(.2, .7, .2, 1) both; } .team-mosaic > li:nth-child(2) { animation-delay: .06s; } .team-mosaic > li:nth-child(3) { animation-delay: .12s; } .team-mosaic > li:nth-child(4) { animation-delay: .18s; } .team-mosaic > li:nth-child(5) { animation-delay: .24s; } .team-mosaic > li:nth-child(6) { animation-delay: .3s; }',
  },
];
