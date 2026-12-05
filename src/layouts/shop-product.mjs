// A product page: photographs you can switch between, the choices that matter, and the answers people look for before they buy.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, prod, pic, bare, rating, money, PROMISES } from './_shop-kit.mjs';

const SHOTS = [0, 1, 2, 3];
const COLOURS = ['Ink', 'Signature', 'Stone'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const MORE = [
  ['Details', 'Washed linen with a relaxed, slightly boxy cut. Wear it buttoned as a shirt or open as a light jacket. Two chest pockets and mother of pearl buttons.'],
  ['Materials and care', '100% European flax linen, pre washed. Machine wash cool with like colours, tumble dry low or hang to dry. It softens with every wash.'],
  ['Shipping and returns', 'Free shipping over $60, dispatched in two working days. Return anything unworn within 30 days and we will refund it in full.'],
];

export default [
  {
    id: 'shop-product-gallery', name: 'Product page with gallery and options', anchor: 'product', pageLevel: true,
    blurb: 'A product page: four photographs you switch between with thumbnails, colour swatches and size chips that say what is chosen, a quantity box, an add to bag button, a heart, three promises and three details that open one at a time.',
    tags: ['product', 'detail', 'gallery', 'thumbnails', 'swatches', 'sizes', 'add-to-bag', 'accordion', 'interactive', 'motion'], h: 1100,
    build: (c) => {
      const p = prod(0);
      const shot = c.id('shot'); const col = c.id('col'); const size = c.id('size'); const acc = c.id('more'); const qty = c.id('qty');
      return h('section', {},
        h('div.al-container', {},
          h('nav.shop-pg__crumbs', { 'aria-label': 'Breadcrumb' }, h('ol', {},
            h('li', {}, h('a', { href: '#top' }, 'Home')), h('li', {}, h('a', { href: '#shop' }, 'Shop')), h('li', {}, h('a', { href: '#collections' }, p.cat)), h('li', { 'aria-current': 'page' }, p.name))),
          h('div.shop-pg', {},
            h('div.shop-pg__gallery', {},
              h('div.shop-pg__stage', {}, SHOTS.map((k) => h('div.shop-pg__slide', { style: `--i: ${k}` }, pic(0, { n: k, ratio: '4 / 5', cls: 'shop-pg__main', sizes: '(min-width: 62em) 48vw, 92vw', w: 1200 })))),
              h('div.shop-pg__thumbs', {}, SHOTS.map((k) => h('div.shop-pg__tb', {},
                h('input', { type: 'radio', name: shot, value: String(k), checked: k === 0, 'aria-label': `Show photograph ${k + 1} of ${SHOTS.length}` }),
                bare(pic(0, { n: k, ratio: '1 / 1', cls: 'shop-pg__th', sizes: '6rem', w: 240 })))))),
            h('div.shop-pg__info', {},
              h('p.shop-pg__cat', {}, h('span.al-badge.al-badge--accent', {}, 'New'), p.cat),
              h('h1.shop-pg__title', {}, p.name),
              h('p.shop-pg__meta', {}, rating(0, 'shop-pg__rate'), h('a.al-link', { href: '#reviews' }, 'Read the reviews')),
              h('p.shop-pg__price', {}, h('b', {}, money(p.price)), h('span.shop-pg__stock', {}, icon('check', { size: 16 }), 'In stock, ships in two days')),
              h('p.shop-pg__desc', {}, 'Washed linen, cut loose and easy. It goes over a tee in spring and under a coat in autumn.'),
              h('fieldset.shop-pg__opt', {}, h('legend', {}, 'Colour: ', COLOURS.map((n, k) => h('b', { class: `shop-pg__cn shop-pg__cn--${k}` }, n))),
                h('div.shop-pg__row', {}, COLOURS.map((n, k) => h('label.shop-pg__sw', { style: `--s: ${k}` },
                  h('input', { type: 'radio', name: col, value: String(k), checked: k === 0, 'aria-label': n }), h('span', {}))))),
              h('fieldset.shop-pg__opt', {}, h('legend', {}, 'Size'),
                h('div.shop-pg__row', {}, SIZES.map((n, k) => h('label.shop-pg__size', {},
                  h('input', { type: 'radio', name: size, value: n, checked: k === 2, disabled: n === 'XL', 'aria-label': n === 'XL' ? 'XL, sold out' : n }), h('span', {}, n)))),
                h('a.al-link.shop-pg__guide', { href: '#size-guide' }, icon('ruler', { size: 16 }), 'Size guide')),
              h('div.shop-pg__buy', {},
                h('div.shop-pg__q', {}, h('label.al-sr', { for: qty }, 'Quantity'), h('input.al-input', { id: qty, name: 'qty', type: 'number', min: '1', max: '9', value: '1', inputmode: 'numeric' })),
                h('a.al-btn.al-btn--primary.al-btn--lg.shop-pg__add', { href: '#cart' }, `Add to bag · ${money(p.price)}`),
                h('label.shop-pg__heart', {}, h('input', { type: 'checkbox', 'aria-label': `Save ${p.name}` }), icon('heart', { size: 22 }))),
              h('ul.shop-pg__trust', {}, PROMISES.slice(0, 3).map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), t))),
              h('div.shop-pg__acc', {}, MORE.map(([t, body], k) => h('details.shop-pg__d', { name: acc, open: k === 0 }, h('summary', {}, t, icon('plus', { size: 20 })), h('p', {}, body))))))));
    },
    css: `
      padding-block: clamp(1.5rem, 4vw, 3rem) var(--al-section-y);
      --on: 0;
      ${[1, 2, 3].map((k) => `&:has(.shop-pg__tb input[value="${k}"]:checked) { --on: ${k}; }`).join('\n      ')}
      &:has(.shop-pg__sw input[value="0"]:checked) .shop-pg__cn--0, &:has(.shop-pg__sw input[value="1"]:checked) .shop-pg__cn--1, &:has(.shop-pg__sw input[value="2"]:checked) .shop-pg__cn--2 { display: inline; }
      .shop-pg__crumbs { margin-bottom: clamp(1rem, 3vw, 1.75rem); color: var(--al-muted); font-size: .875rem; }
      .shop-pg__crumbs ol { display: flex; flex-wrap: wrap; gap: .25rem .5rem; margin: 0; padding: 0; list-style: none; }
      .shop-pg__crumbs li + li::before { content: '/'; margin-inline-end: .5rem; opacity: .6; }
      .shop-pg__crumbs a:hover { color: var(--al-fg); text-decoration: underline; }
      .shop-pg__crumbs [aria-current] { color: var(--al-fg); font-weight: 600; }
      .shop-pg { display: grid; gap: clamp(1.5rem, 5vw, 4rem); align-items: start; }
      .shop-pg__gallery { display: grid; gap: .75rem; min-width: 0; }
      .shop-pg__stage { display: grid; overflow: hidden; border-radius: var(--al-radius); background: var(--al-surface-2); }
      .shop-pg__slide { grid-area: 1 / 1; --d: calc(var(--on) - var(--i)); opacity: clamp(0, calc(1 - var(--d) * var(--d)), 1); transition: opacity .5s ease; }
      .shop-pg__slide:not(:first-child) { pointer-events: none; }
      .shop-pg__main { border-radius: 0; }
      .shop-pg__main img { transition: scale 1.2s ${EASE}; }
      .shop-pg__stage:hover .shop-pg__main img { scale: 1.04; }
      .shop-pg__thumbs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .6rem; }
      .shop-pg__tb { position: relative; border: var(--al-border-w) solid transparent; border-radius: var(--al-radius-sm); transition: border-color .25s ease, translate .3s ${EASE}; }
      .shop-pg__tb:hover { translate: 0 -.15rem; }
      .shop-pg__tb:has(input:checked) { border-color: var(--al-accent); box-shadow: 0 0 0 .125rem var(--al-accent); }
      .shop-pg__tb:has(input:focus-visible) { outline: .1875rem solid var(--al-ring); outline-offset: .25rem; }
      .shop-pg__tb input { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-pg__th { border-radius: calc(var(--al-radius-sm) - .0625rem); }
      .shop-pg__info { display: grid; gap: 1.1rem; min-width: 0; }
      .shop-pg__info > * { margin: 0; }
      .shop-pg__cat { display: flex; align-items: center; gap: .6rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
      .shop-pg__title { font: 800 clamp(2rem, 1.4rem + 2.6vw, 3.25rem)/1.02 var(--al-font-display); letter-spacing: -.035em; text-wrap: balance; }
      .shop-pg__meta { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1rem; color: var(--al-muted); font-size: .9375rem; }
      .shop-pg__rate { display: inline-flex; align-items: center; gap: .4rem; }
      .shop-pg__rate .al-stars { color: var(--al-accent-ink); }
      .shop-pg__rate .al-icon { width: .9rem; height: .9rem; }
      .shop-pg__price { display: flex; flex-wrap: wrap; align-items: baseline; gap: .5rem 1rem; }
      .shop-pg__price b { font: 800 2rem/1 var(--al-font-display); letter-spacing: -.02em; }
      .shop-pg__stock { display: inline-flex; align-items: center; gap: .35rem; color: var(--al-success); font-size: .9375rem; font-weight: 600; }
      .shop-pg__desc { max-width: 34rem; color: var(--al-muted); }
      .shop-pg__opt { display: grid; gap: .6rem; min-width: 0; margin: 0; padding: 0; border: 0; }
      .shop-pg__opt legend { padding: 0; margin-bottom: .6rem; font-weight: 700; }
      .shop-pg__cn { display: none; font-weight: 500; color: var(--al-muted); }
      .shop-pg__row { display: flex; flex-wrap: wrap; gap: .6rem; }
      .shop-pg__sw { position: relative; display: block; width: 2.5rem; aspect-ratio: 1; cursor: pointer; }
      .shop-pg__sw input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-pg__sw span { position: absolute; inset: 0; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-fg); transition: box-shadow .25s ease, scale .25s ${EASE}; }
      .shop-pg__sw:nth-child(2) span { background: var(--al-accent); }
      .shop-pg__sw:nth-child(3) span { background: var(--al-surface-2); }
      .shop-pg__sw:hover span { scale: 1.08; }
      .shop-pg__sw input:checked + span { box-shadow: 0 0 0 .1875rem var(--al-bg), 0 0 0 .3125rem var(--al-fg); }
      .shop-pg__sw input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .45rem; }
      .shop-pg__size { position: relative; }
      .shop-pg__size input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-pg__size span { display: grid; place-items: center; min-width: 3rem; min-height: 2.75rem; padding-inline: .5rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-bg); font-weight: 700; transition: background .25s ease, color .25s ease, border-color .25s ease; }
      .shop-pg__size:hover span { border-color: var(--al-fg); }
      .shop-pg__size input:checked + span { background: var(--al-fg); border-color: var(--al-fg); color: var(--al-bg); }
      .shop-pg__size input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-pg__size input:disabled { cursor: not-allowed; }
      .shop-pg__size input:disabled + span { border-style: dashed; color: var(--al-muted); background: var(--al-surface-2); text-decoration: line-through; }
      .shop-pg__guide { display: inline-flex; align-items: center; gap: .4rem; justify-self: start; font-size: .9375rem; }
      .shop-pg__buy { display: flex; flex-wrap: wrap; gap: .75rem; }
      .shop-pg__q { width: 5rem; }
      .shop-pg__q .al-input { min-height: 3.5rem; text-align: center; }
      .shop-pg__add { flex: 1 1 12rem; position: relative; overflow: hidden; justify-content: center; }
      .shop-pg__heart { position: relative; display: grid; place-items: center; width: 3.5rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-bg); cursor: pointer; transition: background .25s ease, border-color .25s ease; }
      .shop-pg__heart:hover { border-color: var(--al-fg); }
      .shop-pg__heart input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-pg__heart:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-pg__heart:has(input:checked) { background: var(--al-accent-soft); }
      .shop-pg__heart:has(input:checked) .al-icon { color: var(--al-danger); fill: var(--al-danger); }
      .shop-pg__trust { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; }
      .shop-pg__trust li { display: flex; align-items: center; gap: .6rem; }
      .shop-pg__acc { border-top: var(--al-hair) solid var(--al-border-strong); }
      .shop-pg__d { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .shop-pg__d summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; font-weight: 700; cursor: pointer; list-style: none; }
      .shop-pg__d summary::-webkit-details-marker { display: none; }
      .shop-pg__d summary .al-icon { transition: rotate .3s ${EASE}; }
      .shop-pg__d[open] summary .al-icon { rotate: 45deg; }
      .shop-pg__d summary:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-pg__d p { margin: 0 0 1.1rem; color: var(--al-muted); }
      @media (min-width: 62em) {
        .shop-pg { grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr); }
        .shop-pg__gallery { grid-template-columns: 5.25rem minmax(0, 1fr); align-items: start; }
        .shop-pg__thumbs { order: -1; grid-template-columns: 1fr; align-content: start; }
        .shop-pg__info { position: sticky; inset-block-start: 5rem; }
      }
    `,
    motion: `
      .shop-pg__stage { animation: pop .9s ${EASE} both; }
      .shop-pg__tb { animation: rise .6s ${EASE} both; }
      .shop-pg__tb:nth-child(2) { animation-delay: .08s; } .shop-pg__tb:nth-child(3) { animation-delay: .16s; } .shop-pg__tb:nth-child(4) { animation-delay: .24s; }
      .shop-pg__info > * { animation: rise .75s ${EASE} both; }
      .shop-pg__info > :nth-child(2) { animation-delay: .06s; } .shop-pg__info > :nth-child(3) { animation-delay: .12s; } .shop-pg__info > :nth-child(4) { animation-delay: .18s; } .shop-pg__info > :nth-child(5) { animation-delay: .24s; } .shop-pg__info > :nth-child(6) { animation-delay: .3s; } .shop-pg__info > :nth-child(7) { animation-delay: .36s; } .shop-pg__info > :nth-child(8) { animation-delay: .42s; }
      .shop-pg__add::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, color-mix(in oklab, var(--al-accent-fg) 30%, transparent) 50%, transparent 70%) 150% 0 / 250% 100% no-repeat; animation: sheen 3.5s ease-in-out infinite; pointer-events: none; }
      .shop-pg__heart:has(input:checked) .al-icon { animation: pop .45s cubic-bezier(.3, 1.8, .5, 1); }`,
  },
];
