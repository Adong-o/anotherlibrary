// Shop collections: how a shop sends people into its range.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, pic, head, HEAD_CSS, stagger } from './_shop-kit.mjs';

const CATS = [
  { name: 'Clothing', n: 142, i: 0, line: 'Layers, linen and everyday shoes.' },
  { name: 'Home', n: 96, i: 4, line: 'Ceramics, lamps and soft things.' },
  { name: 'Beauty', n: 58, i: 2, line: 'Simple routines, kind to skin.' },
  { name: 'Tech', n: 31, i: 10, line: 'Well made gadgets that last.' },
  { name: 'Gifts', n: 44, i: 11, line: 'Wrapped, boxed and ready to send.' },
];

export default [
  {
    id: 'shop-collections-bento', name: 'Category bento', anchor: 'collections',
    blurb: 'Four category tiles in a bento grid: one large tile, two small and one wide, each a photograph with the name, the number of pieces and an arrow that nudges on hover. It stacks into two columns on a phone.',
    tags: ['collections', 'categories', 'bento', 'tiles', 'photo', 'hover'], h: 760,
    build: () => h('section', {},
      h('div.al-container', {},
        h('div.shop-cb__top', {}, head('Collections', 'Shop by category', 'Start with the part of the house or the wardrobe you are thinking about.'), h('a.al-link.shop-cb__all', { href: '#shop' }, 'See everything', icon('arrow-right', { size: 18 }))),
        h('ul.shop-cb__grid', {}, CATS.slice(0, 4).map((c, k) => h('li.shop-cb__item', { style: `--k: ${k}` },
          h('div.al-onphoto.shop-cb__tile', {},
            pic(c.i, { cls: 'al-photo--bg', sizes: k === 0 ? '(min-width: 48em) 50vw, 100vw' : '(min-width: 48em) 25vw, 50vw', w: k === 0 ? 1200 : 800 }), h('div.al-scrim'),
            h('div.shop-cb__txt.al-onphoto__body', {},
              h('p.shop-cb__n', {}, `${c.n} pieces`),
              h('h3.shop-cb__name', {}, h('a.shop-cb__link', { href: '#shop' }, c.name)),
              k === 0 ? h('p.shop-cb__line', {}, c.line) : null),
            h('span.shop-cb__arrow', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 22 })))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .shop-cb__top { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1rem 2rem; }
      .shop-cb__top .shop-head { margin-bottom: clamp(1.5rem, 4vw, 2.5rem); }
      .shop-cb__all { display: inline-flex; align-items: center; gap: .4rem; margin-bottom: clamp(1.5rem, 4vw, 2.5rem); font-weight: 700; }
      .shop-cb__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: clamp(10.5rem, 46vw, 15rem); gap: clamp(.6rem, 1.6vw, 1rem); margin: 0; padding: 0; list-style: none; }
      .shop-cb__item:nth-child(1) { grid-column: span 2; grid-row: span 2; }
      .shop-cb__item:nth-child(4) { grid-column: span 2; }
      .shop-cb__tile { position: relative; isolation: isolate; display: grid; align-items: end; height: 100%; overflow: hidden; border-radius: var(--al-radius); background: var(--al-bg); }
      .shop-cb__tile > .al-photo img { transition: scale 1s ${EASE}; }
      .shop-cb__tile:is(:hover, :focus-within) > .al-photo img { scale: 1.07; }
      .shop-cb__txt { display: grid; gap: .2rem; padding: clamp(.9rem, 2.4vw, 1.5rem); padding-block-end: clamp(2.4rem, 4vw, 3rem); }
      .shop-cb__txt > * { margin: 0; }
      .shop-cb__n { font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; opacity: .85; }
      .shop-cb__name { font: 800 clamp(1.4rem, 1.1rem + 1.4vw, 2.25rem)/1.05 var(--al-font-display); letter-spacing: -.025em; }
      .shop-cb__item:nth-child(1) .shop-cb__name { font-size: clamp(2.1rem, 1.4rem + 3vw, 4rem); }
      .shop-cb__line { max-width: 22rem; opacity: .9; }
      .shop-cb__link::after { content: ''; position: absolute; inset: 0 0 2.2rem 0; z-index: 2; }
      .shop-cb__arrow { position: absolute; inset-inline-end: clamp(.75rem, 2vw, 1.25rem); inset-block-start: clamp(.75rem, 2vw, 1.25rem); z-index: 1; display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-bg); color: var(--al-fg); transition: rotate .4s ${EASE}, background .3s, color .3s; }
      .shop-cb__tile:is(:hover, :focus-within) .shop-cb__arrow { rotate: 45deg; background: var(--al-accent); color: var(--al-accent-fg); }
      @media (min-width: 48em) {
        .shop-cb__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: clamp(12rem, 19vw, 17rem); }
      }
    `,
    motion: `
      .shop-cb__item { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .1s); }
      .shop-cb__item:nth-child(1) .al-photo img { animation: shop-cb-drift 18s ease-in-out infinite alternate; }
      @keyframes shop-cb-drift { from { scale: 1; } to { scale: 1.08; } }`,
  },

  {
    id: 'shop-collections-index', name: 'Collections index with preview', anchor: 'collections',
    blurb: 'A numbered list of five collections beside one large preview photograph that follows your pointer or your tap. It works without a script, and on a phone the preview sits above the list.',
    tags: ['collections', 'index', 'list', 'preview', 'hover', 'interactive', 'photo'], h: 840,
    build: (c) => {
      const group = c.id('col');
      return h('section', {},
        h('div.al-container', {},
          head('Collections', 'Browse the range', 'Point at a collection to see what is in it.'),
          h('div.shop-ci', {},
            h('div.shop-ci__stage', { 'aria-hidden': 'true' }, CATS.map((cat, k) => h('div.shop-ci__pv', { style: `--i: ${k}` },
              pic(cat.i, { cls: 'shop-ci__ph', ratio: '4 / 3', sizes: '(min-width: 62em) 45vw, 92vw', w: 1200 }),
              h('p.shop-ci__cap', {}, h('b', {}, cat.name), h('span', {}, cat.line))))),
            h('fieldset.shop-ci__list', {}, h('legend.al-sr', {}, 'Collections'),
              CATS.map((cat, k) => h('label.shop-ci__row', { 'data-i': String(k), style: `--i: ${k}` },
                h('input', { type: 'radio', name: group, value: String(k), checked: k === 0 }),
                h('span.shop-ci__no', {}, String(k + 1).padStart(2, '0')),
                h('span.shop-ci__name', {}, cat.name),
                h('span.shop-ci__n', {}, `${cat.n} pieces`),
                h('a.shop-ci__go', { href: '#shop', 'aria-label': `Shop ${cat.name.toLowerCase()}` }, icon('arrow-up-right', { size: 22 }))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      --on: 0;
      ${HEAD_CSS}
      ${[1, 2, 3, 4].map((k) => `&:has(input[value="${k}"]:checked) { --on: ${k}; }`).join('\n      ')}
      ${[0, 1, 2, 3, 4].map((k) => `&:has(.shop-ci__row[data-i="${k}"]:hover) { --on: ${k}; }`).join('\n      ')}
      .shop-ci { display: grid; gap: clamp(1.25rem, 4vw, 3rem); align-items: start; }
      .shop-ci__stage { position: relative; aspect-ratio: 4 / 3; border-radius: var(--al-radius); overflow: hidden; background: var(--al-surface-2); }
      .shop-ci__pv { position: absolute; inset: 0; --d: calc(var(--on) - var(--i)); opacity: clamp(0, calc(1 - var(--d) * var(--d)), 1); scale: calc(1.05 - clamp(0, calc(1 - var(--d) * var(--d)), 1) * .05); transition: opacity .5s ease, scale .9s ${EASE}; }
      .shop-ci__ph { height: 100%; aspect-ratio: auto; border-radius: 0; }
      .shop-ci__cap { position: absolute; inset-inline: 0; inset-block-start: 0; display: grid; gap: .1rem; margin: 0; padding: 1rem 1.25rem; color: var(--al-accent-fg); background: linear-gradient(to bottom, color-mix(in oklab, var(--al-fg) 70%, transparent), transparent); }
      .shop-ci__cap b { font: 800 1.25rem/1.1 var(--al-font-display); }
      .shop-ci__cap span { font-size: .875rem; opacity: .9; }
      .shop-ci__list { display: grid; min-width: 0; margin: 0; padding: 0; border: 0; border-top: var(--al-hair) solid var(--al-border-strong); }
      .shop-ci__row { position: relative; display: grid; grid-template-columns: 2rem 1fr 2.75rem; align-items: center; gap: .75rem; min-height: 4.5rem; padding-block: .6rem; border-bottom: var(--al-hair) solid var(--al-border-strong); cursor: pointer; transition: padding .35s ${EASE}, background .35s; }
      .shop-ci__row input { position: absolute; opacity: 0; pointer-events: none; }
      .shop-ci__no { color: var(--al-muted); font: 600 .8125rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; }
      .shop-ci__name { font: 800 clamp(1.5rem, 1.1rem + 2vw, 2.6rem)/1 var(--al-font-display); letter-spacing: -.03em; transition: translate .35s ${EASE}, color .3s; }
      .shop-ci__n { display: none; color: var(--al-muted); font-size: .875rem; white-space: nowrap; }
      .shop-ci__go { display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); transition: rotate .4s ${EASE}, background .3s, color .3s, border-color .3s; }
      .shop-ci__row:has(input:checked) .shop-ci__name, .shop-ci__row:hover .shop-ci__name { translate: .5rem 0; color: var(--al-accent-ink); }
      .shop-ci__row:has(input:checked) .shop-ci__go, .shop-ci__row:hover .shop-ci__go { rotate: 45deg; background: var(--al-accent); color: var(--al-accent-fg); border-color: var(--al-accent); }
      .shop-ci__row:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: -.125rem; }
      @media (min-width: 30em) { .shop-ci__n { display: block; } .shop-ci__row { grid-template-columns: 2.25rem 1fr auto 2.75rem; } }
      @media (min-width: 62em) { .shop-ci { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); } .shop-ci__stage { position: sticky; inset-block-start: 6rem; aspect-ratio: 5 / 5.2; } }
    `,
    motion: `
      .shop-ci__row { animation: slide-in .7s ${EASE} both; animation-delay: calc(.1s + var(--i) * .09s); }
      .shop-ci__stage { animation: fade 1s ease both .2s; }`,
  },
];
