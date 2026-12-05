// FAQ layouts: sticky intro, categorized tabs, card grid, search-first help, large type, all-answers-visible.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatars } from '../engine/parts.mjs';

const item = (i, o = {}) => h('details.faq-item', { name: o.name, open: o.open }, h('summary.faq-q', {}, h('span', {}, T.q(i)), icon(o.icon || 'plus')), h('div.faq-a', {}, h('p', {}, T.a(i))));
const LIST = '.faq-item { border-bottom: var(--al-hair) solid var(--al-border); } .faq-item:first-child { border-top: var(--al-hair) solid var(--al-border); } .faq-q { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; padding-block: 1.1rem; font-weight: 600; cursor: pointer; list-style: none; } .faq-q::-webkit-details-marker { display: none; } .faq-q:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: var(--al-radius-sm); } .faq-q .al-icon { flex: none; transition: rotate .2s ease; } .faq-a { padding-bottom: 1.4rem; max-width: 60ch; color: var(--al-muted); } .faq-a p { margin: 0; }';
const PLUS = '.faq-item[open] .faq-q .al-icon { rotate: 45deg; color: var(--al-accent-ink); }';
const HEAD = '.faq-head { display: grid; justify-items: center; gap: 1rem; text-align: center; } .faq-head .al-lead { max-width: 36rem; margin: 0; }';
const CATS = [['Billing', 'credit-card'], ['Security', 'shield-check'], ['Product', 'layers'], ['Support', 'life-buoy']];
const CARD_ICONS = ['rocket', 'repeat', 'lock', 'gift', 'plug', 'circle-help'];
const TOPICS = ['Getting started', 'Billing', 'Security', 'Integrations', 'Account'];
const tabCss = CATS.map((_, i) => { const n = i + 1; return `
      .faq-box:has(.faq-r${n}:checked) .faq-pane--${n} { display: block; }
      .faq-box:has(.faq-r${n}:checked) .faq-tab:nth-child(${n}) { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
      .faq-box:has(.faq-r${n}:focus-visible) .faq-tab:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');

export default [
  {
    id: 'faq-sticky-intro', name: 'Sticky intro with contact card',
    blurb: 'Heading, lead and a still-have-questions card with team portraits stay pinned on the left while the questions scroll on the right. The pinned side stacks above the list on phones.',
    tags: ['two-column', 'sticky', 'contact-card', 'accordion'],
    build: (c) => h('section', {}, h('div.al-container.faq-split', {},
      h('div.faq-intro', {}, h('h2.al-h2', {}, T.sec('faq', 0)), h('p.al-lead', {}, T.secLead('faq', 2)),
        h('div.al-card.faq-help', {}, avatars(3, 2), h('div', {}, h('b', {}, 'Still have questions?'), h('p.al-small.al-muted', {}, 'A real person replies within a few hours.')),
          h('a.al-btn.al-btn--secondary', { href: '#contact' }, icon('message-circle'), 'Talk to us'))),
      h('div.faq-list', {}, [0, 1, 2, 3, 4, 5].map((i) => item(i, { name: c.id('faq'), open: i === 0 }))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      @media (min-width: 56em) { .faq-split { grid-template-columns: minmax(0, .85fr) minmax(0, 1.3fr); } .faq-intro { position: sticky; top: 2rem; } }
      .faq-intro { display: grid; gap: 1rem; min-width: 0; } .faq-intro .al-lead { margin: 0; }
      .faq-help { display: grid; justify-items: start; gap: 1rem; margin-top: 1rem; } .faq-help p { margin: .25rem 0 0; }
      .faq-list { min-width: 0; }
      ${LIST} ${PLUS}
    `,
  },
  {
    id: 'faq-tabs-topics', name: 'Topic tabs',
    blurb: 'Questions grouped under four topic tabs (billing, security, product, support) that switch panels with no script. The segmented control scrolls sideways on narrow screens.',
    tags: ['tabs', 'categories', 'radio', 'accordion'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.faq-box', {},
      CATS.map((_, i) => h(`input.al-sr.faq-r${i + 1}`, { type: 'radio', name: c.id('topic'), id: c.id(`t${i}`), checked: i === 0 })),
      h('header.faq-head', {}, h('h2.al-h2', {}, T.sec('faq', 0)), h('p.al-lead', {}, T.secLead('faq', 0))),
      h('div.faq-tabs', { role: 'group', 'aria-label': 'Question topics' }, CATS.map(([l, ic], i) => h('label.faq-tab', { for: c.id(`t${i}`) }, icon(ic, { size: 18 }), l))),
      CATS.map((_, i) => h(`div.faq-pane.faq-pane--${i + 1}`, {}, [0, 1, 2].map((j) => item(i * 3 + j)))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-box { position: relative; display: grid; gap: clamp(1.5rem, 4vw, 2.25rem); }
      ${HEAD}
      .faq-tabs { display: flex; gap: .25rem; max-width: 100%; padding: .25rem; overflow-x: auto; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); scrollbar-width: none; justify-self: center; }
      .faq-tab { display: inline-flex; flex: none; align-items: center; gap: .5rem; min-height: 2.75rem; padding-inline: 1rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-weight: 600; font-size: .9375rem; cursor: pointer; transition: background-color .15s ease, color .15s ease; }
      .faq-tab:hover { color: var(--al-fg); }
      .faq-pane { display: none; }
      ${LIST} ${PLUS}${tabCss}
    `,
    motion: '.faq-pane { animation: fade .3s ease both; }',
  },
  {
    id: 'faq-card-grid', name: 'Question cards',
    blurb: 'Six independent cards in two columns, each with an icon tile and its own open and close, so expanding one never shifts its neighbour. One column on phones.',
    tags: ['cards', 'grid', 'icons', 'details'],
    build: () => h('section', {}, h('div.al-container.faq-wrap', {},
      h('header.faq-head', {}, h('h2.al-h2', {}, T.sec('faq', 0)), h('p.al-lead', {}, T.secLead('faq', 1))),
      h('div.faq-cards', {}, CARD_ICONS.map((ic, i) => h('details.al-card.faq-card', {},
        h('summary.faq-q', {}, h('span.al-ico', {}, icon(ic)), h('span', {}, T.q(i)), icon('plus')),
        h('p.faq-a', {}, T.a(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } ${HEAD}
      .faq-cards { display: grid; gap: 1rem; align-items: start; } @media (min-width: 48em) { .faq-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .faq-card { padding: 0; min-width: 0; }
      .faq-card .faq-q { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .9rem; min-height: 4.5rem; padding: 1rem 1.25rem; font-weight: 600; cursor: pointer; list-style: none; }
      .faq-card .faq-q::-webkit-details-marker { display: none; } .faq-card .faq-q:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; border-radius: var(--al-radius); }
      .faq-card .faq-q > .al-icon { transition: rotate .2s ease; }
      .faq-card[open] .faq-q > .al-icon { rotate: 45deg; color: var(--al-accent-ink); }
      .faq-card .faq-a { margin: 0; padding: 0 1.25rem 1.4rem; color: var(--al-muted); }
    `,
    motion: '.faq-card { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } .faq-card:nth-child(2n) { animation-delay: .08s; }',
  },
  {
    id: 'faq-search-help', name: 'Search first with topics',
    blurb: 'A help-centre opener: large search field, quick topic chips, five questions and a still-stuck card with chat and email actions. The search is a visual shell you connect to your docs.',
    tags: ['search', 'help-center', 'chips', 'support'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.faq-wrap', {},
      h('header.faq-head', {}, h('h2.al-h2', {}, 'How can we help?'),
        h('div.faq-search', {}, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search the help centre'),
          h('input.al-input', { type: 'search', id: c.id('q'), placeholder: 'Search for answers', autocomplete: 'off' })),
        h('ul.faq-topics', {}, TOPICS.map((t, i) => h('li', {}, h('a.al-badge', { href: `#topic-${i}` }, t))))),
      h('div.faq-list', {}, [0, 1, 2, 3, 4].map((i) => item(i, { name: c.id('faq') }))),
      h('div.al-card.faq-stuck', {}, h('div', {}, h('b', {}, 'Still stuck?'), h('p.al-small.al-muted', {}, 'Chat with us or send an email and we will come back to you today.')),
        h('div.faq-stuck-actions', {}, h('a.al-btn.al-btn--primary', { href: '#chat' }, icon('message-circle'), 'Start a chat'), h('a.al-btn.al-btn--secondary', { href: '#email' }, icon('mail'), 'Email us'))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); }
      ${HEAD}
      .faq-search { position: relative; width: min(100%, 34rem); }
      .faq-search > .al-icon { position: absolute; inset-block: 0; inset-inline-start: 1rem; margin-block: auto; color: var(--al-muted); pointer-events: none; }
      .faq-search .al-input { width: 100%; height: 3.5rem; padding-inline-start: 3rem; }
      .faq-topics { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .faq-topics .al-badge { display: inline-flex; align-items: center; min-height: 2.25rem; padding-inline: .9rem; }
      .faq-list { min-width: 0; }
      .faq-stuck { display: grid; gap: 1rem; align-items: center; } .faq-stuck p { margin: .25rem 0 0; }
      @media (min-width: 40em) { .faq-stuck { grid-template-columns: minmax(0, 1fr) auto; } }
      .faq-stuck-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      ${LIST} ${PLUS}
    `,
  },
  {
    id: 'faq-large-type', name: 'Large type list',
    blurb: 'An editorial list: two-digit numbers, questions in big display type and answers aligned under the question text. Thick rules, almost no chrome; exclusive open state.',
    tags: ['editorial', 'numbered', 'large-type', 'minimal'],
    build: (c) => h('section', {}, h('div.al-container.faq-wrap', {},
      h('h2.al-h1.faq-title', {}, T.sec('faq', 0)),
      h('div.faq-big', {}, [0, 1, 2, 3, 4].map((i) => h('details.faq-row', { name: c.id('faq'), open: i === 0 },
        h('summary.faq-bq', {}, h('span.faq-num', {}, `0${i + 1}`), h('span.faq-bt', {}, T.q(i)), icon('plus', { size: 28 })),
        h('div.faq-ba', {}, h('p', {}, T.a(i)))))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-wrap { display: grid; gap: clamp(2rem, 6vw, 4rem); } .faq-title { max-width: 14ch; }
      .faq-big { border-top: calc(var(--al-hair) * 2) solid var(--al-fg); }
      .faq-row { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .faq-bq { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr) auto; align-items: baseline; gap: clamp(.75rem, 3vw, 2rem); padding-block: clamp(1.1rem, 3vw, 1.75rem); cursor: pointer; list-style: none; }
      @media (min-width: 40em) { .faq-bq { grid-template-columns: 4rem minmax(0, 1fr) auto; } }
      .faq-bq::-webkit-details-marker { display: none; } .faq-bq:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .faq-num { color: var(--al-muted); font: 600 .9375rem var(--al-font-mono); font-variant-numeric: tabular-nums; }
      .faq-bt { font: var(--al-h-weight) clamp(1.25rem, 1rem + 1.6vw, 2.15rem) / 1.2 var(--al-font-display); letter-spacing: var(--al-h-track); text-wrap: balance; }
      .faq-bq .al-icon { align-self: center; transition: rotate .2s ease; }
      .faq-row[open] .faq-bq .al-icon { rotate: 45deg; color: var(--al-accent-ink); }
      .faq-ba { max-width: 60ch; padding: 0 0 clamp(1.25rem, 3vw, 2rem) calc(2.25rem + clamp(.75rem, 3vw, 2rem)); color: var(--al-muted); }
      @media (min-width: 40em) { .faq-ba { padding-inline-start: calc(4rem + clamp(.75rem, 3vw, 2rem)); } } .faq-ba p { margin: 0; }
    `,
  },
  {
    id: 'faq-open-columns', name: 'All answers visible',
    blurb: 'Six questions with their answers always shown in two columns, separated by hairlines. Nothing is hidden, so it reads well in print and for search engines; one column on phones.',
    tags: ['two-column', 'definition-list', 'open', 'plain'],
    build: () => h('section', {}, h('div.al-container.faq-wrap', {},
      h('header.faq-head', {}, h('h2.al-h2', {}, T.sec('faq', 0)), h('p.al-lead', {}, T.secLead('faq', 2))),
      h('dl.faq-defs', {}, [0, 1, 2, 3, 4, 5].map((i) => h('div.faq-def', {}, h('dt', {}, T.q(i)), h('dd', {}, T.a(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } ${HEAD}
      .faq-defs { display: grid; gap: 0 clamp(2rem, 5vw, 4rem); margin: 0; }
      @media (min-width: 48em) { .faq-defs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .faq-def { display: grid; align-content: start; gap: .6rem; min-width: 0; padding-block: 1.5rem; border-top: var(--al-hair) solid var(--al-border); }
      .faq-def dt { font-weight: 600; font-size: 1.0625rem; } .faq-def dd { margin: 0; color: var(--al-muted); max-width: 60ch; }
    `,
  },
];
