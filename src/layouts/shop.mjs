// Shop heroes: the first screen of an online shop. Each one sells something different in the first second: a product you can poke at,
// two doors into the range, or a rail of new arrivals that keeps moving.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, prod, pic, price, rating, PROMISES, stagger } from './_shop-kit.mjs';

export default [
  {
    id: 'shop-hero-spotlight', name: 'Product with hotspots', pageLevel: true, anchor: 'top',
    blurb: 'A headline and two buttons beside a tall product photograph with three pulsing dots; each dot opens a small card with the name, rating, price and a link to buy. Tap or click to open, one at a time.',
    tags: ['hero', 'product', 'hotspots', 'photo', 'interactive', 'motion'], h: 820,
    build: (c) => {
      const group = c.id('spot');
      const spots = [[0, 30, 30], [2, 62, 56], [4, 36, 80]];
      return h('section', {},
        h('div.al-container.shop-sp', {},
          h('div.shop-sp__copy', {},
            h('p.al-kicker', {}, 'New season'),
            h('h1.al-h1', {}, 'Things made to be used every day'),
            h('p.al-lead', {}, 'Small batches, honest materials and prices that make sense. Tap a dot on the photograph to meet what is in it.'),
            h('div.shop-sp__cta', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#shop' }, 'Shop new arrivals', icon('arrow-right')), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#collections' }, 'Browse collections')),
            h('ul.shop-sp__usp', {}, PROMISES.slice(0, 3).map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), t)))),
          h('div.shop-sp__scene', {},
            pic(0, { ratio: '4 / 5', cls: 'shop-sp__ph', sizes: '(min-width: 64em) 45vw, 92vw', w: 1200, eager: true }),
            spots.map(([i, x, y], k) => h('details.shop-sp__spot', { name: group, open: k === 0, style: `--x: ${x}; --y: ${y}; --k: ${k}`, 'data-up': y > 50 ? '1' : null },
              h('summary.shop-sp__dot', { 'aria-label': `About the ${prod(i).name}` }, icon('plus', { size: 18 })),
              h('div.shop-sp__card', {},
                h('p.shop-sp__name', {}, prod(i).name),
                rating(i, 'shop-sp__rate'),
                h('p.shop-sp__line', {}, price(i, 'shop-sp__price'), h('a.al-link', { href: '#shop' }, 'Add to bag'))))))));
    },
    css: `
      padding-block: clamp(2rem, 6vw, 4.5rem) var(--al-section-y);
      .shop-sp { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .shop-sp__copy { display: grid; gap: 1.25rem; justify-items: start; }
      .shop-sp__copy .al-h1 { max-width: 12ch; text-wrap: balance; }
      .shop-sp__copy .al-lead { max-width: 30rem; }
      .shop-sp__cta { display: flex; flex-wrap: wrap; gap: .75rem; }
      .shop-sp__usp { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; margin: .5rem 0 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .875rem; font-weight: 600; }
      .shop-sp__usp li { display: inline-flex; align-items: center; gap: .5rem; }
      .shop-sp__usp .al-icon { color: var(--al-accent-ink); }
      .shop-sp__scene { position: relative; }
      .shop-sp__ph { border-radius: var(--al-radius); }
      .shop-sp__dot { position: absolute; z-index: 3; left: calc(var(--x) * 1%); top: calc(var(--y) * 1%); translate: -50% -50%; display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-bg); color: var(--al-fg); box-shadow: var(--al-shadow-lg); cursor: pointer; list-style: none; }
      .shop-sp__dot::-webkit-details-marker { display: none; }
      .shop-sp__dot::before { content: ''; position: absolute; inset: 0; border-radius: 50%; border: .125rem solid var(--al-bg); opacity: .9; }
      .shop-sp__dot .al-icon { transition: rotate .3s ${EASE}; }
      .shop-sp__dot:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: .2rem; }
      .shop-sp__spot[open] .shop-sp__dot { background: var(--al-accent); color: var(--al-accent-fg); }
      .shop-sp__spot[open] .shop-sp__dot .al-icon { rotate: 45deg; }
      .shop-sp__card { position: absolute; z-index: 2; left: .75rem; right: .75rem; bottom: .75rem; display: grid; gap: .35rem; padding: .9rem 1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-bg); box-shadow: var(--al-shadow-lg); }
      .shop-sp__spot[data-up] .shop-sp__card { bottom: auto; top: .75rem; }
      .shop-sp__card > * { margin: 0; }
      .shop-sp__name { font: 700 1rem/1.25 var(--al-font-display); }
      .shop-sp__rate { display: flex; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .8125rem; }
      .shop-sp__rate .al-stars { color: var(--al-accent-ink); }
      .shop-sp__rate .al-icon { width: .8rem; height: .8rem; }
      .shop-sp__line { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; padding-top: .35rem; border-top: var(--al-hair) solid var(--al-border); font-size: .875rem; }
      .shop-sp__price b { font: 800 1.125rem/1 var(--al-font-display); }
      .shop-sp__price s { margin-inline-start: .4rem; color: var(--al-muted); font-size: .8125rem; }
      @media (min-width: 40em) {
        .shop-sp__card { left: clamp(7.5rem, calc(var(--x) * 1%), calc(100% - 7.5rem)); right: auto; bottom: auto; top: calc(var(--y) * 1% + 1.9rem); translate: -50% 0; width: 14rem; }
        .shop-sp__spot[data-up] .shop-sp__card { top: auto; bottom: calc(100% - var(--y) * 1% + 1.9rem); }
      }
      @media (min-width: 64em) { .shop-sp { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); } .shop-sp__ph { --al-ratio: 5 / 5.6; } }
    `,
    motion: `
      .shop-sp__copy > * { animation: rise .8s ${EASE} both; }
      ${stagger('.shop-sp__copy > *', 5, 0.09, 0.05)}
      .shop-sp__ph { animation: fade 1.1s ease both .15s; }
      .shop-sp__ph img { animation: shop-sp-zoom 1.6s ${EASE} both .15s; }
      @keyframes shop-sp-zoom { from { scale: 1.12; } }
      .shop-sp__spot { animation: pop .55s cubic-bezier(.3, 1.5, .5, 1) both; animation-delay: calc(.9s + var(--k) * .18s); }
      .shop-sp__dot::before { animation: ping 2.4s ease-out infinite; animation-delay: calc(var(--k) * .6s); }
      .shop-sp__spot[open] .shop-sp__card { animation: pop .3s ${EASE} both; }`,
  },

  {
    id: 'shop-hero-split', name: 'Two doors into the shop', pageLevel: true, anchor: 'top',
    blurb: 'A big title row and two tall photograph tiles, one for each side of the range, with huge type and an arrow that slides on hover; a slow ticker of shop promises runs along the bottom.',
    tags: ['hero', 'split', 'tiles', 'categories', 'ticker', 'photo', 'motion'], h: 900,
    build: () => {
      const doors = [{ k: 'Women', t: 'Wear', n: 142, i: 0 }, { k: 'Home', t: 'Live', n: 96, i: 4 }];
      const set = (hidden) => h('div.shop-sd__set', { 'aria-hidden': hidden ? 'true' : null }, PROMISES.map(([, t]) => h('span', {}, t)));
      return h('section', {},
        h('div.al-container.shop-sd__top', {},
          h('div', {}, h('p.al-kicker', {}, 'The autumn edit'), h('h1.al-h1', {}, 'Two ways to start')),
          h('p.shop-sd__note', {}, 'Warm layers for the weeks ahead and pieces to make the house feel finished. ', h('a.al-link', { href: '#shop' }, 'Shop everything'))),
        h('div.al-container.shop-sd__tiles', {}, doors.map((d, k) => h('div.al-onphoto.shop-sd__tile', { style: `--k: ${k}` },
          pic(d.i, { cls: 'al-photo--bg', sizes: '(min-width: 48em) 50vw, 100vw', w: 1400 }), h('div.al-scrim'),
          h('div.shop-sd__txt.al-onphoto__body', {},
            h('p.shop-sd__count', {}, `${d.n} pieces`),
            h('p.shop-sd__big', {}, d.t),
            h('a.shop-sd__link', { href: '#collections' }, `Shop ${d.k.toLowerCase()}`, h('span', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 22 }))))))),
        h('div.shop-sd__ticker', {}, h('div.shop-sd__track', {}, set(false), set(true))));
    },
    css: `
      padding-block: clamp(2rem, 5vw, 4rem) 0;
      .shop-sd__top { display: grid; gap: 1rem; align-items: end; margin-bottom: clamp(1.25rem, 3vw, 2rem); }
      .shop-sd__top .al-h1 { text-wrap: balance; }
      .shop-sd__note { margin: 0; max-width: 28rem; color: var(--al-muted); }
      .shop-sd__tiles { display: grid; gap: clamp(.75rem, 2vw, 1.25rem); }
      .shop-sd__tile { position: relative; isolation: isolate; display: grid; align-items: end; min-height: clamp(20rem, 112vw, 34rem); overflow: hidden; border-radius: var(--al-radius); background: var(--al-bg); }
      .shop-sd__tile > .al-photo { transition: scale 1.1s ${EASE}; }
      .shop-sd__tile:is(:hover, :focus-within) > .al-photo { scale: 1.05; }
      .shop-sd__txt { display: grid; gap: .25rem; padding: clamp(1.25rem, 3vw, 2rem); padding-bottom: clamp(2.75rem, 5vw, 3.5rem); }
      .shop-sd__txt > * { margin: 0; }
      .shop-sd__count { font-size: .8125rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; opacity: .85; }
      .shop-sd__big { font: 800 clamp(4rem, 3rem + 7vw, 8.5rem)/.86 var(--al-font-display); letter-spacing: -.045em; }
      .shop-sd__link { position: static; display: inline-flex; align-items: center; gap: .6rem; justify-self: start; margin-top: .6rem; padding: .7rem 1.2rem; border-radius: var(--al-radius-chip); background: var(--al-bg); color: var(--al-fg); font-weight: 700; }
      .shop-sd__link::after { content: ''; position: absolute; inset: 0 0 2.4rem 0; z-index: 2; }
      .shop-sd__link span { display: grid; transition: translate .35s ${EASE}; }
      .shop-sd__tile:is(:hover, :focus-within) .shop-sd__link span { translate: .2rem -.2rem; }
      .shop-sd__ticker { margin-top: clamp(1.5rem, 4vw, 2.5rem); overflow: hidden; border-block: var(--al-hair) solid var(--al-border-strong); background: var(--al-surface); }
      .shop-sd__track { display: flex; width: max-content; }
      .shop-sd__set { display: flex; align-items: center; gap: 2.5rem; padding: .95rem 2.5rem .95rem 0; font: 700 .8125rem/1 var(--al-font-body); letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
      .shop-sd__set span::before { content: '\\2726'; margin-inline-end: 2.5rem; color: var(--al-accent-ink); }
      .shop-sd__track > .shop-sd__set:nth-child(2) { display: none; }
      @media (min-width: 48em) { .shop-sd__top { grid-template-columns: 1fr auto; } .shop-sd__tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); } .shop-sd__tile { min-height: clamp(30rem, 48vw, 44rem); } }
    `,
    motion: `
      .shop-sd__top > * { animation: rise .8s ${EASE} both; }
      .shop-sd__top > *:nth-child(2) { animation-delay: .12s; }
      .shop-sd__tile { animation: rise .9s ${EASE} both; animation-delay: calc(.15s + var(--k) * .15s); }
      .shop-sd__track > .shop-sd__set:nth-child(2) { display: flex; }
      .shop-sd__track { animation: marquee 38s linear infinite; }
      .shop-sd__ticker:hover .shop-sd__track { animation-play-state: paused; }`,
  },

  {
    id: 'shop-hero-rail', name: 'New arrivals rail', pageLevel: true, anchor: 'top',
    blurb: 'A confident headline on a clean page and, underneath, a rail of product cards that glides sideways by itself and stops when you hover; on a phone it becomes a swipeable row.',
    tags: ['hero', 'rail', 'carousel', 'products', 'marquee', 'motion'], h: 780,
    build: () => {
      const set = (hidden) => h('ul.shop-rl__set', { 'aria-hidden': hidden ? 'true' : null }, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => h('li.shop-rl__item', { style: `--k: ${i}` },
        h('article.shop-rl__card', {},
          pic(i + 1, { ratio: '4 / 5', cls: 'shop-rl__ph', sizes: '15rem', w: 600 }),
          h('div.shop-rl__cap', {},
            h('p.shop-rl__name', {}, hidden ? prod(i + 1).name : h('a.shop-rl__link', { href: '#shop' }, prod(i + 1).name)),
            price(i + 1, 'shop-rl__price'))))));
      return h('section', {},
        h('div.al-container.shop-rl__head', {},
          h('div', {}, h('p.al-kicker', {}, 'Just in'), h('h1.al-h1', {}, 'New things worth keeping')),
          h('div.shop-rl__side', {}, h('p.al-lead', {}, 'Twelve new arrivals this month, each one tested by the people who make and sell them.'), h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#shop' }, 'Shop new arrivals', icon('arrow-right')))),
        h('div.shop-rl__rail', {}, h('div.shop-rl__track', {}, set(false), set(true))));
    },
    css: `
      padding-block: clamp(2rem, 6vw, 4.5rem) var(--al-section-y);
      .shop-rl__head { display: grid; gap: 1.5rem; align-items: end; margin-bottom: clamp(2rem, 5vw, 3.5rem); }
      .shop-rl__head .al-h1 { max-width: 11ch; text-wrap: balance; }
      .shop-rl__side { display: grid; gap: 1.25rem; justify-items: start; max-width: 30rem; }
      .shop-rl__side .al-lead { margin: 0; }
      .shop-rl__rail { overflow-x: auto; scroll-snap-type: x proximity; padding-inline: var(--al-gutter); scrollbar-width: none; }
      .shop-rl__track { display: flex; width: max-content; }
      .shop-rl__set { display: flex; gap: clamp(.75rem, 2vw, 1.25rem); margin: 0; padding: 0 clamp(.75rem, 2vw, 1.25rem) 0 0; list-style: none; }
      .shop-rl__track > .shop-rl__set:nth-child(2) { display: none; }
      .shop-rl__item { flex: none; width: min(15rem, 64vw); scroll-snap-align: start; }
      .shop-rl__card { position: relative; display: grid; gap: .8rem; }
      .shop-rl__ph { border-radius: var(--al-radius); }
      .shop-rl__ph img { transition: scale .7s ${EASE}; }
      .shop-rl__card:is(:hover, :focus-within) .shop-rl__ph img { scale: 1.06; }
      .shop-rl__link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
      .shop-rl__cap { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; }
      .shop-rl__name { margin: 0; font: 600 1rem/1.3 var(--al-font-display); }
      .shop-rl__price b { font: 700 1rem/1 var(--al-font-body); }
      .shop-rl__price s { margin-inline-start: .4rem; color: var(--al-muted); font-size: .8125rem; }
      @media (min-width: 62em) { .shop-rl__head { grid-template-columns: 1.1fr .9fr; } }
    `,
    motion: `
      .shop-rl__head > * { animation: rise .8s ${EASE} both; }
      .shop-rl__head > *:nth-child(2) { animation-delay: .12s; }
      .shop-rl__rail { overflow: hidden; }
      .shop-rl__track > .shop-rl__set:nth-child(2) { display: flex; }
      .shop-rl__track { animation: marquee 70s linear infinite; }
      .shop-rl__rail:hover .shop-rl__track, .shop-rl__rail:focus-within .shop-rl__track { animation-play-state: paused; }
      .shop-rl__item { animation: rise .8s ${EASE} both; animation-delay: calc(.2s + var(--k, 0) * .06s); }`,
  },
];
