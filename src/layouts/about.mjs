// About and story: story split, value cards, founder letter, big statement, photo collage.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar } from '../engine/parts.mjs';

const STATS = [['2019', 'Founded'], ['24', 'People'], ['2,300+', 'Customers']];
const VALUES = [['heart', 'Care first'], ['eye', 'Be transparent'], ['zap', 'Ship small, often'], ['users', 'Win together'], ['sprout', 'Keep learning'], ['shield-check', 'Earn trust daily']];
const dl = () => h('dl.about-stats', {}, STATS.map(([v, l]) => h('div', {}, h('dd', {}, v), h('dt', {}, l))));
const STATS_CSS = '.about-stats { display: flex; flex-wrap: wrap; gap: 1.25rem 2.5rem; margin: 0; padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border); } .about-stats dd { margin: 0; font: var(--al-h-weight) clamp(1.75rem, 1.3rem + 1.5vw, 2.5rem) / 1.1 var(--al-font-display); letter-spacing: var(--al-h-track); } .about-stats dt { color: var(--al-muted); font-size: .875rem; }';
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .07s; } ${sel}:nth-child(3) { animation-delay: .14s; } ${sel}:nth-child(4) { animation-delay: .21s; } ${sel}:nth-child(5) { animation-delay: .28s; } ${sel}:nth-child(6) { animation-delay: .35s; }`;

export default [
  {
    id: 'about-story-split', name: 'Story with photo and numbers',
    blurb: 'A tall team photograph beside the company story: kicker, headline, two paragraphs and three headline numbers under a rule. The photo comes first on phones.',
    tags: ['story', 'photo', 'stats', 'split'],
    build: () => h('section', {}, h('div.al-container.about-split', {},
      photo({ theme: 'office', n: 1, ratio: '4 / 5', sizes: '(min-width: 56em) 45vw, 100vw' }),
      h('div.about-copy', {}, h('p.al-kicker', {}, 'Our story'), h('h2.al-h2', {}, T.sec('about', 0)), h('p.al-lead', {}, T.long(0)), h('p.al-muted', {}, T.long(1)), dl()))),
    css: `
      padding-block: var(--al-section-y);
      .about-split { display: grid; gap: clamp(1.75rem, 5vw, 4.5rem); align-items: center; } @media (min-width: 56em) { .about-split { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
      .about-split .al-photo { width: 100%; max-height: 38rem; } .about-copy { display: grid; gap: 1.1rem; min-width: 0; } .about-copy > p, .about-copy > h2 { margin: 0; } ${STATS_CSS}
    `,
    motion: RISE('.about-copy > *'),
  },
  {
    id: 'about-value-cards', name: 'Values as icon cards',
    blurb: 'Six company values as small cards with an icon tile and a short line each, three across on desktop and two on tablets, under a centered heading. Friendly and quick to scan.',
    tags: ['values', 'icons', 'cards', 'grid'],
    build: () => h('section', {}, h('div.al-container.about-wrap', {},
      h('header.about-head', {}, h('h2.al-h2', {}, T.sec('about', 0)), h('p.al-lead', {}, T.secLead('about', 2))),
      h('ul.about-values', {}, VALUES.map(([ic, t], i) => h('li.al-card.about-value', {}, h('span.al-ico', {}, icon(ic)), h('h3.al-h4', {}, t), h('p.al-muted', {}, T.p(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .about-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .about-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .about-head > * { margin: 0; }
      .about-values { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .about-values { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 64em) { .about-values { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .about-value { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: .6rem; min-width: 0; } .about-value > * { margin: 0; } .about-value .al-ico { margin-bottom: .4rem; }
    `,
    motion: RISE('.about-value'),
  },
  {
    id: 'about-founder-letter', name: 'Founder letter',
    blurb: 'A narrow, book-like letter: round portrait, a large opening paragraph, two paragraphs of body copy and a signature block. Personal and slow, for the page people read to decide to trust you.',
    tags: ['letter', 'founder', 'portrait', 'narrow'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow.about-letter', {},
      avatar(3, 'xl'), h('p.about-open', {}, T.long(2)), h('p.al-muted', {}, T.long(3)), h('p.al-muted', {}, T.long(0)),
      h('div.about-sign', {}, h('b', {}, T.person(3).name), h('span.al-small.al-muted', {}, `${T.person(3).role}, ${T.brand}`)))),
    css: `
      padding-block: var(--al-section-y);
      .about-letter { display: grid; gap: 1.4rem; } .about-letter > p { margin: 0; }
      .about-letter .al-avatar { width: 5rem; height: 5rem; font-size: 1.5rem; }
      .about-open { font: var(--al-h-weight) clamp(1.3rem, 1.05rem + 1.2vw, 1.85rem) / 1.35 var(--al-font-display); letter-spacing: var(--al-h-track); text-wrap: pretty; }
      .about-sign { display: grid; gap: .15rem; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); }
    `,
    motion: RISE('.about-letter > *'),
  },
  {
    id: 'about-statement', name: 'Big statement with numbers',
    blurb: 'One sentence of company purpose set in large display type with a few key words in the accent color, followed by a row of three numbers. A confident opener for the about page.',
    tags: ['statement', 'large-type', 'mission', 'stats'],
    build: () => h('section', {}, h('div.al-container.about-big', {},
      h('p.al-kicker', {}, 'What we believe'),
      h('h2.about-statement', {}, 'We make serious software feel ', h('em', {}, 'simple'), ', so the people using it can do their best work, and ', h('em', {}, 'go home on time'), '.'), dl())),
    css: `
      padding-block: var(--al-section-y);
      .about-big { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); } .about-big > p { margin: 0; }
      .about-statement { max-width: 22ch; margin: 0; font: var(--al-h-weight) clamp(2rem, 1rem + 4.2vw, 4.25rem) / 1.08 var(--al-font-display); letter-spacing: var(--al-h-track); text-wrap: balance; } .about-statement em { color: var(--al-accent-ink); font-style: normal; }
      ${STATS_CSS}
    `,
    motion: '.about-statement { animation: rise .9s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'about-photo-collage', name: 'Photo collage with columns',
    blurb: 'Three photographs of different sizes arranged as an offset collage above two short text columns. Shows the place and the people without a stock-photo feel; stacks cleanly on phones.',
    tags: ['collage', 'photos', 'two-column', 'culture'],
    build: () => h('section', {}, h('div.al-container.about-wrap', {},
      h('div.about-collage', {}, photo({ theme: 'coworking', n: 0, ratio: '4 / 3', sizes: '(min-width: 56em) 40vw, 100vw' }), photo({ theme: 'workspace', n: 1, ratio: '1 / 1', sizes: '(min-width: 56em) 22vw, 50vw' }), photo({ theme: 'office', n: 2, ratio: '3 / 4', sizes: '(min-width: 56em) 22vw, 50vw' })),
      h('div.about-cols', {}, h('h2.al-h2', {}, T.sec('about', 0)), h('p.al-muted', {}, T.long(1)), h('p.al-muted', {}, T.long(2))))),
    css: `
      padding-block: var(--al-section-y);
      .about-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .about-collage { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; align-items: start; } .about-collage .al-photo { width: 100%; } .about-collage > :first-child { grid-column: 1 / -1; }
      @media (min-width: 56em) { .about-collage { grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr) minmax(0, 1fr); gap: 1rem; } .about-collage > :first-child { grid-column: auto; } .about-collage > :nth-child(3) { margin-top: 3rem; } }
      .about-cols { display: grid; gap: 1.25rem 3rem; align-items: start; } @media (min-width: 56em) { .about-cols { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr); } .about-cols > h2 { margin-right: 1rem; } } .about-cols > * { margin: 0; min-width: 0; }
    `,
  },
];
