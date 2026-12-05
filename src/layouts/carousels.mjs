// Carousels with no JavaScript: scroll-snap tracks you swipe or scroll, and radio-driven slides with dots, arrows and cross-fades.
// Radios hold the state (so arrow keys work), :has() shows the active slide, labels are the buttons.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar, stars } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const radios = (c, n) => Array.from({ length: n }, (_, i) => h(`input.al-sr.car-r${i + 1}`, { type: 'radio', name: c.id('slide'), id: c.id(`s${i + 1}`), 'aria-label': `Show slide ${i + 1} of ${n}`, checked: i === 0 }));
const dots = (c, n) => h('div.car-dots', { 'aria-hidden': 'true' }, Array.from({ length: n }, (_, i) => h('label', { for: c.id(`s${i + 1}`) })));
const prev = (c, k, n, cls = 'al-btn--secondary') => h(`label.al-btn.${cls}.al-btn--icon`, { for: c.id(`s${((k + n - 1) % n) + 1}`) }, icon('chevron-left', { size: 20 }), h('span.al-sr', {}, 'Previous slide'));
const next = (c, k, n, cls = 'al-btn--secondary') => h(`label.al-btn.${cls}.al-btn--icon`, { for: c.id(`s${((k + 1) % n) + 1}`) }, icon('chevron-right', { size: 20 }), h('span.al-sr', {}, 'Next slide'));
// A slide stack: every slide sits in the same grid cell and cross-fades. Shows slide n when radio n is checked, and lights up dot n.
const FADE = (n) => `.car-stage { display: grid; } .car-slide { grid-area: 1 / 1; min-width: 0; opacity: 0; visibility: hidden; transition: opacity .45s ease, visibility .45s; }
  ${Array.from({ length: n }, (_, i) => `&:has(.car-r${i + 1}:checked) .car-s${i + 1} { opacity: 1; visibility: visible; } &:has(.car-r${i + 1}:checked) .car-dots label:nth-child(${i + 1}) { width: 1.6rem; background: var(--al-accent); } &:has(.car-r${i + 1}:focus-visible) .car-dots label:nth-child(${i + 1}) { ${FOCUS} }`).join(' ')}`;
const DOTS = '.car-dots { display: flex; gap: .4rem; } .car-dots label { width: .5rem; height: .5rem; border-radius: 999px; background: var(--al-border-strong); cursor: pointer; transition: width .2s ease, background-color .2s ease; }';
const TRACK = '.car-track { display: grid; grid-auto-flow: column; margin: 0; padding: .25rem .25rem 1rem; list-style: none; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: thin; }';
const STRETCH = 'a::after { content: \'\'; position: absolute; inset: 0; z-index: 1; } a:focus-visible { outline: none; }';

const TRIPS = [['Lisbon', 'Portugal', 480, 0], ['Kyoto', 'Japan', 920, 1], ['Cape Town', 'South Africa', 740, 2], ['Oaxaca', 'Mexico', 560, 3], ['Reykjavik', 'Iceland', 810, 4], ['Marrakesh', 'Morocco', 430, 5]];
const SLIDES = [['travel', 0, 'Slow mornings in Lamu', 'Seven nights on the Swahili coast, with a private dhow and no schedule.'], ['nature', 1, 'Lakes of the north', 'Cold water, long light and cabins you can book for the weekend.'], ['architecture', 2, 'Cities worth a long weekend', 'Three days, one carry-on and the best rooftops in town.']];
const QUOTES = [[1, 'Amina Yusuf', 'Head of Design', 'We replaced three tools with one library and shipped the new checkout in a week. Nobody had to ask what a button should look like.'], [2, 'Daniel Kimani', 'Engineering lead', 'The code is clean enough that we kept it as is. Responsive from the first commit, and accessible without a special pass.'], [3, 'Sofia Rossi', 'Founder', 'I am not a designer, and the site still looks like I hired one. That alone paid for the afternoon I spent on it.']];
const VIEWS = [['Living room', 0], ['Kitchen', 1], ['Bedroom', 2], ['Terrace', 3]];
const ITEMS = [['Linen overshirt', 89, 0], ['Canvas weekender', 124, 2], ['Wool beanie', 32, 4], ['Leather sandals', 96, 6], ['Cotton tee', 28, 8]];
const STORIES = [['food', 0, 'Food', 'The 20-minute dinner'], ['cafe', 1, 'People', 'Inside a Nairobi roastery'], ['travel', 3, 'Travel', 'A night train to Mombasa'], ['nature', 2, 'Outdoors', 'Dawn at the crater'], ['portrait', 1, 'Craft', 'The potter of Lamu'], ['architecture', 4, 'Design', 'Concrete and light']];
const STACK = [['travel', 0, 'Lamu', 'Seven slow nights on the coast'], ['nature', 1, 'Naivasha', 'Boats, birds and quiet water'], ['architecture', 2, 'Stone Town', 'Doors, spice and rooftops'], ['food', 3, 'Mombasa', 'Coffee on the water at sunrise']];
const PAGES = [[['calendar', 'Calendar'], ['mail', 'Mail'], ['file-text', 'Docs'], ['image', 'Photos'], ['music', 'Music'], ['map', 'Maps']], [['camera', 'Camera'], ['cloud', 'Cloud'], ['wallet', 'Wallet'], ['heart-pulse', 'Health'], ['shopping-bag', 'Shop'], ['newspaper', 'News']], [['gamepad-2', 'Games'], ['book-open', 'Books'], ['podcast', 'Podcasts'], ['video', 'Video'], ['calculator', 'Calculator'], ['settings', 'Settings']]];
const stackRules = (n) => {
  const o = ['z-index: 4; opacity: 1; pointer-events: auto;', 'z-index: 3; opacity: .85; transform: translateX(1.1rem) scale(.95);', 'z-index: 2; opacity: .6; transform: translateX(2.2rem) scale(.9);', 'z-index: 1; opacity: 0; transform: translateX(3.3rem) scale(.85);'];
  let css = ''; for (let a = 1; a <= n; a++) for (let k = 1; k <= n; k++) css += `&:has(.car-r${a}:checked) .car-c${k} { ${o[(k - a + n) % n]} } `;
  return css;
};

export default [
  {
    id: 'carousels-snap-cards', name: 'Scroll-snap card row',
    blurb: 'A row of destination cards with photos that you swipe or scroll sideways. Each card snaps to the start edge, the next card peeks in so people know there is more, and the whole card is one link.',
    tags: ['carousel', 'scroll-snap', 'cards', 'swipe'],
    build: () => h('div', {},
      h('header.car-head', {}, h('h3.al-h3', {}, 'Trips to take this year'), h('p.al-muted.al-small', {}, 'Swipe or scroll sideways')),
      h('ul.car-track', { 'aria-label': 'Trips' }, TRIPS.map(([place, country, price, i]) => h('li.car-item', {}, h('article.al-card.al-card--interactive.car-card', {},
        photo({ theme: 'travel', n: i, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 40em) 16rem, 78vw' }),
        h('div.car-body', {}, h('h4.al-h4', {}, h('a', { href: `/trips/${slug(place)}` }, place)), h('p.al-muted.al-small', {}, country), h('p.car-price', {}, 'from ', h('b', {}, `$${price}`)))))))),
    css: `
      width: min(100%, 44rem);
      .car-head { display: grid; gap: .15rem; padding-inline: .25rem; margin-bottom: .75rem; } .car-head > * { margin: 0; }
      ${TRACK} .car-track { grid-auto-columns: min(78%, 16rem); gap: 1rem; scroll-padding-inline: .25rem; }
      .car-item { min-width: 0; scroll-snap-align: start; }
      .car-card { position: relative; height: 100%; padding: 0; overflow: hidden; }
      .car-body { display: grid; gap: .2rem; padding: 1rem 1.1rem 1.15rem; } .car-body > * { margin: 0; } .car-price { margin-top: .4rem; color: var(--al-muted); font-size: .9375rem; } .car-price b { color: var(--al-fg); font-size: 1.0625rem; }
      .car-body ${STRETCH.replace('a:focus-visible { outline: none; }', '')} .car-card:has(a:focus-visible) { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'carousels-hero-slides', name: 'Hero slides with dots',
    blurb: 'A three-slide photo banner: each slide has a kicker, headline, line of copy and button over a scrim, with previous and next buttons, progress dots and a cross-fade. Radios switch slides, so arrow keys work.',
    tags: ['carousel', 'hero', 'fade', 'photo'],
    build: (c) => h('div.al-onphoto', {}, radios(c, 3),
      h('div.car-stage', {}, SLIDES.map(([theme, n, t, d], k) => h(`article.al-onphoto.car-slide.car-s${k + 1}`, {},
        photo({ theme, n, cls: 'al-photo--bg', sizes: '(min-width: 48em) 46rem, 100vw', w: 1400 }), h('div.al-scrim', { 'aria-hidden': 'true' }),
        h('div.al-onphoto__body.car-copy', {}, h('p.al-kicker', {}, `Featured ${k + 1} of 3`), h('h3.al-h2', {}, t), h('p.al-lead', {}, d), h('a.al-btn.al-btn--inverse', { href: `/stories/${slug(t)}` }, 'Read the story', icon('arrow-right', { size: 18 }))),
        h('div.car-nav', {}, prev(c, k, 3, 'al-btn--inverse'), next(c, k, 3, 'al-btn--inverse'))))),
      dots(c, 3)),
    css: `
      position: relative; width: min(100%, 48rem); overflow: hidden; border-radius: var(--al-radius);
      ${FADE(3)} ${DOTS}
      .car-slide { position: relative; }
      .car-copy { display: grid; align-content: end; justify-items: start; gap: .7rem; min-height: 24rem; padding: clamp(1.25rem, 4vw, 2.5rem) clamp(1.25rem, 4vw, 2.5rem) 4.5rem; } .car-copy > * { margin: 0; } .car-copy .al-h2 { max-width: 18ch; } .car-copy .al-lead { max-width: 36ch; }
      .car-nav { position: absolute; z-index: 3; inset-block-end: 1rem; inset-inline-end: 1rem; display: flex; gap: .5rem; } .car-nav .al-btn { cursor: pointer; }
      .car-dots { position: absolute; z-index: 4; inset-block-end: 1.6rem; inset-inline-start: clamp(1.25rem, 4vw, 2.5rem); }
    `,
    motion: '.car-copy > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'carousels-testimonial-fade', name: 'Testimonial fade',
    blurb: 'A quote carousel: five stars, a large quote, the person with avatar and role, and three avatar buttons underneath that switch between voices with a soft cross-fade.',
    tags: ['carousel', 'testimonial', 'avatars', 'fade'],
    build: (c) => h('div', {}, radios(c, 3),
      h('div.car-stage', {}, QUOTES.map(([i, name, role, quote], k) => h(`figure.car-slide.car-s${k + 1}`, {}, stars(5), h('blockquote.car-quote', {}, h('p', {}, quote)),
        h('figcaption.car-by', {}, avatar(i), h('span', {}, h('b', {}, name), h('small', {}, role)))))),
      h('div.car-who', {}, QUOTES.map(([i, name], k) => h('label', { for: c.id(`s${k + 1}`) }, avatar(i), h('span.al-sr', {}, `Show ${name}`))))),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 38rem); text-align: center;
      ${FADE(3).replace(/ &:has\(\.car-r\d:checked\) \.car-dots label:nth-child\(\d\) \{[^}]*\}/g, '').replace(/ &:has\(\.car-r\d:focus-visible\) \.car-dots label:nth-child\(\d\) \{[^}]*\}/g, '')}
      .car-slide { display: grid; justify-items: center; gap: 1.1rem; margin: 0; } .car-quote { margin: 0; font: var(--al-h-weight) clamp(1.2rem, 1rem + 1.2vw, 1.6rem) / 1.4 var(--al-font-display); letter-spacing: var(--al-h-track); } .car-quote p { margin: 0; }
      .car-by { display: flex; align-items: center; gap: .75rem; text-align: start; } .car-by > span { display: grid; } .car-by small { color: var(--al-muted); }
      .car-who { display: flex; justify-content: center; gap: .6rem; } .car-who label { border-radius: 50%; opacity: .5; cursor: pointer; transition: opacity .2s ease, outline-color .2s ease; outline: 2px solid transparent; outline-offset: 3px; } .car-who label:hover { opacity: .85; }
      ${[1, 2, 3].map((n) => `&:has(.car-r${n}:checked) .car-who label:nth-child(${n}) { opacity: 1; outline-color: var(--al-accent); } &:has(.car-r${n}:focus-visible) .car-who label:nth-child(${n}) { ${FOCUS} }`).join(' ')}
    `,
    motion: RISE,
  },
  {
    id: 'carousels-gallery-thumbs', name: 'Gallery with thumbnails',
    blurb: 'A property gallery: one large photo that cross-fades, a caption with arrows, and a row of four thumbnails underneath, the current one outlined. Switching is done by radios, so the keyboard works.',
    tags: ['carousel', 'gallery', 'thumbnails', 'photo'],
    build: (c) => h('div', {}, radios(c, 4),
      h('div.car-stage', {}, VIEWS.map(([name, i], k) => h(`div.car-slide.car-s${k + 1}`, {}, photo({ theme: 'interior', n: i, ratio: '3 / 2', sizes: '(min-width: 48em) 44rem, 100vw', w: 1400 }),
        h('div.car-cap', {}, h('p', {}, h('b', {}, name), h('span', {}, ` · ${k + 1} of 4`)), h('div.car-nav', {}, prev(c, k, 4), next(c, k, 4)))))),
      h('div.car-thumbs', {}, VIEWS.map(([name, i], k) => h('label.car-thumb', { for: c.id(`s${k + 1}`) }, photo({ theme: 'interior', n: i, ratio: '1 / 1', cls: 'al-photo--flat', sizes: '8rem' }), h('span.al-sr', {}, name))))),
    css: `
      display: grid; gap: .9rem; width: min(100%, 44rem);
      ${FADE(4).replace(/ &:has\(\.car-r\d:checked\) \.car-dots label:nth-child\(\d\) \{[^}]*\}/g, '').replace(/ &:has\(\.car-r\d:focus-visible\) \.car-dots label:nth-child\(\d\) \{[^}]*\}/g, '')}
      .car-cap { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: .75rem; } .car-cap p { margin: 0; } .car-cap span { color: var(--al-muted); } .car-nav { display: flex; gap: .5rem; } .car-nav .al-btn { cursor: pointer; }
      .car-thumbs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .5rem; }
      .car-thumb { position: relative; display: block; border-radius: var(--al-radius-sm); outline: 2px solid transparent; outline-offset: 2px; opacity: .6; cursor: pointer; transition: opacity .2s ease, outline-color .2s ease; } .car-thumb:hover { opacity: .9; } .car-thumb .al-photo { border-radius: var(--al-radius-sm); } .car-thumb .al-photo__credit { display: none; }
      ${[1, 2, 3, 4].map((n) => `&:has(.car-r${n}:checked) .car-thumb:nth-child(${n}) { opacity: 1; outline-color: var(--al-accent); } &:has(.car-r${n}:focus-visible) .car-thumb:nth-child(${n}) { ${FOCUS} }`).join(' ')}
    `,
    motion: RISE,
  },
  {
    id: 'carousels-product-peek', name: 'Centered product carousel',
    blurb: 'A product strip with the focused card centred and both neighbours peeking in. It scrolls and snaps to the middle, each card has a photo, name, price and an Add to bag button.',
    tags: ['carousel', 'products', 'scroll-snap', 'center'],
    build: () => h('div', {},
      h('header.car-head', {}, h('h3.al-h3', {}, 'New this week'), h('a.al-link', { href: '/shop/new' }, 'Shop all')),
      h('ul.car-track', { 'aria-label': 'New products' }, ITEMS.map(([name, price, i]) => h('li.car-item', {}, h('article.car-prod', {},
        photo({ theme: 'fashion', n: i, ratio: '4 / 5', sizes: '(min-width: 40em) 15rem, 70vw' }),
        h('div.car-info', {}, h('h4.al-h4', {}, name), h('b', {}, `$${price}.00`)), h('button.al-btn.al-btn--secondary.al-btn--block', { type: 'button' }, icon('shopping-bag', { size: 18 }), 'Add to bag')))))),
    css: `
      width: min(100%, 44rem);
      .car-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding-inline: .25rem; margin-bottom: .75rem; } .car-head > h3 { margin: 0; }
      ${TRACK} .car-track { grid-auto-columns: min(70%, 15rem); gap: 1rem; padding-inline: max(.25rem, calc(50% - 7.5rem)); }
      .car-item { min-width: 0; scroll-snap-align: center; } .car-prod { display: grid; gap: .75rem; }
      .car-info { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; } .car-info > h4 { margin: 0; font-size: 1rem; } .car-info b { font-variant-numeric: tabular-nums; }
    `,
    motion: RISE,
  },
  {
    id: 'carousels-story-cards', name: 'Tall story cards',
    blurb: 'Portrait story cards on photos with a category and title at the bottom, scrolling sideways with snap points. The whole card is one link and the next card always peeks in.',
    tags: ['carousel', 'stories', 'portrait', 'photo'],
    build: () => h('div', {},
      h('header.car-head', {}, h('h3.al-h3', {}, 'Stories'), h('p.al-muted.al-small', {}, 'Scroll for more')),
      h('ul.car-track', { 'aria-label': 'Stories' }, STORIES.map(([theme, n, cat, title]) => h('li.car-item', {}, h('article.al-onphoto.car-story', {},
        photo({ theme, n, cls: 'al-photo--bg', sizes: '12rem', w: 700 }), h('div.al-scrim', { 'aria-hidden': 'true' }),
        h('div.car-over', {}, h('p.al-kicker', {}, cat), h('h4.car-t', {}, h('a', { href: `/stories/${slug(title)}` }, title)))))))),
    css: `
      width: min(100%, 44rem);
      .car-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding-inline: .25rem; margin-bottom: .75rem; } .car-head > * { margin: 0; }
      ${TRACK} .car-track { grid-auto-columns: min(62%, 12rem); gap: .75rem; scroll-padding-inline: .25rem; }
      .car-item { min-width: 0; scroll-snap-align: start; }
      .car-story { position: relative; aspect-ratio: 3 / 4; overflow: hidden; border-radius: var(--al-radius); }
      .car-over { position: absolute; inset: auto 0 0; z-index: 2; display: grid; gap: .3rem; padding: 1rem; } .car-over > * { margin: 0; } .car-t { font: var(--al-h-weight) 1.125rem / 1.25 var(--al-font-display); } .car-t a { color: inherit; text-decoration: none; } .car-story ${STRETCH.replace('a:focus-visible { outline: none; }', '')} .car-story:has(a:focus-visible) { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'carousels-card-stack', name: 'Card stack',
    blurb: 'Four destination cards stacked like a deck: the front card is sharp, the others fan out to the right and fade. Press Next and the deck rotates. Radios and CSS :has() do the work.',
    tags: ['carousel', 'stack', 'cards', 'photo'],
    build: (c) => h('div', {}, radios(c, 4),
      h('div.car-deck', {}, STACK.map(([theme, n, place, line], k) => h(`article.al-card.car-card.car-c${k + 1}`, {}, photo({ theme, n, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 40em) 22rem, 100vw' }),
        h('div.car-body', {}, h('div', {}, h('h3.al-h4', {}, place), h('p.al-muted.al-small', {}, line)), next(c, k, 4, 'al-btn--secondary'))))),
      h('p.car-count.al-small.al-muted', { 'aria-hidden': 'true' }, 'Press Next to see the following card')),
    css: `
      display: grid; gap: 1rem; width: min(100%, 26rem);
      .car-deck { display: grid; padding-inline-end: 3.3rem; }
      .car-card { grid-area: 1 / 1; padding: 0; overflow: hidden; transform-origin: left center; pointer-events: none; transition: transform .45s cubic-bezier(.2, .7, .2, 1), opacity .45s ease; }
      ${stackRules(4)}
      .car-body { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 1.1rem; } .car-body h3, .car-body p { margin: 0; } .car-body .al-btn { flex: none; cursor: pointer; } .car-count { margin: 0; text-align: center; }
    `,
  },
  {
    id: 'carousels-paged-grid', name: 'Paged icon grid',
    blurb: 'An app-launcher style pager: three pages of six labelled icon tiles in a 3 by 2 grid, previous and next buttons and page dots. Pages switch with radios and CSS, no JavaScript.',
    tags: ['carousel', 'pager', 'grid', 'icons'],
    build: (c) => h('div.al-card', {}, radios(c, 3),
      h('div.car-pages', {}, PAGES.map((tiles, k) => h(`ul.car-page.car-s${k + 1}`, { 'aria-label': `Page ${k + 1} of 3` }, tiles.map(([ic, t]) => h('li', {}, h('a.car-tile', { href: `/${slug(t)}` }, h('span.al-ico.al-ico--lg', {}, icon(ic, { size: 24 })), h('span', {}, t))))))),
      h('div.car-pager', {}, h('div.car-pn', { 'aria-hidden': 'true' }, PAGES.map((_, k) => h('span.car-ctl', {}, prev(c, k, 3), next(c, k, 3)))), dots(c, 3))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 26rem); padding: 1.25rem;
      ${DOTS}
      .car-pages { min-height: 11rem; }
      .car-page { display: none; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .75rem .5rem; margin: 0; padding: 0; list-style: none; }
      .car-tile { display: grid; justify-items: center; gap: .45rem; padding: .35rem 0; color: var(--al-fg); font-size: .875rem; font-weight: 600; text-decoration: none; border-radius: var(--al-radius-sm); } .car-tile:hover .al-ico { background: var(--al-accent); color: var(--al-accent-fg); } .car-tile:focus-visible { ${FOCUS} }
      .car-pager { display: flex; align-items: center; justify-content: space-between; gap: 1rem; } .car-pn { display: grid; } .car-ctl { display: none; gap: .5rem; } .car-ctl .al-btn { cursor: pointer; }
      ${[1, 2, 3].map((n) => `&:has(.car-r${n}:checked) .car-s${n} { display: grid; } &:has(.car-r${n}:checked) .car-ctl:nth-child(${n}) { display: inline-flex; } &:has(.car-r${n}:checked) .car-dots label:nth-child(${n}) { width: 1.6rem; background: var(--al-accent); } &:has(.car-r${n}:focus-visible) .car-dots label:nth-child(${n}) { ${FOCUS} }`).join(' ')}
    `,
    motion: RISE,
  },
];
