// The bag: change a quantity, remove a line or undo it, and the totals follow. No script: the sums are CSS counters.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, prod, pic, bare, money, head, HEAD_CSS } from './_shop-kit.mjs';

const LINES = [[0, 'Size M · Ink', 1], [1, 'Set of four · Stone', 1], [2, '30 ml', 2]];

export default [
  {
    id: 'shop-cart-bag', name: 'Shopping bag with live totals', anchor: 'cart',
    blurb: 'Three lines in a bag with a quantity menu and a Remove link that turns into Undo. Each line total, the item count and the order total update as you change them, and when everything is removed a friendly empty message takes over.',
    tags: ['cart', 'bag', 'checkout', 'quantity', 'remove', 'totals', 'counters', 'summary', 'interactive', 'motion'], h: 900,
    build: (c) => {
      const ids = LINES.map((_, k) => c.id(`q${k}`));
      return h('section', {},
        h('div.al-container', {},
          head('Your bag', 'Ready when you are', 'Change a quantity or take something out and the total updates straight away.'),
          h('div.shop-bag', {},
            h('div.shop-bag__main', {},
              h('p.shop-bag__ship', {}, icon('truck', { size: 20 }), 'Your order ships free, in two working days.'),
              h('ul.shop-bag__lines', {}, LINES.map(([i, variant, q], k) => { const p = prod(i); return h('li.shop-bag__line', { style: `--p: ${p.price}; --k: ${k}` },
                h('div.shop-bag__thumb', {}, bare(pic(i, { ratio: '1 / 1', cls: 'shop-bag__ph', sizes: '8rem', w: 320 }))),
                h('div.shop-bag__body', {},
                  h('h3.shop-bag__name', {}, p.name),
                  h('p.shop-bag__var', {}, variant),
                  h('div.shop-bag__ctl', {},
                    h('label.al-sr', { for: ids[k] }, `Quantity of ${p.name}`),
                    h('select.al-select.shop-bag__qty', { id: ids[k] }, [1, 2, 3, 4, 5].map((n) => h('option', { value: String(n), selected: n === q }, String(n)))),
                    h('label.shop-bag__rm', {}, h('input', { type: 'checkbox', 'aria-label': `Remove ${p.name}` }),
                      h('span.shop-bag__r0', {}, icon('x', { size: 16 }), 'Remove'), h('span.shop-bag__r1', {}, icon('rotate-ccw', { size: 16 }), 'Undo')))),
                h('p.shop-bag__total', {})); })),
              h('div.shop-bag__empty', {}, icon('shopping-bag', { size: 28 }), h('p', {}, 'Your bag is empty.'), h('a.al-link', { href: '#shop' }, 'Keep shopping'))),
            h('aside.shop-bag__sum', { 'aria-label': 'Order summary' },
              h('h3.shop-bag__h', {}, 'Order summary', h('span.shop-bag__n', {})),
              h('dl.shop-bag__rows', {},
                h('div', {}, h('dt', {}, 'Subtotal'), h('dd.shop-bag__sub', {})),
                h('div', {}, h('dt', {}, 'Shipping'), h('dd', {}, 'Free')),
                h('div', {}, h('dt', {}, 'Tax'), h('dd', {}, 'At checkout')),
                h('div.shop-bag__due', {}, h('dt', {}, 'Total'), h('dd.shop-bag__all', {}))),
              h('a.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { href: '#checkout' }, icon('lock', { size: 18 }), 'Checkout'),
              h('p.shop-bag__fine', {}, icon('shield-check', { size: 16 }), 'Secure payment. Free returns within 30 days.'),
              h('a.al-link.shop-bag__more', { href: '#shop' }, 'Continue shopping')))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      &:has(.shop-bag__line:nth-child(1) .shop-bag__rm input:checked):has(.shop-bag__line:nth-child(2) .shop-bag__rm input:checked):has(.shop-bag__line:nth-child(3) .shop-bag__rm input:checked) .shop-bag__empty { display: grid; }
      .shop-bag { display: grid; gap: clamp(1.25rem, 4vw, 3rem); align-items: start; counter-reset: sub 0 items 0; }
      .shop-bag__main { display: grid; gap: 1rem; min-width: 0; }
      .shop-bag__ship { display: flex; align-items: center; gap: .6rem; margin: 0; padding: .85rem 1rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; }
      .shop-bag__lines { display: grid; margin: 0; padding: 0; border-top: var(--al-hair) solid var(--al-border-strong); list-style: none; }
      .shop-bag__line { --q: 1; counter-reset: line 0; counter-increment: line calc(var(--p) * var(--q)) sub calc(var(--p) * var(--q)) items var(--q); display: grid; grid-template-columns: 5.5rem minmax(0, 1fr) auto; align-items: start; gap: .5rem 1rem; padding-block: 1.1rem; border-bottom: var(--al-hair) solid var(--al-border-strong); transition: opacity .3s ease; }
      ${[2, 3, 4, 5].map((n) => `.shop-bag__line:has(option[value="${n}"]:checked) { --q: ${n}; }`).join('\n      ')}
      .shop-bag__line:has(.shop-bag__rm input:checked) { --q: 0; opacity: .45; }
      .shop-bag__thumb { width: 5.5rem; }
      .shop-bag__ph { border-radius: var(--al-radius-sm); }
      .shop-bag__body { display: grid; gap: .25rem; min-width: 0; }
      .shop-bag__body > * { margin: 0; }
      .shop-bag__name { font: 700 1.0625rem/1.3 var(--al-font-display); }
      .shop-bag__line:has(.shop-bag__rm input:checked) .shop-bag__name { text-decoration: line-through; }
      .shop-bag__var { color: var(--al-muted); font-size: .9375rem; }
      .shop-bag__ctl { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1rem; margin-top: .5rem; }
      .shop-bag__qty { width: 5rem; min-height: 2.75rem; }
      .shop-bag__rm { position: relative; display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .5rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 600; cursor: pointer; transition: color .2s ease, background .2s ease; }
      .shop-bag__rm:hover { background: var(--al-surface-2); color: var(--al-fg); }
      .shop-bag__rm input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-bag__rm:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-bag__r0, .shop-bag__r1 { display: inline-flex; align-items: center; gap: .35rem; }
      .shop-bag__r1 { display: none; }
      .shop-bag__rm:has(input:checked) .shop-bag__r0 { display: none; }
      .shop-bag__rm:has(input:checked) .shop-bag__r1 { display: inline-flex; color: var(--al-accent-ink); }
      .shop-bag__total { margin: 0; font: 800 1.125rem/1.3 var(--al-font-display); font-variant-numeric: tabular-nums; }
      .shop-bag__total::after { content: "$" counter(line); }
      .shop-bag__empty { display: none; justify-items: center; gap: .5rem; padding: 2.5rem 1rem; border: var(--al-hair) dashed var(--al-border-strong); border-radius: var(--al-radius); color: var(--al-muted); text-align: center; }
      .shop-bag__empty p { margin: 0; font-weight: 600; }
      .shop-bag__sum { display: grid; gap: 1.1rem; padding: clamp(1.25rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .shop-bag__sum > * { margin: 0; }
      .shop-bag__h { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; font: 800 1.25rem/1.2 var(--al-font-display); }
      .shop-bag__n { color: var(--al-muted); font: 500 .9375rem/1 var(--al-font-body); }
      .shop-bag__n::after { content: counter(items) " items"; }
      .shop-bag__rows { display: grid; gap: .7rem; margin: 0; }
      .shop-bag__rows > div { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
      .shop-bag__rows dt { color: var(--al-muted); }
      .shop-bag__rows dd { margin: 0; font-weight: 600; font-variant-numeric: tabular-nums; }
      .shop-bag__sub::after, .shop-bag__all::after { content: "$" counter(sub); }
      .shop-bag__due { margin-top: .25rem; padding-top: .9rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .shop-bag__due dt { color: var(--al-fg); font-weight: 800; }
      .shop-bag__due dd { font: 800 1.75rem/1 var(--al-font-display); }
      .shop-bag__fine { display: flex; align-items: center; gap: .5rem; color: var(--al-muted); font-size: .875rem; }
      .shop-bag__more { justify-self: center; font-weight: 600; }
      @media (min-width: 36em) { .shop-bag__line { grid-template-columns: 7rem minmax(0, 1fr) auto; } .shop-bag__thumb { width: 7rem; } }
      @media (min-width: 62em) { .shop-bag { grid-template-columns: minmax(0, 1fr) 24rem; } .shop-bag__sum { position: sticky; inset-block-start: 5rem; } }
    `,
    motion: `
      .shop-bag__ship { animation: slide-in .7s ${EASE} both; }
      .shop-bag__line { animation: rise .7s ${EASE} both; animation-delay: calc(.1s + var(--k) * .1s); }
      .shop-bag__sum { animation: slide-in-end .8s ${EASE} both .2s; }
      .shop-bag__ship .al-icon { animation: shop-bag-drive 3.2s ease-in-out infinite; }
      @keyframes shop-bag-drive { 0%, 100% { translate: 0 0; } 50% { translate: .35rem 0; } }`,
  },
];
