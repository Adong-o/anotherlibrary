// Filters: chip bar, facet sidebar, price histogram, sort and view toolbar, removable chips, swatches, search with a filter sheet, dropdown bar.
// Real checkbox, radio and select inputs, <details> and the Popover API: every state change is CSS, so they work without JavaScript.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { stars } from '../engine/parts.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const count = (n) => h('span.al-badge.al-badge--solid', {}, String(n));

const CHIP = `
  .flt-chip { position: relative; display: inline-flex; flex: none; align-items: center; gap: .4rem; min-height: 2.75rem; padding-inline: 1.1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface); font-size: .9375rem; font-weight: 500; white-space: nowrap; cursor: pointer; transition: background-color .15s ease, border-color .15s ease, color .15s ease; }
  .flt-chip:hover { border-color: var(--al-accent); }
  .flt-chip:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
  .flt-chip:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`;
const HEAD = '.flt-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; } .flt-head > * { margin: 0; }';
const OPT = `.flt-opt { align-items: center; min-height: 2.75rem; } .flt-opt input { margin: 0; }
  .flt-list { display: grid; margin: 0; padding: 0; list-style: none; }`;
const NUM = '.flt-n { margin-inline-start: auto; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }';

const checkRow = (name, label, n, on) => h('li', {}, h('label.al-check.flt-opt', {}, h('input', { type: 'checkbox', name, value: slug(label), checked: on }), h('span', {}, label), n != null ? h('span.flt-n', {}, String(n)) : null));
const radioRow = (name, label, on) => h('li', {}, h('label.al-check.flt-opt', {}, h('input', { type: 'radio', name, value: slug(label), checked: on }), h('span', {}, label)));

const CATS = ['All', 'Dresses', 'Knitwear', 'Shoes', 'Bags', 'Coats', 'Accessories'];
const BARS = [18, 30, 46, 62, 88, 100, 74, 58, 40, 28, 16, 9];
const PRESETS = ['Any price', 'Under $30', '$30 to $60', '$60 to $100', '$100 and up'];
const RANGE = {
  0: '', 1: ':nth-child(-n+3)', 2: ':nth-child(n+4):nth-child(-n+6)', 3: ':nth-child(n+7):nth-child(-n+10)', 4: ':nth-child(n+11)',
};
const APPLIED = [['Brand', 'Aurora'], ['Size', 'M'], ['Colour', 'Moss'], ['Price', '$30 to $60'], ['Stock', 'In stock']];
const SWATCHES = ['Ink', 'Stone', 'Accent', 'Moss', 'Amber', 'Brick'];
const SIZES = [['XS'], ['S'], ['M'], ['L'], ['XL', true], ['XXL', true]];

export default [
  {
    id: 'filters-chip-bar', name: 'Category chip bar',
    blurb: 'One row of category chips that scrolls sideways on phones, with a Filters button and an active count at the end. The chips are real radio inputs, so the chosen one lights up without JavaScript.',
    tags: ['chips', 'categories', 'scroll-snap', 'radio'],
    build: (c) => h('div', {},
      h('div.flt-row', {},
        h('div.flt-chips', { role: 'radiogroup', 'aria-label': 'Category' }, CATS.map((t, i) => h('label.flt-chip', {}, h('input.al-sr', { type: 'radio', name: c.id('cat'), value: slug(t), checked: i === 1 }), t))),
        h('button.al-btn.al-btn--secondary.flt-more', { type: 'button' }, icon('sliders-horizontal', { size: 18 }), 'Filters', count(2))),
      h('p.flt-count', { role: 'status' }, 'Showing ', h('b', {}, '128'), ' items')),
    css: `
      display: grid; gap: .9rem; width: min(100%, 42rem);
      .flt-row { display: flex; align-items: center; gap: .75rem; min-width: 0; }
      .flt-chips { display: flex; flex: 1; gap: .5rem; min-width: 0; margin: -.25rem; padding: .25rem; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: thin; }
      ${CHIP}
      .flt-chip { scroll-snap-align: start; }
      .flt-more { flex: none; }
      .flt-count { margin: 0; color: var(--al-muted); font-size: .875rem; } .flt-count b { color: var(--al-fg); }
    `,
    motion: RISE,
  },
  {
    id: 'filters-facet-sidebar', name: 'Faceted sidebar',
    blurb: 'A product filter sidebar: collapsible groups for category with counts, rating, brand and availability, a Clear all link and one button that shows the result count. Groups are native details elements.',
    tags: ['facets', 'sidebar', 'checkbox', 'details'],
    build: (c) => h('form.al-card', { action: '/shop', method: 'get', 'aria-label': 'Product filters' },
      h('header.flt-head', {}, h('h3.al-h4', {}, 'Filters'), h('a.al-link', { href: '/shop' }, 'Clear all')),
      h('details.flt-group', { open: true }, h('summary.flt-sum', {}, h('span', {}, 'Category'), icon('chevron-down', { size: 18 })),
        h('ul.flt-list', {}, [['Dresses', 42], ['Knitwear', 31], ['Shoes', 28], ['Bags', 17], ['Coats', 10]].map(([t, n], i) => checkRow('category', t, n, i < 2)))),
      h('details.flt-group', { open: true }, h('summary.flt-sum', {}, h('span', {}, 'Rating'), icon('chevron-down', { size: 18 })),
        h('ul.flt-list', {}, [4, 3, 2].map((n) => h('li', {}, h('label.al-check.flt-opt', {}, h('input', { type: 'radio', name: 'rating', value: String(n), checked: n === 4 }), stars(n), h('span.flt-up', {}, '& up')))))),
      h('details.flt-group', {}, h('summary.flt-sum', {}, h('span', {}, 'Brand'), icon('chevron-down', { size: 18 })),
        h('ul.flt-list', {}, [['Aurora', 24], ['Northfield', 19], ['Mara', 12]].map(([t, n]) => checkRow('brand', t, n, false)))),
      h('details.flt-group', { open: true }, h('summary.flt-sum', {}, h('span', {}, 'Availability'), icon('chevron-down', { size: 18 })),
        h('ul.flt-list', {}, checkRow('stock', 'In stock only', null, true), checkRow('stock', 'On sale', null, false))),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Show 128 results')),
    css: `
      display: grid; gap: .25rem; width: min(100%, 20rem); padding: 1.25rem;
      ${HEAD} .flt-head { padding-bottom: .6rem; }
      .flt-group { border-top: var(--al-hair) solid var(--al-border); }
      .flt-sum { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.75rem; list-style: none; font-weight: 600; cursor: pointer; border-radius: var(--al-radius-sm); }
      .flt-sum::-webkit-details-marker { display: none; } .flt-sum:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .flt-sum .al-icon { color: var(--al-muted); transition: rotate .2s ease; } .flt-group[open] .flt-sum .al-icon { rotate: 180deg; }
      .flt-group .flt-list { padding-bottom: .6rem; }
      ${OPT} ${NUM}
      .flt-up { color: var(--al-muted); font-size: .875rem; }
      .al-btn--block { margin-top: .75rem; }
    `,
    motion: RISE,
  },
  {
    id: 'filters-price-histogram', name: 'Price histogram',
    blurb: 'A price filter with a twelve-bar histogram that highlights the chosen band, five preset chips, and custom minimum and maximum fields. The bars follow the chips through CSS :has(), no script needed.',
    tags: ['price', 'histogram', 'range', 'presets'],
    build: (c) => h('form.al-card', { action: '/shop', method: 'get' },
      h('header.flt-head', {}, h('h3.al-h4', {}, 'Price'), h('span.al-small.al-muted', {}, 'Average $58')),
      h('div.flt-histo', { 'aria-hidden': 'true' }, BARS.map(() => h('span'))),
      h('div.flt-axis', { 'aria-hidden': 'true' }, h('span', {}, '$0'), h('span', {}, '$120+')),
      h('div.flt-presets', { role: 'radiogroup', 'aria-label': 'Price band' }, PRESETS.map((t, i) => h('label.flt-chip', {}, h('input.al-sr', { type: 'radio', name: c.id('band'), value: slug(t), checked: i === 2 }), t))),
      h('div.flt-minmax', {},
        h('div.al-field', {}, h('label.al-label', { for: c.id('min') }, 'Minimum'), h('input.al-input', { id: c.id('min'), name: 'min', type: 'number', inputmode: 'numeric', min: 0, placeholder: '$30' })),
        h('span.flt-dash', { 'aria-hidden': 'true' }, '–'),
        h('div.al-field', {}, h('label.al-label', { for: c.id('max') }, 'Maximum'), h('input.al-input', { id: c.id('max'), name: 'max', type: 'number', inputmode: 'numeric', min: 0, placeholder: '$60' }))),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Apply price')),
    css: `
      display: grid; gap: 1rem; width: min(100%, 24rem); padding: 1.25rem;
      ${HEAD}
      .flt-histo { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: end; gap: .2rem; height: 5rem; }
      .flt-histo span { background: var(--al-border-strong); border-radius: var(--al-radius-sm) var(--al-radius-sm) 0 0; transition: background-color .2s ease; }
      ${BARS.map((n, i) => `.flt-histo span:nth-child(${i + 1}) { height: ${n}%; }`).join(' ')}
      .flt-axis { display: flex; justify-content: space-between; margin-top: -.5rem; color: var(--al-muted); font-size: .75rem; font-variant-numeric: tabular-nums; }
      .flt-presets { display: flex; flex-wrap: wrap; gap: .5rem; }
      ${CHIP}
      .flt-minmax { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: end; gap: .6rem; } .flt-dash { padding-block: .7rem; color: var(--al-muted); }
      ${Object.entries(RANGE).map(([i, sel]) => `&:has(.flt-presets label:nth-child(${Number(i) + 1}) input:checked) .flt-histo span${sel} { background: var(--al-accent); }`).join(' ')}
    `,
    motion: RISE,
  },
  {
    id: 'filters-sort-view-toolbar', name: 'Sort and view toolbar',
    blurb: 'A results toolbar with the total count, a sort select, a grid and list view switch and a Filters button with its active count. Wraps cleanly on phones.',
    tags: ['toolbar', 'sort', 'view-toggle', 'results'],
    build: (c) => h('div.al-card', {},
      h('p.flt-total', {}, h('b', {}, '128 results'), ' for “linen shirts”'),
      h('div.flt-tools', {},
        h('div.flt-sort', {}, icon('arrow-up-down', { size: 16 }), h('label.al-sr', { for: c.id('sort') }, 'Sort by'),
          h('select.al-select', { id: c.id('sort'), name: 'sort' }, ['Most relevant', 'Newest first', 'Price: low to high', 'Price: high to low', 'Top rated'].map((t, i) => h('option', { value: slug(t), selected: i === 0 }, t)))),
        h('div.al-seg', { role: 'radiogroup', 'aria-label': 'View' },
          h('label', {}, h('input', { type: 'radio', name: c.id('view'), value: 'grid', checked: true, 'aria-label': 'Grid view' }), h('span', {}, icon('layout-grid', { size: 18 }))),
          h('label', {}, h('input', { type: 'radio', name: c.id('view'), value: 'list', 'aria-label': 'List view' }), h('span', {}, icon('list', { size: 18 })))),
        h('button.al-btn.al-btn--secondary', { type: 'button' }, icon('sliders-horizontal', { size: 18 }), 'Filters', count(2)))),
    css: `
      display: grid; gap: .9rem; width: min(100%, 40rem); padding: 1rem 1.25rem;
      .flt-total { margin: 0; color: var(--al-muted); } .flt-total b { color: var(--al-fg); }
      .flt-tools { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
      .flt-sort { position: relative; flex: 1 1 11rem; min-width: 0; }
      .flt-sort > .al-icon { position: absolute; inset-block-start: 50%; inset-inline-start: .9rem; translate: 0 -50%; color: var(--al-muted); pointer-events: none; }
      .flt-sort .al-select { padding-inline-start: 2.5rem; }
      .al-seg span { display: grid; place-items: center; min-width: 2.25rem; padding: .5rem .75rem; }
    `,
    motion: RISE,
  },
  {
    id: 'filters-applied-chips', name: 'Removable filter chips',
    blurb: 'The applied-filters strip under a results header: each chip removes itself when pressed, a live counter shows how many remain, Clear all empties the row and Restore brings everything back. All CSS and native inputs.',
    tags: ['applied-filters', 'chips', 'clear-all', 'counter'],
    build: (c) => h('form.al-card', { action: '/shop', method: 'get' },
      h('h3.al-h4', {}, 'Applied filters'),
      h('input.al-sr.flt-all', { type: 'checkbox', id: c.id('all'), name: c.id('all') }),
      h('div.flt-applied', { role: 'group', 'aria-label': 'Applied filters' }, APPLIED.flatMap(([k, v], i) => [
        h('input.al-sr', { type: 'checkbox', id: c.id(`x${i}`), name: c.id(`x${i}`), 'aria-label': `Remove filter ${k}: ${v}` }),
        h('label.flt-tag', { for: c.id(`x${i}`), 'aria-hidden': 'true' }, h('span.flt-k', {}, `${k}: `), v, icon('x', { size: 14 })),
      ])),
      h('p.flt-none', {}, 'No filters applied. Showing all 412 items.'),
      h('div.flt-foot', {},
        h('p.flt-total', { role: 'status' }, h('b.flt-num'), ' filters applied'),
        h('div.flt-links', {}, h('label.flt-link.flt-clear', { for: c.id('all') }, 'Clear all'), h('button.flt-link', { type: 'reset' }, 'Restore')))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 36rem); padding: 1.25rem; counter-reset: act;
      h3 { margin: 0; }
      .flt-applied { display: flex; flex-wrap: wrap; gap: .5rem; }
      .flt-tag { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.75rem; padding-inline: 1rem .85rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; background: var(--al-accent-soft); color: var(--al-accent-ink); font-size: .9375rem; font-weight: 600; cursor: pointer; counter-increment: act; transition: background-color .15s ease; }
      .flt-tag:hover { background: var(--al-surface-2); } .flt-k { font-weight: 500; opacity: .8; }
      .flt-applied input:checked + .flt-tag, &:has(.flt-all:checked) .flt-tag { display: none; }
      .flt-applied input:focus-visible + .flt-tag, .flt-all:focus-visible ~ .flt-foot .flt-clear { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .flt-none { display: none; margin: 0; padding: .9rem 1rem; border: var(--al-hair) dashed var(--al-border-strong); border-radius: var(--al-radius); color: var(--al-muted); }
      &:not(:has(.flt-applied input:not(:checked))) .flt-none, &:has(.flt-all:checked) .flt-none { display: block; }
      &:not(:has(.flt-applied input:not(:checked))) .flt-clear, &:has(.flt-all:checked) .flt-clear { display: none; }
      .flt-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .25rem 1rem; padding-top: .75rem; border-top: var(--al-hair) solid var(--al-border); }
      .flt-total { margin: 0; color: var(--al-muted); } .flt-num::before { content: counter(act); color: var(--al-fg); font-weight: 700; }
      .flt-links { display: flex; gap: .25rem; }
      .flt-link { display: inline-flex; align-items: center; min-height: 2.75rem; padding: 0 .6rem; border: 0; background: none; color: var(--al-accent-ink); font: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: .2em; cursor: pointer; border-radius: var(--al-radius-sm); }
    `,
    motion: RISE,
  },
  {
    id: 'filters-swatches-sizes', name: 'Colour swatches and sizes',
    blurb: 'A product option filter: six colour swatches in a radio group with a live colour name, and size chips as checkboxes where sold-out sizes are struck through and disabled.',
    tags: ['swatches', 'sizes', 'colour', 'product'],
    build: (c) => h('form.al-card', { action: '/shop', method: 'get' },
      h('div.flt-block', {},
        h('p.flt-label', {}, h('b', {}, 'Colour'), h('span.flt-cur', { 'aria-hidden': 'true' })),
        h('div.flt-swatches', { role: 'radiogroup', 'aria-label': 'Colour' }, SWATCHES.map((t, i) => h('label.flt-sw', {}, h('input.al-sr', { type: 'radio', name: c.id('colour'), value: slug(t), checked: i === 3 }), h('span.flt-dot', { 'aria-hidden': 'true' }, icon('check', { size: 14 })), h('span.al-sr', {}, t))))),
      h('div.flt-block', {},
        h('p.flt-label', {}, h('b', {}, 'Size'), h('a.al-link.al-small', { href: '#size-guide' }, 'Size guide')),
        h('div.flt-sizes', { role: 'group', 'aria-label': 'Size' }, SIZES.map(([t, off]) => h('label.flt-size', {}, h('input.al-sr', { type: 'checkbox', name: c.id('size'), value: slug(t), checked: t === 'M' || t === 'L', disabled: !!off }), t)))),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Show 64 items')),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 22rem); padding: 1.25rem;
      .flt-block { display: grid; gap: .6rem; }
      .flt-label { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin: 0; }
      .flt-cur { color: var(--al-muted); font-size: .9375rem; } .flt-cur::after { content: 'Moss'; }
      .flt-swatches { display: flex; flex-wrap: wrap; gap: .25rem; margin-inline: -.25rem; }
      .flt-sw { position: relative; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 50%; cursor: pointer; }
      .flt-dot { display: grid; place-items: center; width: 2rem; height: 2rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; background: var(--sw); transition: outline-color .15s ease, scale .15s ease; outline: 2px solid transparent; outline-offset: 3px; }
      .flt-dot .al-icon { box-sizing: content-box; padding: .12rem; border-radius: 50%; background: var(--al-surface); color: var(--al-fg); opacity: 0; transition: opacity .15s ease; }
      .flt-sw:hover .flt-dot { scale: 1.08; } .flt-sw:has(input:checked) .flt-dot { outline-color: var(--al-fg); } .flt-sw:has(input:checked) .al-icon { opacity: 1; }
      .flt-sw:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .flt-swatches > :nth-child(1) { --sw: var(--al-fg); } .flt-swatches > :nth-child(2) { --sw: color-mix(in oklab, var(--al-fg) 38%, var(--al-surface)); } .flt-swatches > :nth-child(3) { --sw: var(--al-accent); }
      .flt-swatches > :nth-child(4) { --sw: var(--al-success); } .flt-swatches > :nth-child(5) { --sw: var(--al-warning); } .flt-swatches > :nth-child(6) { --sw: var(--al-danger); }
      ${SWATCHES.map((t, i) => `&:has(.flt-swatches > :nth-child(${i + 1}) input:checked) .flt-cur::after { content: '${t}'; }`).join(' ')}
      .flt-sizes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; }
      .flt-size { position: relative; display: grid; place-items: center; min-height: 2.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease; }
      .flt-size:hover { border-color: var(--al-accent); } .flt-size:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .flt-size:has(input:disabled) { border-style: dashed; color: var(--al-muted); text-decoration: line-through; cursor: not-allowed; opacity: .6; } .flt-size:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
    `,
    motion: RISE,
  },
  {
    id: 'filters-search-sheet', name: 'Search with filter sheet',
    blurb: 'A search field with a Filters button inside it. The button opens a native popover sheet with type, licence and freshness options, a Reset button and Apply. Esc and a click outside close it.',
    tags: ['search', 'popover', 'sheet', 'filters'],
    build: (c) => h('form', { role: 'search', action: '/search', method: 'get' },
      h('div.flt-field', {},
        icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search the library'),
        h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search components, templates and icons', autocomplete: 'off' }),
        h('button.al-btn.al-btn--secondary.flt-open', { type: 'button', popovertarget: c.id('sheet') }, icon('sliders-horizontal', { size: 18 }), h('span', {}, 'Filters'), count(2))),
      h('p.flt-hint', {}, 'Try “pricing table”, “dashboard” or “checkout”.'),
      h('div.al-pop.flt-sheet', { id: c.id('sheet'), popover: 'auto', role: 'dialog', 'aria-labelledby': c.id('sheet-t') },
        h('div.flt-in', {},
          h('header.flt-head', {}, h('h3.al-h4', { id: c.id('sheet-t') }, 'Filters'), h('button.al-btn.al-btn--ghost.al-btn--icon', { type: 'button', 'aria-label': 'Close filters', popovertarget: c.id('sheet'), popovertargetaction: 'hide' }, icon('x', { size: 20 }))),
          h('fieldset.flt-set', {}, h('legend', {}, 'Type'), h('ul.flt-list', {}, [['Components', true], ['Templates', true], ['Icons', false], ['Illustrations', false]].map(([t, on]) => checkRow('type', t, null, on)))),
          h('fieldset.flt-set', {}, h('legend', {}, 'Updated'), h('ul.flt-list', {}, ['Any time', 'Past week', 'Past month', 'Past year'].map((t, i) => radioRow('updated', t, i === 0)))),
          h('footer.flt-foot', {}, h('button.al-btn.al-btn--secondary', { type: 'reset' }, 'Reset'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Show 214 results'))))),
    css: `
      display: grid; gap: .6rem; width: min(100%, 36rem);
      .flt-field { display: flex; align-items: center; gap: .5rem; min-width: 0; padding: .3rem .3rem .3rem .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); }
      .flt-field:has(.al-input:focus-visible) { border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-ring); }
      .flt-field > .al-icon { flex: none; color: var(--al-muted); }
      .flt-field .al-input { flex: 1; min-width: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .flt-field .al-input:focus-visible { box-shadow: none; }
      .flt-open { flex: none; }
      .flt-hint { margin: 0; padding-inline: .5rem; color: var(--al-muted); font-size: .875rem; }
      .flt-sheet { width: min(26rem, calc(100vw - 2rem)); }
      .flt-in { display: grid; gap: 1rem; padding: 1.25rem; }
      ${HEAD}
      .flt-set { display: grid; gap: .25rem; min-width: 0; margin: 0; padding: 0; border: 0; } .flt-set legend { margin-bottom: .25rem; padding: 0; color: var(--al-muted); font-size: .8125rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
      ${OPT}
      .flt-foot { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .75rem; padding-top: .5rem; border-top: var(--al-hair) solid var(--al-border); }
    `,
    motion: RISE,
  },
  {
    id: 'filters-dropdown-bar', name: 'Dropdown filter bar',
    blurb: 'A bar of filter dropdowns: category checkboxes, price bands, rating and sort. Only one panel stays open at a time, using the details name attribute, and on phones the panel spans the full width under the bar.',
    tags: ['dropdown', 'details', 'toolbar', 'facets'],
    build: (c) => h('div', {},
      h('details.al-dd.flt-dd', { name: c.id('dd') }, h('summary.al-btn.al-btn--secondary', {}, 'Category', count(2), icon('chevron-down', { size: 16 })),
        h('div.al-dd__panel.flt-panel', {}, h('ul.flt-list', {}, [['Dresses', 42], ['Knitwear', 31], ['Shoes', 28], ['Bags', 17]].map(([t, n], i) => checkRow('category', t, n, i < 2))))),
      h('details.al-dd.flt-dd', { name: c.id('dd') }, h('summary.al-btn.al-btn--secondary', {}, 'Price', icon('chevron-down', { size: 16 })),
        h('div.al-dd__panel.flt-panel', {}, h('ul.flt-list', {}, ['Any price', 'Under $30', '$30 to $60', '$60 and over'].map((t, i) => radioRow('price', t, i === 0))))),
      h('details.al-dd.flt-dd', { name: c.id('dd') }, h('summary.al-btn.al-btn--secondary', {}, 'Rating', icon('chevron-down', { size: 16 })),
        h('div.al-dd__panel.flt-panel', {}, h('ul.flt-list', {}, [4, 3].map((n) => h('li', {}, h('label.al-check.flt-opt', {}, h('input', { type: 'radio', name: 'rating', value: String(n), checked: n === 4 }), stars(n), h('span.flt-up', {}, '& up'))))))),
      h('details.al-dd.flt-dd.flt-last', { name: c.id('dd') }, h('summary.al-btn.al-btn--ghost', {}, icon('arrow-up-down', { size: 16 }), 'Sort: Relevance', icon('chevron-down', { size: 16 })),
        h('div.al-dd__panel.al-dd__panel--end.flt-panel', {}, h('ul.flt-list', {}, ['Relevance', 'Newest', 'Price: low to high', 'Price: high to low'].map((t, i) => radioRow('sort', t, i === 0)))))),
    css: `
      position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; width: min(100%, 44rem);
      .flt-dd { position: static; } .flt-last { margin-inline-start: auto; }
      .flt-dd[open] > summary { border-color: var(--al-accent); }
      .flt-panel { inset-inline: 0; min-width: 0; max-height: 20rem; overflow: auto; }
      @media (min-width: 40em) {
        .flt-dd { position: relative; } .flt-panel { inset-inline: 0 auto; min-width: 15rem; } .flt-panel.al-dd__panel--end { inset-inline: auto 0; }
      }
      ${OPT} ${NUM}
      .flt-list { padding: .25rem; } .flt-up { color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
];
