// Newsletter capture: inline bar, centered card, photo split, compact box, benefits with issue preview.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatars, checkList } from '../engine/parts.mjs';

const form = (c, o = {}) => h('form', { class: [o.stack ? 'news-stack' : 'al-inline-form', 'news-form'], action: '/subscribe', method: 'post' },
  h('label.al-sr', { for: c.id('email') }, 'Email address'),
  h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }),
  h('button', { class: ['al-btn', 'al-btn--primary', o.stack && 'al-btn--block'], type: 'submit' }, o.label || 'Subscribe'));
const STACK = '.news-stack { display: grid; gap: .6rem; }';
const NOTE = (t = 'No spam. Unsubscribe any time.') => h('p.al-small.al-muted.news-note', {}, t);

export default [
  {
    id: 'newsletter-inline-bar', name: 'Inline bar',
    blurb: 'A bordered band with a short headline and supporting line on the left and a single-line email form on the right. The compact choice for the end of an article or a footer top.',
    tags: ['inline', 'bar', 'compact', 'form'],
    build: (c) => h('section', {}, h('div.al-container', {}, h('div.news-bar', {},
      h('div.news-copy', {}, h('h2.al-h3', {}, T.sec('newsletter', 0)), h('p.al-muted', {}, T.secLead('newsletter', 0))),
      h('div.news-side', {}, form(c), NOTE())))),
    css: `
      padding-block: var(--al-section-y);
      .news-bar { display: grid; gap: 1.5rem; align-items: center; padding: clamp(1.5rem, 4vw, 2.5rem); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      @media (min-width: 56em) { .news-bar { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3rem; } }
      .news-form { min-width: 0; } .news-copy, .news-side { display: grid; gap: .5rem; min-width: 0; } .news-copy > *, .news-note { margin: 0; } .news-side { gap: .75rem; }
    `,
  },
  {
    id: 'newsletter-card-centered', name: 'Centered card with icon',
    blurb: 'A narrow card with a mail icon tile, headline, one line of copy, the email form and a privacy note, centered on the page. Quiet and trustworthy; the form stacks on phones.',
    tags: ['centered', 'card', 'icon', 'privacy-note'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow', {}, h('div.al-card.news-card', {},
      h('span.al-ico', {}, icon('mail')), h('h2.al-h3', {}, T.sec('newsletter', 1)), h('p.al-muted', {}, T.secLead('newsletter', 2)), form(c, { label: 'Join the list' }), NOTE('One email a week. Unsubscribe any time.')))),
    css: `
      padding-block: var(--al-section-y);
      .news-card { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 1rem; padding: clamp(1.75rem, 5vw, 3rem); text-align: center; } .news-card > p, .news-card > h2 { margin: 0; }
      .news-form { width: min(100%, 30rem); margin-top: .5rem; } .news-note { margin: 0; }
    `,
    motion: '.news-card > * { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } .news-card > :nth-child(2) { animation-delay: .05s; } .news-card > :nth-child(3) { animation-delay: .1s; } .news-card > :nth-child(4) { animation-delay: .15s; }',
  },
  {
    id: 'newsletter-photo-split', name: 'Photo with sign-up',
    blurb: 'A photograph fills one half and the sign-up fills the other: kicker, headline, lead, a stacked email form and a note. The photo moves above the copy on phones.',
    tags: ['split', 'photo', 'stacked-form', 'editorial'],
    build: (c) => h('section', {}, h('div.al-container.news-split', {},
      photo({ theme: 'workspace', n: 2, ratio: '4 / 3', sizes: '(min-width: 56em) 50vw, 100vw' }),
      h('div.news-copy', {}, h('p.al-kicker', {}, 'The Sunday letter'), h('h2.al-h2', {}, T.sec('newsletter', 2)), h('p.al-lead', {}, T.secLead('newsletter', 1)), form(c, { stack: true, label: 'Send me the letter' }), NOTE()))),
    css: `
      padding-block: var(--al-section-y);
      .news-split { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .news-split { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .news-split .al-photo { width: 100%; }
      .news-copy { display: grid; gap: 1rem; min-width: 0; } .news-copy > * { margin: 0; } ${STACK} .news-form { max-width: 26rem; } .news-note { margin: 0; }
    `,
  },
  {
    id: 'newsletter-compact-box', name: 'Compact sidebar box',
    blurb: 'A small bordered box with a title, two lines of copy, an email field and a full-width button, built to sit in a sidebar, a footer column or between article paragraphs.',
    tags: ['compact', 'sidebar', 'stacked', 'small'],
    build: (c) => h('section', {}, h('div.al-container', {}, h('div.al-card.news-box', {},
      h('h2.al-h4', {}, 'Stay in the loop'), h('p.al-small.al-muted', {}, T.p(1)), form(c, { stack: true }), NOTE('We never share your email.')))),
    css: `
      padding-block: var(--al-section-y);
      .news-box { display: grid; grid-template-columns: minmax(0, 1fr); gap: .75rem; width: min(100%, 22rem); margin-inline: auto; } .news-box > * { margin: 0; } ${STACK} .news-form { min-width: 0; } .news-note { margin: 0; }
    `,
  },
  {
    id: 'newsletter-issue-preview', name: 'Benefits with issue preview',
    blurb: 'Pitch, three included benefits, the form and a reader count on the left; a mock of the latest issue on the right so people see what lands in their inbox. Stacks on phones.',
    tags: ['preview', 'benefits', 'social-proof', 'split'],
    build: (c) => h('section', {}, h('div.al-container.news-prev', {},
      h('div.news-copy', {}, h('h2.al-h2', {}, T.sec('newsletter', 3)), h('p.al-lead', {}, T.secLead('newsletter', 2)), checkList(['One short email every Friday', 'Practical ideas you can use today', 'Unsubscribe in one click']),
        form(c), h('div.news-readers', {}, avatars(4, 2), h('span.al-small.al-muted', {}, 'Join 12,000 readers'))),
      h('article.al-card.news-issue', { 'aria-label': 'Latest issue preview' }, h('div.news-issue__top', {}, h('span.al-badge', {}, 'Issue 48'), h('span.al-small.al-muted', {}, 'Nov 13, 2026')),
        h('h3.al-h3', {}, T.h2(1)), h('div.news-lines', {}, h('span.al-sk.al-sk--w90'), h('span.al-sk.al-sk--w70'), h('span.al-sk.al-sk--w90'), h('span.al-sk.al-sk--w50')),
        h('div.news-issue__item', {}, h('span.al-ico', {}, icon('lightbulb')), h('b', {}, T.h3(3))), h('div.news-issue__item', {}, h('span.al-ico', {}, icon('chart-line')), h('b', {}, T.h3(4)))))),
    css: `
      padding-block: var(--al-section-y);
      .news-prev { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .news-prev { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); } }
      .news-copy { display: grid; gap: 1.1rem; min-width: 0; } .news-copy > * { margin: 0; } .news-form { max-width: 30rem; }
      .news-readers { display: flex; align-items: center; gap: .75rem; }
      .news-issue { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; min-width: 0; } .news-issue > * { margin: 0; }
      .news-issue__top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; } .news-lines { display: grid; gap: .6rem; }
      .news-issue__item { display: flex; align-items: center; gap: .85rem; padding: .8rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); }
    `,
    motion: '.news-issue { animation: float 7s ease-in-out infinite; }',
  },
];
