// Case studies: featured story, metric cards, result rows, challenge/solution/result. Companies are invented.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { logo, avatar } from '../engine/parts.mjs';

const METRICS = [['+38%', 'faster delivery'], ['2.4x', 'more qualified leads'], ['12 h', 'saved every week']];
const STORIES = [['+38%', 'faster delivery', 'Logistics', 0], ['2.4x', 'more qualified leads', 'Software', 1], ['-41%', 'support tickets', 'Retail', 2]];
const head = (i) => h('header.case-head', {}, h('h2.al-h2', {}, T.sec('casestudies', i)), h('p.al-lead', {}, T.secLead('casestudies', i)));
const HEAD = '.case-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .case-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .case-head > * { margin: 0; }';
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; }`;
const read = (i) => h('a.al-link', { href: `#story-${i + 1}` }, 'Read the story', icon('arrow-right', { size: 16 }));

export default [
  {
    id: 'casestudies-featured', name: 'Featured story with results',
    blurb: 'One customer story given room: a photograph, the company wordmark, a pull quote with the person, three result numbers and a read-the-story link. The photo leads on phones.',
    tags: ['featured', 'quote', 'metrics', 'photo'],
    build: () => h('section', {}, h('div.al-container.case-feat', {},
      photo({ theme: 'warehouse', n: 0, ratio: '4 / 3', sizes: '(min-width: 56em) 45vw, 100vw' }),
      h('div.case-feat__body', {}, logo(2), h('blockquote.case-quote', {}, h('p', {}, T.quote(0))),
        h('div.case-by', {}, avatar(1), h('div', {}, h('b', {}, T.person(1).name), h('span.al-small.al-muted', {}, T.person(1).role))),
        h('dl.case-nums', {}, METRICS.map(([v, l]) => h('div', {}, h('dd', {}, v), h('dt', {}, l)))), read(0)))),
    css: `
      padding-block: var(--al-section-y);
      .case-feat { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .case-feat { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); } } .case-feat .al-photo { width: 100%; }
      .case-feat__body { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; } .case-feat__body > * { margin: 0; }
      .case-quote { margin: 0; font: var(--al-h-weight) clamp(1.25rem, 1rem + 1.2vw, 1.85rem) / 1.3 var(--al-font-display); letter-spacing: var(--al-h-track); text-wrap: pretty; } .case-quote p { margin: 0; }
      .case-by { display: flex; align-items: center; gap: .75rem; } .case-by div { display: grid; }
      .case-nums { display: flex; flex-wrap: wrap; gap: 1rem 2.25rem; width: 100%; padding-block: 1.25rem; border-block: var(--al-hair) solid var(--al-border); } .case-nums dd { margin: 0; color: var(--al-accent-ink); font: var(--al-h-weight) clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem) / 1.1 var(--al-font-display); letter-spacing: var(--al-h-track); } .case-nums dt { color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE('.case-feat__body > *'),
  },
  {
    id: 'casestudies-metric-cards', name: 'Result-first cards',
    blurb: 'Three story cards that open with the headline result in big numerals, then the company wordmark, a one-sentence summary and a read link. The outcome is the hook, not the logo.',
    tags: ['cards', 'metrics', 'results', 'three-up'],
    build: () => h('section', {}, h('div.al-container.case-wrap', {}, head(3),
      h('div.case-grid', {}, STORIES.map(([v, l, ind, i]) => h('article.al-card.al-card--interactive.case-card', {},
        h('p.case-big', {}, v), h('span.al-small.al-muted', {}, l), h('div.case-card__logo', {}, logo(i + 1), h('span.al-badge', {}, ind)), h('p.al-muted', {}, T.p(i)), read(i)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .case-grid { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .case-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .case-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; justify-items: start; gap: .6rem; min-width: 0; } .case-card > * { margin: 0; }
      .case-big { color: var(--al-accent-ink); font: var(--al-h-weight) clamp(2.5rem, 2rem + 2.5vw, 3.75rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .case-card__logo { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; width: 100%; margin: .9rem 0 .4rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); }
    `,
    motion: RISE('.case-card'),
  },
  {
    id: 'casestudies-result-rows', name: 'Story rows with headline metric',
    blurb: 'A list of customer stories as rows: wordmark, title, industry tag and the headline number on the right with an arrow. Compact enough to show many stories; wraps to two lines on phones.',
    tags: ['list', 'rows', 'metrics', 'archive'],
    build: () => h('section', {}, h('div.al-container.case-wrap', {}, head(3),
      h('ul.case-rows', {}, [0, 1, 2, 3, 4].map((i) => h('li.case-row', {}, logo(i), h('div.case-row__text', {}, h('h3.al-h4', {}, T.h2(i)), h('span.al-small.al-muted', {}, ['Logistics', 'Software', 'Retail', 'Health', 'Finance'][i])),
        h('b.case-row__num', {}, ['+38%', '2.4x', '-41%', '+27%', '12 h'][i]), h('a.al-btn.al-btn--ghost.al-btn--icon', { href: `#story-${i + 1}`, 'aria-label': `Read story ${i + 1}` }, icon('arrow-right'))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .case-rows { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .case-row { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: .5rem 1rem; padding-block: 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); } .case-row .al-logo { grid-column: 1 / -1; }
      .case-row__text { display: grid; gap: .15rem; min-width: 0; } .case-row__text h3 { margin: 0; } .case-row__num { color: var(--al-accent-ink); font: var(--al-h-weight) 1.5rem / 1 var(--al-font-display); font-variant-numeric: tabular-nums; }
      @media (min-width: 48em) { .case-row { grid-template-columns: 11rem minmax(0, 1fr) 6rem auto; gap: 1.5rem; } .case-row .al-logo { grid-column: auto; } .case-row__num { text-align: end; } }
    `,
  },
  {
    id: 'casestudies-challenge-result', name: 'Challenge, solution, result',
    blurb: 'A story laid out as three labelled columns, Challenge, Solution and Result, under a wide photograph and the customer wordmark. Gives a full case study the shape buyers expect.',
    tags: ['story', 'three-part', 'photo', 'structured'],
    build: () => h('section', {}, h('div.al-container.case-wrap', {},
      h('div.case-hero', {}, photo({ theme: 'construction', n: 1, ratio: '21 / 9', sizes: '100vw' }), h('div.case-hero__logo', {}, logo(4), h('span.al-badge', {}, 'Construction'))),
      h('div.case-parts', {}, [['Challenge', 'target'], ['Solution', 'lightbulb'], ['Result', 'trending-up']].map(([t, ic], i) => h('div.case-part', {}, h('span.al-ico', {}, icon(ic)), h('h3.al-h4', {}, t), h('p.al-muted', {}, T.long(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .case-wrap { display: grid; gap: clamp(1.75rem, 4vw, 3rem); }
      .case-hero { display: grid; gap: 1rem; } .case-hero .al-photo { width: 100%; } .case-hero__logo { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1rem; }
      .case-parts { display: grid; gap: 1.75rem; } @media (min-width: 56em) { .case-parts { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.5rem; } }
      .case-part { display: grid; align-content: start; justify-items: start; gap: .65rem; min-width: 0; padding-top: 1.25rem; border-top: calc(var(--al-hair) * 2) solid var(--al-fg); } .case-part > * { margin: 0; }
    `,
    motion: RISE('.case-part'),
  },
];
