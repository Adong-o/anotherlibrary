// How it works: connected row, vertical timeline, icon cards, large numerals, photo strip, onboarding checklist.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';

const f = (i) => T.feat(i);
const IC = ['user-plus', 'sliders-horizontal', 'rocket', 'chart-line', 'users'];
const head = (i, center) => h('header.step-head', { class: center ? 'step-head--center' : undefined }, h('h2.al-h2', {}, T.sec('steps', i)), h('p.al-lead', {}, T.secLead('steps', i)));
const HEAD = '.step-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } .step-head { display: grid; gap: 1rem; max-width: 42rem; } .step-head > * { margin: 0; }';
const CENTER = '.step-head--center { justify-items: center; margin-inline: auto; text-align: center; }';
const SPLIT = '.step-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; } @media (min-width: 56em) { .step-split { grid-template-columns: minmax(0, .85fr) minmax(0, 1.3fr); } .step-intro { position: sticky; top: 2rem; } } .step-intro { display: grid; gap: 1rem; min-width: 0; } .step-intro > * { margin: 0; }';
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; } ${sel}:nth-child(5) { animation-delay: .32s; }`;
const TASKS = [['Create your workspace', true], ['Invite your team', true], ['Connect a data source', false], ['Publish your first report', false]];

export default [
  {
    id: 'steps-numbered-row', name: 'Connected row of four',
    blurb: 'Four numbered circles joined by a dashed line, each with a title and a sentence. Runs left to right on desktop and stacks into a simple list on phones.',
    tags: ['row', 'numbered', 'connected', 'four-steps'],
    build: () => h('section', {}, h('div.al-container.step-wrap', {}, head(1, true),
      h('ol.step-row', {}, [0, 1, 2, 3].map((i) => h('li.step-item', {}, h('span.step-no', {}, String(i + 1)), h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .step-row { display: grid; gap: 2rem; margin: 0; padding: 0; list-style: none; }
      .step-item { position: relative; display: grid; align-content: start; gap: .6rem; min-width: 0; } .step-item p { margin: 0; }
      .step-no { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; margin-bottom: .4rem; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; font-variant-numeric: tabular-nums; }
      @media (min-width: 56em) { .step-row { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2.5rem; } .step-item:not(:last-child)::after { content: ""; position: absolute; top: 1.25rem; inset-inline: 3.5rem -1.25rem; border-top: 2px dashed var(--al-border-strong); } }
    `,
    motion: RISE('.step-item'),
  },
  {
    id: 'steps-vertical-timeline', name: 'Vertical timeline',
    blurb: 'A pinned intro beside a vertical line with five numbered markers; each step has a title, a sentence and a small outcome label. One column on phones with the line kept on the left.',
    tags: ['timeline', 'vertical', 'sticky', 'five-steps'],
    build: () => h('section', {}, h('div.al-container.step-split', {},
      h('div.step-intro', {}, h('h2.al-h2', {}, T.sec('steps', 1)), h('p.al-lead', {}, T.secLead('steps', 0))),
      h('ol.step-tl', {}, [0, 1, 2, 3, 4].map((i) => h('li', {}, h('span.step-no', {}, String(i + 1)), h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body), h('span.al-badge', {}, ['5 minutes', 'Same day', 'Day two', 'Week one', 'Ongoing'][i])))))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT}
      .step-tl { margin: 0; padding: 0; list-style: none; min-width: 0; }
      .step-tl > li { position: relative; display: grid; justify-items: start; gap: .45rem; padding: 0 0 2.25rem 3.5rem; } .step-tl > li:last-child { padding-bottom: 0; } .step-tl p { margin: 0; }
      .step-tl > li:not(:last-child)::before { content: ""; position: absolute; top: 2.75rem; bottom: .25rem; inset-inline-start: 1.1875rem; width: 2px; background: var(--al-border); }
      .step-no { position: absolute; inset-block-start: 0; inset-inline-start: 0; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border: 2px solid var(--al-accent); border-radius: 50%; background: var(--al-bg); color: var(--al-accent-ink); font-weight: 700; font-variant-numeric: tabular-nums; }
    `,
    motion: RISE('.step-tl > li'),
  },
  {
    id: 'steps-icon-cards', name: 'Icon cards with step labels',
    blurb: 'Four cards with an icon tile, a small Step label and a short description, two across on tablets and four on desktop. Friendly and scannable for onboarding flows.',
    tags: ['cards', 'icons', 'grid', 'onboarding'],
    build: () => h('section', {}, h('div.al-container.step-wrap', {}, head(2, false),
      h('ol.step-cards', {}, [0, 1, 2, 3].map((i) => h('li', {}, h('article.al-card.step-card', {}, h('div.step-card__top', {}, h('span.al-ico', {}, icon(IC[i])), h('span.al-badge', {}, `Step ${i + 1}`)), h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .step-cards { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
      @media (min-width: 40em) { .step-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 64em) { .step-cards { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .step-cards > li { display: grid; } .step-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: .7rem; min-width: 0; } .step-card > * { margin: 0; }
      .step-card__top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: .6rem; }
    `,
    motion: RISE('.step-cards > li'),
  },
  {
    id: 'steps-large-numerals', name: 'Large numerals list',
    blurb: 'Oversized display numerals set against titles and copy in hairline-separated rows, with the heading pinned on the left. Editorial and calm; numerals scale down on phones.',
    tags: ['editorial', 'numerals', 'list', 'sticky'],
    build: () => h('section', {}, h('div.al-container.step-split', {},
      h('div.step-intro', {}, h('h2.al-h2', {}, T.sec('steps', 2)), h('p.al-lead', {}, T.secLead('steps', 1)), h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0), icon('arrow-right'))),
      h('ol.step-big', {}, [0, 1, 2, 3].map((i) => h('li', {}, h('span.step-n', {}, `0${i + 1}`), h('div.step-big__text', {}, h('h3.al-h3', {}, f(i).title), h('p.al-muted', {}, f(i).body))))))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT}
      .step-intro { justify-items: start; }
      .step-big { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); min-width: 0; }
      .step-big > li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: clamp(1rem, 3vw, 2.25rem); padding-block: clamp(1.25rem, 3vw, 2rem); border-bottom: var(--al-hair) solid var(--al-border); }
      .step-n { min-width: 2.2ch; color: var(--al-accent-ink); font: var(--al-h-weight) clamp(2.25rem, 1.5rem + 3vw, 4rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); font-variant-numeric: tabular-nums; }
      .step-big__text { display: grid; gap: .5rem; min-width: 0; } .step-big__text > * { margin: 0; }
    `,
    motion: RISE('.step-big > li'),
  },
  {
    id: 'steps-photo-strip', name: 'Photo strip',
    blurb: 'Four tall photographs, each with a numbered badge on the picture and a title and sentence below. A human way to explain a service from first call to finished job.',
    tags: ['photo', 'strip', 'services', 'four-steps'],
    build: () => h('section', {}, h('div.al-container.step-wrap', {}, head(1, true),
      h('ol.step-photos', {}, [0, 1, 2, 3].map((i) => h('li.step-ph', {}, h('div.step-ph__media', {}, photo({ theme: 'office', n: i, ratio: '4 / 5', sizes: '(min-width: 64em) 22vw, (min-width: 40em) 45vw, 100vw' }), h('span.step-no', {}, String(i + 1))),
        h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .step-photos { display: grid; gap: 1.75rem 1.25rem; margin: 0; padding: 0; list-style: none; }
      @media (min-width: 40em) { .step-photos { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 64em) { .step-photos { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .step-ph { display: grid; align-content: start; gap: .6rem; min-width: 0; } .step-ph p { margin: 0; } .step-ph__media { position: relative; margin-bottom: .4rem; }
      .step-no { position: absolute; inset: .75rem auto auto .75rem; z-index: 4; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 50%; background: var(--al-bg); color: var(--al-fg); font-weight: 700; box-shadow: var(--al-shadow); font-variant-numeric: tabular-nums; }
    `,
    motion: RISE('.step-ph'),
  },
  {
    id: 'steps-onboarding-checklist', name: 'Onboarding checklist card',
    blurb: 'A product-style setup card: a progress bar with two of four done, completed tasks struck through, the current task highlighted with its action and the rest waiting. Sits beside a short pitch.',
    tags: ['checklist', 'progress', 'onboarding', 'card'],
    build: () => h('section', {}, h('div.al-container.step-split', {},
      h('div.step-intro', {}, h('h2.al-h2', {}, T.sec('steps', 0)), h('p.al-lead', {}, T.secLead('steps', 2))),
      h('div.al-card.step-check', {}, h('div.step-check__top', {}, h('b', {}, 'Get started'), h('span.al-small.al-muted', {}, '2 of 4 complete')),
        h('div.step-bar', { role: 'progressbar', 'aria-valuenow': '50', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Setup progress' }, h('span.step-bar__fill')),
        h('ul.step-tasks', {}, TASKS.map(([t, done], i) => h('li', { class: ['step-task', done && 'step-task--done', !done && i === 2 && 'step-task--now'] },
          h('span.step-tick', { 'aria-hidden': 'true' }, done ? icon('check', { size: 14 }) : null), h('span.step-task__t', {}, t), done ? h('span.al-sr', {}, 'Done') : null,
          !done && i === 2 ? h('a.al-btn.al-btn--primary.al-btn--sm', { href: '#connect' }, 'Connect') : null)))))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT}
      .step-check { display: grid; gap: 1.1rem; min-width: 0; } .step-check__top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
      .step-bar { height: .5rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .step-bar__fill { display: block; width: 50%; height: 100%; border-radius: inherit; background: var(--al-accent); }
      .step-tasks { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; }
      .step-task { position: relative; display: flex; align-items: center; gap: .85rem; min-height: 3.25rem; padding: .6rem .9rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); }
      .step-task__t { flex: 1 1 auto; min-width: 0; font-weight: 500; }
      .step-tick { display: grid; place-items: center; flex: none; width: 1.5rem; height: 1.5rem; border: 2px solid var(--al-border-strong); border-radius: 50%; }
      .step-task--done { color: var(--al-muted); } .step-task--done .step-task__t { text-decoration: line-through; } .step-task--done .step-tick { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .step-task--now { border-color: var(--al-accent); background: var(--al-accent-soft); } .step-task--now .step-tick { border-color: var(--al-accent); }
    `,
    motion: '.step-bar__fill { transform-origin: left; animation: grow-x 1.1s cubic-bezier(.2, .7, .2, 1) both; }',
  },
];
