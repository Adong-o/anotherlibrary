// Product grids: where people browse. One filters by category and lets you save and add things without leaving the page; one is an editorial
// grid with a feature product and a story tile.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, prod, pic, price, rating, dots, DOTS_CSS, head, HEAD_CSS, money, stagger } from './_shop-kit.mjs';
import { ringText, ringNodes } from './_port-kit.mjs';

const BADGE = { New: 'al-badge--accent', Bestseller: 'al-badge--accent', Sale: 'al-badge--danger', 'Low stock': 'al-badge--warning' };

export default [
  {
    id: 'shop-grid-filter', name: 'Filterable product grid', anchor: 'shop',
    blurb: 'Eight products with Clothing, Home and Beauty chips that filter without a script. Each card has a heart that fills, an add button that turns into Added, badges, stars and colour dots, and the picture zooms on hover.',
    tags: ['grid', 'products', 'filter', 'chips', 'wishlist', 'add-to-cart', 'interactive', 'motion'], h: 1500,
    build: (c) => {
      const group = c.id('cat');
      const cats = ['Clothing', 'Home', 'Beauty'];
      const items = [0, 1, 2, 3, 4, 5, 6, 7];
      return h('section', {},
        h('div.al-container', {},
          h('div.shop-gf__top', {}, head('Shop', 'Favourites and new arrivals', 'Everything here ships in two working days.'),
            h('fieldset.shop-gf__bar', {}, h('legend.al-sr', {}, 'Show products'),
              ['All', ...cats].map((t, k) => h('label.shop-gf__chip', {},
                h('input', { type: 'radio', name: group, value: k ? String(k - 1) : 'all', checked: k === 0 }),
                h('span', {}, t))))),
          h('ul.shop-gf__grid', {}, items.map((i, k) => { const p = prod(i); return h('li.shop-gf__item', { 'data-g': String(Math.max(cats.indexOf(p.cat), 0)), style: `--k: ${k}` },
            h('article.shop-gf__card', {},
              h('div.shop-gf__media', {},
                pic(i, { ratio: '4 / 5', sizes: '(min-width: 64em) 22vw, (min-width: 48em) 30vw, 46vw', w: 700 }),
                p.badge ? h('span', { class: ['al-badge', BADGE[p.badge], 'shop-gf__badge'] }, p.badge) : null,
                h('label.shop-gf__heart', {}, h('input', { type: 'checkbox', 'aria-label': `Save ${p.name}` }), icon('heart', { size: 20 }))),
              h('div.shop-gf__info', {},
                h('h3.shop-gf__name', {}, h('a.shop-gf__link', { href: '#shop' }, p.name)),
                h('div.shop-gf__meta', {}, rating(i, 'shop-gf__rate'), dots(3)),
                h('div.shop-gf__row', {}, price(i, 'shop-gf__price'),
                  h('label.shop-gf__add', {}, h('input', { type: 'checkbox', 'aria-label': `Add ${p.name} to bag` }),
                    h('span.shop-gf__a', {}, icon('plus', { size: 18 }), h('span.shop-gf__t', {}, 'Add')),
                    h('span.shop-gf__b', {}, icon('check', { size: 18 }), h('span.shop-gf__t', {}, 'Added'))))))); }))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${DOTS_CSS()}
      .shop-gf__top { display: grid; gap: 0 2rem; align-items: end; }
      .shop-gf__bar { display: flex; flex-wrap: wrap; gap: .5rem; min-width: 0; margin: 0 0 clamp(1.5rem, 4vw, 2.25rem); padding: 0; border: 0; }
      .shop-gf__chip { position: relative; }
      .shop-gf__chip input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-gf__chip span { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: clamp(.85rem, 3.4vw, 1.15rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 600; transition: background .25s, color .25s, translate .25s ${EASE}; }
      .shop-gf__chip:hover span { translate: 0 -.15rem; }
      .shop-gf__chip input:checked + span { background: var(--al-fg); color: var(--al-bg); border-color: var(--al-fg); }
      .shop-gf__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-gf__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1.5rem, 4vw, 2.5rem) clamp(.75rem, 2vw, 1.5rem); margin: 0; padding: 0; list-style: none; }
      .shop-gf__card { position: relative; display: grid; gap: .8rem; }
      .shop-gf__media { position: relative; }
      .shop-gf__media .al-photo img { transition: scale .8s ${EASE}; }
      .shop-gf__card:is(:hover, :focus-within) .shop-gf__media .al-photo img { scale: 1.06; }
      .shop-gf__badge { position: absolute; inset-block-start: .6rem; inset-inline-start: .6rem; z-index: 2; }
      .shop-gf__heart { position: absolute; inset-block-start: .5rem; inset-inline-end: .5rem; z-index: 4; display: grid; place-items: center; width: 2.5rem; aspect-ratio: 1; border-radius: 50%; background: color-mix(in oklab, var(--al-bg) 92%, transparent); cursor: pointer; transition: scale .2s ${EASE}; }
      .shop-gf__heart:hover { scale: 1.1; }
      .shop-gf__heart input, .shop-gf__add input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-gf__heart .al-icon { color: var(--al-fg); transition: color .2s, fill .2s; }
      .shop-gf__heart:has(input:checked) .al-icon { color: var(--al-danger); fill: var(--al-danger); }
      .shop-gf__heart:has(input:focus-visible), .shop-gf__add:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-gf__add { position: relative; z-index: 4; display: inline-flex; flex: none; align-items: center; justify-content: center; min-width: 2.5rem; min-height: 2.5rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); color: var(--al-fg); font: 700 .875rem/1 var(--al-font-body); cursor: pointer; transition: background .25s, color .25s, border-color .25s, translate .25s ${EASE}; }
      .shop-gf__add:hover { translate: 0 -.12rem; }
      .shop-gf__a, .shop-gf__b { display: inline-flex; align-items: center; gap: .4rem; }
      .shop-gf__b { display: none; }
      .shop-gf__t { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .shop-gf__add:has(input:checked) { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .shop-gf__add:has(input:checked) .shop-gf__a { display: none; }
      .shop-gf__add:has(input:checked) .shop-gf__b { display: inline-flex; }
      .shop-gf__info { display: grid; gap: .3rem; }
      .shop-gf__info > * { margin: 0; }
      .shop-gf__name { font: 600 1rem/1.3 var(--al-font-display); }
      .shop-gf__link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
      .shop-gf__rate { display: flex; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .8125rem; }
      .shop-gf__rate .al-stars { color: var(--al-accent-ink); }
      .shop-gf__rate .al-icon { width: .75rem; height: .75rem; }
      .shop-gf__meta { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
      .shop-gf__meta .shop-sw { display: none; }
      .shop-gf__row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-top: .2rem; }
      .shop-gf__price b { font: 800 1.0625rem/1 var(--al-font-display); }
      .shop-gf__price s { margin-inline-start: .4rem; color: var(--al-muted); font-size: .8125rem; }
      &:has(input[value="0"]:checked) .shop-gf__item:not([data-g="0"]),
      &:has(input[value="1"]:checked) .shop-gf__item:not([data-g="1"]),
      &:has(input[value="2"]:checked) .shop-gf__item:not([data-g="2"]) { display: none; }
      @media (min-width: 30em) { .shop-gf__meta .shop-sw { display: inline-flex; } }
      @media (min-width: 48em) {
        .shop-gf__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } .shop-gf__top { grid-template-columns: 1fr auto; }
        .shop-gf__add { padding-inline: .8rem 1rem; }
        .shop-gf__t { position: static; width: auto; height: auto; overflow: visible; clip-path: none; }
      }
      @media (min-width: 64em) { .shop-gf__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `
      .shop-gf__item { animation: rise .75s ${EASE} both; animation-delay: calc(var(--k) * .07s); }
      .shop-gf__badge { animation: pop .5s cubic-bezier(.3, 1.5, .5, 1) both; animation-delay: calc(.5s + var(--k) * .07s); }
      .shop-gf__heart:has(input:checked) .al-icon { animation: pop .45s cubic-bezier(.3, 1.8, .5, 1); }`,
  },

  {
    id: 'shop-grid-editorial', name: 'Editorial grid with a story tile', anchor: 'shop',
    blurb: 'A magazine style grid: one big feature product with its story and price, six smaller products, and an accent coloured tile with a turning badge for what the shop stands for. Two columns on a phone.',
    tags: ['grid', 'products', 'editorial', 'feature', 'story', 'badge', 'motion'], h: 1700,
    build: () => {
      const small = (i) => h('li', {}, h('article.shop-ge__card', {},
        pic(i, { ratio: '4 / 5', cls: 'shop-ge__ph', sizes: '(min-width: 48em) 25vw, 46vw', w: 700 }),
        h('div.shop-ge__cap', {}, h('h3.shop-ge__name', {}, h('a.shop-ge__link', { href: '#shop' }, prod(i).name)), price(i, 'shop-ge__price'))));
      const ring = ringText('SMALL BATCHES  FAIR PRICES  ', 28);
      return h('section', {},
        h('div.al-container', {},
          head('The edit', 'Chosen by the people who make them', 'A short list that changes with the season. When something sells out, it is gone until the next batch.'),
          h('ul.shop-ge__grid', {},
            h('li.shop-ge__feature', {}, h('div.al-onphoto.shop-ge__big', {},
              pic(0, { cls: 'al-photo--bg', sizes: '(min-width: 48em) 50vw, 100vw', w: 1200 }), h('div.al-scrim'),
              h('div.shop-ge__txt.al-onphoto__body', {},
                h('span.al-badge.al-badge--accent', {}, 'Staff pick'),
                h('h3.shop-ge__title', {}, h('a.shop-ge__link', { href: '#shop' }, prod(0).name)),
                h('p.shop-ge__note', {}, prod(0).note),
                h('p.shop-ge__line', {}, h('b', {}, money(prod(0).price)), h('span', {}, 'Shop now', icon('arrow-right', { size: 18 })))))),
            small(1), small(2), small(3), small(4),
            h('li.shop-ge__story', {}, h('div.shop-ge__tile', {},
              h('div.shop-ge__stamp', { style: `--n: ${ring.length}`, 'aria-hidden': 'true' }, h('span.shop-ge__ring', {}, ringNodes(ring)), icon('leaf', { size: 28 })),
              h('p.shop-ge__big2', {}, 'Made to be mended, not replaced.'),
              h('a.shop-ge__more', { href: '#about' }, 'Read how we make things', icon('arrow-right', { size: 18 })))),
            small(5), small(6))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .shop-ge__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1.25rem, 3vw, 2rem) clamp(.75rem, 2vw, 1.5rem); margin: 0; padding: 0; list-style: none; }
      .shop-ge__feature { grid-column: span 2; }
      .shop-ge__big { position: relative; isolation: isolate; display: grid; align-items: end; height: 100%; min-height: clamp(26rem, 120vw, 34rem); overflow: hidden; border-radius: var(--al-radius); background: var(--al-bg); }
      .shop-ge__big > .al-photo img { transition: scale 1.1s ${EASE}; }
      .shop-ge__big:is(:hover, :focus-within) > .al-photo img { scale: 1.05; }
      .shop-ge__txt { display: grid; gap: .6rem; justify-items: start; padding: clamp(1.25rem, 3vw, 2rem); padding-block-end: clamp(2.6rem, 4vw, 3.25rem); }
      .shop-ge__txt > * { margin: 0; }
      .shop-ge__title { font: 800 clamp(2rem, 1.4rem + 2.6vw, 3.5rem)/1 var(--al-font-display); letter-spacing: -.035em; }
      .shop-ge__note { max-width: 24rem; opacity: .92; }
      .shop-ge__line { display: flex; align-items: center; gap: 1rem; margin-top: .3rem; }
      .shop-ge__line b { font: 800 1.5rem/1 var(--al-font-display); }
      .shop-ge__line span { display: inline-flex; align-items: center; gap: .5rem; font-weight: 700; }
      .shop-ge__big .shop-ge__link::after { content: ''; position: absolute; inset: 0 0 2.4rem 0; z-index: 2; }
      .shop-ge__card { position: relative; display: grid; gap: .8rem; }
      .shop-ge__ph img { transition: scale .8s ${EASE}; }
      .shop-ge__card:is(:hover, :focus-within) .shop-ge__ph img { scale: 1.06; }
      .shop-ge__card .shop-ge__link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
      .shop-ge__cap { display: grid; gap: .15rem; }
      .shop-ge__name { margin: 0; font: 600 1rem/1.3 var(--al-font-display); }
      .shop-ge__price { white-space: nowrap; }
      .shop-ge__price b { font: 700 1rem/1 var(--al-font-body); }
      .shop-ge__price s { margin-inline-start: .4rem; color: var(--al-muted); font-size: .8125rem; }
      .shop-ge__story { grid-column: span 2; }
      .shop-ge__tile { position: relative; display: grid; align-content: space-between; gap: 1.25rem; height: 100%; min-height: 15rem; padding: clamp(1.25rem, 3vw, 2rem); overflow: hidden; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); }
      .shop-ge__big2 { margin: 0; max-width: 16ch; font: 800 clamp(1.6rem, 1.2rem + 1.8vw, 2.5rem)/1.05 var(--al-font-display); letter-spacing: -.03em; text-wrap: balance; }
      .shop-ge__more { display: inline-flex; align-items: center; gap: .5rem; justify-self: start; font-weight: 700; text-decoration: underline; text-underline-offset: .3em; }
      .shop-ge__stamp { position: relative; display: grid; place-items: center; width: 5.5rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent-fg); color: var(--al-accent); }
      .shop-ge__ring { position: absolute; inset: 0; font: 700 .625rem/1 var(--al-font-body); }
      .shop-ge__ring span { position: absolute; inset: .45rem; text-align: center; transform: rotate(calc(var(--i) * 360deg / var(--n))); }
      @media (min-width: 48em) {
        .shop-ge__cap { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; }
        .shop-ge__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .shop-ge__feature { grid-column: 1 / span 2; grid-row: span 2; }
        .shop-ge__story { grid-column: span 2; }
      }
    `,
    motion: `
      .shop-ge__stamp { animation: spin-slow 22s linear infinite; }
      .shop-ge__stamp .al-icon { animation: spin-slow 22s linear infinite reverse; }
      .shop-ge__big > .al-photo img { animation: shop-ge-drift 20s ease-in-out infinite alternate; }
      @keyframes shop-ge-drift { from { scale: 1; } to { scale: 1.07; } }`,
  },
];
