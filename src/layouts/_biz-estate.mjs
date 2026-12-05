// Designs only an estate agent gets: a hero with a search panel (buy, rent or sell) and a list of homes you can filter. Both work with no script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { head, HEAD_CSS, money, words, wordMotion, ratingLine, RATING_CSS } from './_biz-kit.mjs';
import { FIT } from './_biz-hero.mjs';

const mail = (subject) => `mailto:${T.email}?subject=${encodeURIComponent(subject)}`;
const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const BUY = [['Any price', ''], [`Up to ${money(200000)}`, 200000], [`Up to ${money(350000)}`, 350000], [`Up to ${money(500000)}`, 500000], [`Up to ${money(750000)}`, 750000], [`${money(750000)} and over`, 750001]];
const RENT = [['Any rent', ''], [`Up to ${money(700)} a month`, 700], [`Up to ${money(1000)} a month`, 1000], [`Up to ${money(1500)} a month`, 1500], [`Up to ${money(2200)} a month`, 2200], [`${money(2200)} a month and over`, 2201]];
const TYPES = ['Any type', 'House', 'Flat or apartment', 'Bungalow', 'Land', 'Commercial'];

export default {
  'hero-search': (F) => ({
    name: 'Hero with a buy, rent or sell search',
    blurb: 'A headline beside a search card with a sliding Buy, Rent and Sell switch. The fields and the button change with the choice. A tall photograph on the other side carries a new listing card and a sold stamp.',
    tags: ['hero', 'search', 'real-estate', 'form', 'segmented', 'photo', 'interactive', 'motion'], h: 900, pageLevel: true,
    build: (c) => {
      const mode = c.id('mode');
      const field = (id, label, node) => h('div.al-field', {}, h('label.al-label', { for: c.id(id) }, label), node);
      return h('section', {},
        h('div.al-container.bz-hs', {},
          h('div.bz-hs__text', {},
            h('p.al-kicker', {}, D.kicker),
            h('h1.al-h1.bz-hs__title', {}, words(D.h1(0))),
            h('p.al-lead', {}, D.lead(0)),
            h('form.al-card.bz-hs__panel', { action: 'mailto:' + T.email, method: 'post', enctype: 'text/plain', 'data-subject': 'Property search', 'data-thanks': 'Your email app should now be open with your search ready to send. Press send there and an agent will come back to you the same day.' },
              h('div.bz-hs__modes', { role: 'radiogroup', 'aria-label': 'I want to' },
                [['buy', 'Buy'], ['rent', 'Rent'], ['sell', 'Sell']].map(([v, l], i) => h('label.bz-hs__mode', {}, h('input', { type: 'radio', name: mode, value: v, checked: i === 0 }), h('span', {}, l))),
                h('span.bz-hs__thumb', { 'aria-hidden': 'true' })),
              h('div.bz-hs__fields', {},
                h('div.al-field.bz-hs__where', {}, h('label.al-label', { for: c.id('where') }, h('span.bz-hs__find', {}, 'Where'), h('span.bz-hs__sellonly', {}, 'Your address')), h('input.al-input', { id: c.id('where'), name: 'where', type: 'text', autocomplete: 'off', placeholder: 'Town, area or postcode', required: true })),
                h('div.al-field', {}, h('label.al-label', { for: c.id('type') }, 'Type'), h('select.al-select', { id: c.id('type'), name: 'type' }, TYPES.map((t) => h('option', { value: t }, t)))),
                h('div.al-field.bz-hs__price.bz-hs__price--buy', {}, h('label.al-label', { for: c.id('buy') }, 'Price'), h('select.al-select', { id: c.id('buy'), name: 'price' }, BUY.map(([t, v]) => h('option', { value: String(v) }, t)))),
                h('div.al-field.bz-hs__price.bz-hs__price--rent', {}, h('label.al-label', { for: c.id('rent') }, 'Rent'), h('select.al-select', { id: c.id('rent'), name: 'rent' }, RENT.map(([t, v]) => h('option', { value: String(v) }, t)))),
                h('fieldset.bz-hs__beds', {}, h('legend.al-label', {}, 'Bedrooms'),
                  h('div.bz-hs__row', {}, ['Any', '1+', '2+', '3+', '4+'].map((t, i) => h('label.bz-hs__chip', {}, h('input', { type: 'radio', name: c.id('beds'), value: t, checked: i === 0 }), h('span', {}, t)))))),
              h('button.al-btn.al-btn--primary.al-btn--lg.al-btn--block.bz-hs__go', { type: 'submit' }, icon('search', { size: 18 }),
                h('span.bz-hs__lbl.bz-hs__lbl--buy', {}, 'Search homes for sale'), h('span.bz-hs__lbl.bz-hs__lbl--rent', {}, 'Search homes to rent'), h('span.bz-hs__lbl.bz-hs__lbl--sell', {}, 'Get my free valuation'))),
            ratingLine()),
          h('div.bz-hs__art', {},
            photo({ theme: 'house', n: 2, cls: 'bz-hs__main', sizes: '(min-width: 62rem) 40vw, 100vw', w: 1200, eager: true }),
            photo({ theme: 'interior', n: 1, cls: 'bz-hs__alt', sizes: '(min-width: 62rem) 16vw, 30vw', w: 600, eager: true }),
            h('div.bz-hs__stamp', { 'aria-hidden': 'true' }, h('b', {}, 'Sold'), h('span', {}, 'in 9 days')),
            h('div.bz-hs__card', {},
              h('span.bz-hs__new', {}, h('i', { 'aria-hidden': 'true' }), 'New today'),
              h('b.bz-hs__price-tag', {}, money(425000)),
              h('span.bz-hs__addr', {}, `${D.proj(0).title}, ${D.proj(0).place}`),
              h('span.bz-hs__spec', {}, h('span', {}, icon('bed-double', { size: 16 }), '3'), h('span', {}, icon('bath', { size: 16 }), '2'), h('span', {}, icon('ruler', { size: 16 }), '1,280 sq ft'))))));
    },
    css: `
      overflow-x: clip;
      padding-block: clamp(1.5rem, 5vw, 4rem);
      ${RATING_CSS}
      .bz-hs { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .bz-hs__text { container-type: inline-size; display: grid; justify-items: start; gap: clamp(1rem, 2.2vw, 1.4rem); min-width: 0; }
      .bz-hs__title { max-width: 100%; font-size: ${FIT(F, '5.25rem')}; line-height: .96; letter-spacing: -.03em; }
      .bz-hs__text .al-lead { max-width: 34rem; }
      .bz-hs__panel { display: grid; gap: 1rem; width: 100%; padding: clamp(1rem, 2.5vw, 1.5rem); box-shadow: var(--al-shadow-lg); }
      .bz-hs__modes { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: .25rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface-2); }
      .bz-hs__mode { position: relative; z-index: 1; cursor: pointer; }
      .bz-hs__mode input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .bz-hs__mode span { display: grid; place-items: center; min-height: 2.6rem; border-radius: var(--al-radius-chip); font-weight: 700; transition: color .3s; }
      .bz-hs__mode input:checked + span { color: var(--al-accent-fg); }
      .bz-hs__mode input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .bz-hs__thumb { position: absolute; inset-block: .25rem; inset-inline-start: .25rem; width: calc((100% - .5rem) / 3); border-radius: var(--al-radius-chip); background: var(--al-accent); transition: translate .4s ${EASE}; }
      &:has(.bz-hs__mode:nth-child(2) input:checked) .bz-hs__thumb { translate: 100% 0; }
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__thumb { translate: 200% 0; }
      .bz-hs__fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .85rem; }
      .bz-hs__where, .bz-hs__beds { grid-column: 1 / -1; }
      .bz-hs__sellonly { display: none; }
      .bz-hs__price--rent { display: none; }
      .bz-hs__beds { display: grid; gap: .5rem; min-width: 0; margin: 0; padding: 0; border: 0; }
      .bz-hs__row { display: flex; flex-wrap: wrap; gap: .5rem; }
      .bz-hs__chip { position: relative; cursor: pointer; }
      .bz-hs__chip input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .bz-hs__chip span { display: grid; place-items: center; min-width: 3.25rem; min-height: 2.5rem; padding-inline: .8rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 600; transition: background-color .2s, color .2s, border-color .2s, translate .2s; }
      .bz-hs__chip:hover span { border-color: var(--al-accent); translate: 0 -.125rem; }
      .bz-hs__chip input:checked + span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .bz-hs__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .15rem; }
      .bz-hs__go { justify-content: center; gap: .6rem; }
      .bz-hs__lbl { text-align: center; }
      .bz-hs__lbl--rent, .bz-hs__lbl--sell { display: none; }
      &:has(.bz-hs__mode:nth-child(2) input:checked) .bz-hs__price--buy { display: none; }
      &:has(.bz-hs__mode:nth-child(2) input:checked) .bz-hs__price--rent { display: grid; }
      &:has(.bz-hs__mode:nth-child(2) input:checked) .bz-hs__lbl--buy { display: none; }
      &:has(.bz-hs__mode:nth-child(2) input:checked) .bz-hs__lbl--rent { display: inline; }
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__price,
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__beds,
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__find,
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__lbl--buy { display: none; }
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__sellonly,
      &:has(.bz-hs__mode:nth-child(3) input:checked) .bz-hs__lbl--sell { display: inline; }
      .bz-hs__art { position: relative; display: grid; min-width: 0; padding-bottom: 1rem; }
      .bz-hs__main { --al-ratio: 4 / 3; border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .bz-hs__alt { --al-ratio: 1 / 1; display: none; }
      .bz-hs__stamp { position: absolute; inset-block-start: 1rem; inset-inline-end: 1rem; display: grid; place-items: center; align-content: center; width: 5.5rem; aspect-ratio: 1; border: var(--al-border-w) solid var(--al-accent); border-radius: 50%; background: var(--al-bg); color: var(--al-accent-ink); text-align: center; rotate: -10deg; box-shadow: var(--al-shadow-sm); }
      .bz-hs__stamp b { font: 800 1.3rem/1 var(--al-font-display); text-transform: uppercase; letter-spacing: .04em; }
      .bz-hs__stamp span { font-size: .75rem; font-weight: 600; }
      .bz-hs__card { position: relative; display: grid; gap: .3rem; width: min(17.5rem, calc(100% - 2rem)); margin: -2.5rem 0 0 1rem; padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-bg); box-shadow: var(--al-shadow-lg); }
      .bz-hs__new { display: inline-flex; align-items: center; gap: .45rem; justify-self: start; color: var(--al-accent-ink); font-size: .75rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
      .bz-hs__new i { position: relative; display: block; width: .5rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-success); }
      .bz-hs__price-tag { font: 800 1.6rem/1.1 var(--al-font-display); font-variant-numeric: tabular-nums; }
      .bz-hs__addr { color: var(--al-muted); font-size: .9375rem; line-height: 1.35; }
      .bz-hs__spec { display: flex; flex-wrap: wrap; gap: .25rem 1rem; padding-top: .55rem; border-top: var(--al-hair) solid var(--al-border); font-size: .875rem; font-weight: 600; }
      .bz-hs__spec span { display: inline-flex; align-items: center; gap: .35rem; }
      @media (min-width: 36em) {
        .bz-hs__fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .bz-hs__main { --al-ratio: 5 / 4; }
        .bz-hs__card { position: absolute; inset-block-end: 0; inset-inline-end: -.5rem; width: 17.5rem; margin: 0; }
        .bz-hs__art { padding-bottom: 3rem; }
      }
      @media (min-width: 62em) {
        .bz-hs { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); }
        .bz-hs__art { padding-bottom: 4rem; }
        .bz-hs__main { --al-ratio: 4 / 5; }
        .bz-hs__alt { position: absolute; inset-block-end: 0; inset-inline-start: -2.5rem; display: block; width: 36%; border: .35rem solid var(--al-bg); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
        .bz-hs__card { inset-block-end: 2rem; inset-inline-end: -1rem; }
      }
    `,
    motion: `
      ${wordMotion('.bz-hs__title')}
      .bz-hs__text > :not(.bz-hs__title) { animation: rise .8s .35s ${EASE} both; }
      .bz-hs__main img { animation: bz-hs-zoom 26s ease-in-out infinite alternate; }
      .bz-hs__alt { animation: pop .9s .7s ${EASE} both; }
      .bz-hs__card { animation: float 6s ease-in-out infinite; }
      .bz-hs__stamp { animation: pop .8s 1s cubic-bezier(.3, 1.4, .5, 1) both; }
      .bz-hs__new i::after { content: ''; position: absolute; inset: 0; border-radius: 50%; border: .125rem solid var(--al-success); animation: ping 2.2s ease-out infinite; }
      @keyframes bz-hs-zoom { from { scale: 1.02; } to { scale: 1.12; translate: -2% -1.5%; } }`,
  }),

  'search-listings': (F) => {
    const PRICE = [425000, 1450, 615000, 780000, 349000, 950];
    const SPEC = [['3', '2', '1,280'], ['2', '1', '690'], ['4', '3', '2,260'], ['2', '2', '990'], ['2', '1', '840'], ['1', '1', '440']];
    const STATUS = ['sale', 'let', 'sale', 'sale', 'sold', 'let'];
    const FILTERS = [['all', 'All homes'], ['sale', 'For sale'], ['let', 'To let'], ['sold', 'Recently sold']];
    return {
      name: 'Homes you can filter, with save hearts',
      blurb: 'Six property cards with a price, a status tag, bedrooms, bathrooms and size. Chips narrow the list to homes for sale, to let or sold, a heart saves a home, and each card opens a viewing request.',
      tags: ['listings', 'real-estate', 'filters', 'cards', 'save', 'grid', 'interactive', 'motion'], h: 1100,
      build: (c) => {
        const group = c.id('show');
        return h('section', {},
          h('div.al-container', {},
            h('div.bz-ls__top', {},
              head('On the market', 'Homes you can see this week', 'Choose a filter to narrow the list. Every home can be viewed within a day.'),
              h('div.bz-ls__filters', { role: 'radiogroup', 'aria-label': 'Show' }, FILTERS.map(([v, l], i) => h('label.bz-ls__chip', {}, h('input', { type: 'radio', name: group, value: v, checked: i === 0 }), h('span', {}, l))))),
            h('ul.bz-ls__grid', {}, [0, 1, 2, 3, 4, 5].map((i) => {
              const p = D.proj(i), s = STATUS[i], [beds, baths, area] = SPEC[i];
              const price = s === 'let' ? `${money(PRICE[i])} a month` : money(PRICE[i]);
              return h('li', { class: ['bz-ls__card'], 'data-s': s, style: `--i: ${i}` },
                h('div.bz-ls__media', {},
                  photo({ theme: i % 3 === 1 ? 'interior' : 'house', n: i, cls: 'bz-ls__img', ratio: '4 / 3', sizes: '(min-width: 62rem) 30vw, (min-width: 36rem) 45vw, 100vw', w: 800 }),
                  h('span', { class: ['bz-ls__tag', `bz-ls__tag--${s}`] }, s === 'let' ? 'To let' : s === 'sold' ? 'Sold' : i === 0 ? 'New' : 'For sale'),
                  h('label.bz-ls__save', {}, h('input', { type: 'checkbox', 'aria-label': `Save ${p.title}` }), icon('heart', { size: 18 }))),
                h('div.bz-ls__body', {},
                  h('p.bz-ls__price', {}, s === 'sold' ? `Sold ${price}` : price),
                  h('h3.bz-ls__title', {}, p.title),
                  h('p.bz-ls__place', {}, icon('map-pin', { size: 15 }), p.place),
                  h('ul.bz-ls__spec', {}, [['bed-double', beds, 'bed'], ['bath', baths, 'bath'], ['ruler', area, 'sq ft']].map(([ic, n, u]) => h('li', {}, icon(ic, { size: 16 }), h('b', {}, n), h('span', {}, u)))),
                  h('a.bz-ls__go', { href: mail((s === 'sold' ? 'Similar homes: ' : 'Viewing: ') + p.title) }, s === 'sold' ? 'Ask about similar homes' : 'Book a viewing', icon('arrow-right', { size: 16 }))));
            }))));
      },
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-ls__top { display: grid; gap: 1rem; align-items: end; margin-bottom: clamp(1.25rem, 3vw, 2rem); }
        .bz-ls__top .bz-head { margin-bottom: 0; }
        .bz-ls__filters { display: flex; flex-wrap: wrap; gap: .5rem; }
        .bz-ls__chip { position: relative; cursor: pointer; }
        .bz-ls__chip input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
        .bz-ls__chip span { display: grid; place-items: center; min-height: 2.75rem; padding-inline: 1.1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 600; transition: background-color .2s, color .2s, border-color .2s, translate .2s; }
        .bz-ls__chip:hover span { border-color: var(--al-accent); translate: 0 -.125rem; }
        .bz-ls__chip input:checked + span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
        .bz-ls__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .15rem; }
        ${['sale', 'let', 'sold'].map((k) => `&:has(.bz-ls__chip input[value="${k}"]:checked) .bz-ls__card:not([data-s="${k}"]) { display: none; }`).join('\n        ')}
        .bz-ls__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; margin: 0; padding: 0; list-style: none; }
        .bz-ls__card { display: grid; grid-template-rows: auto 1fr; overflow: clip; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .3s ${EASE}, box-shadow .3s ease; }
        .bz-ls__card:hover { translate: 0 -.3rem; box-shadow: var(--al-shadow-lg); }
        .bz-ls__media { position: relative; overflow: clip; }
        .bz-ls__img { border-radius: 0; }
        .bz-ls__img img { transition: scale .7s ${EASE}, filter .3s ease; }
        .bz-ls__card:hover .bz-ls__img img { scale: 1.06; }
        .bz-ls__card[data-s="sold"] .bz-ls__img img { filter: grayscale(.7); }
        .bz-ls__tag { position: absolute; inset-block-start: .75rem; inset-inline-start: .75rem; padding: .3rem .75rem; border-radius: var(--al-radius-chip); background: var(--al-bg); color: var(--al-fg); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; box-shadow: var(--al-shadow-sm); }
        .bz-ls__tag--sale { background: var(--al-accent); color: var(--al-accent-fg); }
        .bz-ls__tag--let { background: var(--al-fg); color: var(--al-bg); }
        .bz-ls__tag--sold { background: var(--al-surface-2); color: var(--al-muted); }
        .bz-ls__save { position: absolute; inset-block-start: .6rem; inset-inline-end: .6rem; display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-bg); color: var(--al-fg); box-shadow: var(--al-shadow-sm); cursor: pointer; transition: scale .2s, color .2s; }
        .bz-ls__save:hover { scale: 1.1; }
        .bz-ls__save input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
        .bz-ls__save:has(input:checked) { color: var(--al-danger); }
        .bz-ls__save:has(input:checked) .al-icon { fill: currentColor; }
        .bz-ls__save:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
        .bz-ls__body { display: grid; align-content: start; gap: .4rem; padding: 1.1rem 1.25rem 1.25rem; }
        .bz-ls__body > * { margin: 0; }
        .bz-ls__price { font: 800 1.5rem/1.1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-ls__title { font: 700 1.0625rem/1.3 var(--al-font-display); }
        .bz-ls__place { display: flex; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .9375rem; }
        .bz-ls__spec { display: flex; flex-wrap: wrap; gap: .3rem 1.1rem; margin: .45rem 0 .25rem; padding: .7rem 0 0; border-top: var(--al-hair) solid var(--al-border); list-style: none; font-size: .9375rem; }
        .bz-ls__spec li { display: inline-flex; align-items: center; gap: .35rem; }
        .bz-ls__spec span { color: var(--al-muted); }
        .bz-ls__go { display: inline-flex; align-items: center; gap: .4rem; justify-self: start; min-height: 2.75rem; color: var(--al-accent-ink); font-weight: 700; transition: gap .25s ease; }
        .bz-ls__go:hover { gap: .7rem; }
        @media (min-width: 36em) { .bz-ls__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (min-width: 48em) { .bz-ls__top { grid-template-columns: minmax(0, 1fr) auto; } }
        @media (min-width: 62em) { .bz-ls__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; } }
      `,
      motion: `
        .bz-ls__card { animation: rise .7s ${EASE} both; animation-delay: calc(var(--i) * .08s); }
        .bz-ls__tag--sale { animation: pop .6s ${EASE} both .5s; }`,
    };
  },
};
