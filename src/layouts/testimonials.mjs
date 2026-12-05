// Testimonials: quotes, walls, carousels and rating summaries. Portraits are real photographs (avatar / photo portrait).
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar, stars, logo, marquee } from '../engine/parts.mjs';

const who = (i) => { const p = T.person(i); return h('div.testi-who', {}, avatar(i), h('div', {}, h('b', {}, p.name), h('span.al-small.al-muted', {}, p.role))); };
const WHO = '.testi-who { display: flex; align-items: center; gap: .75rem; min-width: 0; } .testi-who > div { display: grid; min-width: 0; } .testi-who b { font-size: .9375rem; }';
const head = (i) => h('header.testi-head', {}, h('h2.al-h2', {}, T.sec('proof', i)), h('p.al-lead', {}, T.secLead('proof', i)));
const HEAD = '.testi-head { display: grid; justify-items: center; gap: 1rem; text-align: center; } .testi-head .al-lead { max-width: 36rem; margin: 0; }';
const BIG = '.testi-big { margin: 0; font: var(--al-h-weight) clamp(1.35rem, 1rem + 1.6vw, 2.1rem) / 1.3 var(--al-font-display); letter-spacing: var(--al-h-track); text-wrap: pretty; } .testi-big p { margin: 0; }';
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; }`;
const card = (i, long) => h('figure', { class: ['al-card', 'testi-card'] }, h('blockquote', {}, h('p', {}, long ? T.long(i) : T.quote(i))), h('figcaption', {}, who(i)));
const CARD = '.testi-card { display: grid; align-content: space-between; gap: 1.25rem; min-width: 0; margin: 0; } .testi-card blockquote { margin: 0; } .testi-card blockquote p { margin: 0; }';

const SLIDES = [0, 1, 2, 3, 4, 5];
const DIST = [['5', 82], ['4', 12], ['3', 4], ['2', 1], ['1', 1]];
const METRICS = [['38%', 'faster delivery'], ['2.4x', 'more qualified leads'], ['12 h', 'saved every week']];

export default [
  {
    id: 'testimonials-big-quote', name: 'Large quote with portrait',
    blurb: 'One customer story told big: a tall portrait photograph beside a quote set in the display font, the person with role and a company wordmark under a rule. Stacks portrait first on phones.',
    tags: ['single-quote', 'portrait', 'large-type', 'photo'],
    build: () => h('section', {}, h('div.al-container.testi-hero', {},
      photo({ theme: 'portrait', n: 2, ratio: '4 / 5', sizes: '(min-width: 56em) 36vw, 100vw' }),
      h('figure.testi-fig', {}, icon('quote', { size: 36 }), h('blockquote.testi-big', {}, h('p', {}, T.quote(1))),
        h('figcaption.testi-cap', {}, who(1), logo(3))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-hero { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; }
      @media (min-width: 56em) { .testi-hero { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); } }
      .testi-hero .al-photo { width: 100%; max-height: 34rem; }
      .testi-fig { display: grid; gap: clamp(1rem, 2.5vw, 1.5rem); min-width: 0; margin: 0; }
      .testi-fig > svg { color: var(--al-accent); }
      ${BIG} ${WHO}
      .testi-cap { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 1.5rem; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); }
    `,
    motion: RISE('.testi-fig > *'),
  },
  {
    id: 'testimonials-three-cards', name: 'Three quote cards',
    blurb: 'A calm trio of equal cards, each with a five-star line, the quote, and the person with a real portrait and role. Reads in one glance; one column on phones.',
    tags: ['cards', 'grid', 'stars', 'avatars'],
    build: () => h('section', {}, h('div.al-container.testi-wrap', {}, head(3),
      h('div.testi-grid', {}, [0, 1, 2].map((i) => h('figure', { class: ['al-card', 'testi-card'] }, stars(5), h('blockquote', {}, h('p', {}, T.quote(i))), h('figcaption', {}, who(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } ${HEAD}
      .testi-grid { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .testi-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .testi-card { display: grid; grid-template-rows: auto 1fr auto; gap: 1.1rem; min-width: 0; margin: 0; } .testi-card blockquote { margin: 0; } .testi-card blockquote p { margin: 0; }
      ${WHO}
    `,
    motion: RISE('.testi-card'),
  },
  {
    id: 'testimonials-masonry', name: 'Masonry wall',
    blurb: 'A wall of six quotes of different lengths laid out in CSS columns: one column on phones, two on tablets, three on desktop, each card kept whole. Feels like real, unedited feedback.',
    tags: ['masonry', 'columns', 'wall', 'varied-length'],
    build: () => h('section', {}, h('div.al-container.testi-wrap', {}, head(1),
      h('div.testi-cols', {}, [0, 1, 2, 3, 4, 5].map((i) => card(i, i % 3 === 1))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } ${HEAD}
      .testi-cols { columns: 1; column-gap: 1.25rem; }
      @media (min-width: 40em) { .testi-cols { columns: 2; } } @media (min-width: 64em) { .testi-cols { columns: 3; } }
      .testi-cols .testi-card { gap: 1rem; margin: 0 0 1.25rem; break-inside: avoid; } .testi-card blockquote { margin: 0; } .testi-card blockquote p { margin: 0; }
      ${WHO}
    `,
  },
  {
    id: 'testimonials-marquee', name: 'Scrolling quote wall',
    blurb: 'A heading above a row of compact quote cards that wraps into a tidy wall when still and scrolls sideways, pausing on hover, when animation is on. Faded edges, no controls to learn.',
    tags: ['marquee', 'wall', 'compact', 'animated'],
    build: () => h('section', {}, h('div.testi-wall', {}, h('div.al-container', {}, head(2)),
      marquee([0, 1, 2, 3, 4, 5].map((i) => h('figure', { class: ['al-card', 'testi-mini'] }, h('blockquote', {}, h('p', {}, T.quote(i))), h('figcaption', {}, who(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-wall { display: grid; gap: clamp(2rem, 5vw, 3rem); } ${HEAD}
      .testi-mini { display: grid; align-content: space-between; gap: 1rem; width: min(100%, 22rem); margin: 0; } .testi-mini blockquote { margin: 0; } .testi-mini blockquote p { margin: 0; font-size: .9375rem; }
      ${WHO}
    `,
    motion: '.testi-mini { flex: none; width: min(80vw, 22rem); }',
  },
  {
    id: 'testimonials-video', name: 'Video story with quote',
    blurb: 'A customer film poster with a round play button and a duration chip beside the pull quote, the person and a read-the-story link. Point the button at your player.',
    tags: ['video', 'poster', 'case-study', 'photo'],
    build: () => h('section', {}, h('div.al-container.testi-video', {},
      h('div.testi-poster', {}, photo({ theme: 'office', n: 3, ratio: '4 / 3', sizes: '(min-width: 56em) 50vw, 100vw' }),
        h('a.testi-play', { href: '#play', 'aria-label': 'Play the customer story' }, icon('play', { size: 26 })),
        h('span.testi-time', {}, icon('clock', { size: 14 }), '1:48')),
      h('figure.testi-fig', {}, stars(5), h('blockquote.testi-big', {}, h('p', {}, T.quote(2))),
        h('figcaption.testi-vcap', {}, who(2), h('a.al-link', { href: '#story' }, 'Read the full story', icon('arrow-right', { size: 16 })))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-video { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; }
      @media (min-width: 56em) { .testi-video { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); } }
      .testi-poster { position: relative; min-width: 0; } .testi-poster .al-photo { width: 100%; }
      .testi-play { position: absolute; inset: 50% auto auto 50%; z-index: 4; display: grid; place-items: center; width: clamp(3.5rem, 9vw, 4.5rem); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); transition: scale .2s ease; }
      .testi-play:hover { scale: 1.06; } .testi-play:focus-visible { outline: 3px solid var(--al-ring); outline-offset: 4px; } .testi-play svg { margin-inline-start: 3px; }
      .testi-time { position: absolute; inset: .75rem auto auto .75rem; z-index: 4; display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .7rem; border-radius: 999px; background: color-mix(in oklab, var(--al-fg) 78%, transparent); color: var(--al-bg); font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; }
      .testi-fig { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; margin: 0; }
      .testi-vcap { display: grid; justify-items: start; gap: 1.1rem; }
      ${BIG} .testi-big { font-size: clamp(1.2rem, 1rem + 1vw, 1.75rem); } ${WHO}
    `,
    motion: '.testi-play::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 50%; background: var(--al-accent); animation: ping 2.4s cubic-bezier(0, 0, .2, 1) infinite; }',
  },
  {
    id: 'testimonials-carousel', name: 'Snap carousel',
    blurb: 'Six quote cards in a horizontally scrolling track with scroll snapping and the next card peeking in, plus numbered dot links that jump to a card. Works by touch, trackpad and keyboard, no script.',
    tags: ['carousel', 'scroll-snap', 'swipe', 'dots'],
    build: (c) => h('section', {}, h('div.al-container.testi-wrap', {}, head(0),
      h('div.testi-track', { role: 'region', 'aria-label': 'Customer stories', tabindex: '0' }, SLIDES.map((i) => h('figure', { class: ['al-card', 'testi-slide'], id: c.id(`s${i}`) }, stars(5), h('blockquote', {}, h('p', {}, T.quote(i))), h('figcaption', {}, who(i))))),
      h('nav.testi-dots', { 'aria-label': 'Jump to a story' }, SLIDES.map((i) => h('a', { href: `#${c.id(`s${i}`)}`, 'aria-label': `Story ${i + 1}` }))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-wrap { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); min-width: 0; } ${HEAD}
      .testi-track { display: flex; gap: 1.25rem; padding-bottom: .75rem; overflow-x: auto; overscroll-behavior-x: contain; scroll-behavior: smooth; scroll-snap-type: x mandatory; scrollbar-width: thin; }
      .testi-track:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .testi-slide { display: grid; grid-template-rows: auto 1fr auto; flex: 0 0 min(86%, 26rem); gap: 1.1rem; min-width: 0; margin: 0; scroll-snap-align: start; } .testi-slide blockquote { margin: 0; } .testi-slide blockquote p { margin: 0; }
      .testi-dots { display: flex; justify-content: center; flex-wrap: wrap; }
      .testi-dots a { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; }
      .testi-dots a::before { content: ""; width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-border-strong); transition: background-color .15s ease, scale .15s ease; }
      .testi-dots a:hover::before, .testi-dots a:focus-visible::before { background: var(--al-accent); scale: 1.3; }
      ${WHO}
    `,
  },
  {
    id: 'testimonials-rating-list', name: 'Rating summary with reviews',
    blurb: 'A review score block (big average, stars, count and a five-bar distribution) beside a list of dated reviews with stars and names. The shape people trust from app and marketplace pages.',
    tags: ['reviews', 'rating', 'distribution', 'list'],
    build: () => h('section', {}, h('div.al-container.testi-rate', {},
      h('div.testi-sum', {}, h('p.testi-score', {}, '4.9'), stars(5), h('p.al-small.al-muted', {}, 'Based on 2,318 reviews'),
        h('ul.testi-bars', {}, DIST.map(([n, pct]) => h('li', {}, h('span.testi-n', {}, n, icon('star', { size: 12 })), h('span.testi-bar', { style: `--w:${pct}%` }), h('span.al-small.al-muted', {}, `${pct}%`))))),
      h('div.testi-list', {}, [0, 1, 2].map((i) => h('article.testi-review', {}, h('header', {}, who(i), h('span.al-small.al-muted', {}, ['2 days ago', '1 week ago', '3 weeks ago'][i])), stars(i === 2 ? 4 : 5), h('p', {}, T.quote(i + 2))))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-rate { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      @media (min-width: 56em) { .testi-rate { grid-template-columns: minmax(0, .8fr) minmax(0, 1.4fr); } }
      .testi-sum { display: grid; justify-items: start; gap: .5rem; min-width: 0; } .testi-sum p { margin: 0; }
      .testi-score { font: var(--al-h-weight) clamp(3.5rem, 3rem + 3vw, 5rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .testi-bars { display: grid; gap: .55rem; width: 100%; margin: 1rem 0 0; padding: 0; list-style: none; }
      .testi-bars li { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr) 2.75rem; align-items: center; gap: .75rem; }
      .testi-n { display: inline-flex; align-items: center; gap: .2rem; font-size: .875rem; font-weight: 600; }
      .testi-bar { position: relative; height: .5rem; overflow: hidden; border-radius: 999px; background: var(--al-border); }
      .testi-bar::before { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--w); border-radius: inherit; background: var(--al-accent); }
      .testi-list { display: grid; min-width: 0; border-top: var(--al-hair) solid var(--al-border); }
      .testi-review { display: grid; gap: .65rem; padding-block: 1.4rem; border-bottom: var(--al-hair) solid var(--al-border); } .testi-review p { margin: 0; }
      .testi-review header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem 1rem; }
      ${WHO}
    `,
  },
  {
    id: 'testimonials-metric-strip', name: 'Quotes with result metrics',
    blurb: 'Three columns that each lead with a hard result (38% faster, 2.4x more leads, 12 hours saved), then a short quote, the person and a company wordmark. Proof that sells without adjectives.',
    tags: ['metrics', 'results', 'columns', 'case-study'],
    build: () => h('section', {}, h('div.al-container.testi-metrics', {}, METRICS.map(([v, l], i) =>
      h('figure.testi-metric', {}, h('p.testi-num', {}, v), h('p.al-small.al-muted', {}, l), h('blockquote', {}, h('p', {}, T.quote(i + 3))), h('figcaption', {}, who(i + 3), logo(i)))))),
    css: `
      padding-block: var(--al-section-y);
      .testi-metrics { display: grid; border-block: var(--al-hair) solid var(--al-border); }
      .testi-metric { display: grid; align-content: start; gap: .75rem; min-width: 0; margin: 0; padding: clamp(1.5rem, 4vw, 2.25rem) 0; }
      .testi-metric + .testi-metric { border-top: var(--al-hair) solid var(--al-border); }
      @media (min-width: 56em) { .testi-metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); } .testi-metric { padding-inline: clamp(1.25rem, 2.5vw, 2.25rem); } .testi-metric:first-child { padding-inline-start: 0; } .testi-metric + .testi-metric { border-top: 0; border-inline-start: var(--al-hair) solid var(--al-border); } }
      .testi-metric p { margin: 0; } .testi-metric blockquote { margin: .5rem 0 .75rem; } .testi-metric figcaption { display: grid; gap: .9rem; }
      .testi-num { font: var(--al-h-weight) clamp(2.5rem, 2rem + 2.5vw, 4rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); color: var(--al-accent-ink); }
      ${WHO}
    `,
  },
];
