// Reviews: what other people say, shown the way shoppers actually read it: a score and a breakdown first, then the voices.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { EASE, prod, pic, stars, head, HEAD_CSS } from './_shop-kit.mjs';

const REVIEWS = [
  { i: 0, rate: 5, title: 'Soft from the first wear', text: 'The linen is soft straight out of the bag and the cut is generous without being baggy. Washed twice and it only got better.', when: '2 days ago', n: 24, photo: true },
  { i: 1, rate: 5, title: 'Heavy, even glaze, no chips', text: 'It arrived wrapped in paper, not plastic. Every mug is slightly different, which is the whole point. Fine in the dishwasher so far.', when: '1 week ago', n: 17 },
  { i: 2, rate: 4, title: 'Absorbs fast, no scent', text: 'It takes a minute to sink in and my skin feels calm by lunch. I would like a bigger bottle, but I will keep buying this one.', when: '2 weeks ago', n: 9 },
  { i: 4, rate: 5, title: 'Bright exactly where I need it', text: 'Solid and heavy, the dimmer is smooth and the brass already looks lovely. Setting it up took two minutes.', when: '3 weeks ago', n: 31, photo: true },
  { i: 8, rate: 5, title: 'Warm without the weight', text: 'It lives on the sofa and gets used every night. No pilling so far and it washes well on the wool cycle.', when: 'A month ago', n: 12 },
  { i: 3, rate: 4, title: 'Holds a laptop and lunch', text: 'Sturdy canvas and the zipped pocket is deep enough for keys. The strap could be a little longer, but I like it.', when: 'A month ago', n: 6 },
];
const SPLIT = [[5, 84], [4, 11], [3, 3], [2, 1], [1, 1]];

const WALL = [
  { i: 0, big: true, name: 'Linen overshirt', by: 'Wears it every week' },
  { i: 4, name: 'Brass desk lamp', by: 'On the desk since June' },
  { i: 1, name: 'Stoneware mug set', by: 'Morning coffee' },
  { quote: true },
  { i: 5, name: 'Canvas sneakers', by: 'Two summers in' },
  { stat: true },
  { i: 8, name: 'Wool throw', by: 'Sofa, every night' },
  { i: 2, name: 'Daily face oil', by: 'Bathroom shelf' },
];

export default [
  {
    id: 'shop-reviews-summary', name: 'Reviews with rating breakdown', anchor: 'reviews',
    blurb: 'A big average score with five bars for how many gave each rating, and six written reviews beside it. Chips filter them by five stars, four stars or with photos, each has a Helpful button that counts, and none of it needs a script.',
    tags: ['reviews', 'rating', 'breakdown', 'filter', 'helpful', 'verified', 'photos', 'interactive', 'motion'], h: 1500,
    build: (c) => {
      const group = c.id('rev');
      return h('section', {},
        h('div.al-container', {},
          head('Reviews', 'What people say after a few weeks', 'Only people who bought something can leave a review, and we publish all of them.'),
          h('div.shop-rs', {},
            h('aside.shop-rs__panel', { 'aria-label': 'Rating summary' },
              h('p.shop-rs__score', {}, h('b', {}, '4.8'), h('span', {}, 'out of 5')),
              stars(5),
              h('p.shop-rs__count', {}, 'Based on 1,284 reviews'),
              h('ul.shop-rs__bars', {}, SPLIT.map(([n, pct], k) => h('li.shop-rs__bar', { style: `--w: ${pct}; --k: ${k}` },
                h('span.shop-rs__n', {}, String(n), icon('star', { size: 14 })),
                h('span.shop-rs__track', { 'aria-hidden': 'true' }, h('i', {})),
                h('span.shop-rs__pct', {}, `${pct}%`)))),
              h('p.shop-rs__again', {}, icon('rotate-ccw', { size: 18 }), '96% would buy again'),
              h('a.al-btn.al-btn--secondary', { href: '#contact' }, 'Write a review')),
            h('div.shop-rs__main', {},
              h('fieldset.shop-rs__chips', {}, h('legend.al-sr', {}, 'Filter reviews'),
                [['all', 'All'], ['5', '5 stars'], ['4', '4 stars'], ['photo', 'With photos']].map(([v, t], k) => h('label.shop-rs__chip', {},
                  h('input', { type: 'radio', name: group, value: v, checked: k === 0 }), h('span', {}, t)))),
              h('ul.shop-rs__list', {}, REVIEWS.map((r, k) => { const p = prod(r.i); const who = T.person(k + 2); return h('li.shop-rs__item', { 'data-s': String(r.rate), 'data-p': r.photo ? '1' : null, style: `--k: ${k}` },
                h('article.shop-rs__card', {},
                  h('header.shop-rs__top', {}, avatar(k + 2),
                    h('div.shop-rs__who', {}, h('b', {}, who.name), h('span.shop-rs__ver', {}, icon('badge-check', { size: 16 }), 'Verified buyer')),
                    h('span.shop-rs__when', {}, r.when)),
                  h('div.shop-rs__stars', {}, stars(r.rate)),
                  h('h3.shop-rs__title', {}, r.title),
                  h('p.shop-rs__text', {}, r.text),
                  r.photo ? pic(r.i, { ratio: '4 / 3', cls: 'shop-rs__ph', sizes: '(min-width: 48em) 30vw, 92vw', w: 700 }) : null,
                  h('footer.shop-rs__foot', {},
                    h('span.shop-rs__prod', {}, p.name),
                    h('label.shop-rs__help', {}, h('input', { type: 'checkbox', 'aria-label': `Mark the review "${r.title}" as helpful` }),
                      icon('thumbs-up', { size: 16 }), h('span.shop-rs__h0', {}, `Helpful (${r.n})`), h('span.shop-rs__h1', {}, `Helpful (${r.n + 1})`))))); }))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      &:has(input[value="5"]:checked) .shop-rs__item:not([data-s="5"]),
      &:has(input[value="4"]:checked) .shop-rs__item:not([data-s="4"]),
      &:has(input[value="photo"]:checked) .shop-rs__item:not([data-p]) { display: none; }
      .shop-rs { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
      .shop-rs__panel { display: grid; gap: .7rem; justify-items: start; padding: clamp(1.25rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .shop-rs__panel > * { margin: 0; }
      .shop-rs__score { display: flex; align-items: baseline; gap: .6rem; }
      .shop-rs__score b { font: 800 clamp(3.5rem, 2.5rem + 5vw, 5.5rem)/.9 var(--al-font-display); letter-spacing: -.05em; }
      .shop-rs__score span, .shop-rs__count { color: var(--al-muted); }
      .shop-rs__panel .al-stars { color: var(--al-accent-ink); }
      .shop-rs__bars { display: grid; gap: .55rem; width: 100%; margin: .75rem 0 .5rem; padding: 0; list-style: none; }
      .shop-rs__bar { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr) 2.75rem; align-items: center; gap: .6rem; font-size: .875rem; font-variant-numeric: tabular-nums; }
      .shop-rs__n { display: inline-flex; align-items: center; gap: .2rem; font-weight: 700; }
      .shop-rs__track { display: block; height: .5rem; overflow: hidden; border-radius: var(--al-radius-chip); background: var(--al-surface-2); }
      .shop-rs__track i { display: block; width: calc(var(--w) * 1%); height: 100%; border-radius: inherit; background: var(--al-accent); transform-origin: left; }
      .shop-rs__pct { color: var(--al-muted); text-align: end; }
      .shop-rs__again { display: inline-flex; align-items: center; gap: .5rem; margin-bottom: .5rem; font-weight: 600; }
      .shop-rs__main { display: grid; gap: 1.25rem; min-width: 0; }
      .shop-rs__chips { display: flex; flex-wrap: wrap; gap: .5rem; min-width: 0; margin: 0; padding: 0; border: 0; }
      .shop-rs__chip { position: relative; }
      .shop-rs__chip input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-rs__chip span { display: inline-flex; align-items: center; min-height: 2.5rem; padding-inline: clamp(.8rem, 3vw, 1.1rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-size: .9375rem; font-weight: 600; transition: background .25s ease, color .25s ease; }
      .shop-rs__chip input:checked + span { background: var(--al-fg); border-color: var(--al-fg); color: var(--al-bg); }
      .shop-rs__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-rs__list { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
      .shop-rs__card { display: grid; gap: .65rem; padding: clamp(1.1rem, 3vw, 1.5rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-bg); transition: translate .35s ${EASE}, box-shadow .3s ease; }
      .shop-rs__card:hover { translate: 0 -.15rem; box-shadow: var(--al-shadow-sm); }
      .shop-rs__card > * { margin: 0; }
      .shop-rs__top { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .75rem; }
      .shop-rs__who { display: grid; min-width: 0; }
      .shop-rs__who b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .shop-rs__ver { display: inline-flex; align-items: center; gap: .3rem; color: var(--al-success); font-size: .8125rem; font-weight: 600; }
      .shop-rs__when { color: var(--al-muted); font-size: .8125rem; white-space: nowrap; }
      .shop-rs__stars .al-stars { color: var(--al-accent-ink); }
      .shop-rs__stars .al-icon { width: .95rem; height: .95rem; }
      .shop-rs__title { font: 700 1.0625rem/1.3 var(--al-font-display); }
      .shop-rs__text { color: var(--al-muted); }
      .shop-rs__ph { border-radius: var(--al-radius-sm); }
      .shop-rs__foot { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding-top: .35rem; border-top: var(--al-hair) solid var(--al-border); font-size: .8125rem; }
      .shop-rs__prod { min-width: 0; overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; }
      .shop-rs__help { position: relative; display: inline-flex; align-items: center; gap: .4rem; min-height: 2.5rem; padding-inline: .75rem; border-radius: var(--al-radius-chip); font-weight: 600; cursor: pointer; transition: background .25s ease, color .25s ease; }
      .shop-rs__help:hover { background: var(--al-surface-2); }
      .shop-rs__help input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-rs__help:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-rs__h1 { display: none; }
      .shop-rs__help:has(input:checked) { background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .shop-rs__help:has(input:checked) .al-icon { fill: currentColor; }
      .shop-rs__help:has(input:checked) .shop-rs__h0 { display: none; }
      .shop-rs__help:has(input:checked) .shop-rs__h1 { display: inline; }
      @media (min-width: 48em) { .shop-rs__list { display: block; columns: 2; column-gap: 1rem; } .shop-rs__item { margin-bottom: 1rem; break-inside: avoid; } }
      @media (min-width: 62em) { .shop-rs { grid-template-columns: minmax(0, 20rem) minmax(0, 1fr); } .shop-rs__panel { position: sticky; inset-block-start: 6rem; } }
    `,
    motion: `
      .shop-rs__track i { animation: grow-x 1.2s ${EASE} both; animation-delay: calc(.2s + var(--k) * .12s); }
      .shop-rs__item { animation: rise .7s ${EASE} both; animation-delay: calc(.15s + var(--k) * .08s); }
      .shop-rs__help:has(input:checked) .al-icon { animation: pop .45s cubic-bezier(.3, 1.8, .5, 1); }`,
  },

  {
    id: 'shop-reviews-wall', name: 'Customer photo wall', anchor: 'reviews',
    blurb: 'A mosaic of customer photographs: one large, several small, one accent coloured quote tile and one tile with the average score. On hover each photo slides up the product, the word from the customer and a shop link.',
    tags: ['reviews', 'photos', 'ugc', 'mosaic', 'quote', 'social-proof', 'hover', 'motion'], h: 1500,
    build: () => h('section', {},
      h('div.al-container', {},
        head('Seen on you', 'Photographed by the people who bought it', 'Tag us in your photographs and we will add them to the wall.'),
        h('ul.shop-rw', {}, WALL.map((t, k) => {
          if (t.quote) return h('li.shop-rw__q', { style: `--k: ${k}` }, h('figure.shop-rw__quote', {}, icon('quote', { size: 36 }),
            h('blockquote', {}, h('p', {}, 'I have worn it every week since March. It has gone soft in the right places and it still looks like new.')),
            h('figcaption', {}, h('span.shop-rw__by', {}, avatar(1), h('b', {}, T.person(1).name)), stars(5))));
          if (t.stat) return h('li', { style: `--k: ${k}` }, h('div.shop-rw__stat', {},
            h('p.shop-rw__num', {}, '4.8'), stars(5), h('p.shop-rw__of', {}, 'from 1,284 reviews'),
            h('a.shop-rw__go', { href: '#reviews' }, 'Read them all', icon('arrow-right', { size: 18 }))));
          return h('li', { class: t.big ? 'shop-rw__p--big' : null, style: `--k: ${k}` },
            h('div.al-onphoto.shop-rw__tile', {},
              pic(t.i, { cls: 'al-photo--bg', sizes: t.big ? '(min-width: 48em) 50vw, 100vw' : '(min-width: 48em) 25vw, 50vw', w: t.big ? 1200 : 800, n: t.i + 3 }), h('div.al-scrim'),
              h('div.shop-rw__cap.al-onphoto__body', {},
                h('p.shop-rw__by2', {}, t.by),
                h('h3.shop-rw__name', {}, h('a.shop-rw__link', { href: '#shop' }, t.name)))));
        })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .shop-rw { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(clamp(11rem, 46vw, 15rem), auto); gap: clamp(.6rem, 1.6vw, 1rem); margin: 0; padding: 0; list-style: none; }
      .shop-rw__p--big { grid-column: span 2; grid-row: span 2; }
      .shop-rw__q { grid-column: span 2; }
      .shop-rw__tile { position: relative; isolation: isolate; display: grid; align-items: end; height: 100%; overflow: hidden; border-radius: var(--al-radius); background: var(--al-bg); }
      .shop-rw__tile > .al-photo img { transition: scale 1s ${EASE}; }
      .shop-rw__tile:is(:hover, :focus-within) > .al-photo img { scale: 1.07; }
      .shop-rw__cap { display: grid; gap: .1rem; padding: clamp(.8rem, 2.2vw, 1.25rem); padding-block-end: clamp(2.3rem, 4vw, 2.8rem); transition: translate .5s ${EASE}; }
      .shop-rw__cap > * { margin: 0; }
      .shop-rw__by2 { font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; opacity: .85; }
      .shop-rw__name { font: 800 clamp(1.05rem, .9rem + .8vw, 1.5rem)/1.1 var(--al-font-display); letter-spacing: -.02em; }
      .shop-rw__p--big .shop-rw__name { font-size: clamp(1.6rem, 1.1rem + 2vw, 2.6rem); }
      .shop-rw__link::after { content: ''; position: absolute; inset: 0 0 2.2rem 0; z-index: 2; }
      .shop-rw__quote { display: grid; align-content: space-between; gap: 1rem; height: 100%; margin: 0; padding: clamp(1.1rem, 3vw, 1.75rem); overflow: hidden; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); }
      .shop-rw__quote blockquote { margin: 0; }
      .shop-rw__quote p { margin: 0; font: 700 clamp(1.05rem, .9rem + .9vw, 1.5rem)/1.25 var(--al-font-display); letter-spacing: -.015em; text-wrap: balance; }
      .shop-rw__quote figcaption { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem 1rem; }
      .shop-rw__by { display: inline-flex; align-items: center; gap: .6rem; font-size: .9375rem; }
      .shop-rw__quote .al-stars { color: var(--al-accent-fg); }
      .shop-rw__stat { display: grid; align-content: center; justify-items: start; gap: .4rem; height: 100%; padding: clamp(1rem, 2.6vw, 1.5rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .shop-rw__stat > * { margin: 0; }
      .shop-rw__num { font: 800 clamp(3rem, 2rem + 4vw, 4.75rem)/.9 var(--al-font-display); letter-spacing: -.05em; }
      .shop-rw__stat .al-stars { color: var(--al-accent-ink); }
      .shop-rw__of { color: var(--al-muted); font-size: .875rem; }
      .shop-rw__go { display: inline-flex; align-items: center; gap: .4rem; margin-top: .35rem; font-weight: 700; text-decoration: underline; text-underline-offset: .3em; }
      @media (min-width: 48em) {
        .shop-rw { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: minmax(clamp(12rem, 19vw, 17rem), auto); }
        .shop-rw__q { grid-column: span 2; }
      }
      @media (hover: hover) {
        .shop-rw__cap { translate: 0 .35rem; }
        .shop-rw__tile:is(:hover, :focus-within) .shop-rw__cap { translate: 0 0; }
      }
    `,
    motion: `
      .shop-rw > li { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .08s); }
      .shop-rw__p--big .al-photo img { animation: shop-rw-drift 20s ease-in-out infinite alternate; }
      .shop-rw__quote .al-icon { animation: float 5s ease-in-out infinite; }
      @keyframes shop-rw-drift { from { scale: 1; } to { scale: 1.08; } }`,
  },
];
