import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';

const page = (p, cur, opt) => h('li', { class: opt ? 'pag-opt' : '' }, p === '…'
  ? h('span.pag-gap', { 'aria-hidden': 'true' }, '…')
  : h('a.pag-link', { href: `#page-${p}`, 'aria-current': p === cur ? 'page' : undefined, 'aria-label': p === cur ? `Page ${p}, current page` : `Page ${p}` }, String(p)));
const step = (dir) => h('li', {}, h('a.pag-link.pag-step', { href: `#${dir}`, rel: dir, 'aria-label': dir === 'prev' ? 'Previous page' : 'Next page' },
  dir === 'prev' ? icon('chevron-left', { size: 18 }) : null, h('span.pag-txt', {}, dir === 'prev' ? 'Previous' : 'Next'), dir === 'next' ? icon('chevron-right', { size: 18 }) : null));

export default [
  {
    id: 'pagination-numbered', name: 'Numbered pages',
    blurb: 'The classic page list with previous and next, an ellipsis and a solid current page; on phones the outer numbers fold away and only the neighbours stay.',
    tags: ['numbered', 'ellipsis', 'responsive'],
    build: () => h('nav', { 'aria-label': 'Pagination' }, h('ol.pag-list', {}, step('prev'), [1, 2, 3, 4, 5, '…', 12].map((p) => page(p, 4, p !== '…' && ![3, 4, 5, 12].includes(p) && p !== 1)), step('next'))),
    css: `
      display: flex; justify-content: center; width: min(100%, 40rem);
      .pag-list { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .pag-link { display: inline-grid; place-items: center; min-width: 2.5rem; height: 2.5rem; padding-inline: .6rem; border: var(--al-border-w) solid transparent; border-radius: var(--al-radius-btn); color: var(--al-fg); font-size: .9375rem; font-weight: 600; font-variant-numeric: tabular-nums; transition: background-color .15s ease; }
      .pag-link:hover { background: var(--al-surface-2); }
      .pag-link:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .pag-link[aria-current="page"] { background: var(--al-btn-bg); border-color: var(--al-btn-border); color: var(--al-accent-fg); }
      .pag-step { display: inline-flex; align-items: center; gap: .4rem; border-color: var(--al-border); }
      .pag-txt { display: none; }
      .pag-gap { display: inline-grid; place-items: center; min-width: 2rem; color: var(--al-muted); }
      .pag-opt { display: none; }
      @media (min-width: 36em) { .pag-opt { display: list-item; } .pag-txt { display: inline; } .pag-step { padding-inline: .9rem; } }`,
  },
  {
    id: 'pagination-compact', name: 'Compact with page jump',
    blurb: 'Two icon buttons around a small numeric field, so people can type a page number and jump straight there; the total pages sit right beside it.',
    tags: ['compact', 'jump', 'input'],
    build: (c) => h('nav', { 'aria-label': 'Pagination' },
      h('a.al-btn.al-btn--secondary.al-btn--icon', { href: '#prev', rel: 'prev', 'aria-label': 'Previous page' }, icon('chevron-left', { size: 20 })),
      h('p.pag-status', {}, h('label', { for: c.id('p') }, 'Page'), h('input.al-input.pag-num', { id: c.id('p'), type: 'number', name: 'page', min: '1', max: '12', value: '3', inputmode: 'numeric' }), h('span', {}, 'of 12')),
      h('a.al-btn.al-btn--secondary.al-btn--icon', { href: '#next', rel: 'next', 'aria-label': 'Next page' }, icon('chevron-right', { size: 20 }))),
    css: `
      display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .75rem; width: min(100%, 24rem);
      .pag-status { display: flex; align-items: center; gap: .6rem; margin: 0; font-size: .9375rem; color: var(--al-muted); }
      .pag-num { width: 4.5rem; min-height: 2.75rem; padding-inline: .5rem; text-align: center; font-variant-numeric: tabular-nums; }`,
  },
  {
    id: 'pagination-load-more', name: 'Load more with progress',
    blurb: 'A results counter, a thin progress bar showing how much of the list is loaded, a Load more button and a quiet link back to the top.',
    tags: ['load-more', 'progress', 'infinite'],
    build: () => h('div', {},
      h('p.pag-count', {}, 'Showing ', h('b', {}, '24'), ' of 148 results'),
      h('div.pag-track', { role: 'progressbar', 'aria-label': 'Results loaded', 'aria-valuemin': '0', 'aria-valuemax': '148', 'aria-valuenow': '24' }, h('span.pag-fill', { style: 'width:16%' })),
      h('button.al-btn.al-btn--secondary.al-btn--lg', { type: 'button' }, icon('rotate-cw', { size: 18 }), 'Load 24 more'),
      h('a.al-link.al-link--plain', { href: '#top' }, icon('arrow-up', { size: 16 }), 'Back to top')),
    css: `
      display: grid; justify-items: center; gap: 1rem; width: min(100%, 24rem); text-align: center;
      .pag-count { margin: 0; color: var(--al-muted); font-size: .9375rem; } .pag-count b { color: var(--al-fg); }
      .pag-track { width: 100%; height: .375rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .pag-fill { display: block; height: 100%; border-radius: inherit; background: var(--al-accent); }`,
  },
  {
    id: 'pagination-table-footer', name: 'Table footer with rows per page',
    blurb: 'A data table footer: a rows-per-page select, the visible range out of the total and first, previous, next and last buttons that wrap neatly on phones.',
    tags: ['table', 'rows-per-page', 'footer'],
    build: (c) => h('div.al-card', {},
      h('div.pag-rows', {}, h('label', { for: c.id('rows') }, 'Rows per page'), h('select.al-select.pag-select', { id: c.id('rows'), name: 'rows' }, ['10', '25', '50', '100'].map((v, i) => h('option', { value: v, selected: i === 1 }, v)))),
      h('p.pag-range', {}, h('b', {}, '26–50'), ' of 248'),
      h('nav.pag-ctl', { 'aria-label': 'Table pagination' }, [['chevrons-left', 'First page'], ['chevron-left', 'Previous page'], ['chevron-right', 'Next page'], ['chevrons-right', 'Last page']].map(([ic, l]) =>
        h('button.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { type: 'button', 'aria-label': l }, icon(ic, { size: 18 }))))),
    css: `
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.5rem; width: min(100%, 44rem); padding: .75rem 1rem;
      .pag-rows { display: flex; align-items: center; gap: .6rem; font-size: .9375rem; color: var(--al-muted); }
      .pag-select { width: auto; min-height: 2.25rem; padding-block: .3rem; }
      .pag-range { margin: 0; font-size: .9375rem; color: var(--al-muted); } .pag-range b { color: var(--al-fg); font-variant-numeric: tabular-nums; }
      .pag-ctl { display: flex; gap: .25rem; }`,
  },
  {
    id: 'pagination-cards', name: 'Previous and next article cards',
    blurb: 'Two large linked cards for the previous and next article, each with a direction label and a bold title, stacking on phones and sitting side by side on wider screens.',
    tags: ['article', 'adjacent', 'cards'],
    build: () => h('nav', { 'aria-label': 'Article navigation' },
      h('a.pag-card', { href: '#prev', rel: 'prev' }, h('span.pag-dir', {}, icon('arrow-left', { size: 16 }), 'Previous'), h('span.pag-title', {}, T.h2(1))),
      h('a.pag-card.pag-card--next', { href: '#next', rel: 'next' }, h('span.pag-dir', {}, 'Next', icon('arrow-right', { size: 16 })), h('span.pag-title', {}, T.h2(2)))),
    css: `
      display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: .75rem; width: min(100%, 44rem);
      .pag-card { display: grid; align-content: start; gap: .35rem; padding: 1rem 1.25rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); color: var(--al-fg); transition: border-color .15s ease, box-shadow .15s ease; }
      .pag-card:hover { border-color: var(--al-accent); box-shadow: var(--al-shadow-sm); }
      .pag-card:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .pag-card--next { text-align: end; } .pag-card--next .pag-dir { justify-content: flex-end; }
      .pag-dir { display: inline-flex; align-items: center; gap: .4rem; font-size: .8125rem; color: var(--al-muted); }
      .pag-title { font-size: 1.0625rem; font-weight: 700; line-height: 1.3; letter-spacing: -.01em; text-wrap: balance; }`,
  },
];
