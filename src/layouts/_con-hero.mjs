// Construction: hero sections with real photographs. Photos come from the Unsplash catalog (credited in the markup).
// The photo pool follows the site's industry, so the same layout serves roofing, renovation, landscaping and more.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { checkList } from '../engine/parts.mjs';

const PHONE = { href: 'tel:+15550123456', text: '(555) 012 3456' };
const quoteBtn = (i = 0) => h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#quote' }, D.cta(i), icon('arrow-right'));
const callBtn = () => h('a.al-btn.al-btn--secondary.al-btn--lg', { href: PHONE.href }, icon('phone'), PHONE.text);

export default [
  {
    id: 'construction-hero-photo',
    pageLevel: true,
    name: 'Full photo with trust bar',
    blurb: 'A full-bleed site photo under a bold left-aligned headline, two actions and a trust bar for licences, years and warranty.',
    tags: ['photo', 'full-bleed', 'trust-bar', 'contractor'],
    build: () => h('section', {},
      h('div.al-onphoto.con-hero', {},
        photo({ theme: 'construction', n: 0, cls: 'al-photo--bg', sizes: '100vw', w: 1800, eager: true }),
        h('div.al-scrim.al-scrim--side', { 'aria-hidden': 'true' }),
        h('div.al-container.al-onphoto__body.con-hero__inner', {},
          h('p.al-kicker', {}, 'Licensed general contractor'),
          h('h1.al-h1.con-hero__title', {}, D.h1(0)),
          h('p.al-lead.con-hero__lead', {}, D.lead(0)),
          h('div.con-hero__actions', {}, quoteBtn(0), callBtn()),
          h('ul.con-hero__trust', {}, [['shield-check', 'Licensed and insured'], ['calendar-check', '25 years building'], ['award', '10 year warranty']].map(([ic, t]) =>
            h('li', {}, icon(ic, { size: 18 }), t)))))),
    css: `
      padding: 0;
      .con-hero { display: grid; align-items: end; min-height: clamp(34rem, 88vh, 52rem); padding-block: clamp(5rem, 12vw, 9rem) clamp(2.75rem, 5vw, 3.5rem); }
      .con-hero__inner { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: clamp(1rem, 2.2vw, 1.5rem); }
      .con-hero__title { max-width: 15ch; }
      .con-hero__lead { max-width: 36rem; }
      .con-hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .con-hero__trust { display: flex; flex-wrap: wrap; gap: .75rem 2rem; width: 100%; margin-top: clamp(1.25rem, 4vw, 2.5rem); padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); }
      .con-hero__trust li { display: inline-flex; align-items: center; gap: .55rem; font-size: .9375rem; font-weight: 600; }
      .con-hero__trust .al-icon { color: var(--al-accent-ink); }
    `,
  },
  {
    id: 'construction-hero-split',
    pageLevel: true,
    name: 'Split with floating stat',
    blurb: 'Headline and checklist on the left, a tall project photo on the right with a floating years-in-business card.',
    tags: ['split', 'photo', 'checklist', 'stat'],
    build: () => h('section', {},
      h('div.al-container.con-split', {},
        h('div.con-split__text', {},
          h('span.al-badge.al-badge--accent', {}, h('span.al-dot'), 'Booking projects for next season'),
          h('h1.al-h1.con-split__title', {}, D.h1(1)),
          h('p.al-lead', {}, D.lead(1)),
          checkList(['Fixed price quotes in writing', 'A named site manager on every job', 'Ten year structural warranty']),
          h('div.con-split__actions', {}, quoteBtn(1), h('a.al-btn.al-btn--ghost.al-btn--lg', { href: '#projects' }, 'See our work'))),
        h('div.con-split__media', {},
          photo({ theme: 'construction', n: 3, sizes: '(min-width: 62rem) 45vw, 100vw', eager: true }),
          h('div.al-card.con-split__stat', {}, h('b', {}, D.stat(0).v), h('span', {}, D.stat(0).l))))),
    css: `
      padding-block: clamp(2.5rem, 7vw, 6rem);
      .con-split { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .con-split__text { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .con-split__title { max-width: 16ch; }
      .con-split__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .con-split__media { position: relative; }
      .con-split__media .al-photo { --al-ratio: 4 / 3; }
      .con-split__stat { position: absolute; inset-inline-start: 1rem; inset-block-end: 2.75rem; display: grid; gap: .1rem; padding: .9rem 1.25rem; box-shadow: var(--al-shadow-lg); }
      .con-split__stat b { font: 700 clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)/1 var(--al-font-display); color: var(--al-accent-ink); }
      .con-split__stat span { color: var(--al-muted); font-size: .875rem; }
      @media (min-width: 62rem) {
        .con-split { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); }
        .con-split__media .al-photo { --al-ratio: 4 / 5; }
        .con-split__stat { inset-inline-start: -2rem; inset-block-end: 3.5rem; }
      }
    `,
  },
  {
    id: 'construction-hero-quote',
    pageLevel: true,
    name: 'Centered with quote bar',
    blurb: 'A centered headline over a site photo with a free-quote form that overlaps the bottom edge.',
    tags: ['centered', 'form', 'quote', 'photo'],
    build: (c) => h('section', {},
      h('div.al-onphoto.con-hq', {},
        photo({ theme: 'construction', n: 5, cls: 'al-photo--bg', sizes: '100vw', w: 1800, eager: true }),
        h('div.al-scrim.al-scrim--flat', { 'aria-hidden': 'true' }),
        h('div.al-container.al-onphoto__body.con-hq__inner', {},
          h('p.al-kicker', {}, 'Homes, extensions and commercial builds'),
          h('h1.al-h1.con-hq__title', {}, D.h1(1)),
          h('p.al-lead', {}, D.lead(1)))),
      h('div.al-container.con-hq__wrap', {},
        h('form.al-card.con-hq__form', { action: '#quote', method: 'post' },
          h('div.al-field', {}, h('label.al-label', { for: c.id('type') }, 'Project type'),
            h('select.al-select', { id: c.id('type'), name: 'type' }, ['New build', 'Extension', 'Renovation', 'Commercial fit-out'].map((o) => h('option', {}, o)))),
          h('div.al-field', {}, h('label.al-label', { for: c.id('zip') }, 'Postcode'),
            h('input.al-input', { id: c.id('zip'), name: 'postcode', type: 'text', autocomplete: 'postal-code', placeholder: 'e.g. 90210' })),
          h('div.al-field', {}, h('label.al-label', { for: c.id('phone') }, 'Phone'),
            h('input.al-input', { id: c.id('phone'), name: 'phone', type: 'tel', autocomplete: 'tel', placeholder: PHONE.text })),
          h('button.al-btn.al-btn--primary.al-btn--lg', { type: 'submit' }, 'Get my free quote')))),
    css: `
      padding-bottom: var(--al-section-y);
      .con-hq { display: grid; align-items: center; min-height: clamp(26rem, 64vh, 38rem); padding-block: clamp(4.5rem, 10vw, 7rem) clamp(5.5rem, 10vw, 7.5rem); text-align: center; }
      .con-hq__inner { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; gap: clamp(1rem, 2.4vw, 1.4rem); }
      .con-hq__title { max-width: 18ch; }
      .con-hq .al-photo__credit { inset-block: .75rem auto; }
      .con-hq__wrap { position: relative; z-index: 3; margin-top: calc(-1 * clamp(2.5rem, 5vw, 3.5rem)); }
      .con-hq__form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; padding: clamp(1.1rem, 3vw, 1.75rem); box-shadow: var(--al-shadow-lg); }
      @media (min-width: 40rem) { .con-hq__form { grid-template-columns: repeat(2, minmax(0, 1fr)); } .con-hq__form .al-btn { grid-column: 1 / -1; } }
      @media (min-width: 64rem) { .con-hq__form { grid-template-columns: repeat(3, minmax(0, 1fr)) auto; align-items: end; } .con-hq__form .al-btn { grid-column: auto; } }
    `,
  },
  {
    id: 'construction-hero-mosaic',
    pageLevel: true,
    name: 'Text with photo mosaic',
    blurb: 'Headline and actions beside a three-photo mosaic: one tall image and two stacked.',
    tags: ['mosaic', 'gallery', 'photo', 'split'],
    build: () => h('section', {},
      h('div.al-container.con-hm', {},
        h('div.con-hm__text', {},
          h('p.al-kicker', {}, 'Building since 1998'),
          h('h1.al-h1.con-hm__title', {}, D.h1(2)),
          h('p.al-lead', {}, D.lead(0)),
          h('div.con-hm__actions', {}, quoteBtn(1), h('a.al-btn.al-btn--ghost.al-btn--lg', { href: '#services' }, 'Our services')),
          h('p.con-hm__note', {}, icon('map-pin', { size: 16 }), D.area(0))),
        h('div.con-hm__grid', {},
          photo({ theme: 'construction', n: 1, cls: 'al-photo--fill', sizes: '(min-width: 62rem) 28vw, 50vw', eager: true }),
          photo({ theme: 'construction', n: 4, cls: 'al-photo--fill', sizes: '(min-width: 62rem) 24vw, 50vw' }),
          photo({ theme: 'construction', n: 6, cls: 'al-photo--fill', sizes: '(min-width: 62rem) 24vw, 50vw' })))),
    css: `
      padding-block: clamp(2.5rem, 7vw, 6rem);
      .con-hm { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .con-hm__text { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .con-hm__title { max-width: 14ch; }
      .con-hm__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .con-hm__note { display: inline-flex; align-items: center; gap: .5rem; color: var(--al-muted); font-size: .9375rem; }
      .con-hm__grid { display: grid; grid-template-columns: 1.1fr 1fr; grid-template-rows: repeat(2, clamp(9rem, 22vw, 15rem)); gap: .75rem; }
      .con-hm__grid > :first-child { grid-row: 1 / span 2; }
      @media (min-width: 62rem) { .con-hm { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); } .con-hm__grid { grid-template-rows: repeat(2, clamp(11rem, 18vw, 16rem)); } }
    `,
  },
  {
    id: 'construction-hero-stats',
    pageLevel: true,
    name: 'Photo with stat tiles',
    blurb: 'A dark site photo, a headline at the bottom left and four glass stat tiles that anchor the section.',
    tags: ['photo', 'stats', 'glass', 'trust'],
    build: () => h('section', {},
      h('div.al-onphoto.con-hs', {},
        photo({ theme: 'construction', n: 2, cls: 'al-photo--bg', sizes: '100vw', w: 1800, eager: true }),
        h('div.al-scrim', { 'aria-hidden': 'true' }),
        h('div.al-container.al-onphoto__body.con-hs__inner', {},
          h('div.con-hs__text', {},
            h('span.al-badge.al-badge--quiet', {}, icon('hard-hat', { size: 14 }), 'Commercial and residential'),
            h('h1.al-h1.con-hs__title', {}, D.h1(2)),
            h('div.con-hs__actions', {}, quoteBtn(0), h('a.al-btn.al-btn--ghost.al-btn--lg', { href: '#projects' }, 'Our projects'))),
          h('dl.con-hs__stats', {}, [0, 1, 2, 3].map((i) => { const s = D.stat(i); return h('div', {}, h('dt', {}, s.l), h('dd', {}, s.v)); }))))),
    css: `
      padding: 0;
      .con-hs { display: grid; align-items: end; min-height: clamp(34rem, 90vh, 54rem); padding-block: clamp(5rem, 12vw, 9rem) clamp(2.75rem, 5vw, 3.5rem); }
      .con-hs__inner { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(2rem, 6vw, 4rem); }
      .con-hs__text { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .con-hs__title { max-width: 16ch; }
      .con-hs__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .con-hs__stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; margin: 0; overflow: hidden; background: var(--al-border); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .con-hs__stats > div { display: flex; flex-direction: column-reverse; gap: .2rem; padding: clamp(.9rem, 2vw, 1.25rem); background: color-mix(in oklab, var(--al-bg) 62%, transparent); backdrop-filter: blur(12px); }
      .con-hs__stats dt { color: var(--al-muted); font-size: .875rem; }
      .con-hs__stats dd { margin: 0; font: 700 clamp(1.625rem, 1.1rem + 2vw, 2.75rem)/1.05 var(--al-font-display); }
      @media (min-width: 48rem) { .con-hs__stats { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
  },
  {
    id: 'construction-hero-stripe',
    pageLevel: true,
    name: 'Bold with hazard stripe',
    blurb: 'A heavy uppercase headline, a big phone number and a hazard-tape stripe along a machinery photo.',
    tags: ['bold', 'industrial', 'phone', 'stripe'],
    build: () => h('section', {},
      h('div.al-container.con-hx', {},
        h('div.con-hx__copy', {},
          h('p.con-hx__tag', {}, icon('construction', { size: 16 }), 'Now booking for next season'),
          h('h1.al-h1.con-hx__title', {}, D.h1(0)),
          h('p.al-lead', {}, D.lead(1)),
          h('div.con-hx__actions', {}, quoteBtn(0),
            h('a.con-hx__phone', { href: PHONE.href }, icon('phone', { size: 22 }), h('span', {}, h('small', {}, 'Call the office'), h('b', {}, PHONE.text))))),
        h('div.con-hx__media', {},
          photo({ theme: 'machinery', n: 0, cls: 'al-photo--flat', sizes: '(min-width: 62rem) 45vw, 100vw', eager: true }),
          h('div.con-hx__tape', { 'aria-hidden': 'true' })))),
    css: `
      padding-block: clamp(2.5rem, 7vw, 6rem);
      .con-hx { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .con-hx__copy { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .con-hx__tag { display: inline-flex; align-items: center; gap: .5rem; padding: .3rem .8rem; background: var(--al-accent); color: var(--al-accent-fg); font-size: .8125rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; border-radius: var(--al-radius-sm); }
      .con-hx__title { max-width: 12ch; text-transform: uppercase; letter-spacing: -.02em; }
      .con-hx__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
      .con-hx__actions .al-btn { max-width: 100%; white-space: normal; text-align: center; }
      .con-hx__phone { display: inline-flex; align-items: center; gap: .75rem; }
      .con-hx__phone .al-icon { color: var(--al-accent-ink); }
      .con-hx__phone span { display: grid; line-height: 1.2; }
      .con-hx__phone small { color: var(--al-muted); font-size: .8125rem; }
      .con-hx__phone b { font: 700 1.375rem/1.1 var(--al-font-display); }
      .con-hx__media { position: relative; overflow: hidden; border-radius: var(--al-radius); }
      .con-hx__media .al-photo { --al-ratio: 4 / 3; border-radius: 0; }
      .con-hx__tape { position: absolute; inset-inline: 0; inset-block-end: 0; z-index: 2; height: 1rem; background: repeating-linear-gradient(-45deg, var(--al-accent) 0 .9rem, var(--al-fg) .9rem 1.8rem); }
      .con-hx__media .al-photo__credit { inset-block-end: 1.5rem; }
      @media (min-width: 62rem) { .con-hx { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .con-hx__media .al-photo { --al-ratio: 1 / 1; } }
    `,
  },
];
