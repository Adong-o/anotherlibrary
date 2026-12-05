// Offers: the parts of a shop that make people buy two things instead of one.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, prod, pic, price, money, off, head, HEAD_CSS } from './_shop-kit.mjs';

const BUNDLE = [1, 8, 4]; // mug set, wool throw, desk lamp: their prices divide exactly by 20, so the sums below are exact
const PICK = (k) => `.shop-ob__row:nth-child(${k}) input:checked`;

export default [
  {
    id: 'shop-offers-bundle', name: 'Bundle builder with live savings', anchor: 'bundles',
    blurb: 'Tick two or three products and the subtotal, the saving and the total update as you go: ten percent off for two, fifteen for all three. Three progress pips fill, the card of each chosen item lights up, and none of it needs a script.',
    tags: ['bundle', 'offers', 'discount', 'calculator', 'checkbox', 'counters', 'interactive', 'motion'], h: 1100,
    build: () => h('section', {},
      h('div.al-container', {},
        head('Bundles', 'Make a corner, save up to 15%', 'Pick two things and take 10% off. Pick all three and take 15% off. No code needed.'),
        h('div.shop-ob', {},
          h('ul.shop-ob__list', {}, BUNDLE.map((i, k) => { const p = prod(i); return h('li.shop-ob__row', { style: `--p: ${p.price}; --k: ${k}` },
            h('article.shop-ob__card', {},
              pic(i, { ratio: '4 / 3', cls: 'shop-ob__ph', sizes: '(min-width: 48em) 30vw, 92vw', w: 900 }),
              h('span.shop-ob__tick', { 'aria-hidden': 'true' }, icon('check', { size: 18 })),
              h('div.shop-ob__info', {},
                h('h3.shop-ob__name', {}, p.name),
                h('p.shop-ob__note', {}, p.note),
                h('p.shop-ob__price', {}, h('b', {}, money(p.price)))),
              h('label.shop-ob__tog', {},
                h('input', { type: 'checkbox', 'aria-label': `Add ${p.name} to the bundle` }),
                h('span.shop-ob__add', {}, icon('plus', { size: 18 }), 'Add to bundle'),
                h('span.shop-ob__in', {}, icon('check', { size: 18 }), 'In your bundle')))); })),
          h('aside.shop-ob__sum', { 'aria-label': 'Your bundle' },
            h('div.shop-ob__head', {},
              h('p.shop-ob__tier', {}),
              h('span.shop-ob__pips', { 'aria-hidden': 'true' }, [0, 1, 2].map(() => h('i', {})))),
            h('dl.shop-ob__lines', {},
              h('div', {}, h('dt', {}, 'Items'), h('dd.shop-ob__n', {})),
              h('div', {}, h('dt', {}, 'Subtotal'), h('dd.shop-ob__full', {})),
              h('div', {}, h('dt', {}, 'Bundle saving'), h('dd.shop-ob__minus', {})),
              h('div.shop-ob__total', {}, h('dt', {}, 'Total'), h('dd.shop-ob__due', {}))),
            h('a.al-btn.al-btn--primary.al-btn--lg.shop-ob__go', { href: '#cart' }, 'Add bundle to bag', icon('arrow-right', { size: 18 })))))),
    css: `
      padding-block: var(--al-section-y);
      --keep: 100;
      --tier: "Pick two or more to start saving";
      ${HEAD_CSS}
      &:has(${PICK(1)}):has(${PICK(2)}), &:has(${PICK(1)}):has(${PICK(3)}), &:has(${PICK(2)}):has(${PICK(3)}) { --keep: 90; --tier: "10% off applied"; }
      &:has(${PICK(1)}):has(${PICK(2)}):has(${PICK(3)}) { --keep: 85; --tier: "15% off applied"; }
      &:has(${PICK(1)}) .shop-ob__pips i:nth-child(1), &:has(${PICK(2)}) .shop-ob__pips i:nth-child(2), &:has(${PICK(3)}) .shop-ob__pips i:nth-child(3) { background: var(--al-accent); }
      .shop-ob { display: grid; gap: clamp(1rem, 2.4vw, 1.5rem); counter-reset: items 0 full 0 saved 0 due 0; }
      .shop-ob__list { display: grid; gap: clamp(1rem, 2.4vw, 1.5rem); margin: 0; padding: 0; list-style: none; }
      .shop-ob__row { --q: 0; counter-increment: items var(--q) full calc(var(--p) * var(--q)) saved calc(var(--p) * var(--q) * (100 - var(--keep)) / 100) due calc(var(--p) * var(--q) * var(--keep) / 100); }
      .shop-ob__row:has(input:checked) { --q: 1; }
      .shop-ob__card { position: relative; display: grid; align-content: start; height: 100%; overflow: hidden; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); transition: box-shadow .3s ease, border-color .3s ease, translate .4s ${EASE}; }
      .shop-ob__card:hover { translate: 0 -.2rem; }
      .shop-ob__row:has(input:checked) .shop-ob__card { border-color: var(--al-accent); box-shadow: 0 0 0 .1875rem var(--al-accent); }
      .shop-ob__card:has(input:focus-visible) { outline: .1875rem solid var(--al-ring); outline-offset: .25rem; }
      .shop-ob__ph { border-radius: 0; }
      .shop-ob__ph img { transition: scale .8s ${EASE}; }
      .shop-ob__row:has(input:checked) .shop-ob__ph img, .shop-ob__card:hover .shop-ob__ph img { scale: 1.05; }
      .shop-ob__tick { position: absolute; inset-block-start: .75rem; inset-inline-end: .75rem; z-index: 2; display: grid; place-items: center; width: 2.25rem; aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); transition: background .3s ease, border-color .3s ease; }
      .shop-ob__tick .al-icon { opacity: 0; scale: .4; transition: opacity .25s ease, scale .4s cubic-bezier(.3, 1.6, .5, 1); }
      .shop-ob__row:has(input:checked) .shop-ob__tick { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .shop-ob__row:has(input:checked) .shop-ob__tick .al-icon { opacity: 1; scale: 1; }
      .shop-ob__info { display: grid; gap: .3rem; padding: 1.1rem 1.25rem .25rem; }
      .shop-ob__info > * { margin: 0; }
      .shop-ob__name { font: 700 1.125rem/1.25 var(--al-font-display); }
      .shop-ob__note { color: var(--al-muted); font-size: .9375rem; }
      .shop-ob__price b { font: 800 1.25rem/1 var(--al-font-display); }
      .shop-ob__tog { display: flex; align-items: center; justify-content: center; min-height: 3rem; margin: .9rem 1.25rem 1.25rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-weight: 700; cursor: pointer; transition: background .3s ease, color .3s ease, border-color .3s ease; }
      .shop-ob__tog input { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-ob__add, .shop-ob__in { display: inline-flex; align-items: center; gap: .5rem; }
      .shop-ob__in { display: none; }
      .shop-ob__row:has(input:checked) .shop-ob__tog { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .shop-ob__row:has(input:checked) .shop-ob__add { display: none; }
      .shop-ob__row:has(input:checked) .shop-ob__in { display: inline-flex; }
      .shop-ob__sum { display: grid; gap: 1.5rem; padding: clamp(1.25rem, 3vw, 2rem); border-radius: var(--al-radius); background: var(--al-fg); color: var(--al-bg); }
      .shop-ob__head { display: grid; align-content: start; gap: .9rem; }
      .shop-ob__tier { margin: 0; font: 800 clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem)/1.05 var(--al-font-display); letter-spacing: -.03em; text-wrap: balance; }
      .shop-ob__tier::before { content: var(--tier); }
      .shop-ob__pips { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .4rem; max-width: 20rem; }
      .shop-ob__pips i { height: .5rem; border-radius: var(--al-radius-chip); background: color-mix(in oklab, var(--al-bg) 24%, transparent); transition: background .4s ease; }
      .shop-ob__lines { display: grid; gap: .65rem; margin: 0; }
      .shop-ob__lines > div { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
      .shop-ob__lines dt { opacity: .78; }
      .shop-ob__lines dd { margin: 0; font-weight: 700; font-variant-numeric: tabular-nums; }
      .shop-ob__n::after { content: counter(items) " of 3"; }
      .shop-ob__full::after { content: "$" counter(full); }
      .shop-ob__minus::after { content: "−$" counter(saved); }
      .shop-ob__due::after { content: "$" counter(due); }
      .shop-ob__total { margin-top: .35rem; padding-top: .85rem; border-top: var(--al-hair) solid color-mix(in oklab, var(--al-bg) 32%, transparent); }
      .shop-ob__total dt { opacity: 1; font-weight: 700; }
      .shop-ob__total dd { font: 800 1.75rem/1 var(--al-font-display); }
      .shop-ob__go { justify-self: stretch; }
      @media (min-width: 48em) { .shop-ob__list { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .shop-ob__sum { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) auto; align-items: center; column-gap: clamp(1.5rem, 4vw, 3.5rem); } .shop-ob__go { justify-self: end; } }
    `,
    motion: `
      .shop-ob__row { animation: rise .75s ${EASE} both; animation-delay: calc(var(--k) * .1s); }
      .shop-ob__sum { animation: rise .8s ${EASE} both .35s; }
      &:has(${PICK(1)}):has(${PICK(2)}) .shop-ob__tier, &:has(${PICK(1)}):has(${PICK(3)}) .shop-ob__tier, &:has(${PICK(2)}):has(${PICK(3)}) .shop-ob__tier { animation: pop .5s cubic-bezier(.3, 1.6, .5, 1); }
      .shop-ob__pips i { transform-origin: left; }
      .shop-ob__row:has(input:checked) .shop-ob__tick { animation: pop .45s cubic-bezier(.3, 1.8, .5, 1); }`,
  },

  {
    id: 'shop-offers-sale', name: 'Sale banner with code and stock bars', anchor: 'sale',
    blurb: 'A solid colour sale banner with moving stripes, a stamp that sways, a discount code you can tap to select and a shop button, above three sale products with their old price struck through and a bar showing how few are left.',
    tags: ['sale', 'offer', 'discount-code', 'banner', 'stamp', 'stock', 'urgency', 'motion'], h: 1000,
    build: (c) => {
      const code = c.id('code');
      const sale = [3, 5, 7];
      const left = [['Only 9 left', 14], ['Only 14 left', 22], ['Only 6 left', 9]];
      return h('section', {},
        h('div.al-container', {},
          h('div.shop-os', {},
            h('div.shop-os__banner', {},
              h('div.shop-os__stamp', { 'aria-hidden': 'true' }, h('span', {}, 'Up to'), h('b', {}, '20%'), h('span', {}, 'off')),
              h('div.shop-os__txt', {},
                h('p.shop-os__kick', {}, 'Sale ends Sunday'),
                h('h2.shop-os__title', {}, 'End of season sale'),
                h('p.shop-os__lead', {}, 'Up to 20% off the pieces we are making fewer of next year. When they are gone, they are gone.'),
                h('div.shop-os__code', {},
                  h('label.shop-os__lbl', { for: code }, 'Take another 10% off with the code'),
                  h('input.shop-os__input', { id: code, type: 'text', readonly: true, value: 'SEASON10' })),
                h('a.al-btn.al-btn--lg.shop-os__cta', { href: '#shop' }, 'Shop the sale', icon('arrow-right', { size: 18 })))),
            h('ul.shop-os__items', {}, sale.map((i, k) => { const p = prod(i); return h('li', { style: `--k: ${k}` },
              h('article.shop-os__card', {},
                h('div.shop-os__media', {},
                  pic(i, { ratio: '4 / 3', sizes: '(min-width: 36em) 30vw, 92vw', w: 800 }),
                  h('span.al-badge.al-badge--danger.shop-os__badge', {}, `${off(i)}% off`)),
                h('div.shop-os__info', {},
                  h('h3.shop-os__name', {}, h('a.shop-os__link', { href: '#shop' }, p.name)),
                  price(i, 'shop-os__price'),
                  h('p.shop-os__left', {}, left[k][0]),
                  h('span.shop-os__bar', { 'aria-hidden': 'true', style: `--w: ${left[k][1]}` })))); })))));
    },
    css: `
      padding-block: var(--al-section-y);
      .shop-os { display: grid; gap: clamp(1rem, 2.4vw, 1.5rem); }
      .shop-os__banner { position: relative; isolation: isolate; display: grid; gap: 1.5rem; align-items: center; padding: clamp(1.5rem, 5vw, 3.5rem); overflow: hidden; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); }
      .shop-os__banner::before { content: ''; position: absolute; inset: 0; z-index: -1; background: repeating-linear-gradient(135deg, transparent 0 1.25rem, color-mix(in oklab, var(--al-accent-fg) 9%, transparent) 1.25rem 2.5rem); }
      .shop-os__txt { display: grid; gap: .9rem; justify-items: start; min-width: 0; }
      .shop-os__txt > * { margin: 0; }
      .shop-os__kick { font-size: .8125rem; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
      .shop-os__title { font: 800 clamp(2.25rem, 1.4rem + 4vw, 4.5rem)/.98 var(--al-font-display); letter-spacing: -.04em; text-wrap: balance; }
      .shop-os__lead { max-width: 34rem; font-size: 1.0625rem; opacity: .94; }
      .shop-os__code { display: grid; gap: .45rem; margin-top: .4rem; }
      .shop-os__lbl { font-size: .875rem; font-weight: 600; }
      .shop-os__input { width: min(100%, 15rem); min-height: 3.25rem; padding-inline: 1rem; border: .125rem dashed currentColor; border-radius: var(--al-radius-sm); background: transparent; color: inherit; font: 800 1.25rem/1 var(--al-font-mono); letter-spacing: .14em; text-align: center; cursor: copy; user-select: all; }
      .shop-os__input:focus-visible { outline: .1875rem solid var(--al-accent-fg); outline-offset: .25rem; }
      .shop-os__cta { background: var(--al-accent-fg); color: var(--al-accent); border-color: var(--al-accent-fg); }
      .shop-os__stamp { display: grid; place-content: center; justify-items: center; width: clamp(6.5rem, 26vw, 10.5rem); aspect-ratio: 1; border-radius: 50%; background: var(--al-accent-fg); color: var(--al-accent); text-align: center; rotate: -10deg; box-shadow: var(--al-shadow-lg); }
      .shop-os__stamp span { font-size: clamp(.6875rem, 2.2vw, .9375rem); font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
      .shop-os__stamp b { font: 800 clamp(2.25rem, 8vw, 3.75rem)/1 var(--al-font-display); letter-spacing: -.05em; }
      .shop-os__items { display: grid; gap: clamp(1rem, 2.4vw, 1.5rem); margin: 0; padding: 0; list-style: none; }
      .shop-os__card { position: relative; display: grid; height: 100%; overflow: hidden; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .4s ${EASE}, box-shadow .3s ease; }
      .shop-os__card:is(:hover, :focus-within) { translate: 0 -.2rem; box-shadow: var(--al-shadow-lg); }
      .shop-os__media { position: relative; }
      .shop-os__media .al-photo { border-radius: 0; }
      .shop-os__media .al-photo img { transition: scale .8s ${EASE}; }
      .shop-os__card:is(:hover, :focus-within) .shop-os__media .al-photo img { scale: 1.06; }
      .shop-os__badge { position: absolute; inset-block-start: .75rem; inset-inline-start: .75rem; z-index: 2; }
      .shop-os__info { display: grid; gap: .35rem; align-content: start; padding: 1rem 1.25rem 1.25rem; }
      .shop-os__info > * { margin: 0; }
      .shop-os__name { font: 700 1.0625rem/1.3 var(--al-font-display); }
      .shop-os__link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
      .shop-os__price b { font: 800 1.25rem/1 var(--al-font-display); }
      .shop-os__price s { margin-inline-start: .5rem; color: var(--al-muted); font-size: .9375rem; }
      .shop-os__left { margin-top: .5rem; color: var(--al-danger); font-size: .8125rem; font-weight: 700; }
      .shop-os__bar { display: block; height: .375rem; overflow: hidden; border-radius: var(--al-radius-chip); background: var(--al-surface-2); }
      .shop-os__bar::after { content: ''; display: block; width: calc(var(--w) * 1%); height: 100%; border-radius: inherit; background: var(--al-danger); transform-origin: left; }
      @media (min-width: 36em) { .shop-os__items { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      @media (min-width: 48em) { .shop-os__banner { grid-template-columns: minmax(0, 1fr) auto; column-gap: clamp(1.5rem, 5vw, 4rem); } .shop-os__stamp { order: 2; } }
    `,
    motion: `
      .shop-os__banner::before { animation: shop-os-slide 5s linear infinite; }
      .shop-os__stamp { animation: shop-os-sway 5s ease-in-out infinite; }
      .shop-os__txt > * { animation: rise .8s ${EASE} both; }
      .shop-os__txt > :nth-child(2) { animation-delay: .1s; } .shop-os__txt > :nth-child(3) { animation-delay: .2s; } .shop-os__txt > :nth-child(4) { animation-delay: .3s; } .shop-os__txt > :nth-child(5) { animation-delay: .4s; }
      .shop-os__items > li { animation: rise .75s ${EASE} both; animation-delay: calc(.3s + var(--k) * .1s); }
      .shop-os__bar::after { animation: grow-x 1.3s ${EASE} both .7s; }
      @keyframes shop-os-slide { to { background-position: 3.5355rem 0; } }
      @keyframes shop-os-sway { 0%, 100% { rotate: -10deg; } 50% { rotate: -4deg; scale: 1.04; } }`,
  },
];
