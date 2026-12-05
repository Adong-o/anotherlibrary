// Signature designs: extras only some trades get (a barber pole, a chair booker, class timetables, quote calculators, itineraries).
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { head, HEAD_CSS, stagger, bookBtn, linkBtn, money, mins, words, wordMotion, face, firstName, openChip, OPEN_CSS, ratingLine, RATING_CSS, slotsFor, PHONE, MOTIFS, brandName } from './_biz-kit.mjs';
import { FIT } from './_biz-hero.mjs';

const mail = (subject) => `mailto:${T.email}?subject=${encodeURIComponent(subject)}`;
const pic = (i, o = {}) => photo({ theme: 'portrait', n: i, ...o });

/** Option chips (radio or checkbox) shared by the booking and builder designs, and the fieldset that groups them. */
const GRP_CSS = `
  .bz-grp { display: grid; gap: .65rem; min-width: 0; margin: 0 0 1.5rem; padding: 0; border: 0; }
  .bz-grp__t { margin-bottom: .2rem; font: 700 1rem/1.2 var(--al-font-display); }
  .bz-grp__row { display: flex; flex-wrap: wrap; gap: .5rem; }`;
const CHIP_CSS = `
  .bz-chip { position: relative; cursor: pointer; }
  .bz-chip input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
  .bz-chip span { display: grid; place-items: center; min-width: 2.75rem; min-height: 2.75rem; padding: .35rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 600; font-variant-numeric: tabular-nums; transition: background-color .2s, color .2s, border-color .2s, translate .2s; }
  .bz-chip:hover span { border-color: var(--al-accent); translate: 0 -.125rem; }
  .bz-chip input:checked + span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
  .bz-chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .15rem; }`;

export default {
  // ------------------------------------------------------------------ barbershops
  'hero-pole': (F) => ({
    name: 'Barber pole hero',
    blurb: 'A tall barber pole turns in the brand colors between two tilted photographs, beside the headline, an open now chip and a booking button.',
    tags: ['hero', 'barber-pole', 'spinning', 'photos', 'motion'], h: 820, pageLevel: true,
    build: () => h('section', {},
      h('div.al-container.bz-ph', {},
        h('div.bz-ph__text', {},
          openChip(),
          h('p.al-kicker', {}, D.kicker),
          h('h1.al-h1.bz-ph__title', {}, words(D.h1(0))),
          h('p.al-lead', {}, D.lead(0)),
          h('div.bz-ph__actions', {}, bookBtn(0, '.al-btn--lg'), linkBtn(D.sells.see, '#services', '.al-btn--lg')),
          ratingLine()),
        h('div.bz-ph__stage', {},
          pic(3, { cls: 'bz-ph__a', ratio: '4 / 5', sizes: '(min-width: 62rem) 18vw, 30vw', w: 700, eager: true }),
          h('div.bz-pole', { 'aria-hidden': 'true' },
            h('span.bz-pole__cap'),
            h('div.bz-pole__tube', {}, h('div.bz-pole__stripes'), h('div.bz-pole__gloss')),
            h('span.bz-pole__cap')),
          pic(7, { cls: 'bz-ph__b', ratio: '1 / 1', sizes: '(min-width: 62rem) 18vw, 30vw', w: 700, eager: true })))),
    css: `
      overflow-x: clip;
      ${OPEN_CSS}${RATING_CSS}
      .bz-ph { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; padding-block: clamp(1.5rem, 5vw, 4rem); }
      .bz-ph__text { container-type: inline-size; display: grid; justify-items: start; gap: clamp(1rem, 2.2vw, 1.5rem); }
      .bz-ph__title { font-size: ${FIT(F, '6rem')}; line-height: .95; letter-spacing: -.025em; max-width: 100%; }
      .bz-ph__text .al-lead { max-width: 34rem; }
      .bz-ph__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .bz-ph__stage { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: clamp(.6rem, 2vw, 1.4rem); }
      .bz-ph__a { rotate: -4deg; translate: 0 1.6rem; border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .bz-ph__b { rotate: 3deg; translate: 0 -2rem; border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .bz-pole { display: grid; justify-items: center; width: clamp(3.75rem, 11vw, 7rem); }
      .bz-pole__cap { display: block; width: 128%; height: clamp(.9rem, 2vw, 1.4rem); border-radius: .7rem; background: linear-gradient(var(--al-fg), color-mix(in oklab, var(--al-fg) 55%, var(--al-surface))); box-shadow: var(--al-shadow-sm); z-index: 2; }
      .bz-pole__tube { position: relative; overflow: hidden; width: 100%; height: clamp(15rem, 46vw, 29rem); margin-block: -.15rem; border-inline: var(--al-border-w) solid var(--al-border-strong); border-radius: .4rem; background: var(--al-surface); }
      .bz-pole__stripes { position: absolute; inset: 0; background: ${MOTIFS.pole.bg}; background-size: ${MOTIFS.pole.size}; }
      .bz-pole__gloss { position: absolute; inset: 0; background: linear-gradient(90deg, color-mix(in oklab, var(--al-bg) 55%, transparent), transparent 24%, color-mix(in oklab, var(--al-fg) 22%, transparent) 34%, transparent 46%, transparent 66%, color-mix(in oklab, var(--al-bg) 60%, transparent)); }
      @media (min-width: 62em) { .bz-ph { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); } }
    `,
    motion: `
      ${wordMotion('.bz-ph__title')}
      .bz-ph__text > :not(.bz-ph__title) { animation: rise .8s .35s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-ph__text > :nth-child(n + 4) { animation-delay: .5s; }
      .bz-pole__stripes { animation: pole-turn 2.6s linear infinite; }
      @keyframes pole-turn { to { background-position: 0 ${MOTIFS.pole.size.split(' ')[0]}; } }
      .bz-pole { animation: float 7s ease-in-out infinite; }
      .bz-ph__a { animation: am-pop .9s .2s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-ph__b { animation: am-pop .9s .4s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-open__dot { animation: ping 2s ease-out infinite; }`,
  }),

  'book-chairs': (F) => ({
    name: 'Pick your chair',
    blurb: 'Four chairs, each with its barber and a status; pick one and its next free times open below, each one a ready-made booking request.',
    tags: ['booking', 'barber', 'chairs', 'slots', 'motion'], h: 780,
    build: (c) => h('section', {},
      h('div.al-container.bz-chairs', {},
        head('Book', D.cta(0), 'Pick your barber, pick a time. We confirm by text within the hour.'),
        h('div.bz-chairs__pick', {}, [0, 1, 2, 3].map((i) => { const t = D.team(i); return h('label.bz-chair', {},
          h('input', { type: 'radio', name: c.id('chair'), value: t.name, checked: i === 0 }),
          h('span.al-card.bz-chair__card', {},
            h('span.bz-chair__top', {}, icon('armchair', { size: 18 }), h('span', {}, 'Chair ' + (i + 1))),
            h('span.bz-chair__face', {}, face(i)),
            h('b', {}, t.name),
            h('small', {}, t.role),
            h('span.bz-chair__status', {}, h('span.bz-chair__dot'), i === 1 ? 'With a client' : i === 0 ? 'Free now' : 'Free at ' + slotsFor(F)[i + 1]))); })),
        h('div', {}, [0, 1, 2, 3].map((i) => { const t = D.team(i); return h('div.bz-chairs__panel', {},
          h('p.bz-chairs__for', {}, 'Next free times with ' + firstName(t.name)),
          h('ul.bz-chairs__slots', {}, slotsFor(F).map((s, k) => h('li', {}, h('a.bz-slotlink', { href: mail(`Booking with ${t.name} at ${s}`) }, s)))),
          h('p.al-muted', {}, t.spec + '. Walk ins welcome if the chair is free.')); })),
        h('p.bz-chairs__call', {}, 'Prefer to talk? ', h('a.al-link', { href: PHONE.href }, PHONE.text)))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-chairs { display: grid; gap: 1.5rem; }
      .bz-chairs__pick { display: grid; gap: clamp(.6rem, 1.6vw, 1rem); grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .bz-chair { position: relative; display: block; cursor: pointer; }
      .bz-chair input { position: absolute; opacity: 0; inset: 0; z-index: 1; cursor: pointer; }
      .bz-chair__card { display: grid; justify-items: start; gap: .25rem; height: 100%; padding: 1rem; transition: border-color .2s, box-shadow .25s, translate .25s cubic-bezier(.2, .7, .2, 1); }
      .bz-chair:hover .bz-chair__card { translate: 0 -.2rem; }
      .bz-chair input:checked + .bz-chair__card { border-color: var(--al-accent); box-shadow: 0 0 0 .1875rem var(--al-accent); }
      .bz-chair input:focus-visible + .bz-chair__card { outline: .125rem solid var(--al-ring); outline-offset: .25rem; }
      .bz-chair__top { display: inline-flex; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .bz-chair__face { margin-block: .5rem .35rem; }
      .bz-chair__card b { font: 700 1.1rem/1.2 var(--al-font-display); }
      .bz-chair__card small { color: var(--al-muted); }
      .bz-chair__status { display: inline-flex; align-items: center; gap: .45rem; margin-top: .4rem; font-size: .8125rem; font-weight: 600; }
      .bz-chair__dot { width: .55rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-success); flex: none; }
      .bz-chair:nth-child(2) .bz-chair__dot { background: var(--al-muted); }
      .bz-chairs__panel { display: grid; gap: .9rem; padding: clamp(1rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); }
      .bz-chairs__panel + .bz-chairs__panel { margin-top: .75rem; }
      .bz-chairs__for { font: 700 1.25rem/1.2 var(--al-font-display); }
      .bz-chairs__slots { display: flex; flex-wrap: wrap; gap: .5rem; }
      .bz-slotlink { display: grid; place-items: center; min-width: 4.5rem; min-height: 2.75rem; padding-inline: .9rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 700; font-variant-numeric: tabular-nums; transition: background-color .2s, color .2s, border-color .2s; }
      .bz-slotlink:hover { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .bz-chairs__call { color: var(--al-muted); }
      @supports selector(:has(*)) {
        .bz-chairs__panel { display: none; }
        .bz-chairs__panel + .bz-chairs__panel { margin-top: 0; }
        .bz-chairs:has(.bz-chair:nth-child(1) input:checked) .bz-chairs__panel:nth-child(1),
        .bz-chairs:has(.bz-chair:nth-child(2) input:checked) .bz-chairs__panel:nth-child(2),
        .bz-chairs:has(.bz-chair:nth-child(3) input:checked) .bz-chairs__panel:nth-child(3),
        .bz-chairs:has(.bz-chair:nth-child(4) input:checked) .bz-chairs__panel:nth-child(4) { display: grid; }
      }
      @media (min-width: 52em) { .bz-chairs__pick { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `
      .bz-chair { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-chair', 4, 0.1, 0.05)}
      .bz-chair:nth-child(1) .bz-chair__dot { animation: ping 2s ease-out infinite; }
      .bz-chairs__panel { animation: fade .45s both; }
      .bz-chairs__slots li { animation: am-pop .45s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-chairs__slots li', 6, 0.05, 0.05)}`,
  }),

  // ------------------------------------------------------------------ gyms, yoga studios and schools
  'timetable-week': (F) => ({
    name: 'Weekly timetable with filters',
    blurb: 'A seven day class timetable with class types, coaches and times; filter chips dim every class except the type you want.',
    tags: ['timetable', 'schedule', 'classes', 'filters', 'motion'], h: 900,
    build: (c) => {
      const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const TIMES = ['6:30', '8:00', '12:15', '17:30', '19:00'];
      const day = (d) => (d < 5 ? [0, 2, 3].map((j) => TIMES[(d + j) % 5]).sort((a, b) => parseFloat(a.replace(':', '.')) - parseFloat(b.replace(':', '.'))) : ['9:00', '10:30']);
      return h('section', {},
        h('div.al-container.bz-tt', {},
          head('Timetable', 'Find your class', D.p(0)),
          h('fieldset.bz-tt__filter', {}, h('legend.al-sr', {}, 'Show classes'),
            ['All', ...[0, 1, 2, 3].map((k) => D.svc(k).title)].map((t, k) => h('label.bz-fchip', {}, h('input', { type: 'radio', name: c.id('kind'), value: k ? String(k - 1) : 'all', checked: k === 0 }), h('span', {}, t)))),
          h('ol.bz-week', {}, DAYS.map((name, d) => h('li.bz-day', {},
            h('h3.bz-day__name', {}, name),
            h('ul.bz-day__list', {}, day(d).map((time, j) => { const k = (d * 3 + j) % 4; const s = D.svc(k); const coach = D.team((d + j) % 4);
              return h('li.bz-cls', { 'data-k': String(k) }, h('b.bz-cls__time', {}, time), h('span.bz-cls__name', {}, s.title), h('span.bz-cls__coach', {}, firstName(coach.name) + (s.mins ? ' · ' + mins(s.mins) : ''))); }))))),
          h('p.bz-tt__foot', {}, 'First class free for new members. ', h('a.al-link', { href: '#book' }, D.cta(0)))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-tt__filter { display: flex; flex-wrap: wrap; gap: .5rem; border: 0; padding: 0; margin: 0 0 1.5rem; min-width: 0; }
      .bz-fchip { position: relative; }
      .bz-fchip input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
      .bz-fchip span { display: grid; place-items: center; min-height: 2.75rem; padding-inline: 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-weight: 600; background: var(--al-bg); transition: background-color .2s, color .2s; }
      .bz-fchip input:checked + span { background: var(--al-fg); color: var(--al-bg); border-color: var(--al-fg); }
      .bz-fchip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .bz-week { display: grid; gap: .75rem; }
      .bz-day { display: grid; gap: .5rem; align-content: start; }
      .bz-day__name { font: 700 .8125rem/1 var(--al-font-body); letter-spacing: .1em; text-transform: uppercase; color: var(--al-muted); padding-block: .4rem; border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .bz-day__list { display: grid; gap: .5rem; }
      .bz-cls { display: grid; gap: .15rem; padding: .7rem .8rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); transition: opacity .3s, filter .3s, translate .25s cubic-bezier(.2, .7, .2, 1); }
      .bz-cls:hover { translate: 0 -.15rem; }
      .bz-cls[data-k="0"] { background: var(--al-accent); color: var(--al-accent-fg); border-color: transparent; }
      .bz-cls[data-k="1"] { background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .bz-cls[data-k="2"] { background: var(--al-fg); color: var(--al-bg); border-color: transparent; }
      .bz-cls[data-k="3"] { background: var(--al-surface-2); }
      .bz-cls__time { font-variant-numeric: tabular-nums; font-size: .875rem; }
      .bz-cls__name { font: 700 .9375rem/1.2 var(--al-font-display); }
      .bz-cls__coach { font-size: .75rem; opacity: .8; }
      .bz-tt__foot { margin-top: 1.5rem; color: var(--al-muted); }
      .bz-tt:has(input[value="0"]:checked) .bz-cls:not([data-k="0"]),
      .bz-tt:has(input[value="1"]:checked) .bz-cls:not([data-k="1"]),
      .bz-tt:has(input[value="2"]:checked) .bz-cls:not([data-k="2"]),
      .bz-tt:has(input[value="3"]:checked) .bz-cls:not([data-k="3"]) { opacity: .22; filter: grayscale(1); }
      @media (min-width: 40em) { .bz-week { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 70em) { .bz-week { grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .6rem; } }
    `,
    motion: `
      .bz-cls { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-day:nth-child(1) .bz-cls', 3, 0.07, 0.05)}
      .bz-day:nth-child(2) .bz-cls { animation-delay: .14s; } .bz-day:nth-child(3) .bz-cls { animation-delay: .22s; } .bz-day:nth-child(4) .bz-cls { animation-delay: .3s; }
      .bz-day:nth-child(5) .bz-cls { animation-delay: .38s; } .bz-day:nth-child(6) .bz-cls { animation-delay: .46s; } .bz-day:nth-child(7) .bz-cls { animation-delay: .54s; }`,
  }),

  // ------------------------------------------------------------------ cleaning, trades and auto repair
  'quote-calc': (F) => {
    const price = (i) => Math.max(10, Math.round(D.svc(i).price || 60));
    // the running total is a CSS counter, which cannot group thousands, so the options write their prices the same way ($6200, not $6,200)
    const plain = (n) => `${D.cur}${Math.round(n)}`;
    return {
      name: 'Instant quote calculator',
      blurb: 'Choose the job, when you need it and any extras and the estimate adds up beside you as you click, with no script; one button sends the request.',
      tags: ['quote', 'calculator', 'estimate', 'form', 'motion'], h: 820,
      build: (c) => {
        const WHEN = [['Flexible', 0], ['This week', 15], ['Today', 45]];
        const opt = (group, value, label, p, checked, type = 'radio') => h('label.bz-opt', {},
          h('input', { type, name: c.id(group), value: String(value), checked: !!checked, style: `--p: ${p}` }),
          h('span.bz-opt__box', {}, h('b', {}, label), h('span', {}, p ? '+' + plain(p) : 'Included')));
        return h('section', {},
          h('div.al-container.bz-calc', {},
            h('div', {},
              head('Quote', 'Get a price in seconds', 'No sign up. Pick what you need and see the estimate as you go.'),
              h('fieldset.bz-grp', {}, h('legend.bz-grp__t', {}, '1. What do you need?'), h('div.bz-grp__row', {}, [0, 1, 2, 3].map((i) => h('label.bz-opt', {},
                h('input', { type: 'radio', name: c.id('job'), value: String(i), checked: i === 0, style: `--p: ${price(i)}` }),
                h('span.bz-opt__box', {}, h('b', {}, D.svc(i).title), h('span', {}, plain(price(i)))))))),
              h('fieldset.bz-grp', {}, h('legend.bz-grp__t', {}, '2. When?'), h('div.bz-grp__row', {}, WHEN.map(([label, p], i) => opt('when', i, label, p, i === 0)))),
              h('fieldset.bz-grp', {}, h('legend.bz-grp__t', {}, '3. Anything extra?'), h('div.bz-grp__row', {}, [4, 5].map((i) => opt('extra' + i, i, D.svc(i).title, price(i) / 2 | 0, false, 'checkbox'))))),
            h('aside.al-card.bz-calc__sum', {},
              h('p.al-kicker', {}, 'Your estimate'),
              h('p.bz-total', {}, h('span.bz-total__cur', {}, D.cur), h('span.bz-total__n')),
              h('p.al-muted', {}, 'Final price is confirmed after a quick look. ' + D.area(0) + '.'),
              h('a.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { href: mail('Quote request') }, 'Request this quote', icon('send')),
              h('a.al-btn.al-btn--ghost.al-btn--block', { href: PHONE.href }, icon('phone'), PHONE.text))));
      },
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-calc { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: start; counter-reset: total; }
        .bz-grp { display: grid; gap: .6rem; border: 0; padding: 0; margin: 0 0 1.4rem; min-width: 0; }
        .bz-grp__t { font: 700 1rem/1.2 var(--al-font-display); margin-bottom: .2rem; }
        .bz-grp__row { display: grid; gap: .6rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .bz-opt { position: relative; display: block; cursor: pointer; }
        .bz-opt input { position: absolute; opacity: 0; inset: 0; z-index: 1; cursor: pointer; counter-increment: none; }
        .bz-opt input:checked { counter-increment: total var(--p); }
        .bz-opt__box { display: grid; gap: .15rem; height: 100%; padding: .85rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-bg); transition: border-color .2s, background-color .2s, box-shadow .2s; }
        .bz-opt__box b { font-weight: 700; }
        .bz-opt__box span { color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; }
        .bz-opt:hover .bz-opt__box { border-color: var(--al-accent); }
        .bz-opt input:checked + .bz-opt__box { border-color: var(--al-accent); background: var(--al-accent-soft); box-shadow: 0 0 0 .125rem var(--al-accent); }
        .bz-opt input:focus-visible + .bz-opt__box { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
        .bz-calc__sum { display: grid; gap: .9rem; padding: clamp(1.25rem, 3vw, 2rem); }
        .bz-total { display: flex; align-items: baseline; gap: .15rem; font: 800 clamp(3rem, 2rem + 4vw, 5rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-total__cur { font-size: .5em; color: var(--al-accent-ink); }
        .bz-total__n::after { content: counter(total); }
        @media (min-width: 62em) { .bz-calc { grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr); } .bz-calc__sum { position: sticky; inset-block-start: 6rem; } .bz-grp__row { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      `,
      motion: `
        .bz-opt { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-opt', 6, 0.05, 0.05)}
        .bz-calc__sum { animation: rise .8s .2s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-total__n { animation: pulse 3s ease-in-out infinite; }`,
    };
  },

  // ------------------------------------------------------------------ non-profits and charities
  'give-ladder': (F) => {
    const tiers = () => [0, 1, 2, 3].map((i) => D.svc(i)).sort((a, b) => (a.price || 0) - (b.price || 0));
    return {
      name: 'Donation ladder',
      blurb: 'Choose once or monthly, climb a ladder of gifts that each say what they pay for, and watch the total, the impact line and the goal bar beside you, with no script.',
      tags: ['donate', 'giving', 'ladder', 'monthly', 'impact', 'progress', 'motion'], h: 900,
      build: (c) => {
        const T4 = tiers();
        const stat = D.stat(0);
        return h('section', {},
          h('div.al-container.bz-give', {},
            h('div', {},
              head('Give', 'Choose your gift', D.p(0)),
              h('fieldset.bz-give__when', {}, h('legend.al-sr', {}, 'How often'),
                [['Every month', 'month'], ['Give once', 'once']].map(([t, v], i) => h('label.bz-give__seg', {}, h('input', { type: 'radio', name: c.id('when'), value: v, checked: i === 0 }), h('span', {}, t)))),
              h('fieldset.bz-give__ladder', {}, h('legend.al-sr', {}, 'Amount'),
                T4.map((s, i) => h('label.bz-give__rung', { style: `--k: ${i}` },
                  h('input', { type: 'radio', name: c.id('amount'), value: String(i), checked: i === 1, style: `--p: ${s.price || 10}` }),
                  h('span.bz-give__box', {}, h('b.bz-give__amt', {}, money(s.price || 10)), h('span.bz-give__what', {}, h('b', {}, s.title), s.body)))))),
            h('aside.al-card.bz-give__sum', {},
              h('p.al-kicker', {}, 'Your gift'),
              h('p.bz-give__total', {}, h('span.bz-give__cur', {}, D.cur), h('span.bz-give__n'), h('span.bz-give__per')),
              h('p.bz-give__imp', {}, T4.map((s, i) => h('span', { 'data-k': String(i) }, 'Your gift supports ', h('b', {}, s.title), ': ' + s.body))),
              h('div.bz-give__goal', {},
                h('p.bz-give__goalt', {}, h('b', {}, money(182400)), ' raised of ' + money(250000)),
                h('div.bz-give__bar', { role: 'img', 'aria-label': '73 percent of the goal' }, h('span', {}))),
              h('a.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { href: mail('My gift') }, D.cta(0), icon('heart')),
              h('p.al-muted.bz-give__fine', {}, `${stat.v} ${stat.l.toLowerCase()}. ${D.area(2)}.`))));
      },
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-give { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: start; counter-reset: total; }
        .bz-give__when { display: inline-grid; grid-auto-flow: column; gap: .25rem; width: fit-content; max-width: 100%; min-width: 0; margin: 0 0 1.5rem; padding: .3rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); }
        .bz-give__seg { position: relative; }
        .bz-give__seg input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
        .bz-give__seg span { display: grid; place-items: center; min-height: 2.5rem; padding-inline: 1.15rem; border-radius: var(--al-radius-chip); font-weight: 600; transition: background-color .25s ease, color .25s ease; }
        .bz-give__seg input:checked + span { background: var(--al-fg); color: var(--al-bg); }
        .bz-give__seg input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
        .bz-give__ladder { position: relative; display: grid; gap: .7rem; min-width: 0; margin: 0; padding: 0; border: 0; }
        .bz-give__rung { position: relative; display: block; cursor: pointer; }
        .bz-give__rung input { position: absolute; inset: 0; z-index: 1; margin: 0; opacity: 0; cursor: pointer; }
        .bz-give__rung input:checked { counter-increment: total var(--p); }
        .bz-give__box { display: grid; grid-template-columns: minmax(4.25rem, auto) minmax(0, 1fr); align-items: center; gap: 1rem; padding: 1rem 1.15rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-bg); transition: border-color .25s ease, background-color .25s ease, box-shadow .25s ease, translate .25s ease; }
        .bz-give__amt { font: 800 clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; letter-spacing: -.02em; transition: color .25s ease; }
        .bz-give__what { display: grid; gap: .1rem; color: var(--al-muted); font-size: .9375rem; }
        .bz-give__what b { color: var(--al-fg); }
        .bz-give__rung:hover .bz-give__box { border-color: var(--al-accent); translate: .25rem 0; }
        .bz-give__rung input:checked + .bz-give__box { border-color: var(--al-accent); background: var(--al-accent-soft); box-shadow: 0 0 0 .125rem var(--al-accent); }
        .bz-give__rung input:checked + .bz-give__box .bz-give__amt { color: var(--al-accent-ink); }
        .bz-give__rung input:focus-visible + .bz-give__box { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
        .bz-give__sum { display: grid; gap: 1rem; padding: clamp(1.25rem, 3vw, 2rem); }
        .bz-give__sum > * { margin: 0; }
        .bz-give__total { display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem; font: 800 clamp(3rem, 2rem + 4vw, 5rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-give__cur { font-size: .5em; color: var(--al-accent-ink); }
        .bz-give__n::after { content: counter(total); }
        .bz-give__per { margin-left: .6rem; color: var(--al-muted); font: 600 1rem/1 var(--al-font-body); }
        .bz-give__per::after { content: 'a month'; }
        &:has(.bz-give__when input[value="once"]:checked) .bz-give__per::after { content: 'once'; }
        .bz-give__imp { min-height: 4.5em; }
        .bz-give__imp span { display: none; }
        &:has(.bz-give__ladder input[value="0"]:checked) .bz-give__imp span[data-k="0"],
        &:has(.bz-give__ladder input[value="1"]:checked) .bz-give__imp span[data-k="1"],
        &:has(.bz-give__ladder input[value="2"]:checked) .bz-give__imp span[data-k="2"],
        &:has(.bz-give__ladder input[value="3"]:checked) .bz-give__imp span[data-k="3"] { display: block; }
        .bz-give__goal { display: grid; gap: .5rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); }
        .bz-give__goalt { margin: 0; font-size: .9375rem; color: var(--al-muted); }
        .bz-give__goalt b { color: var(--al-fg); }
        .bz-give__bar { height: .5rem; overflow: hidden; border-radius: 999px; background: var(--al-surface-2); }
        .bz-give__bar span { display: block; width: 73%; height: 100%; border-radius: inherit; background: var(--al-accent); transform-origin: left; }
        .bz-give__fine { font-size: .875rem; }
        @media (min-width: 62em) { .bz-give { grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); } .bz-give__sum { position: sticky; inset-block-start: 6rem; } }
      `,
      motion: `
        .bz-give__rung { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-give__rung', 4, 0.08, 0.05)}
        .bz-give__sum { animation: rise .8s .2s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-give__bar span { animation: gl-fill 1.6s .5s cubic-bezier(.2, .7, .2, 1) both; }
        @keyframes gl-fill { from { scale: 0 1; } }
        .bz-give__imp span { animation: fade .4s ease both; }
        .bz-give__rung input:checked + .bz-give__box .bz-give__amt { animation: pulse 2.4s ease-in-out infinite; }`,
    };
  },

  // ------------------------------------------------------------------ safaris, tours and travel
  'itinerary-days': (F) => ({
    name: 'Day by day itinerary',
    blurb: 'A route line runs down a day by day itinerary with a photograph and short notes for each stop, and a sticky price card that stays beside you.',
    tags: ['itinerary', 'timeline', 'travel', 'days', 'motion'], h: 1100,
    build: () => h('section', {},
      h('div.al-container.bz-trip', {},
        h('div', {},
          head('The route', 'Your trip, day by day', D.p(0)),
          h('ol.bz-days', {}, [0, 1, 2, 3, 4].map((i) => { const s = D.proj(i); return h('li.bz-dayrow', {},
            h('div.bz-dayrow__text', {}, h('p.bz-dayrow__n', {}, 'Day ' + (i + 1)), h('h3.al-h4', {}, s.title), h('p.al-muted', {}, s.place), h('span.al-badge.al-badge--accent', {}, s.kind)),
            pic(i * 2 + 1, { cls: 'bz-dayrow__ph', ratio: '4 / 3', sizes: '(min-width: 62rem) 24vw, 80vw', w: 800 })); }))),
        h('aside.al-card.bz-trip__card', {},
          h('p.al-kicker', {}, 'From'),
          h('p.bz-trip__price', {}, money(price0()), h('small', {}, ' per person')),
          h('ul.bz-trip__inc', {}, [0, 1, 2].map((i) => h('li', {}, icon('check', { size: 18 }), D.area(i)))),
          bookBtn(0, '.al-btn--block'),
          h('a.al-btn.al-btn--ghost.al-btn--block', { href: PHONE.href }, icon('phone'), PHONE.text)))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-trip { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
      .bz-days { position: relative; display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); counter-reset: day; padding-inline-start: 2.75rem; }
      .bz-days::before { content: ''; position: absolute; inset-block: .5rem; inset-inline-start: 1rem; border-inline-start: .125rem dashed var(--al-border-strong); transform-origin: top; }
      .bz-dayrow { position: relative; display: grid; gap: 1rem; counter-increment: day; }
      .bz-dayrow::before { content: counter(day); position: absolute; inset-block-start: 0; inset-inline-start: -2.75rem; display: grid; place-items: center; width: 2.1rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; font-size: .875rem; box-shadow: 0 0 0 .3rem var(--al-bg); }
      .bz-dayrow__text { display: grid; gap: .4rem; align-content: start; justify-items: start; }
      .bz-dayrow__n { color: var(--al-accent-ink); font-size: .8125rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
      .bz-dayrow__ph { border-radius: var(--al-radius); }
      .bz-trip__card { display: grid; gap: .9rem; padding: clamp(1.25rem, 3vw, 2rem); }
      .bz-trip__price { font: 800 clamp(2.5rem, 2rem + 2.5vw, 3.75rem)/1 var(--al-font-display); }
      .bz-trip__price small { font: 500 1rem/1 var(--al-font-body); color: var(--al-muted); }
      .bz-trip__inc { display: grid; gap: .5rem; }
      .bz-trip__inc li { display: flex; align-items: center; gap: .6rem; }
      .bz-trip__inc .al-icon { color: var(--al-success); flex: none; }
      @media (min-width: 48em) { .bz-dayrow { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; } .bz-dayrow:nth-child(even) .bz-dayrow__ph { order: -1; } }
      @media (min-width: 64em) { .bz-trip { grid-template-columns: minmax(0, 1fr) 20rem; } .bz-trip__card { position: sticky; inset-block-start: 6rem; } }
    `,
    motion: `
      .bz-days::before { animation: grow-y 1.6s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-dayrow { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-dayrow', 5, 0.18, 0.15)}
      .bz-dayrow::before { animation: am-pop .6s cubic-bezier(.2, .7, .2, 1) both; animation-delay: inherit; }
      .bz-dayrow__ph img { animation: drift-zoom 16s ease-in-out infinite alternate; }
      @keyframes drift-zoom { to { scale: 1.08; } }
      .bz-trip__card { animation: rise .9s .3s cubic-bezier(.2, .7, .2, 1) both; }`,
  }),

  // ------------------------------------------------------------------ restaurants, cafes, bars and wineries
  'book-table': (F) => {
    const wine = F.industry === 'winery';
    const TIMES = { cafe: ['8:00 am', '9:30 am', '11:00 am', '12:30 pm', '2:00 pm', '3:30 pm'], winery: ['11:00 am', '12:30 pm', '2:00 pm', '3:30 pm', '4:30 pm', '5:30 pm'], bar: ['6:00 pm', '7:00 pm', '8:00 pm', '9:00 pm', '10:00 pm', '11:00 pm'] }[F.industry] || ['5:30 pm', '6:15 pm', '7:00 pm', '7:45 pm', '8:30 pm', '9:15 pm'];
    const DAYS = [['Today', 'Today'], ['Tomorrow', 'Tomorrow'], ['Fri', 'Friday'], ['Sat', 'Saturday']];
    const SIZES = ['2', '3', '4', '5', '6', '7', '8'];
    const FULL = ['0-0', '0-1', '1-4', '2-2', '3-1', '3-2', '2-5'];   // slots already taken, as day-time
    const part = (g, list) => h('span', {}, list.map((label, v) => h(`span.bz-sl.bz-sl--${g}${v}`, {}, label)));
    const shown = [
      ...SIZES.map((_, v) => `.bz-bt:has(input[name$="-size"][value="${v}"]:checked) .bz-sl--size${v}`),
      ...DAYS.map((_, d) => `.bz-bt:has(input[name$="-slot"][value^="${d}-"]:checked) .bz-sl--day${d}`),
      ...TIMES.map((_, t) => `.bz-bt:has(input[name$="-slot"][value$="-${t}"]:checked) .bz-sl--time${t}`),
    ].join(',\n        ');
    return {
      name: 'Slot grid and ticket',
      blurb: 'Pick the party size, then a free slot on a day by time grid with the taken ones struck out; a ticket strip under it reads the booking back and sends the request.',
      tags: ['reservation', 'booking', 'grid', 'ticket', 'motion'], h: 820,
      build: (c) => h('section', {},
        h('div.al-container.bz-bt', {},
          head(wine ? 'Visit' : 'Reservations', wine ? 'Book a tasting' : 'Reserve a table', `${D.area(0)}. We hold every booking for fifteen minutes.`),
          h('fieldset.bz-sz', {},
            h('legend.bz-sz__t', {}, 'How many of you?'),
            h('div.bz-sz__row', {}, SIZES.map((label, v) => h('label.bz-chip', {},
              h('input', { type: 'radio', name: c.id('size'), value: String(v), checked: v === 1 }),
              h('span', {}, label))))),
          h('div.bz-grid', { role: 'radiogroup', 'aria-label': 'Pick a day and a time' },
            h('span', { 'aria-hidden': 'true' }),
            DAYS.map(([short]) => h('span.bz-grid__day', {}, short)),
            TIMES.flatMap((time, t) => [
              h('span.bz-grid__time', {}, time),
              ...DAYS.map((_, d) => h('label.bz-cell', { style: `--i: ${t * 4 + d}` },
                h('input', { type: 'radio', name: c.id('slot'), value: `${d}-${t}`, checked: d === 1 && t === 2, disabled: FULL.includes(`${d}-${t}`) }),
                h('span', {}, FULL.includes(`${d}-${t}`) ? 'Full' : 'Free'))),
            ])),
          h('aside.bz-slip', { 'aria-live': 'polite' },
            h('p.bz-slip__brand', {}, icon(F.mark, { size: 18 }), brandName()),
            h('p.bz-slip__big', {}, wine ? 'Tasting for ' : 'Table for ', part('size', SIZES)),
            h('p.bz-slip__line', {}, icon('calendar'), part('day', DAYS.map((d) => d[1]))),
            h('p.bz-slip__line', {}, icon('clock'), part('time', TIMES)),
            h('a.al-btn.al-btn--primary.al-btn--lg', { href: mail(wine ? 'Tasting request' : 'Table request') }, 'Send request', icon('send'))))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        ${CHIP_CSS}
        .bz-bt { display: grid; gap: clamp(1.25rem, 3vw, 2rem); }
        .bz-bt .bz-head { margin-bottom: 0; }
        .bz-sz { display: grid; gap: .65rem; min-width: 0; margin: 0; padding: 0; border: 0; }
        .bz-sz__t { margin-bottom: .2rem; font: 700 1rem/1.2 var(--al-font-display); }
        .bz-sz__row { display: flex; flex-wrap: wrap; gap: .5rem; }
        .bz-grid { display: grid; grid-template-columns: minmax(3.6rem, auto) repeat(4, minmax(0, 1fr)); gap: .35rem; width: 100%; max-width: 46rem; }
        .bz-grid__day { padding-block: .4rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-align: center; text-transform: uppercase; }
        .bz-grid__time { display: grid; align-items: center; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
        .bz-cell { position: relative; cursor: pointer; }
        .bz-cell input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
        .bz-cell span { display: grid; place-items: center; min-height: 2.75rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-bg); color: var(--al-muted); font-size: .8125rem; transition: background-color .2s, color .2s, border-color .2s, scale .2s; }
        .bz-cell:hover span { border-color: var(--al-accent); color: var(--al-fg); }
        .bz-cell input:checked + span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; scale: 1.06; }
        .bz-cell input:disabled, .bz-cell input:disabled + span { cursor: not-allowed; }
        .bz-cell input:disabled + span { background: var(--al-surface-2); opacity: .55; text-decoration: line-through; }
        .bz-cell input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
        .bz-slip { --pad: clamp(1rem, 3vw, 1.75rem); position: relative; display: grid; gap: .65rem 1.5rem; overflow: hidden; padding: var(--pad); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow); }
        .bz-slip::before, .bz-slip::after { content: ''; position: absolute; inset-block-start: 50%; width: 1.4rem; aspect-ratio: 1; translate: 0 -50%; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); }
        .bz-slip::before { inset-inline-start: -.75rem; }
        .bz-slip::after { inset-inline-end: -.75rem; }
        .bz-slip__brand { display: flex; align-items: center; gap: .5rem; color: var(--al-accent-ink); font-size: .8125rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
        .bz-slip__big { font: 800 clamp(1.6rem, 1.3rem + 1.5vw, 2.25rem)/1.05 var(--al-font-display); }
        .bz-slip__line { display: flex; align-items: center; gap: .6rem; font-size: 1.0625rem; font-weight: 600; white-space: nowrap; }
        .bz-slip__line .al-icon { color: var(--al-accent-ink); flex: none; }
        .bz-slip .al-btn { justify-self: start; }
        .bz-sl { display: none; }
        ${shown} { display: inline; }
        @media (min-width: 62em) { .bz-slip { grid-template-columns: auto auto auto auto 1fr; align-items: center; column-gap: 0; } .bz-slip > :not(:first-child) { padding-inline: 1.5rem; border-inline-start: .125rem dashed var(--al-border-strong); } .bz-slip .al-btn { justify-self: end; margin-inline-start: 1.5rem; } }
      `,
      motion: `
        .bz-chip { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-chip', 7, 0.04, 0.05)}
        .bz-cell { animation: am-pop .5s cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(.15s + var(--i) * .02s); }
        .bz-cell input:checked + span { animation: ring 2.2s ease-out infinite; }
        .bz-slip { animation: rise .9s .5s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-sl { animation: am-pop .45s cubic-bezier(.2, .7, .2, 1) both; }
        @keyframes tr-ring { from { box-shadow: 0 0 0 0 color-mix(in oklab, var(--al-accent) 45%, transparent); } to { box-shadow: 0 0 0 .7rem transparent; } }`,
    };
  },

  // ------------------------------------------------------------------ salons and spas
  'book-treatments': (F) => {
    const N = 6;
    const price = (i) => Math.max(15, Math.round(D.svc(i).price || 60));
    const dur = (i) => D.svc(i).mins || 45;
    const segs = Array.from({ length: N }, (_, i) => `.bz-tb:has(input[value="${i}"]:checked) .bz-seg--${i}`).join(',\n      ');
    return {
      name: 'Visit builder with timeline',
      blurb: 'Tick treatments and a timeline bar fills up segment by segment while the time and the total count up beside it, with no script; one button sends the request.',
      tags: ['treatments', 'timeline', 'booking', 'calculator', 'motion'], h: 860,
      build: (c) => h('section', {},
        h('div.al-container.bz-tb', {},
          h('div', {},
            head('Treatments', 'Build your visit', 'Tick what you would like. The timeline and the total update as you go.'),
            h('div.bz-tr__list', {}, Array.from({ length: N }, (_, i) => h('label.bz-tr', { style: `--p: ${price(i)}; --m: ${dur(i)}` },
              h('input', { type: 'checkbox', name: c.id('t' + i), value: String(i), checked: i < 2 }),
              h('span.bz-tr__tick', {}, icon('check', { size: 16 })),
              h('span.bz-tr__text', {}, h('b', {}, D.svc(i).title), h('span', {}, D.svc(i).body)),
              h('span.bz-tr__meta', {}, h('b', {}, money(price(i))), h('span', {}, mins(dur(i)))))))),
          h('aside.al-card.bz-sum', {},
            h('p.al-kicker', {}, 'Your visit'),
            h('div.bz-bar', { 'aria-hidden': 'true' }, Array.from({ length: N }, (_, i) => h(`span.bz-seg.bz-seg--${i}`, { style: `--m: ${dur(i)}; --k: ${i}` }, icon(F.icons[i], { size: 18 })))),
            h('p.bz-sum__empty', {}, 'Tick a treatment to start.'),
            h('dl.bz-sum__nums', {},
              h('div', {}, h('dt', {}, 'Time'), h('dd.bz-sum__mins')),
              h('div', {}, h('dt', {}, 'Total'), h('dd.bz-sum__price', {}, h('small', {}, D.cur)))),
            h('a.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { href: mail('Booking request') }, 'Request this visit', icon('send')),
            h('p.al-muted.bz-sum__note', {}, `We confirm by message. ${D.area(0)}.`)))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-tb { display: grid; gap: clamp(1.75rem, 4vw, 3rem); align-items: start; counter-reset: total 0 mins 0; }
        .bz-tr__list { display: grid; gap: .65rem; }
        .bz-tr { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .85rem; padding: .9rem 1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-bg); cursor: pointer; transition: border-color .2s, background-color .2s, translate .2s; }
        .bz-tr input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
        .bz-tr input:checked { counter-increment: total var(--p) mins var(--m); }
        .bz-tr:hover { border-color: var(--al-accent); translate: .25rem 0; }
        .bz-tr:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); }
        .bz-tr:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
        .bz-tr__tick { display: grid; place-items: center; width: 1.75rem; aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; color: transparent; transition: background-color .2s, color .2s, scale .25s; }
        .bz-tr input:checked ~ .bz-tr__tick { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); scale: 1.08; }
        .bz-tr__text { display: grid; gap: .1rem; min-width: 0; }
        .bz-tr__text span { color: var(--al-muted); font-size: .875rem; }
        .bz-tr__meta { display: grid; justify-items: end; gap: .1rem; font-variant-numeric: tabular-nums; }
        .bz-tr__meta span { color: var(--al-muted); font-size: .875rem; }
        .bz-sum { display: grid; gap: 1rem; padding: clamp(1.25rem, 3vw, 2rem); }
        .bz-bar { position: relative; display: flex; gap: .25rem; min-height: 3rem; overflow: hidden; border-radius: var(--al-radius-sm); background: var(--al-surface-2); }
        .bz-bar::after { content: ''; position: absolute; inset: 0 auto 0 0; width: 40%; background: linear-gradient(100deg, transparent, color-mix(in oklab, var(--al-bg) 45%, transparent), transparent); translate: -120% 0; }
        .bz-seg { display: none; flex: var(--m) 1 0; align-items: center; justify-content: center; min-width: 0; background: color-mix(in oklab, var(--al-accent) calc(100% - var(--k) * 13%), var(--al-fg)); color: var(--al-accent-fg); transform-origin: left; }
        ${segs} { display: flex; }
        .bz-sum__empty { display: none; color: var(--al-muted); }
        .bz-tb:not(:has(input:checked)) .bz-sum__empty { display: block; }
        .bz-sum__nums { display: grid; grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr)); gap: 1rem; margin: 0; }
        .bz-sum__nums dt { color: var(--al-muted); font-size: .8125rem; letter-spacing: .08em; text-transform: uppercase; }
        .bz-sum__nums dd { margin: 0; font: 800 clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)/1.1 var(--al-font-display); font-variant-numeric: tabular-nums; white-space: nowrap; }
        .bz-sum__mins::after { content: counter(mins) ' min'; }
        .bz-sum__price::after { content: counter(total); }
        .bz-sum__note { font-size: .875rem; }
        @media (min-width: 62em) { .bz-tb { grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); } .bz-sum { position: sticky; inset-block-start: 6rem; } }
      `,
      motion: `
        .bz-tr { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-tr', 6, 0.07, 0.05)}
        .bz-sum { animation: rise .8s .25s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-seg { animation: grow-x .55s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-bar::after { animation: shine 3.4s 1s ease-in-out infinite; }`,
    };
  },

  // ------------------------------------------------------------------ florists and weddings
  'bouquet-builder': (F) => {
    const SIZES = [['Posy', 32], ['Hand tied', 48], ['Armful', 72]];
    const BLOOMS = [['Peony', 6], ['Dahlia', 5], ['Garden rose', 8], ['Eucalyptus', 3], ['Pampas', 4]];
    // type, x, y, size (all in % of the stage), turn in degrees
    const HEADS = [[0, 36, 34, 30, 0], [0, 64, 36, 27, 40], [0, 50, 20, 24, 15], [1, 22, 52, 24, 10], [1, 78, 54, 24, 30], [1, 50, 50, 26, 0], [2, 40, 62, 20, 0], [2, 62, 64, 20, 20], [2, 28, 28, 18, 30],
      [3, 16, 38, 16, -40], [3, 84, 36, 16, 40], [3, 50, 8, 15, 0], [3, 30, 14, 14, -25], [4, 12, 22, 14, -20], [4, 88, 22, 14, 20], [4, 70, 10, 13, 12]];
    const STEMS = [-36, -24, -12, 0, 12, 24, 36];
    // flower heads drawn from round petals around a centre, all from tokens
    const petals = (n, rad, r, col) => Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return `radial-gradient(${r}% ${r}% at ${(50 + Math.sin(a) * rad).toFixed(1)}% ${(50 - Math.cos(a) * rad).toFixed(1)}%, ${col} 96%, transparent 100%)`; }).join(', ');
    const dot = (col, r) => `radial-gradient(${r}% ${r}% at 50% 50%, ${col} 96%, transparent 100%)`;
    const PETAL = [
      `${dot('color-mix(in oklab, var(--al-warning) 70%, var(--al-bg))', 12)}, ${petals(6, 23, 24, 'color-mix(in oklab, var(--al-accent) 76%, var(--al-bg))')}, ${petals(6, 23, 28, 'var(--al-accent)')}`,
      `${dot('var(--al-fg)', 8)}, ${petals(5, 12, 15, 'color-mix(in oklab, var(--al-accent-2) 70%, var(--al-bg))')}, ${petals(10, 31, 17, 'var(--al-accent-2)')}`,
      `repeating-radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--al-accent) 60%, var(--al-fg)) 0 .1rem, color-mix(in oklab, var(--al-accent) 34%, var(--al-bg)) .1rem .28rem)`,
    ];
    const shown = BLOOMS.map((_, i) => `.bz-bb:has(input[name$="-b${i}"]:checked) .bz-bl--${i}`).join(',\n      ');
    return {
      name: 'Bouquet builder',
      blurb: 'Choose a size and tick the blooms: each one blossoms into a vase that sways, while the price counts up beside it, with no script.',
      tags: ['florist', 'builder', 'bouquet', 'calculator', 'motion'], h: 900,
      build: (c) => h('section', {},
        h('div.al-container.bz-bb', {},
          h('div', {},
            head('Make your own', 'Build a bouquet', 'Choose a size, then add what you love. The vase fills as you go.'),
            h('fieldset.bz-grp', {}, h('legend.bz-grp__t', {}, '1. Size'),
              h('div.bz-grp__row', {}, SIZES.map(([t, p], i) => h('label.bz-chip', { style: `--p: ${p}` },
                h('input', { type: 'radio', name: c.id('size'), value: String(i), checked: i === 1 }),
                h('span', {}, `${t}, ${money(p)}`))))),
            h('fieldset.bz-grp', {}, h('legend.bz-grp__t', {}, '2. Blooms'),
              h('div.bz-grp__row', {}, BLOOMS.map(([t, p], i) => h('label.bz-chip', { style: `--p: ${p}` },
                h('input', { type: 'checkbox', name: c.id('b' + i), value: String(i), checked: i < 2 }),
                h('span', {}, `${t} +${money(p)}`)))))),
          h('div.bz-bb__side', {},
            h('div.bz-stage', { 'aria-hidden': 'true' },
              h('div.bz-bq', {},
                STEMS.map((r) => h('span.bz-stem', { style: `--r: ${r}deg` })),
                HEADS.map(([t, x, y, s, r], i) => h(`span.bz-bl.bz-bl--${t}`, { style: `--x: ${x}%; --y: ${y}%; --s: ${s}%; --r: ${r}deg; --d: ${(i * 0.045).toFixed(2)}s` }))),
              h('div.bz-pot')),
            h('div.al-card.bz-bb__sum', {},
              h('p.al-kicker', {}, 'Your bouquet'),
              h('p.bz-total', {}, h('span.bz-total__cur', {}, D.cur), h('span.bz-total__n')),
              h('a.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { href: mail('Bouquet order') }, 'Order this bouquet', icon('flower-2')),
              h('p.al-muted', {}, `Tied this morning. ${D.area(0)}.`))))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        ${GRP_CSS}
        ${CHIP_CSS}
        .bz-bb { display: grid; gap: clamp(1.75rem, 4vw, 3.5rem); align-items: start; counter-reset: total 0; }
        .bz-chip input:checked { counter-increment: total var(--p); }
        .bz-bb__side { display: grid; gap: 1rem; }
        .bz-stage { position: relative; overflow: hidden; aspect-ratio: 5 / 4.4; border-radius: var(--al-radius); background: var(--al-surface-2); }
        .bz-bq { position: absolute; inset: 4% 8% 26%; transform-origin: 50% 100%; transition: scale .5s cubic-bezier(.3, 1.3, .5, 1); }
        .bz-bb:has(input[name$="-size"][value="0"]:checked) .bz-bq { scale: .86; }
        .bz-bb:has(input[name$="-size"][value="2"]:checked) .bz-bq { scale: 1.12; }
        .bz-bq .bz-stem { position: absolute; inset-inline-start: 50%; inset-block-end: -8%; width: .2rem; height: 78%; margin-inline-start: -.1rem; border-radius: .1rem; background: color-mix(in oklab, var(--al-success) 80%, var(--al-fg)); transform-origin: 50% 100%; rotate: var(--r); }
        .bz-bl { position: absolute; inset-inline-start: var(--x); inset-block-start: var(--y); width: var(--s); aspect-ratio: 1; border-radius: 50%; translate: -50% -50%; rotate: var(--r); scale: .15; opacity: 0; transition: scale .6s cubic-bezier(.3, 1.6, .5, 1) var(--d), opacity .35s var(--d); }
        ${shown} { scale: 1; opacity: 1; }
        .bz-bl--0 { background: ${PETAL[0]}; }
        .bz-bl--1 { background: ${PETAL[1]}; }
        .bz-bl--2 { background: ${PETAL[2]}; }
        .bz-bl--3 { aspect-ratio: 1 / 1.9; border-radius: 100% 0 100% 0; background: linear-gradient(135deg, var(--al-success), color-mix(in oklab, var(--al-success) 55%, var(--al-bg))); }
        .bz-bl--4 { aspect-ratio: 1 / 2.2; border-radius: 50% 50% 45% 45% / 62% 62% 38% 38%; background: repeating-linear-gradient(80deg, color-mix(in oklab, var(--al-warning) 62%, var(--al-bg)) 0 .18rem, transparent .18rem .34rem); }
        .bz-pot { position: absolute; inset: auto 31% 0; height: 28%; background: color-mix(in oklab, var(--al-accent) 28%, var(--al-surface)); clip-path: polygon(8% 0, 92% 0, 80% 100%, 20% 100%); box-shadow: inset 0 .7rem 0 color-mix(in oklab, var(--al-fg) 14%, transparent); }
        .bz-total { display: flex; align-items: baseline; gap: .15rem; font: 800 clamp(3rem, 2rem + 4vw, 4.5rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-total__cur { color: var(--al-accent-ink); font-size: .5em; }
        .bz-total__n::after { content: counter(total); }
        .bz-bb__sum { display: grid; gap: .9rem; padding: clamp(1.25rem, 3vw, 2rem); }
        @media (min-width: 62em) { .bz-bb { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .bz-bb__side { position: sticky; inset-block-start: 6rem; } }
      `,
      motion: `
        .bz-chip { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-chip', 6, 0.05, 0.05)}
        .bz-stage { animation: pop .9s .15s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-bq { animation: tilt 7s ease-in-out infinite; }
        .bz-total__n { animation: pulse 3s ease-in-out infinite; }`,
    };
  },

  // ------------------------------------------------------------------ music venues
  'gigs-list': (F) => {
    // The same list serves a band's tour dates, a club's fixtures, a festival's line-up and a society's evenings; each says it in its own words.
    const NOV = [['14', 'Nov'], ['15', 'Nov'], ['19', 'Nov'], ['22', 'Nov'], ['23', 'Nov'], ['27', 'Nov']];
    const KIND = {
      music: { kicker: 'On stage', title: "What's on", lead: 'Doors, prices and a way in for every night this month.', filters: ['All shows', 'This week', 'Free'], go: 'Tickets', subj: 'Tickets: ', dates: NOV, free: [2, 5], name: 'Gig list with equalizer', blurb: 'Every night is a ticket row with a big date, doors time and price; filter chips narrow the list and equalizer bars jump on the next show.', tags: ['gigs', 'events', 'tickets', 'list', 'motion'], price: (i) => money(Math.max(8, Math.round(D.svc(i % 3).price || 18))) },
      sports: { kicker: 'Fixtures', title: 'Next on the pitch', lead: 'Kick-off times, teams and tickets for every match, with free entry to the youth games.', filters: ['All fixtures', 'This week', 'Free entry'], go: 'Tickets', subj: 'Tickets: ', eq: false, name: 'Fixture list with big dates', blurb: 'Every match is a row with a big date, the kick-off time and a ticket price. Chips narrow the list to this week or to the free youth games, and each row opens a ticket request.', tags: ['fixtures', 'sports', 'tickets', 'list', 'motion'], dates: [['14', 'Nov'], ['15', 'Nov'], ['15', 'Nov'], ['21', 'Nov'], ['22', 'Nov'], ['28', 'Nov']], free: [1, 4], price: () => money(D.svc(3).price || 8) },
      festival: { kicker: 'Line-up', title: 'Who plays when', lead: 'Four stages, sixty acts and a ticket for every day.', filters: ['All acts', 'This week'], go: 'Tickets', subj: 'Tickets: ', name: 'Line-up list with equalizer', blurb: 'Every act is a row with a big date, the stage and time and the day ticket price. A chip narrows the list to this week, and equalizer bars jump on the first act.', tags: ['line-up', 'festival', 'tickets', 'list', 'motion'], dates: [['15', 'Aug'], ['15', 'Aug'], ['16', 'Aug'], ['16', 'Aug'], ['17', 'Aug'], ['17', 'Aug']], free: [], price: () => `From ${money(D.svc(0).price || 55)}` },
      club: { kicker: 'What is on', title: 'Coming up', lead: 'Meetings, trips and socials, with a place for everyone.', filters: ['Everything', 'This week', 'Free'], go: 'Reserve a seat', icon: 'calendar-days', subj: 'Seat: ', eq: false, name: 'Evenings list with big dates', blurb: 'Every meeting, trip and social is a row with a big date and a price or a free tag. Chips narrow the list, and each row opens a request for a seat.', tags: ['events', 'club', 'meetings', 'list', 'motion'], dates: [['5', 'Nov'], ['12', 'Nov'], ['19', 'Nov'], ['26', 'Nov'], ['3', 'Dec'], ['10', 'Dec']], free: [0, 1, 5], price: (i) => money([0, 0, 3, 25, 5, 0][i] || 3) },
    };
    const G = KIND[F.industry] || KIND.music;
    const DATES = G.dates, WEEK = [0, 1, 2], FREE = G.free, EQ = G.eq !== false;
    const price = (i) => (FREE.includes(i) ? 'Free' : G.price(i));
    const FILTERS = [['all', G.filters[0]], ['week', G.filters[1]], ...(G.filters[2] ? [['free', G.filters[2]]] : [])];
    return {
      name: G.name, blurb: G.blurb, tags: G.tags, h: 820,
      build: (c) => h('section', {},
        h('div.al-container.bz-gigs', {},
          h('div.bz-gigs__top', {},
            head(G.kicker, G.title, G.lead),
            h('div.bz-gigs__filters', { role: 'group', 'aria-label': 'Filter the list' }, FILTERS.map(([v, l], i) => h('label.bz-chip', {},
              h('input', { type: 'radio', name: c.id('show'), value: v, checked: i === 0 }),
              h('span', {}, l))))),
          h('ol.bz-gigs__list', {}, DATES.map(([d, m], i) => h('li', { class: ['bz-gig', WEEK.includes(i) && 'bz-gig--week', FREE.includes(i) && 'bz-gig--free'] },
            h('div.bz-gig__date', {}, h('b', {}, d), h('span', {}, m)),
            h('div.bz-gig__main', {}, h('h3.bz-gig__t', {}, D.proj(i).title), h('p.bz-gig__meta', {}, `${D.proj(i).place}\u00a0· ${D.proj(i).kind}`)),
            EQ ? h('span.bz-eq', { 'aria-hidden': 'true' }, h('span'), h('span'), h('span'), h('span'), h('span')) : null,
            h('p.bz-gig__price', {}, price(i)),
            h('a.al-btn.al-btn--secondary.bz-gig__go', { href: mail(G.subj + D.proj(i).title) }, G.go, icon(G.icon || 'ticket'))))))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        ${CHIP_CSS}
        .bz-gigs__top { display: grid; gap: 1rem; align-items: end; margin-bottom: clamp(1.25rem, 3vw, 2rem); }
        .bz-gigs__top .bz-head { margin-bottom: 0; }
        .bz-gigs__filters { display: flex; flex-wrap: wrap; gap: .5rem; }
        .bz-gigs__list { display: grid; border-block-start: var(--al-hair) solid var(--al-border-strong); }
        .bz-gig { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .75rem 1.25rem; padding-block: 1.1rem; border-block-end: var(--al-hair) solid var(--al-border); transition: background-color .25s, padding-inline .25s; }
        .bz-gig:hover { padding-inline: .75rem; background: var(--al-accent-soft); }
        .bz-gig__date { display: grid; justify-items: center; gap: .3rem; min-width: 4.25rem; padding: .55rem .6rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); }
        .bz-gig__date b { font: 800 2.25rem/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-gig__date span { color: var(--al-accent-ink); font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        .bz-gig__main { min-width: 0; }
        .bz-gig__go { justify-self: start; }
        .bz-gig__t { font: 700 clamp(1.15rem, 1rem + .8vw, 1.5rem)/1.15 var(--al-font-display); }
        .bz-gig__meta { color: var(--al-muted); }
        ${EQ ? `.bz-eq { display: none; align-items: end; gap: .2rem; height: 1.6rem; }
        .bz-eq span { display: block; width: .28rem; height: 100%; border-radius: .15rem; background: var(--al-accent); transform-origin: 50% 100%; scale: 1 .25; }` : ''}

        .bz-gig__price { font: 700 1.125rem/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-gigs:has(input[value="week"]:checked) .bz-gig:not(.bz-gig--week) { display: none; }
        ${FREE.length ? '.bz-gigs:has(input[value="free"]:checked) .bz-gig:not(.bz-gig--free) { display: none; }' : ''}
        @media (min-width: 48em) { .bz-gigs__top { grid-template-columns: minmax(0, 1fr) auto; } .bz-gig { grid-template-columns: ${EQ ? 'auto minmax(0, 1fr) auto auto auto' : 'auto minmax(0, 1fr) auto auto'}; } .bz-gig__go { justify-self: end; } ${EQ ? '.bz-eq { display: flex; }' : ''} }
      `,
      motion: `
        .bz-gig { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-gig', 6, 0.09, 0.05)}
        ${EQ ? `.bz-eq span { animation: eq 1.05s ease-in-out infinite alternate; }
        .bz-eq span:nth-child(2) { animation-duration: .78s; animation-delay: -.3s; }
        .bz-eq span:nth-child(3) { animation-duration: 1.3s; animation-delay: -.6s; }
        .bz-eq span:nth-child(4) { animation-duration: .9s; animation-delay: -.2s; }
        .bz-eq span:nth-child(5) { animation-duration: 1.15s; animation-delay: -.8s; }
        .bz-gig:not(:first-child):not(:hover) .bz-eq span { animation-play-state: paused; }` : ''}
        @keyframes eq { to { scale: 1 1; } }`,
    };
  },

  // ------------------------------------------------------------------ bookshops
  'shelf-spines': (F) => {
    const BOOKS = [['Eleven Ways to Cross a Field', 'Mara Quill', 'Essays'], ['The Tidewater Letters', 'Ines Oyelaran', 'Fiction'], ['A Brief Atlas of Rain', 'Tomas Reid', 'Nature'], ['Salt, Smoke and Aluminium', 'Lena Sorrel', 'Memoir'],
      ['The Last Tram Out', 'Dami Adeyemi', 'Crime'], ['Orchard Hours', 'Jun Park', 'Poetry'], ['Borrowed Weather', 'Nell Castor', 'Fiction'], ['What the Heron Knew', 'Aubrey Vale', 'Children'],
      ['The Slow Lantern', 'Iris Moreau', 'Fiction'], ['Ninety Pages of Quiet', 'Kofi Mensah', 'Essays'], ['Harbour Without a Name', 'Edda Nilsen', 'History'], ['Bread, Mostly', 'Rosa Alvarez', 'Cooking']];
    const LOOK = [[15, 3], [13.5, 2.4], [16.5, 2.8], [14, 3.4], [15.5, 2.5], [12.5, 2.9], [16, 3.1], [13, 2.6], [15, 2.7], [14.5, 3.2], [16.5, 2.5], [13.5, 3]];
    const TONES = ['var(--al-accent)', 'var(--al-accent-2)', 'var(--al-fg)', 'color-mix(in oklab, var(--al-success) 66%, var(--al-fg))', 'color-mix(in oklab, var(--al-warning) 56%, var(--al-fg))', 'color-mix(in oklab, var(--al-accent) 50%, var(--al-fg))'];
    const tones = (sel) => TONES.map((t, k) => `${sel}:nth-child(6n + ${k + 1}) { --c: ${t}; }`).join('\n        ');
    const shown = BOOKS.map((_, i) => `.bz-shelf:has(input[value="${i}"]:checked) .bz-bk--${i}`).join(',\n        ');
    return {
      name: 'Shelf of pull-out spines',
      blurb: 'A row of book spines stands on a plank; pull one out and its cover, author and a button to hold a copy open below, while the rest of the shelf sways.',
      tags: ['books', 'shelf', 'spines', 'interactive', 'motion'], h: 900,
      build: (c) => h('section', {},
        h('div.al-container.bz-shelf', {},
          head('On the shelf', 'Pick one up', 'Pull a spine to see what we think. Every book here is on the table by the door.'),
          h('div.bz-shelf__stage', {},
            h('div.bz-spines', { role: 'radiogroup', 'aria-label': 'Books on the shelf' }, BOOKS.map(([t], i) => h('label.bz-sp', { style: `--h: ${LOOK[i][0]}rem; --w: ${LOOK[i][1]}rem` },
              h('input', { type: 'radio', name: c.id('book'), value: String(i), checked: i === 3 }),
              h('span.bz-sp__t', {}, t)))),
            h('div.bz-plank', { 'aria-hidden': 'true' })),
          h('div.bz-cards', {}, BOOKS.map(([t, a, k], i) => h(`article.al-card.bz-bk.bz-bk--${i}`, {},
            h('div.bz-bk__cover', { 'aria-hidden': 'true' }, h('span', {}, t)),
            h('div.bz-bk__text', {},
              h('span.al-badge.al-badge--accent', {}, k),
              h('h3.al-h3', {}, t),
              h('p.al-muted', {}, `By ${a}`),
              h('p', {}, D.p(i)),
              h('div.bz-bk__row', {}, h('b', {}, money(9 + (i * 5) % 16)), h('a.al-btn.al-btn--primary', { href: mail('Hold a copy: ' + t) }, 'Hold a copy', icon('book-marked'))))))))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-shelf__stage { display: grid; }
        .bz-spines { display: flex; align-items: flex-end; justify-content: center; gap: .2rem; padding-top: 1.75rem; }
        .bz-sp { position: relative; display: grid; justify-items: center; align-items: start; width: calc(var(--w) * .8); height: var(--h); padding-block: .6rem; border-radius: .2rem .2rem 0 0; background: var(--c, var(--al-accent)); color: var(--al-bg); box-shadow: inset .2rem 0 0 color-mix(in oklab, var(--al-fg) 16%, transparent), inset -.1rem 0 0 color-mix(in oklab, var(--al-bg) 30%, transparent); cursor: pointer; transition: translate .4s cubic-bezier(.3, 1.4, .5, 1), rotate .4s; transform-origin: 0 100%; }
        .bz-sp:nth-child(n + 9) { display: none; }
        .bz-sp input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
        .bz-sp__t { max-height: 100%; overflow: hidden; font: 700 .8125rem/1 var(--al-font-display); letter-spacing: .02em; white-space: nowrap; text-overflow: ellipsis; writing-mode: vertical-rl; rotate: 180deg; }
        .bz-sp:hover { translate: 0 -.6rem; }
        .bz-sp:has(input:checked) { translate: 0 -1.5rem; rotate: -3deg; }
        .bz-sp:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .15rem; }
        ${tones('.bz-sp')}
        .bz-plank { height: .9rem; border-radius: .15rem; background: color-mix(in oklab, var(--al-fg) 76%, var(--al-surface)); box-shadow: 0 .8rem 1.2rem -.6rem color-mix(in oklab, var(--al-fg) 40%, transparent); }
        .bz-cards { margin-top: clamp(1.5rem, 4vw, 2.5rem); }
        .bz-bk { display: none; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: clamp(1rem, 3vw, 2rem); padding: clamp(1.25rem, 3vw, 2rem); }
        ${shown} { display: grid; }
        .bz-bk__cover { display: grid; place-items: center; width: clamp(6rem, 24vw, 9.5rem); aspect-ratio: 2 / 3; padding: .75rem; border-radius: .2rem var(--al-radius-sm) var(--al-radius-sm) .2rem; background: var(--c, var(--al-accent)); color: var(--al-bg); font: 800 clamp(.8125rem, .7rem + .5vw, 1.0625rem)/1.1 var(--al-font-display); text-align: center; box-shadow: var(--al-shadow-sm), inset .35rem 0 0 color-mix(in oklab, var(--al-fg) 18%, transparent); }
        ${tones('.bz-bk')}
        .bz-bk__text { display: grid; justify-items: start; gap: .6rem; min-width: 0; }
        .bz-bk__row { display: flex; flex-wrap: wrap; align-items: center; gap: .9rem 1.25rem; }
        .bz-bk__row b { font: 800 1.5rem/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        @media (min-width: 48em) { .bz-sp:nth-child(n + 9) { display: grid; } .bz-spines { gap: .3rem; } .bz-sp { width: calc(var(--w) * 1.25); } }
      `,
      motion: `
        .bz-sp { animation: drop .7s cubic-bezier(.3, 1.4, .5, 1) both; }
        ${stagger('.bz-sp', 12, 0.06, 0.05)}
        .bz-sp:nth-child(5):not(:has(input:checked)) { animation: drop .7s .4s cubic-bezier(.3, 1.4, .5, 1) both, tilt 5s 1.4s ease-in-out infinite; }
        .bz-bk { animation: am-rise .6s cubic-bezier(.2, .7, .2, 1) both; }`,
    };
  },
  // ------------------------------------------------------------------ vets, clinics, dentists, lawyers, accountants, trades, garages
  'triage-picker': (F) => {
    const LEVELS = [['Routine', 'Book this week', 'calendar-check'], ['Soon', 'See us within a day or two', 'clock'], ['Urgent', 'Call us now', 'phone-call']];
    const rows = Array.from({ length: 5 }, (_, i) => `.bz-tr__item:nth-child(${i + 1}) > .bz-tr__q { animation-delay: ${(0.05 + i * 0.08).toFixed(2)}s; }`).join('\n        ');
    return {
      name: 'Is it urgent? checker',
      blurb: 'Five everyday situations to pick from; the answer beside it grades how soon to come in on a three step meter, says what to do now and points to the right service.',
      tags: ['triage', 'urgency', 'help-me-choose', 'interactive', 'motion'], h: 840,
      build: (c) => {
        const t = D.triage;
        const group = c.id('case');
        // a trade can word its own three levels ("Plan ahead / Do it soon / Claim now"), its lead and its footnote; the icons stay
        const LV = LEVELS.map(([lvl, say, ico], i) => [(t.levels[i] || [])[0] || lvl, (t.levels[i] || [])[1] || say, ico]);
        return h('section', {},
          h('div.al-container', {},
            head(t.kicker, t.title, t.lead || 'Pick what sounds closest. We will tell you how quickly to come in and what happens next.'),
            h('ol.bz-tr__list', { role: 'radiogroup', 'aria-label': t.title }, t.items.map((it, i) => {
              const s = D.svc(it.svc), [lvl, say, ico] = LV[it.level];
              return h('li.bz-tr__item', {},
                h('input.bz-tr__in', { type: 'radio', name: group, id: c.id('c' + i), checked: i === 0 }),
                h('label', { class: ['bz-tr__q'], for: c.id('c' + i) },
                  h('span.bz-tr__n', {}, String(i + 1)),
                  h('span.bz-tr__t', {}, it.q),
                  icon('chevron-right', { size: 18 })),
                h('div', { class: ['bz-tr__res', `bz-tr__res--${it.level}`] },
                  h('div.bz-tr__meter', { 'aria-hidden': 'true' }, h('span'), h('span'), h('span')),
                  h('p.bz-tr__lvl', {}, icon(ico, { size: 16 }), h('span', {}, lvl)),
                  h('h3.bz-tr__h', {}, say),
                  h('p.bz-tr__tip', {}, it.tip),
                  h('p.bz-tr__svc', {}, h('b', {}, s.title), h('span', {}, [money(s.price), mins(s.mins)].filter(Boolean).join(' · '))),
                  h('div.bz-tr__go', {},
                    it.level === 2
                      ? h('a.al-btn.al-btn--primary.bz-tr__call', { href: PHONE.href }, icon('phone-call'), `Call ${PHONE.text}`)
                      : h('a.al-btn.al-btn--primary', { href: mail('Booking: ' + s.title) }, D.cta(it.cta), icon('arrow-right')),
                    it.level === 2
                      ? h('a.al-btn.al-btn--secondary', { href: mail('Urgent: ' + it.q) }, 'Or email us')
                      : h('a.bz-tr__tel', { href: PHONE.href }, `or call ${PHONE.text}`))));
            })),
            h('p.bz-tr__note', {}, t.note || 'This is a guide to help you decide, not advice for your exact case. If you are unsure, call us.')));
      },
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-tr__list { position: relative; display: grid; gap: .6rem; }
        .bz-tr__item { display: grid; gap: .6rem; }
        .bz-tr__in { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
        .bz-tr__q { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .9rem; min-height: 3.75rem; padding: .7rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-bg); cursor: pointer; transition: translate .25s, border-color .25s, background-color .25s; }
        .bz-tr__q:hover { translate: .2rem 0; border-color: var(--al-accent); }
        .bz-tr__q .al-icon { color: var(--al-muted); transition: rotate .25s, color .25s; }
        .bz-tr__n { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--al-surface); border: var(--al-hair) solid var(--al-border-strong); font: 700 .875rem/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-tr__t { font-weight: 600; line-height: 1.3; text-wrap: balance; }
        .bz-tr__in:checked + .bz-tr__q { border-color: var(--al-accent); background: var(--al-accent-soft); }
        .bz-tr__in:checked + .bz-tr__q .bz-tr__n { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
        .bz-tr__in:checked + .bz-tr__q .al-icon { color: var(--al-accent-ink); rotate: 90deg; }
        .bz-tr__in:focus-visible + .bz-tr__q { outline: .125rem solid var(--al-ring); outline-offset: .15rem; }
        .bz-tr__res { --lv: var(--al-success); display: none; gap: .85rem; padding: clamp(1.1rem, 3vw, 1.75rem); border: var(--al-hair) solid var(--al-border-strong); border-block-start: .3rem solid var(--lv); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-sm); }
        .bz-tr__res--1 { --lv: var(--al-warning); }
        .bz-tr__res--2 { --lv: var(--al-danger); }
        .bz-tr__item:first-child > .bz-tr__res { display: grid; }
        .bz-tr__list:has(.bz-tr__item:not(:first-child) > .bz-tr__in:checked) .bz-tr__item:first-child > .bz-tr__res { display: none; }
        .bz-tr__item:has(> .bz-tr__in:checked) > .bz-tr__res { display: grid; }
        .bz-tr__meter { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .3rem; }
        .bz-tr__meter span { height: .45rem; border-radius: 1rem; background: var(--al-border); transform-origin: 0 50%; }
        .bz-tr__res--0 .bz-tr__meter span:nth-child(-n + 1), .bz-tr__res--1 .bz-tr__meter span:nth-child(-n + 2), .bz-tr__res--2 .bz-tr__meter span { background: var(--lv); }
        .bz-tr__lvl { display: flex; align-items: center; gap: .4rem; color: color-mix(in oklab, var(--lv) 68%, var(--al-fg)); font-size: .8125rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .bz-tr__h { font: 700 clamp(1.35rem, 1.1rem + 1.2vw, 1.9rem)/1.15 var(--al-font-display); text-wrap: balance; }
        .bz-tr__tip { color: var(--al-muted); max-width: 36rem; }
        .bz-tr__svc { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .25rem 1rem; padding-block: .75rem; border-block: var(--al-hair) solid var(--al-border); }
        .bz-tr__svc span { color: var(--al-muted); font-variant-numeric: tabular-nums; }
        .bz-tr__go { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1rem; }
        .bz-tr__tel { color: var(--al-accent-ink); font-weight: 600; text-underline-offset: .2em; }
        .bz-tr__note { margin-top: 1.25rem; color: var(--al-muted); font-size: .875rem; }
        @media (min-width: 48em) {
          .bz-tr__list { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); column-gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
          .bz-tr__item { display: contents; }
          .bz-tr__q { grid-column: 1; }
          .bz-tr__res { grid-column: 2; grid-row: 1 / span 5; position: sticky; top: 1.5rem; }
        }
      `,
      motion: `
        .bz-tr__q { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${rows}
        .bz-tr__res { animation: pop .45s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-tr__meter span { animation: grow-x .55s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-tr__meter span:nth-child(2) { animation-delay: .12s; }
        .bz-tr__meter span:nth-child(3) { animation-delay: .24s; }
        .bz-tr__res--2 .bz-tr__call { animation: tr-ring 1.7s ease-out infinite; }
        @keyframes tr-ring { 0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--al-danger) 55%, transparent); } 100% { box-shadow: 0 0 0 .9rem transparent; } }`,
    };
  },
  // ------------------------------------------------------------------ bakeries, cafes, farm shops
  'day-board': (F) => {
    const KIND = {
      bakery: { kicker: 'Today', title: 'Out of the oven, hour by hour', lead: 'Times are when each bake comes out. Order ahead and we set yours aside.', times: ['5:30', '7:00', '8:30', '10:00', '12:00', '2:30'], now: 'Out now' },
      cafe: { kicker: 'Today', title: 'What is coming, and when', lead: 'Specials leave the pass on the hour. Ask for them while they last.', times: ['7:00', '8:30', '10:00', '12:00', '2:00', '4:30'], now: 'Ready' },
      farm: { kicker: 'This week', title: 'What is picked, and when', lead: 'Harvest days at the farm. Order a box and we pack it the morning it leaves.', times: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], now: 'Picking' },
    };
    const K = KIND[F.industry] || KIND.cafe;
    return {
      name: 'Day board with a moving now line',
      blurb: 'A rail of what comes out and when: a marker slides down it, each row lights up as its time comes, and every row has a price and a button to set one aside.',
      tags: ['timeline', 'schedule', 'menu', 'rail', 'motion'], h: 880,
      build: () => h('section', {},
        h('div.al-container', {},
          head(K.kicker, K.title, K.lead),
          h('div.bz-day', {},
            h('span.bz-day__now', { 'aria-hidden': 'true' }),
            h('ol.bz-day__list', {}, [0, 1, 2, 3, 4, 5].map((i) => {
              const s = D.svc(i);
              return h('li.bz-day__row', { style: `--k: ${i}` },
                h('span.bz-day__glow', { 'aria-hidden': 'true' }),
                h('span.bz-day__chip', { 'aria-hidden': 'true' }, K.now),
                h('time.bz-day__t', {}, K.times[i]),
                h('div.bz-day__main', {}, h('h3.bz-day__n', {}, s.title), h('p.bz-day__d', {}, s.body)),
                h('div.bz-day__end', {}, h('b.bz-day__p', {}, money(s.price)), h('a.bz-day__go', { href: mail('Set aside: ' + s.title) }, 'Set one aside')));
            }))))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-day { position: relative; }
        .bz-day__list { display: grid; grid-auto-rows: 1fr; margin-inline-start: .6rem; border-inline-start: .125rem solid var(--al-border-strong); }
        .bz-day__row { position: relative; isolation: isolate; display: grid; grid-template-columns: 4rem minmax(0, 1fr); align-items: center; gap: .2rem 1rem; padding: 1rem .5rem 1rem 1.5rem; border-block-end: var(--al-hair) solid var(--al-border); transition: background-color .25s; }
        .bz-day__row::before { content: ''; position: absolute; inset-inline-start: -.3125rem; inset-block-start: 50%; width: .75rem; height: .75rem; translate: 0 -50%; border: .125rem solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); }
        .bz-day__row:hover { background: var(--al-accent-soft); }
        .bz-day__glow { position: absolute; inset: 0; z-index: -1; background: var(--al-accent-soft); opacity: 0; }
        .bz-day__chip { position: absolute; inset-block-end: .45rem; inset-inline-start: 1.5rem; padding: .1rem .45rem; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font-size: .6875rem; font-weight: 700; letter-spacing: .02em; white-space: nowrap; opacity: 0; }
        .bz-day__t { grid-row: span 2; font: 800 clamp(1.35rem, 1.1rem + 1.2vw, 1.9rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-day__main { min-width: 0; }
        .bz-day__n { font: 700 1.15rem/1.2 var(--al-font-display); }
        .bz-day__d { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; color: var(--al-muted); font-size: .9375rem; }
        .bz-day__end { grid-column: 2; display: flex; align-items: center; gap: .9rem; }
        .bz-day__p { font: 700 1.05rem/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
        .bz-day__go { color: var(--al-accent-ink); font-size: .9375rem; font-weight: 600; text-underline-offset: .2em; }
        .bz-day__now { display: none; }
        @media (min-width: 48em) {
          .bz-day__row { grid-template-columns: 6rem minmax(0, 1fr) auto; }
          .bz-day__t { grid-row: auto; }
          .bz-day__end { grid-column: 3; justify-content: flex-end; gap: 1.5rem; }
        }
      `,
      motion: `
        .bz-day__row { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-day__row', 6, 0.09, 0.05)}
        .bz-day__now { display: block; position: absolute; inset-inline-start: .6625rem; top: 0; z-index: 1; width: .9rem; height: .9rem; translate: -50% -50%; border-radius: 50%; background: var(--al-accent); box-shadow: 0 0 0 .4rem var(--al-accent-soft); animation: day-now 18s linear infinite; }
        .bz-day__glow, .bz-day__chip { animation: day-lit 18s linear infinite; animation-delay: calc(var(--k) * 3s); }
        .bz-day__row::before { animation: day-dot 18s linear infinite; animation-delay: calc(var(--k) * 3s); }
        @keyframes day-now { from { top: 0; } to { top: 100%; } }
        @keyframes day-lit { 0% { opacity: 0; } 2%, 14% { opacity: 1; } 17%, 100% { opacity: 0; } }
        @keyframes day-dot { 0%, 100% { scale: 1; } 2%, 14% { scale: 1.6; background: var(--al-accent); border-color: var(--al-accent); } 17% { scale: 1; } }
        @media (prefers-reduced-motion: reduce) { .bz-day__now { display: none; } }`,
    };
  },

  // ------------------------------------------------------------------ tattoo studios, craft studios, jewelers
  'pin-wall': (F) => {
    const KIND = {
      tattoo: { kicker: 'Flash wall', title: 'Pick one off the wall', lead: 'Every sheet is drawn to be tattooed as it is. Claim one and we book the rest.', claim: 'Claim it' },
      craft: { kicker: 'On the shelf', title: 'One of one, made this month', lead: 'Each piece is thrown, glazed and fired here. When it is gone, it is gone.', claim: 'Reserve' },
      jewelry: { kicker: 'At the bench', title: 'Pieces ready to wear', lead: 'Each one is made by hand and signed. Claim one and we hold it for you for a week.', claim: 'Reserve' },
    };
    const K = KIND[F.industry] || KIND.craft;
    const TILT = [-2.4, 1.6, -1, 2.2, -1.8, 1.2];
    return {
      name: 'Pinboard of tagged pieces',
      blurb: 'A dotted wall of photographs held up with tape, each one tilted with a price tag; hover or focus one and it straightens and lifts, ready to claim.',
      tags: ['pinboard', 'flash', 'shop', 'gallery', 'tilt', 'motion'], h: 900,
      build: () => h('section', {},
        h('div.al-container', {},
          head(K.kicker, K.title, K.lead),
          h('ul.bz-wall', {}, [0, 1, 2, 3, 4, 5].map((i) => {
            const p = D.proj(i);
            return h('li.bz-pin', { style: `--r: ${TILT[i]}deg` },
              h('span.bz-pin__tape', { 'aria-hidden': 'true' }),
              h('figure.bz-pin__fig', {},
                pic(i + 1, { cls: 'bz-pin__ph', ratio: '4 / 5', sizes: '(min-width: 64rem) 22vw, 44vw', w: 600 }),
                h('span.bz-pin__price', {}, money(D.svc(i).price) || money(price0()))),
              h('p.bz-pin__no', {}, `No. ${String(i + 1).padStart(2, '0')}`),
              h('h3.bz-pin__t', {}, p.title),
              h('p.bz-pin__meta', {}, `${p.kind} · ${p.place}`),
              h('a.bz-pin__go', { href: mail(`${K.claim}: ${p.title}`) }, K.claim, icon('arrow-up-right', { size: 16 })));
          })))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-wall { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1.25rem, 3vw, 2rem) clamp(.75rem, 2.5vw, 1.75rem); padding: clamp(1.1rem, 4vw, 2.5rem) clamp(.75rem, 3vw, 2rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background-color: var(--al-surface); background-image: radial-gradient(color-mix(in oklab, var(--al-fg) 16%, transparent) 1px, transparent 1.5px); background-size: 1.1rem 1.1rem; }
        .bz-pin { position: relative; display: grid; align-content: start; gap: .3rem; padding: .55rem .55rem .9rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-bg); box-shadow: var(--al-shadow-sm); rotate: var(--r); transform-origin: 50% 0; transition: rotate .4s cubic-bezier(.3, 1.4, .5, 1), translate .3s, box-shadow .3s; }
        .bz-pin:nth-child(even) { translate: 0 .9rem; }
        .bz-pin:hover, .bz-pin:focus-within { z-index: 1; rotate: 0deg; translate: 0 -.35rem; box-shadow: var(--al-shadow-lg); }
        .bz-pin__tape { position: absolute; inset-block-start: -.65rem; inset-inline-start: 50%; z-index: 1; width: 3.5rem; height: 1.25rem; translate: -50% 0; rotate: -3deg; background: color-mix(in oklab, var(--al-accent) 38%, transparent); border-inline: .1875rem dotted color-mix(in oklab, var(--al-accent) 55%, transparent); }
        .bz-pin__fig { position: relative; }
        .bz-pin__ph { border-radius: calc(var(--al-radius-sm) * .6); }
        .bz-pin__price { position: absolute; inset-block-start: .5rem; inset-inline-end: .5rem; padding: .25rem .65rem; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font: 800 .9375rem/1 var(--al-font-display); font-variant-numeric: tabular-nums; rotate: 5deg; box-shadow: var(--al-shadow-sm); }
        .bz-pin__no { margin-top: .35rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        .bz-pin__t { font: 700 1.05rem/1.2 var(--al-font-display); text-wrap: balance; }
        .bz-pin__meta { color: var(--al-muted); font-size: .8125rem; }
        .bz-pin__go { display: inline-flex; align-items: center; gap: .3rem; justify-self: start; margin-top: .3rem; color: var(--al-accent-ink); font-size: .9375rem; font-weight: 700; text-underline-offset: .2em; }
        @media (min-width: 48em) { .bz-wall { grid-template-columns: repeat(3, minmax(0, 1fr)); } .bz-pin:nth-child(even) { translate: 0 0; } .bz-pin:nth-child(3n + 2) { translate: 0 1.25rem; } }
      `,
      motion: `
        .bz-pin { animation: pin-in .85s cubic-bezier(.3, 1.4, .5, 1) both; }
        ${stagger('.bz-pin', 6, 0.1, 0.05)}
        @keyframes pin-in { from { opacity: 0; translate: 0 -1.6rem; rotate: calc(var(--r) * 3); } }`,
    };
  },

  // ------------------------------------------------------------------ agencies, photographers, wedding planners
  'work-stack': (F) => {
    const KIND = {
      agency: { kicker: 'Selected work', title: 'Work we would put our name on', lead: 'Each one started with a short brief and a sharp goal.' },
      photography: { kicker: 'Selected work', title: 'Recent shoots', lead: 'A few days we were glad to be there for.' },
      wedding: { kicker: 'Real weddings', title: 'Days we planned', lead: 'Each one built around the couple, not around a template.' },
      architecture: { kicker: 'Selected projects', title: 'Buildings we are proud of', lead: 'Each began with a site visit and a long conversation.' },
      consulting: { kicker: 'Selected engagements', title: 'Problems we helped solve', lead: 'Each started with a diagnostic and ended in numbers the client could check.' },
      film: { kicker: 'Selected films', title: 'Stories we helped tell', lead: 'Each started with a conversation and ended on a screen.' },
    };
    const K = KIND[F.industry] || KIND.agency;
    return {
      name: 'Stacking case studies',
      blurb: 'Projects are large cards that stick to the top as you scroll and pile onto each other, each with a photograph, the details in big type and a way to ask about it.',
      tags: ['work', 'case-studies', 'sticky', 'stack', 'scroll', 'motion'], h: 1500,
      build: () => h('section', {},
        h('div.al-container', {},
          head(K.kicker, K.title, K.lead),
          h('ol.bz-ws', {}, [0, 1, 2, 3].map((i) => {
            const p = D.proj(i);
            return h('li.bz-ws__card', { style: `--k: ${i}` },
              pic(i + 2, { cls: 'bz-ws__ph', sizes: '(min-width: 64rem) 40vw, 90vw', w: 1000 }),
              h('div.bz-ws__body', {},
                h('p.bz-ws__no', {}, h('span', {}, String(i + 1).padStart(2, '0')), h('em', {}, p.kind)),
                h('h3.bz-ws__t', {}, p.title),
                h('p.bz-ws__d', {}, D.p(i)),
                h('dl.bz-ws__facts', {}, h('div', {}, h('dt', {}, 'Scope'), h('dd', {}, p.place)), h('div', {}, h('dt', {}, 'Year'), h('dd', {}, String(2026 - (i % 3))))),
                h('a.al-btn.al-btn--secondary.bz-ws__go', { href: mail('About: ' + p.title) }, 'Ask about this one', icon('arrow-up-right'))));
          })))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-ws { display: grid; gap: clamp(1rem, 3vw, 1.75rem); }
        .bz-ws__card { position: sticky; top: calc(.75rem + var(--k) * .8rem); display: grid; overflow: hidden; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: 0 -.5rem 1.5rem color-mix(in oklab, var(--al-fg) 9%, transparent); }
        .bz-ws__ph { --al-ratio: 16 / 10; border-radius: 0; }
        .bz-ws__body { display: grid; align-content: center; justify-items: start; gap: .75rem; padding: clamp(1.1rem, 3vw, 2.25rem); }
        .bz-ws__no { display: flex; align-items: baseline; gap: .75rem; }
        .bz-ws__no span { font: 800 clamp(2rem, 1.4rem + 2.4vw, 3.5rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; color: var(--al-accent-ink); }
        .bz-ws__no em { font-style: normal; color: var(--al-muted); font-size: .8125rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        .bz-ws__t { font: 700 clamp(1.4rem, 1.1rem + 1.4vw, 2.1rem)/1.1 var(--al-font-display); text-wrap: balance; }
        .bz-ws__d { color: var(--al-muted); max-width: 32rem; }
        .bz-ws__facts { display: flex; flex-wrap: wrap; gap: .5rem 2rem; padding-block: .75rem; border-block: var(--al-hair) solid var(--al-border); }
        .bz-ws__facts dt { color: var(--al-muted); font-size: .8125rem; }
        .bz-ws__facts dd { font: 700 1.2rem/1.2 var(--al-font-display); font-variant-numeric: tabular-nums; }
        @media (min-width: 48em) {
          .bz-ws__card { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); top: calc(1.25rem + var(--k) * 1.1rem); }
          .bz-ws__ph { --al-ratio: auto; height: 100%; }
        }
      `,
      motion: `
        @supports (animation-timeline: view()) {
          .bz-ws__card { animation: ws-in linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }
          @keyframes ws-in { from { opacity: .15; scale: .95; translate: 0 3rem; } }
        }
        .bz-ws__go .al-icon { transition: translate .25s; }
        .bz-ws__go:hover .al-icon { translate: .2rem -.2rem; }`,
    };
  },

  // ------------------------------------------------------------------ museums and galleries, hotels, wineries
  'plan-rooms': (F) => {
    const PLAN = {
      gallery: { kicker: 'Plan your visit', title: 'Find your way around', lead: 'Pick a room on the plan. Most visitors spend about ninety minutes.', rooms: [
        ['Entrance hall', 'Tickets, cloakroom and the shop. Step free access from the street.', '5 min'], ['Room 1', 'The current exhibition. Allow an hour, and sit on the bench at the end.', '60 min'],
        ['Room 2', 'Work from the collection, rehung every season.', '30 min'], ['The studio', 'Workshops and family sessions. Book ahead for weekends.', '90 min'],
        ['Sculpture court', 'Open air and free to enter, a good place to sit between rooms.', '15 min'], ['The cafe', 'Soup, cake and a view across the court.', '30 min']] },
      hotel: { kicker: 'Around the hotel', title: 'Find your room', lead: 'Pick a part of the house to see what is there and how to get to it.', rooms: [
        ['Reception', 'Check in from three. Bags can be left with us from the morning.', '5 min'], ['Garden rooms', 'Six rooms that open onto the lawn, each with its own table outside.', 'Ground floor'],
        ['Superior rooms', 'On the top floor, with the best light and a view of the hills.', 'Second floor'], ['Family suites', 'Two bedrooms and a sofa bed, with a door between.', 'First floor'],
        ['Breakfast room', 'Served from seven to ten: fruit, eggs and bread from the bakery up the road.', '7 to 10'], ['The garden', 'A lawn, a fire pit and a long table for everyone.', 'Open all day']] },
      winery: { kicker: 'Plan your visit', title: 'Find your way around', lead: 'Pick a place on the plan to see what happens there and how long it takes.', rooms: [
        ['Welcome barn', 'Park, say hello and collect your glass.', '5 min'], ['Tasting room', 'Five wines, poured by the person who made them.', '45 min'],
        ['Barrel hall', 'Cool, dark and quiet. Taste from the barrel on a tour.', '30 min'], ['The kitchen', 'Lunch with the wines, cooked on site.', '90 min'],
        ['Terrace', 'The long view over the rows. Bring a hat.', '30 min'], ['Cellar shop', 'Cases, single bottles and gifts.', '15 min']] },
      venue: { kicker: 'Look around', title: 'Find your way around the building', lead: 'Pick a floor to see what is there and what it is for.', rooms: [
        ['Reception and cafe', 'Say hello, collect your pass and get a coffee.', 'Ground floor'], ['The hall', 'A tall, bright room for up to 120, with a stage and a kitchen next door.', 'Ground floor'],
        ['Meeting rooms', 'Four rooms for six to twelve people, all with screens.', 'First floor'], ['Shared desks', 'Open space with fibre wifi, phone booths and a quiet corner.', 'Second floor'],
        ['Private offices', 'Lockable rooms for two to eight, month by month.', 'Third floor'], ['Roof terrace', 'Summer lunches and evening events, with a view of the river.', 'Roof']] },
      conference: { kicker: 'Plan your trip', title: 'Find your way around the venue', lead: 'Pick a room to see what happens there, and how to get from one to the next without missing a talk.', rooms: [
        ['Registration', 'Collect your badge and a coffee. The queue moves quickly and the doors open at half past eight.', 'Ground floor'], ['Main hall', 'Keynotes and the biggest talks, with live captions and seats for six hundred.', 'Ground floor'],
        ['Room B', 'The second track: twenty minute talks on engineering and data.', 'First floor'], ['Room C', 'The third track: product, research and design, with a hearing loop.', 'First floor'],
        ['Workshop room', 'Hands on sessions of two hours, thirty places each. Bring a laptop.', 'Second floor'], ['The courtyard', 'Lunch, coffee and the hallway track, with plenty of places to sit.', 'Open all day']] },
      seniors: { kicker: 'Look around', title: 'Find your way around the house', lead: 'Pick a room to see what happens there. Every one is open to visitors.', rooms: [
        ['Reception', 'Tea and a warm welcome. Someone is always on the desk.', '5 min'], ['The lounge', 'Armchairs, an open fire and the daily newspapers.', 'Open all day'],
        ['The garden room', 'Where Tuesday tea and sing along Fridays happen.', 'Open all day'], ['Dining room', 'Three meals a day, cooked here, with choices at every meal.', '8 to 6'],
        ['Bedrooms', 'Private rooms with ensuite bathrooms, furnished with your own things.', 'Ground and first floor'], ['The garden', 'Raised beds, benches and a path with handrails all the way round.', 'Open all day']] },
    };
    const P = PLAN[F.industry] || PLAN.gallery;
    const AREAS = ['a', 'b', 'c', 'd', 'e', 'f'];
    const shown = P.rooms.map((_, k) => `.bz-plan:has(input[value="${k}"]:checked) .bz-pi--${k}`).join(',\n        ');
    return {
      name: 'Clickable floor plan',
      blurb: 'A simple floor plan with six rooms you can pick, each opening its own note beside the plan: what it is, how long it takes and where to go next.',
      tags: ['floor-plan', 'map', 'rooms', 'visit', 'interactive', 'motion'], h: 860,
      build: (c) => h('section', {},
        h('div.al-container', {},
          head(P.kicker, P.title, P.lead),
          h('div.bz-plan', {},
            h('div.bz-plan__map', { role: 'radiogroup', 'aria-label': P.title }, P.rooms.map(([name], k) => h('label', { class: ['bz-rm', `bz-rm--${AREAS[k]}`] },
              h('input', { type: 'radio', name: c.id('room'), value: String(k), checked: k === 0 }),
              k === 0 ? icon('door-open', { size: 18 }) : h('span.bz-rm__n', {}, String(k)),
              h('span.bz-rm__t', {}, name)))),
            h('div.bz-plan__info', {}, P.rooms.map(([name, text, time], k) => h('div', { class: ['bz-pi', `bz-pi--${k}`] },
              h('p.bz-pi__n', {}, k === 0 ? 'Start here' : `Stop ${k}`),
              h('h3.bz-pi__t', {}, name),
              h('p.bz-pi__d', {}, text),
              h('p.bz-pi__meta', {}, icon('clock', { size: 16 }), h('span', {}, time)),
              h('p.bz-pi__next', {}, h('span', {}, 'Next'), P.rooms[(k + 1) % 6][0]))))))),
      css: `
        padding-block: var(--al-section-y);
        ${HEAD_CSS}
        .bz-plan { display: grid; gap: clamp(1.25rem, 4vw, 2.5rem); }
        .bz-plan__map { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(4.75rem, 1fr)); grid-template-areas: "a a b b c c" "a a d d e e" "f f d d e e"; padding: .5rem; border: .25rem solid var(--al-fg); border-radius: var(--al-radius-sm); background: var(--al-surface); }
        .bz-rm { position: relative; display: grid; align-content: center; justify-items: center; gap: .3rem; margin: -.0625rem; padding: .4rem; border: .125rem solid var(--al-border-strong); background: var(--al-bg); text-align: center; cursor: pointer; transition: background-color .25s, color .25s, scale .25s; }
        .bz-rm--a { grid-area: a; } .bz-rm--b { grid-area: b; } .bz-rm--c { grid-area: c; } .bz-rm--d { grid-area: d; } .bz-rm--e { grid-area: e; } .bz-rm--f { grid-area: f; }
        .bz-rm input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
        .bz-rm:hover { background: var(--al-accent-soft); }
        .bz-rm:has(input:checked) { z-index: 1; border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
        .bz-rm:has(input:focus-visible) { outline: .1875rem solid var(--al-ring); outline-offset: .15rem; z-index: 2; }
        .bz-rm__n { display: grid; place-items: center; width: 1.6rem; height: 1.6rem; border: var(--al-hair) solid currentColor; border-radius: 50%; font: 700 .8125rem/1 var(--al-font-display); }
        .bz-rm__t { font-size: .8125rem; font-weight: 600; line-height: 1.2; text-wrap: balance; }
        .bz-plan__info { display: grid; align-content: start; }
        .bz-pi { display: none; gap: .6rem; padding: clamp(1.1rem, 3vw, 1.75rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); }
        .bz-pi--0 { display: grid; }
        .bz-plan:has(input:not([value="0"]):checked) .bz-pi--0 { display: none; }
        ${shown} { display: grid; }
        .bz-pi__n { color: var(--al-accent-ink); font-size: .8125rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .bz-pi__t { font: 700 clamp(1.5rem, 1.2rem + 1.2vw, 2.1rem)/1.1 var(--al-font-display); }
        .bz-pi__d { color: var(--al-muted); max-width: 30rem; }
        .bz-pi__meta { display: flex; align-items: center; gap: .4rem; font-weight: 600; }
        .bz-pi__next { display: flex; gap: .6rem; align-items: baseline; padding-top: .75rem; border-top: var(--al-hair) solid var(--al-border); font-weight: 600; }
        .bz-pi__next span { color: var(--al-muted); font-size: .8125rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        @media (min-width: 48em) { .bz-plan { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); align-items: start; } .bz-plan__map { grid-template-rows: repeat(3, minmax(6.25rem, 1fr)); } .bz-rm__t { font-size: .9375rem; } }
      `,
      motion: `
        .bz-rm { animation: am-pop .6s cubic-bezier(.2, .7, .2, 1) both; }
        ${stagger('.bz-rm', 6, 0.08, 0.05)}
        .bz-pi { animation: am-rise .5s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-rm:has(input:checked)::after { content: ''; position: absolute; inset: -.125rem; border: .125rem solid var(--al-accent); animation: pl-pulse 1.8s ease-out infinite; pointer-events: none; }
        @keyframes pl-pulse { from { opacity: .8; scale: 1; } to { opacity: 0; scale: 1.12; } }`,
    };
  },
};

function price0() { return Math.max(10, Math.round(D.svc(0).price || 100)); }
