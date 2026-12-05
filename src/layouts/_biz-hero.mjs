// Business kit: hero sections. Each entry is (flavor) => layout; _biz-flavors.mjs registers them per industry.
// Classes are written "bz-*" and renamed to the family prefix. Static CSS is complete on its own; motion lives in `motion`.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { words, wordMotion, ticker, TICKER_CSS, TICKER_MOTION, ratingLine, RATING_CSS, openChip, OPEN_CSS, bookBtn, linkBtn, motif, motifRule, motifMove, ADDRESS, PHONE, SLOTS, slotsFor, vocab, money, mins } from './_biz-kit.mjs';

/** Headline size that always fits its column: the column is a size container and about twelve capital letters must fit its width. */
export const FIT = (F, max, min = '1.75rem') => `clamp(${min}, ${F.caps ? 9 : 11.5}cqi, ${max})`;
const actions = (a = 0) => h('div.bz-hero__actions', {}, bookBtn(a, '.al-btn--lg'), linkBtn(D.sells.see, '#services', '.al-btn--lg'));
const TEXT_RISE = (from = 0.3) => `
  .bz-hero__text > :not(.bz-hero__title) { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; animation-delay: ${from}s; }
  .bz-hero__text > :nth-child(n + 4) { animation-delay: ${from + 0.12}s; }
  .bz-hero__text > :nth-child(n + 5) { animation-delay: ${from + 0.24}s; }`;

export default {
  'hero-marquee': (F) => ({
    name: 'Poster with ticker',
    blurb: 'A poster headline that rises word by word beside two overlapping photos, with a ticker of the services scrolling underneath.',
    tags: ['hero', 'ticker', 'poster', 'photos', 'motion'], h: 860, pageLevel: true,
    build: () => h('section', {},
      h('div.al-container.bz-hero', {},
        h('div.bz-hero__text', {},
          h('p.al-kicker', {}, D.kicker),
          h('h1.al-h1.bz-hero__title', {}, words(D.h1(0))),
          h('p.al-lead', {}, D.lead(0)),
          actions(0), ratingLine()),
        h('div.bz-hero__media', {},
          photo({ theme: 'portrait', n: 1, cls: 'bz-hero__a', sizes: '(min-width: 62rem) 40vw, 90vw', w: 1000, eager: true }),
          photo({ theme: 'portrait', n: 9, cls: 'bz-hero__b', sizes: '(min-width: 62rem) 18vw, 40vw', w: 600, eager: true }),
          h('div.al-card.bz-hero__badge', {}, h('b', {}, D.stat(0).v), h('span', {}, D.stat(0).l)))),
      ticker(6)),
    css: `
      padding-block: clamp(1rem, 3vw, 2rem) 0;
      .bz-hero { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; padding-block: clamp(1.5rem, 5vw, 4rem); }
      .bz-hero__text { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .bz-hero__text { container-type: inline-size; }
      .bz-hero__title { font-size: ${FIT(F, '6.25rem')}; line-height: .95; letter-spacing: -.025em; max-width: 100%; }
      .bz-hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .bz-hero__media { position: relative; padding-bottom: 14%; }
      .bz-hero__a { --al-ratio: 4 / 5; width: 82%; margin-inline-start: auto; }
      .bz-hero__b { --al-ratio: 1; position: absolute; inset-inline-start: 0; inset-block-end: 0; width: 44%; border: .4rem solid var(--al-bg); }
      .bz-hero__badge { position: absolute; inset-inline-end: 0; inset-block-start: 8%; display: grid; gap: .1rem; padding: .85rem 1.1rem; background: var(--al-bg); border: var(--al-hair) solid var(--al-border-strong); box-shadow: var(--al-shadow-lg); }
      .bz-hero__badge b { font: 700 clamp(1.5rem, 1.2rem + 1vw, 2.1rem)/1 var(--al-font-display); color: var(--al-accent-ink); }
      .bz-hero__badge span { color: var(--al-muted); font-size: .8125rem; }
      ${RATING_CSS}${TICKER_CSS}
      @media (min-width: 62em) { .bz-hero { grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr); } }
    `,
    motion: `${wordMotion('.bz-hero__title')}${TEXT_RISE()}
      .bz-hero__a { animation: wipe 1.1s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-hero__b { animation: am-pop .8s .55s cubic-bezier(.2, .7, .2, 1) both, am-float 7s 1.5s ease-in-out infinite; }
      .bz-hero__badge { animation: am-pop .7s .85s both, am-float 9s 1.6s ease-in-out infinite; }
      ${TICKER_MOTION}`,
  }),

  'hero-stamp': (F) => {
    // The ring's words come from the trade's own copy, read when the design is built (not when this file loads, which would be the default trade).
    const ring = () => (D.area(0) + ' · ' + D.area(1) + ' · ').toUpperCase().repeat(3).slice(0, 30);
    return {
      name: 'Split with a turning stamp',
      blurb: 'Headline, checklist and actions beside a tall photo wearing a slowly turning round stamp of the shop\'s promises.',
      tags: ['hero', 'split', 'stamp', 'badge', 'motion'], h: 800, pageLevel: true,
      build: () => {
        const text = ring();
        return h('section', {},
          h('div.al-container.bz-hero', {},
            h('div.bz-hero__text', {},
              openChip(),
              h('h1.al-h1.bz-hero__title', {}, words(D.h1(1))),
              h('p.al-lead', {}, D.lead(1)),
              h('ul.bz-hero__list', {}, [0, 1, 2].map((i) => h('li', {}, icon('check', { size: 18 }), D.area(i)))),
              actions(1)),
            h('div.bz-hero__media', {},
              photo({ theme: 'portrait', n: 2, sizes: '(min-width: 62rem) 42vw, 90vw', w: 1100, eager: true }),
              h('div.bz-stamp', { role: 'img', 'aria-label': `${D.area(0)}. ${D.area(1)}.` },
                h('div.bz-stamp__ring', { 'aria-hidden': 'true', style: `--n: ${text.length}` }, [...text].map((ch, i) => h('span', { style: `--i: ${i}` }, ch))),
                h('span.bz-stamp__core', { 'aria-hidden': 'true' }, icon('sparkles', { size: 28 }))))));
      },
      css: `
        padding-block: clamp(2rem, 6vw, 5rem);
        .bz-hero { display: grid; gap: clamp(2.5rem, 6vw, 4rem); align-items: center; }
        .bz-hero__text { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
        .bz-hero__text { container-type: inline-size; }
        .bz-hero__title { font-size: ${FIT(F, '5.25rem')}; line-height: .98; letter-spacing: -.02em; max-width: 100%; }
        .bz-hero__list { display: grid; gap: .5rem; font-weight: 600; }
        .bz-hero__list li { display: flex; align-items: center; gap: .6rem; }
        .bz-hero__list .al-icon { color: var(--al-accent-ink); }
        .bz-hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
        .bz-hero__media { position: relative; margin-bottom: 2rem; }
        .bz-hero__media .al-photo { --al-ratio: 4 / 5; border-radius: var(--al-radius); }
        .bz-stamp { position: absolute; inset-inline-start: -.5rem; inset-block-end: -2rem; width: 8.5rem; aspect-ratio: 1; display: grid; place-items: center; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); }
        .bz-stamp__ring { position: absolute; inset: 0; font: 700 .6875rem/1 var(--al-font-body); letter-spacing: 0; }
        .bz-stamp__ring span { position: absolute; inset: .55rem; text-align: center; transform: rotate(calc(var(--i) * 360deg / var(--n))); }
        .bz-stamp__core { display: grid; place-items: center; width: 3.5rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-bg); color: var(--al-accent-ink); }
        ${OPEN_CSS}
        @media (min-width: 62em) { .bz-hero { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); } .bz-stamp { inset-inline-start: -2.75rem; width: 10rem; } }
      `,
      motion: `${wordMotion('.bz-hero__title')}${TEXT_RISE(0.25)}
        .bz-hero__media .al-photo { animation: wipe 1.1s cubic-bezier(.2, .7, .2, 1) both; }
        .bz-stamp { animation: am-pop .8s .7s both; }
        .bz-stamp__ring { animation: spin-slow 22s linear infinite; }
        .bz-open__dot { animation: ping 2.2s ease-out infinite; }`,
    };
  },

  'hero-ticket': (F) => ({
    name: 'Booking ticket',
    blurb: 'The hero is a ticket: a photo and headline on one side, next free times and a price on the stub, split by a perforation.',
    tags: ['hero', 'ticket', 'booking', 'slots', 'motion'], h: 760, pageLevel: true,
    build: () => h('section', {},
      h('div.al-container', {},
        h('div.bz-ticket', {},
          h('div.bz-ticket__main', {},
            photo({ theme: 'portrait', n: 4, cls: 'bz-ticket__ph', sizes: '(min-width: 62rem) 40vw, 90vw', w: 1000, eager: true }),
            h('div.bz-ticket__text', {},
              h('p.al-kicker', {}, D.kicker),
              h('h1.al-h1.bz-hero__title', {}, D.h1(2)),
              h('p.al-lead', {}, D.lead(1)))),
          h('div.bz-ticket__stub', {},
            h('p.bz-ticket__label', {}, vocab(F).slots),
            h('ul.bz-slots', {}, slotsFor(F).map((t) => h('li', {}, h('a.bz-slot', { href: '#book' }, t)))),
            h('div.bz-ticket__price', {}, h('span.al-muted', {}, 'From'), h('b', {}, money(D.svc(5).price || D.svc(0).price) || D.svc(0).title)),
            bookBtn(0, '.al-btn--block'),
            h('p.al-small.al-muted', {}, D.area(0)))))),
    css: `
      padding-block: clamp(2rem, 6vw, 5rem);
      .bz-ticket { display: grid; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); overflow: hidden; box-shadow: var(--al-shadow-lg); }
      .bz-ticket__main { display: grid; }
      .bz-ticket__ph { --al-ratio: 16 / 10; }
      .bz-ticket__text { display: grid; gap: .9rem; justify-items: start; padding: clamp(1.25rem, 3vw, 2.25rem); }
      .bz-ticket__text { container-type: inline-size; }
      .bz-hero__title { font-size: ${FIT(F, '4rem')}; line-height: 1; letter-spacing: -.02em; max-width: 100%; }
      .bz-ticket__stub { position: relative; display: grid; gap: 1rem; align-content: center; padding: clamp(1.25rem, 3vw, 2rem); border-top: .125rem dashed var(--al-border-strong); background: var(--al-surface-2); }
      .bz-ticket__stub::before, .bz-ticket__stub::after { content: ''; position: absolute; inset-block-start: -.9rem; width: 1.6rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-bg); border: var(--al-border-w) solid var(--al-border-strong); }
      .bz-ticket__stub::before { inset-inline-start: -.8rem; }
      .bz-ticket__stub::after { inset-inline-end: -.8rem; }
      .bz-ticket__label { font-size: .8125rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--al-muted); }
      .bz-slots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; }
      .bz-slot { display: grid; place-items: center; min-height: 2.75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-weight: 700; font-variant-numeric: tabular-nums; background: var(--al-bg); transition: background-color .2s, border-color .2s, color .2s; }
      .bz-slot:hover { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .bz-ticket__price { display: flex; align-items: baseline; gap: .5rem; }
      .bz-ticket__price b { font: 700 clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)/1 var(--al-font-display); color: var(--al-accent-ink); }
      @media (min-width: 62em) {
        .bz-ticket { grid-template-columns: minmax(0, 1.5fr) minmax(0, .8fr); }
        .bz-ticket__main { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); align-items: stretch; }
        .bz-ticket__ph { --al-ratio: auto; height: 100%; }
        .bz-ticket__text { align-content: center; }
        .bz-ticket__stub { border-top: 0; border-inline-start: .125rem dashed var(--al-border-strong); }
        .bz-ticket__stub::before, .bz-ticket__stub::after { inset-inline: auto; inset-inline-start: -.8rem; }
        .bz-ticket__stub::before { inset-block-start: -.8rem; }
        .bz-ticket__stub::after { inset-block-start: auto; inset-block-end: -.8rem; }
      }
    `,
    motion: `
      .bz-ticket { animation: rise .9s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-ticket__ph img { animation: drift-zoom 18s ease-in-out infinite alternate; }
      @keyframes drift-zoom { to { scale: 1.1; } }
      .bz-slot { animation: am-pop .5s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-slots li:nth-child(1) .bz-slot { animation-delay: .5s; } .bz-slots li:nth-child(2) .bz-slot { animation-delay: .6s; } .bz-slots li:nth-child(3) .bz-slot { animation-delay: .7s; }
      .bz-slots li:nth-child(4) .bz-slot { animation-delay: .8s; } .bz-slots li:nth-child(5) .bz-slot { animation-delay: .9s; } .bz-slots li:nth-child(6) .bz-slot { animation-delay: 1s; }`,
  }),

  'hero-curtain': (F) => ({
    name: 'Curtain reveal with info bar',
    blurb: 'A full photograph opens like a curtain behind a centered headline, with hours, address and phone in a bar along the bottom.',
    tags: ['hero', 'full-bleed', 'reveal', 'info-bar', 'motion'], h: 820, pageLevel: true,
    build: () => h('section', {},
      h('div.al-onphoto.bz-hero', {},
        photo({ theme: 'portrait', n: 6, cls: 'al-photo--bg bz-hero__bg', sizes: '100vw', w: 1800, eager: true }),
        h('div.al-scrim', { 'aria-hidden': 'true' }),
        h('div.al-container.al-onphoto__body.bz-hero__inner', {},
          h('p.al-kicker', {}, D.kicker),
          h('h1.al-h1.bz-hero__title', {}, words(D.h1(0))),
          h('p.al-lead', {}, D.lead(1)),
          h('div.bz-hero__actions', {}, bookBtn(0, '.al-btn--lg'), linkBtn(PHONE.text, PHONE.href, '.al-btn--lg')),
          h('dl.bz-bar', {},
            h('div', {}, h('dt', {}, icon('clock', { size: 18 }), 'Today'), h('dd', {}, D.hours(0).time)),
            h('div', {}, h('dt', {}, icon('map-pin', { size: 18 }), 'Find us'), h('dd', {}, ADDRESS.line)),
            h('div', {}, h('dt', {}, icon('phone', { size: 18 }), 'Call'), h('dd', {}, PHONE.text)))))),
    css: `
      padding: 0;
      .bz-hero { display: grid; align-items: end; min-height: clamp(34rem, 90vh, 54rem); padding-block: clamp(5rem, 12vw, 9rem) clamp(1.5rem, 4vw, 2.5rem); }
      .bz-hero__inner { display: grid; justify-items: center; gap: clamp(1rem, 2.2vw, 1.5rem); text-align: center; }
      .bz-hero__inner { container-type: inline-size; }
      .bz-hero__title { font-size: ${FIT(F, '6.5rem')}; line-height: .94; letter-spacing: -.03em; max-width: 100%; }
      .bz-hero__inner .al-lead { max-width: 38rem; }
      .bz-hero__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
      .bz-bar { display: grid; width: 100%; margin-top: clamp(1.5rem, 4vw, 3rem); border-top: var(--al-hair) solid color-mix(in oklab, currentColor 35%, transparent); text-align: start; }
      .bz-bar > div { display: grid; gap: .2rem; padding-block: .9rem; border-bottom: var(--al-hair) solid color-mix(in oklab, currentColor 20%, transparent); }
      .bz-bar dt { display: flex; align-items: center; gap: .5rem; font-size: .75rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; opacity: .8; }
      .bz-bar dd { font-weight: 600; font-size: 1.0625rem; }
      @media (min-width: 48em) { .bz-bar { grid-template-columns: repeat(3, 1fr); gap: 2rem; } .bz-bar > div { border-bottom: 0; } }
    `,
    motion: `${wordMotion('.bz-hero__title')}
      .bz-hero__bg { animation: open-up 1.4s cubic-bezier(.2, .7, .2, 1) both; }
      @keyframes open-up { from { clip-path: inset(18% 12% 18% 12% round 1.5rem); } }
      .bz-hero__inner > :not(.bz-hero__title) { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; animation-delay: .55s; }
      .bz-hero__inner > :nth-child(n + 4) { animation-delay: .7s; } .bz-hero__inner > :nth-child(n + 5) { animation-delay: .85s; }
      .bz-hero__bg img { animation: drift-zoom 22s ease-in-out infinite alternate; }
      @keyframes drift-zoom { to { scale: 1.08; } }`,
  }),

  'hero-collage': (F) => ({
    name: 'Tilted collage with stickers',
    blurb: 'Three tilted photographs pinned like a mood board, with a rating sticker and an open-now chip, beside a confident headline.',
    tags: ['hero', 'collage', 'stickers', 'tilt', 'motion'], h: 820, pageLevel: true,
    build: () => h('section', {},
      h('div.al-container.bz-hero', {},
        h('div.bz-hero__text', {},
          openChip(),
          h('h1.al-h1.bz-hero__title', {}, words(D.h1(2))),
          h('p.al-lead', {}, D.lead(0)),
          actions(1)),
        h('div.bz-collage', {},
          photo({ theme: 'portrait', n: 0, cls: 'bz-collage__a', sizes: '(min-width: 62rem) 26vw, 60vw', w: 900, eager: true }),
          photo({ theme: 'portrait', n: 3, cls: 'bz-collage__b', sizes: '(min-width: 62rem) 22vw, 50vw', w: 800, eager: true }),
          photo({ theme: 'portrait', n: 7, cls: 'bz-collage__c', sizes: '(min-width: 62rem) 18vw, 40vw', w: 700, eager: true }),
          h('div.bz-sticker', {}, h('b', {}, D.stat(1).v), h('span', {}, D.stat(1).l))))),
    css: `
      padding-block: clamp(2rem, 6vw, 5rem);
      .bz-hero { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; overflow-x: clip; }
      .bz-hero__text { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .bz-hero__text { container-type: inline-size; }
      .bz-hero__title { font-size: ${FIT(F, '5.5rem')}; line-height: .96; letter-spacing: -.025em; max-width: 100%; }
      .bz-hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .bz-collage { position: relative; min-height: clamp(21rem, 80vw, 34rem); }
      .bz-collage .al-photo { position: absolute; border: .45rem solid var(--al-bg); box-shadow: var(--al-shadow-lg); transition: rotate .4s cubic-bezier(.2, .7, .2, 1), scale .4s; }
      .bz-collage__a { --al-ratio: 4 / 5; inset-inline-start: 4%; inset-block-start: 0; width: 56%; rotate: -4deg; z-index: 2; }
      .bz-collage__b { --al-ratio: 1; inset-inline-end: 0; inset-block-start: 12%; width: 44%; rotate: 5deg; z-index: 1; }
      .bz-collage__c { --al-ratio: 4 / 3; inset-inline-end: 12%; inset-block-end: 0; width: 50%; rotate: -2deg; z-index: 3; }
      .bz-collage .al-photo:hover { rotate: 0deg; scale: 1.03; z-index: 4; }
      .bz-sticker { position: absolute; inset-inline-start: 0; inset-block-end: 6%; z-index: 5; display: grid; place-content: center; gap: .1rem; width: 6.5rem; aspect-ratio: 1; padding: .5rem; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); text-align: center; rotate: -10deg; box-shadow: var(--al-shadow); }
      .bz-sticker b { font: 700 1.5rem/1 var(--al-font-display); }
      .bz-sticker span { font-size: .6875rem; line-height: 1.2; font-weight: 600; }
      ${OPEN_CSS}
      @media (min-width: 62em) { .bz-hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
    `,
    motion: `${wordMotion('.bz-hero__title')}${TEXT_RISE(0.3)}
      .bz-collage__a { animation: am-pop .9s .2s both, am-float 8s 1.4s ease-in-out infinite; }
      .bz-collage__b { animation: am-pop .9s .4s both, am-float 10s 1.6s ease-in-out infinite reverse; }
      .bz-collage__c { animation: am-pop .9s .6s both, am-float 9s 1.8s ease-in-out infinite; }
      .bz-sticker { animation: am-pop .7s .9s both, wiggle 6s 2s ease-in-out infinite; }
      .bz-open__dot { animation: ping 2.2s ease-out infinite; }`,
  }),

  'hero-status': (F) => ({
    name: 'Editorial with live status',
    blurb: 'A giant editorial headline with an open-now chip, then a letterboxed photo that drifts slowly under a row of numbers.',
    tags: ['hero', 'editorial', 'status', 'letterbox', 'motion'], h: 880, pageLevel: true,
    build: () => h('section', {},
      h('div.al-container.bz-hero', {},
        h('div.bz-hero__top', {}, openChip(), h('p.al-kicker', {}, D.kicker)),
        h('h1.al-h1.bz-hero__title', {}, words(D.h1(1))),
        h('div.bz-hero__row', {}, h('p.al-lead', {}, D.lead(0)), actions(0)),
        photo({ theme: 'portrait', n: 8, cls: 'bz-hero__wide', sizes: '100vw', w: 1800, eager: true }),
        h('dl.bz-hero__stats', {}, [0, 1, 2, 3].map((i) => h('div', {}, h('dd', {}, D.stat(i).v), h('dt', {}, D.stat(i).l)))))),
    css: `
      padding-block: clamp(2rem, 6vw, 5rem);
      .bz-hero { display: grid; gap: clamp(1.25rem, 3vw, 2rem); }
      .bz-hero__top { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.25rem; }
      .bz-hero { container-type: inline-size; }
      .bz-hero__title { font-size: ${FIT(F, '9.5rem')}; line-height: .9; letter-spacing: -.04em; max-width: 100%; }
      .bz-hero__row { display: grid; gap: 1.25rem; align-items: end; }
      .bz-hero__row .al-lead { max-width: 34rem; }
      .bz-hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .bz-hero__wide { --al-ratio: 16 / 10; border-radius: var(--al-radius); }
      .bz-hero__stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem 1.5rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .bz-hero__stats div { display: flex; flex-direction: column-reverse; gap: .15rem; }
      .bz-hero__stats dd { font: 700 clamp(1.5rem, 1.1rem + 1.6vw, 2.4rem)/1 var(--al-font-display); }
      .bz-hero__stats dt { color: var(--al-muted); font-size: .875rem; }
      ${OPEN_CSS}
      @media (min-width: 48em) { .bz-hero__wide { --al-ratio: 21 / 9; } .bz-hero__row { grid-template-columns: 1fr auto; } .bz-hero__stats { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `${wordMotion('.bz-hero__title', 0.07)}
      .bz-hero__top, .bz-hero__row { animation: rise .8s .4s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-hero__wide { animation: wipe 1.2s .5s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-hero__wide img { animation: drift-zoom 26s ease-in-out infinite alternate; }
      @keyframes drift-zoom { from { scale: 1.02; } to { scale: 1.14; translate: -2% -1.5%; } }
      .bz-hero__stats div { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-hero__stats div:nth-child(1) { animation-delay: .9s; } .bz-hero__stats div:nth-child(2) { animation-delay: 1s; } .bz-hero__stats div:nth-child(3) { animation-delay: 1.1s; } .bz-hero__stats div:nth-child(4) { animation-delay: 1.2s; }
      .bz-open__dot { animation: ping 2.2s ease-out infinite; }`,
  }),

  'hero-stripes': (F) => ({
    name: 'Centered with sliding stripes',
    blurb: 'A centered headline over a round photograph, framed by bands of the shop\'s own pattern that slide slowly sideways.',
    tags: ['hero', 'centered', 'pattern', 'round-photo', 'motion'], h: 800, pageLevel: true,
    build: () => h('section', {},
      motif(),
      h('div.al-container.bz-hero', {},
        h('div.bz-hero__orb', {}, photo({ theme: 'portrait', n: 5, sizes: '(min-width: 48rem) 22rem, 70vw', w: 800, eager: true })),
        h('p.al-kicker', {}, D.kicker),
        h('h1.al-h1.bz-hero__title', {}, words(D.h1(0))),
        h('p.al-lead', {}, D.lead(1)),
        h('div.bz-hero__actions', {}, bookBtn(0, '.al-btn--lg'), linkBtn(D.sells.see, '#services', '.al-btn--lg')),
        ratingLine()),
      motif()),
    css: `
      padding: 0;
      ${motifRule(F.motif)}
      .bz-motif { height: clamp(.9rem, 2.4vw, 1.5rem); }
      .bz-hero { display: grid; justify-items: center; gap: clamp(1rem, 2.2vw, 1.5rem); padding-block: clamp(2.5rem, 7vw, 5.5rem); text-align: center; }
      .bz-hero__orb { margin-block-end: 1.5rem; }
      /* Only the picture is round, so the photo credit can sit under the circle instead of being cut off by it. */
      .bz-hero__orb .al-photo { --al-ratio: 1; width: clamp(11rem, 34vw, 17rem); overflow: visible; border-radius: 0; background: none; }
      .bz-hero__orb .al-photo > img { box-sizing: border-box; border-radius: 50%; border: .5rem solid var(--al-bg); outline: var(--al-border-w) solid var(--al-border-strong); box-shadow: var(--al-shadow-lg); background: linear-gradient(135deg, var(--al-surface-2), var(--al-border)); }
      .bz-hero__orb .al-photo__credit { inset-block: calc(100% + .5rem) auto; inset-inline: 0; width: max-content; max-width: 100%; margin-inline: auto; }
      .bz-hero { container-type: inline-size; }
      .bz-hero__title { font-size: ${FIT(F, '6rem')}; line-height: .95; letter-spacing: -.03em; max-width: 100%; }
      .bz-hero .al-lead { max-width: 38rem; }
      .bz-hero__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
      ${RATING_CSS}
    `,
    motion: `${wordMotion('.bz-hero__title')}
      ${motifMove(F.motif, 5)}
      .bz-hero__orb { animation: am-pop .9s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-hero > :not(.bz-hero__orb):not(.bz-hero__title) { animation: rise .8s .45s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-hero > :nth-child(n + 4) { animation-delay: .6s; } .bz-hero > :nth-child(n + 5) { animation-delay: .75s; }`,
  }),
};
