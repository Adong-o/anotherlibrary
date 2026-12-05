// Business kit: the people (rosters, line-ups, a spotlight) and the proof (reviews, ratings, numbers).
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { head, HEAD_CSS, stagger, firstName, face, portrait, motif, motifRule, motifMove, slotsFor, vocab } from './_biz-kit.mjs';

const stars = () => h('span.al-stars', { role: 'img', 'aria-label': '5 out of 5 stars' }, Array.from({ length: 5 }, () => icon('star', { size: 16 })));
const who = (q) => h('span.bz-who', {}, h('span.al-avatar.al-avatar--1', { 'aria-hidden': 'true' }, q.initials), h('span', {}, h('b', {}, q.name), h('small', {}, q.role)));
const STARS_CSS = '.al-stars { color: var(--al-accent-ink); display: inline-flex; gap: .1rem; }';

export default {
  'team-roster': (F) => ({
    name: 'Roster with next free times',
    blurb: 'A row of portrait cards with each person\'s name, speciality and next free time, and a link to book with them by name.',
    tags: ['team', 'roster', 'portraits', 'booking', 'motion'], h: 720,
    build: () => h('section', {},
      h('div.al-container', {},
        head('The team', D.h2(1), D.p(1)),
        h('ul.bz-roster', {}, [0, 1, 2, 3].map((i) => { const t = D.team(i); return h('li', {}, h('article.al-card.bz-person', {},
          h('div.bz-person__face', {}, face(i)),
          h('h3.al-h4', {}, t.name),
          h('p.bz-person__role', {}, t.role),
          h('p.al-muted', {}, t.spec),
          h('p.bz-person__next', {}, h('span.bz-person__dot'), vocab(F).next(slotsFor(F)[(i * 2) % 6])),
          h('a.al-link', { href: '#book' }, vocab(F).meet(firstName(t.name)), icon('arrow-right', { size: 16 })))); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-roster { display: grid; gap: clamp(.9rem, 2vw, 1.4rem); grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .bz-person { display: grid; align-content: start; justify-items: start; gap: .4rem; height: 100%; padding: clamp(.75rem, 2vw, 1.1rem); }
      .bz-person__face { width: 100%; margin-bottom: .6rem; }
      .bz-person__face .al-avatar { width: 100%; height: auto; aspect-ratio: 1; border-radius: var(--al-radius-sm); font-size: 2rem; }
      .bz-person__face .al-avatar img { width: 100%; height: 100%; object-fit: cover; transition: scale .5s cubic-bezier(.2, .7, .2, 1); }
      .bz-person:hover .bz-person__face img { scale: 1.06; }
      .bz-person__role { color: var(--al-accent-ink); font-weight: 700; font-size: .875rem; }
      .bz-person__next { display: inline-flex; align-items: center; gap: .45rem; margin-top: .35rem; font-size: .8125rem; font-weight: 600; }
      .bz-person__dot { width: .5rem; height: .5rem; border-radius: 50%; background: var(--al-success); }
      @media (min-width: 64em) { .bz-roster { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-roster > li { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-roster > li', 4, 0.1, 0.05)}
      .bz-person__dot { animation: ping 2.4s ease-out infinite; }
      @supports (animation-timeline: view()) { .bz-roster > li { animation-timeline: view(); animation-range: entry 0% entry 60%; animation-delay: 0s; } }`,
  }),

  'team-lineup': (F) => ({
    name: 'Line-up of big names',
    blurb: 'The team set as huge names in a list; hovering a row slides it over, tints it and pops that person\'s portrait out beside the name.',
    tags: ['team', 'typographic', 'hover', 'portraits', 'motion'], h: 700,
    build: () => h('section', {},
      h('div.al-container', {},
        head('Who you will meet', D.h2(1), D.p(1)),
        h('ul.bz-lineup', {}, [0, 1, 2, 3].map((i) => { const t = D.team(i); return h('li', {}, h('a.bz-name', { href: '#book' },
          h('span.bz-name__n', {}, String(i + 1).padStart(2, '0')),
          h('span.bz-name__t', {}, h('b', {}, t.name), h('span', {}, t.role + ' · ' + t.spec)),
          h('span.bz-name__face', { 'aria-hidden': 'true' }, face(i, 'lg')),
          h('span.bz-name__go', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 24 })))); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-lineup { border-top: var(--al-hair) solid var(--al-border-strong); }
      .bz-name { display: grid; grid-template-columns: 2rem minmax(0, 1fr) auto; align-items: center; gap: .5rem 1rem; padding: 1rem .25rem; border-bottom: var(--al-hair) solid var(--al-border); transition: padding-inline .3s cubic-bezier(.2, .7, .2, 1), background-color .3s; }
      .bz-name:hover, .bz-name:focus-visible { padding-inline: 1.25rem .25rem; background: var(--al-accent-soft); }
      .bz-name__n { font-size: .8125rem; font-weight: 700; color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .bz-name__t { display: grid; gap: .2rem; min-width: 0; }
      .bz-name__t b { font: 700 clamp(1.9rem, 1rem + 5vw, 4.75rem)/1 var(--al-font-display); letter-spacing: -.02em; overflow-wrap: anywhere; }
      .bz-name__t span { color: var(--al-muted); font-size: .9375rem; }
      .bz-name__face { order: -1; grid-column: 1 / -1; display: none; }
      .bz-name__face .al-avatar { width: 4.5rem; height: 4.5rem; }
      .bz-name__go { display: none; }
      @media (min-width: 48em) {
        .bz-name { grid-template-columns: 2.5rem minmax(0, 1fr) 6rem 2rem; padding-block: 1.4rem; }
        .bz-name__face { order: 0; grid-column: auto; display: block; justify-self: end; scale: .4; opacity: 0; transition: scale .35s cubic-bezier(.2, .7, .2, 1), opacity .25s; }
        .bz-name__face .al-avatar { width: 6rem; height: 6rem; }
        .bz-name:hover .bz-name__face, .bz-name:focus-visible .bz-name__face { scale: 1; opacity: 1; }
        .bz-name__go { display: block; }
      }
    `,
    motion: `
      .bz-lineup > li { animation: slide-in .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-lineup > li', 4, 0.1, 0.05)}`,
  }),

  'team-spotlight': (F) => ({
    name: 'Spotlight and the rest',
    blurb: 'One person gets the stage with a large portrait, a quote and their specialities; the others sit beside as a compact list.',
    tags: ['team', 'featured', 'portrait', 'quote', 'motion'], h: 760,
    build: () => h('section', {},
      h('div.al-container.bz-spot', {},
        h('article.bz-spot__main', {},
          portrait(0, { cls: 'bz-spot__ph', ratio: '4 / 5', sizes: '(min-width: 62rem) 34vw, 90vw', w: 900 }),
          h('div.bz-spot__text', {},
            h('p.al-kicker', {}, D.h2(1)),
            h('h2.al-h2', {}, D.team(0).name),
            h('p.bz-spot__role', {}, D.team(0).role + ' · ' + D.team(0).spec),
            h('blockquote.bz-spot__quote', {}, '“' + D.quote(0).text + '”'),
            h('p.al-muted', {}, D.quote(0).name + ', ' + D.quote(0).role))),
        h('ul.bz-spot__list', {}, [1, 2, 3].map((i) => { const t = D.team(i); return h('li', {}, h('a.bz-mini', { href: '#book' },
          face(i, 'sm'), h('span', {}, h('b', {}, t.name), h('small', {}, t.role)), icon('arrow-right', { size: 18 }))); })))),
    css: `
      padding-block: var(--al-section-y);
      .bz-spot { display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      .bz-spot__main { display: grid; gap: clamp(1.25rem, 3vw, 2.25rem); align-items: center; }
      .bz-spot__ph { border-radius: var(--al-radius); }
      .bz-spot__text { display: grid; gap: .8rem; justify-items: start; }
      .bz-spot__role { color: var(--al-accent-ink); font-weight: 700; }
      .bz-spot__quote { font: 500 clamp(1.15rem, 1rem + .8vw, 1.6rem)/1.4 var(--al-font-display); padding-inline-start: 1rem; border-inline-start: .25rem solid var(--al-accent); max-width: 32rem; }
      .bz-spot__list { display: grid; gap: .5rem; align-content: start; }
      .bz-mini { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .9rem; padding: .75rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); transition: translate .25s, border-color .25s; }
      .bz-mini:hover { translate: .3rem 0; border-color: var(--al-accent); }
      .bz-mini b, .bz-mini small { display: block; }
      .bz-mini small { color: var(--al-muted); }
      @media (min-width: 48em) { .bz-spot__main { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
      @media (min-width: 64em) { .bz-spot { grid-template-columns: minmax(0, 2.2fr) minmax(0, .8fr); } .bz-spot__main { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
    `,
    motion: `
      .bz-spot__ph { animation: wipe 1.1s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-spot__text > * { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-spot__text > *', 5, 0.1, 0.35)}
      .bz-spot__list > li { animation: slide-in-end .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-spot__list > li', 3, 0.12, 0.6)}`,
  }),

  'proof-wall': (F) => ({
    name: 'Rating and a wall of quotes',
    blurb: 'A large rating with stars and the review count above three quote cards at staggered heights that bob gently.',
    tags: ['reviews', 'rating', 'quotes', 'cards', 'motion'], h: 760,
    build: () => h('section', {},
      h('div.al-container', {},
        h('header.bz-rate', {},
          h('p.bz-rate__n', {}, D.rating().n, h('small', {}, '/5')),
          h('div.bz-rate__meta', {}, stars(), h('p', {}, D.rating().l), h('p.al-muted', {}, D.h2(4)))),
        h('ul.bz-wall', {}, [0, 1, 2].map((i) => { const q = D.quote(i); return h('li', {}, h('figure.al-card.bz-q', {},
          stars(),
          h('blockquote', {}, q.text),
          h('figcaption', {}, who(q)))); })))),
    css: `
      padding-block: var(--al-section-y);
      .bz-rate { display: grid; gap: 1rem; justify-items: center; text-align: center; margin-bottom: clamp(2rem, 5vw, 3.5rem); }
      .bz-rate__n { font: 700 clamp(4rem, 2rem + 9vw, 9rem)/.85 var(--al-font-display); letter-spacing: -.04em; color: var(--al-accent-ink); }
      .bz-rate__n small { font-size: .3em; letter-spacing: 0; color: var(--al-muted); }
      .bz-rate__meta { display: grid; gap: .3rem; justify-items: center; }
      .bz-rate__meta p { font-weight: 600; }
      .bz-rate__meta .al-muted { font-weight: 400; }
      ${STARS_CSS}
      .bz-wall { display: grid; gap: clamp(.9rem, 2vw, 1.4rem); }
      .bz-q { display: grid; align-content: start; gap: 1rem; height: 100%; padding: clamp(1.25rem, 3vw, 1.75rem); }
      .bz-q blockquote { font: 500 clamp(1.05rem, .95rem + .45vw, 1.3rem)/1.45 var(--al-font-display); }
      .bz-who { display: flex; align-items: center; gap: .75rem; }
      .bz-who b, .bz-who small { display: block; }
      .bz-who small { color: var(--al-muted); }
      @media (min-width: 48em) { .bz-wall { grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: start; } .bz-wall > li:nth-child(2) { margin-top: 2.5rem; } }
    `,
    motion: `
      .bz-wall > li { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-wall > li', 3, 0.12, 0.1)}
      .bz-q { animation: am-float 9s ease-in-out infinite; }
      .bz-wall > li:nth-child(2) .bz-q { animation-duration: 11s; animation-delay: -3s; } .bz-wall > li:nth-child(3) .bz-q { animation-duration: 10s; animation-delay: -6s; }
      .bz-rate__n { animation: am-pop .9s cubic-bezier(.2, .7, .2, 1) both; }`,
  }),

  'proof-marquee': (F) => ({
    name: 'Ribbon of short reviews',
    blurb: 'A rating line, then a ribbon of one line reviews with stars and names sliding past in a loop; a swipeable row without motion.',
    tags: ['reviews', 'ribbon', 'marquee', 'quotes', 'motion'], h: 480,
    build: () => h('section', {},
      h('div.al-container.bz-rline', {}, stars(), h('p', {}, h('b', {}, D.rating().v), ' ', D.rating().l)),
      h('div.bz-ribbon', {}, h('ul.bz-ribbon__in', {}, [false, true].flatMap((dup) => [0, 1, 2, 3, 4, 5].map((i) => { const q = D.quote(i); return h('li.bz-slip', dup ? { 'aria-hidden': 'true' } : {}, stars(), h('p', {}, '“' + q.text.split(/(?<=[.!?])\s/)[0] + '”'), h('small', {}, q.name)); }))))),
    css: `
      padding-block: var(--al-section-y);
      .bz-rline { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem 1rem; margin-bottom: 1.75rem; }
      ${STARS_CSS}
      .bz-ribbon { overflow-x: auto; scroll-snap-type: x mandatory; padding-inline: var(--al-gutter); padding-bottom: .75rem; }
      .bz-ribbon__in { display: flex; gap: 1rem; width: max-content; }
      .bz-slip { display: grid; gap: .6rem; align-content: start; flex: 0 0 min(80vw, 19rem); padding: 1.25rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); scroll-snap-align: start; }
      .bz-slip p { font: 500 1.05rem/1.4 var(--al-font-display); }
      .bz-slip small { color: var(--al-muted); }
      .bz-slip[aria-hidden] { display: none; }
    `,
    motion: `
      .bz-ribbon { overflow: hidden; padding-inline: 0; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
      .bz-ribbon__in { animation: marquee 50s linear infinite; }
      .bz-slip[aria-hidden] { display: grid; }
      .bz-ribbon:hover .bz-ribbon__in { animation-play-state: paused; }`,
  }),

  'proof-stats': (F) => ({
    name: 'Numbers on a patterned band',
    blurb: 'Four big numbers on a solid accent band with the shop\'s own pattern faint behind them, each rising in turn under a growing rule.',
    tags: ['stats', 'numbers', 'band', 'pattern', 'motion'], h: 440,
    build: () => h('section', {},
      h('div.bz-band', {}, motif(),
        h('div.al-container', {}, h('dl.bz-nums', {}, [0, 1, 2, 3].map((i) => h('div.bz-num', {}, h('dd', {}, D.stat(i).v), h('dt', {}, D.stat(i).l))))))),
    css: `
      padding: 0;
      ${motifRule(F.motif)}
      .bz-band { position: relative; overflow: hidden; padding-block: clamp(2.5rem, 7vw, 5rem); background: var(--al-accent); color: var(--al-accent-fg); isolation: isolate; }
      .bz-motif { position: absolute; inset: 0; z-index: -1; opacity: .14; mask-image: linear-gradient(100deg, transparent 10%, #000 90%); }
      .bz-nums { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1.5rem, 4vw, 3rem) 1.5rem; }
      .bz-num { display: flex; flex-direction: column-reverse; gap: .5rem; padding-top: 1rem; border-top: .125rem solid currentColor; transform-origin: left; }
      .bz-num dd { font: 700 clamp(2.25rem, 1.2rem + 4vw, 4.5rem)/1 var(--al-font-display); letter-spacing: -.03em; }
      .bz-num dt { font-size: .9375rem; opacity: .85; }
      @media (min-width: 48em) { .bz-nums { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-num { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-num', 4, 0.12, 0.05)}
      ${motifMove(F.motif, 8)}`,
  }),
};
