// Timelines and roadmaps: alternating vertical, horizontal track, now/next/later board, release log.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';

const YEARS = ['2019', '2020', '2021', '2022', '2023', '2024'];
const HEAD = '.tl-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } .tl-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .tl-head > * { margin: 0; }';
const head = (i) => h('header.tl-head', {}, h('h2.al-h2', {}, T.sec('timeline', i)), h('p.al-lead', {}, T.secLead('timeline', i)));
const COLS = [['Now', 'circle-play', 'Shipping', [['Shared dashboards', 'Done'], ['Single sign-on', 'In progress'], ['Audit log', 'In progress']]], ['Next', 'calendar', 'Planned', [['Mobile app', 'Planned'], ['Custom roles', 'Planned'], ['Public API v2', 'Planned']]], ['Later', 'telescope', 'Exploring', [['Offline mode', 'Idea'], ['AI summaries', 'Idea'], ['Data residency', 'Idea']]]];
const LOG = [['2.8.0', 'Nov 12, 2026', [['New', 'Shared dashboards with live cursors'], ['Improved', 'Faster search across large workspaces']]], ['2.7.2', 'Oct 29, 2026', [['Fixed', 'Calendar export dropped the last day'], ['Fixed', 'Dark mode contrast on charts']]], ['2.7.0', 'Oct 8, 2026', [['New', 'Single sign-on for every plan'], ['Improved', 'Onboarding takes two steps fewer']]]];

export default [
  {
    id: 'timeline-alternating', name: 'Alternating vertical timeline',
    blurb: 'A centered line with entries that alternate left and right on desktop: year, title and a sentence. On phones the line moves to the left edge and every entry sits to its right.',
    tags: ['vertical', 'alternating', 'history', 'milestones'],
    build: () => h('section', {}, h('div.al-container.tl-wrap', {}, head(6),
      h('ol.tl-v', {}, YEARS.map((y, i) => h('li.tl-v__item', {}, h('span.tl-dot', { 'aria-hidden': 'true' }), h('div.tl-v__card', {}, h('span.al-badge.al-badge--accent', {}, y), h('h3.al-h4', {}, T.h3(i)), h('p.al-muted', {}, T.p(i)))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .tl-v { position: relative; display: grid; gap: 1.5rem; margin: 0; padding: 0; list-style: none; }
      .tl-v::before { content: ""; position: absolute; inset-block: .5rem; inset-inline-start: .6875rem; width: 2px; background: var(--al-border); }
      .tl-v__item { position: relative; padding-inline-start: 2.5rem; } .tl-dot { position: absolute; inset-block-start: 1.35rem; inset-inline-start: 0; width: 1.375rem; height: 1.375rem; border: 3px solid var(--al-accent); border-radius: 50%; background: var(--al-bg); }
      .tl-v__card { display: grid; justify-items: start; gap: .5rem; padding: 1.25rem 1.4rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); } .tl-v__card > * { margin: 0; }
      @media (min-width: 56em) {
        .tl-v { gap: 2rem; } .tl-v::before { inset-inline-start: 50%; translate: -1px 0; }
        .tl-v__item { width: calc(50% - 2.25rem); padding-inline-start: 0; } .tl-v__item:nth-child(odd) { justify-self: start; } .tl-v__item:nth-child(even) { justify-self: end; }
        .tl-v__item:nth-child(odd) .tl-dot { inset-inline: auto calc(-2.25rem - .6875rem); } .tl-v__item:nth-child(even) .tl-dot { inset-inline: calc(-2.25rem - .6875rem) auto; }
      }
    `,
    motion: '.tl-v__item { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .tl-v__item:nth-child(2) { animation-delay: .08s; } .tl-v__item:nth-child(3) { animation-delay: .16s; } .tl-v__item:nth-child(4) { animation-delay: .24s; }',
  },
  {
    id: 'timeline-horizontal-track', name: 'Horizontal year track',
    blurb: 'Six year cards on a horizontal line that scrolls sideways with snapping, each with a node on the line, the year, a title and a sentence. Swipe on touch, arrow keys on desktop.',
    tags: ['horizontal', 'scroll-snap', 'years', 'track'],
    build: () => h('section', {}, h('div.al-container.tl-wrap', {}, head(6),
      h('ol.tl-h', { role: 'region', 'aria-label': 'Company timeline', tabindex: '0' }, YEARS.map((y, i) => h('li.tl-h__item', {}, h('span.tl-year', {}, y), h('span.tl-dot', { 'aria-hidden': 'true' }), h('h3.al-h4', {}, T.h3(i)), h('p.al-muted', {}, T.p(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .tl-h { position: relative; display: flex; gap: 1.5rem; margin: 0; padding: 0 0 1rem; overflow-x: auto; list-style: none; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: thin; } .tl-h:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .tl-h__item { position: relative; display: grid; flex: 0 0 min(78%, 17rem); align-content: start; gap: .5rem; padding-top: 3.25rem; scroll-snap-align: start; } .tl-h__item > h3, .tl-h__item > p { margin: 0; }
      .tl-h__item::before { content: ""; position: absolute; inset: 1.9rem -1.5rem auto 0; height: 2px; background: var(--al-border-strong); } .tl-h__item:last-child::before { inset-inline-end: 0; }
      .tl-year { position: absolute; inset: 0 auto auto 0; font: var(--al-h-weight) 1.5rem / 1 var(--al-font-display); letter-spacing: var(--al-h-track); } .tl-dot { position: absolute; inset: 1.5625rem auto auto 0; width: .8125rem; height: .8125rem; border-radius: 50%; background: var(--al-accent); box-shadow: 0 0 0 4px var(--al-bg); }
    `,
  },
  {
    id: 'timeline-roadmap-columns', name: 'Now, next and later roadmap',
    blurb: 'A three-column product roadmap with Now, Next and Later, each holding item cards with a status badge. Honest about what is shipping, planned or only an idea; stacks on phones.',
    tags: ['roadmap', 'columns', 'status', 'product'],
    build: () => h('section', {}, h('div.al-container.tl-wrap', {}, head(4),
      h('div.tl-board', {}, COLS.map(([t, ic, sub, items]) => h('section.tl-col', { 'aria-label': t }, h('header.tl-col__head', {}, h('span.al-ico', {}, icon(ic)), h('div', {}, h('h3.al-h4', {}, t), h('span.al-small.al-muted', {}, sub))),
        h('ul.tl-items', {}, items.map(([n, s]) => h('li.al-card.al-card--flat.tl-item', {}, h('b', {}, n), h('span', { class: ['al-badge', s === 'Done' && 'al-badge--accent', s === 'In progress' && 'al-badge--solid'] }, s))))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .tl-board { display: grid; gap: 1.5rem; } @media (min-width: 56em) { .tl-board { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .tl-col { display: grid; align-content: start; gap: 1rem; min-width: 0; padding: 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); }
      .tl-col__head { display: flex; align-items: center; gap: .85rem; } .tl-col__head h3 { margin: 0; } .tl-col__head > div { display: grid; }
      .tl-items { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; } .tl-item { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .85rem 1rem; } .tl-item b { min-width: 0; font-weight: 600; }
    `,
  },
  {
    id: 'timeline-release-log', name: 'Release log',
    blurb: 'A changelog: version and date pinned in a left column, each change on the right with a New, Improved or Fixed badge. Hairlines separate releases; the version stacks above on phones.',
    tags: ['changelog', 'releases', 'badges', 'log'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow.tl-wrap', {}, head(4),
      h('ol.tl-log', {}, LOG.map(([v, d, items]) => h('li.tl-rel', {}, h('div.tl-rel__ver', {}, h('b', {}, `v${v}`), h('time.al-small.al-muted', {}, d)),
        h('ul.tl-changes', {}, items.map(([k, t]) => h('li', {}, h('span', { class: ['al-badge', k === 'New' && 'al-badge--accent', k === 'Fixed' && 'al-badge--quiet'] }, k), t)))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .tl-log { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .tl-rel { display: grid; gap: .75rem 2rem; padding-block: 1.6rem; border-bottom: var(--al-hair) solid var(--al-border); } @media (min-width: 40em) { .tl-rel { grid-template-columns: 9rem minmax(0, 1fr); } }
      .tl-rel__ver { display: grid; align-content: start; gap: .15rem; font-variant-numeric: tabular-nums; } .tl-changes { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .tl-changes li { display: flex; align-items: baseline; flex-wrap: wrap; gap: .5rem .85rem; } .tl-changes .al-badge { min-width: 5.5rem; text-align: center; }
    `,
  },
];
