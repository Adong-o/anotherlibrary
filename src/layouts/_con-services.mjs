// Construction: services (photo cards, numbered list with sticky photo, overlay tiles, CSS-only tabs, price menu).
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { checkList } from '../engine/parts.mjs';
import { SVC_ICONS, head, HEAD_CSS, more, quoteBtn } from './_con-kit.mjs';

const six = [0, 1, 2, 3, 4, 5];
const tabCss = (n) => Array.from({ length: n }, (_, i) => `
      .con-sv__radio:nth-of-type(${i + 1}):checked ~ .con-sv__panels > :nth-child(${i + 1}) { display: grid; }
      .con-sv__radio:nth-of-type(${i + 1}):checked ~ .con-sv__tabs > :nth-child(${i + 1}) { background: var(--al-accent-soft); border-color: var(--al-accent); color: var(--al-accent-ink); }
      .con-sv__radio:nth-of-type(${i + 1}):focus-visible ~ .con-sv__tabs > :nth-child(${i + 1}) { outline: 2px solid var(--al-accent); outline-offset: 2px; }`).join('');

export default [
  {
    id: 'construction-services-cards',
    optional: ['con-head--center'],
    name: 'Photo cards',
    blurb: 'Six service cards, each with a project photo, an icon tile that overlaps the image, a short description and a quote link.',
    tags: ['cards', 'photo', 'grid', 'services'],
    build: () => h('section', {},
      h('div.al-container', {},
        head('What we do', D.h2(0), D.lead(1)),
        h('ul.con-sc__grid', {}, six.map((i) => { const s = D.svc(i); return h('li.al-card.al-card--interactive.con-sc__card', {},
          photo({ theme: 'construction', n: i + 1, sizes: '(min-width: 62rem) 30vw, (min-width: 40rem) 45vw, 100vw' }),
          h('div.con-sc__body', {}, h('span.al-ico.al-ico--solid', {}, icon(SVC_ICONS[i], { size: 20 })), h('h3.al-h4', {}, s.title), h('p.al-muted', {}, s.body), more())); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .con-sc__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(1rem, 2.4vw, 1.5rem); }
      .con-sc__card { display: grid; grid-template-rows: auto 1fr; padding: 0; overflow: hidden; }
      .con-sc__card .al-photo { --al-ratio: 3 / 2; border-radius: 0; }
      .con-sc__body { display: grid; align-content: start; justify-items: start; gap: .6rem; padding: clamp(1.1rem, 2.4vw, 1.5rem); }
      .con-sc__body .al-ico { margin-top: calc(-1 * clamp(2.1rem, 4vw, 2.6rem)); position: relative; z-index: 2; box-shadow: 0 0 0 4px var(--al-surface); }
      @media (min-width: 40rem) { .con-sc__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 62rem) { .con-sc__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
  },
  {
    id: 'construction-services-split',
    optional: ['con-head--center'],
    name: 'Numbered list with sticky photo',
    blurb: 'A tall photo that stays in view while a numbered list of six services scrolls beside it.',
    tags: ['sticky', 'list', 'numbered', 'photo'],
    build: () => h('section', {},
      h('div.al-container.con-ss', {},
        h('div.con-ss__media', {}, photo({ theme: 'construction', n: 7, sizes: '(min-width: 62rem) 40vw, 100vw' })),
        h('div.con-ss__main', {},
          head('Our services', D.h2(0), D.lead(1)),
          h('ol.con-ss__list', {}, six.map((i) => { const s = D.svc(i); return h('li', {}, h('span.con-ss__n', {}, String(i + 1).padStart(2, '0')), h('div', {}, h('h3.al-h4', {}, s.title), h('p.al-muted', {}, s.body))); })),
          h('div.con-ss__cta', {}, quoteBtn(0))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .con-ss { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      .con-ss__media .al-photo { --al-ratio: 16 / 10; }
      .con-ss__main .con-head { margin-bottom: clamp(1rem, 3vw, 1.75rem); }
      .con-ss__list li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 1.1rem; padding-block: 1.15rem; border-top: var(--al-hair) solid var(--al-border); }
      .con-ss__list li > div { display: grid; gap: .3rem; }
      .con-ss__n { min-width: 2.2rem; font: 700 1.125rem/1.4 var(--al-font-display); color: var(--al-accent-ink); }
      .con-ss__cta { padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border); }
      @media (min-width: 62rem) {
        .con-ss { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); }
        .con-ss__media { position: sticky; inset-block-start: 1.5rem; }
        .con-ss__media .al-photo { --al-ratio: 4 / 5; }
      }
    `,
  },
  {
    id: 'construction-services-tiles',
    name: 'Overlay photo tiles',
    blurb: 'Six full-photo tiles with a dark gradient, an icon, a title and a line of text laid over each image.',
    tags: ['tiles', 'overlay', 'photo', 'grid'],
    build: () => h('section', {},
      h('div.al-container', {},
        head('Services', D.h2(1), D.lead(0), { center: true }),
        h('ul.con-st__grid', {}, six.map((i) => { const s = D.svc(i); return h('li.al-onphoto.con-st__tile', {},
          photo({ theme: 'construction', n: i + 2, cls: 'al-photo--bg', sizes: '(min-width: 62rem) 30vw, (min-width: 40rem) 45vw, 100vw' }),
          h('div.al-scrim', { 'aria-hidden': 'true' }),
          h('div.al-onphoto__body.con-st__body', {}, h('span.al-ico.al-ico--solid', {}, icon(SVC_ICONS[i], { size: 20 })),
            h('h3.al-h4', {}, h('a.con-st__link', { href: '#quote' }, s.title)), h('p', {}, s.body))); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .con-st__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(.75rem, 2vw, 1.25rem); }
      .con-st__tile { display: grid; align-items: end; min-height: clamp(16rem, 30vw, 21rem); border-radius: var(--al-radius); }
      .con-st__body { display: grid; justify-items: start; gap: .5rem; padding: clamp(1.1rem, 2.4vw, 1.5rem) clamp(1.1rem, 2.4vw, 1.5rem) 2.6rem; }
      .con-st__body p { max-width: 30ch; color: var(--al-muted); font-size: .9375rem; }
      .con-st__link::after { content: ""; position: absolute; inset: 0; z-index: 2; }
      .con-st__tile:hover .al-photo > img { transform: scale(1.04); }
      .con-st__tile .al-photo > img { transition: transform .5s ease; }
      @media (min-width: 40rem) { .con-st__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 62rem) { .con-st__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
  },
  {
    id: 'construction-services-tabs',
    optional: ['con-head--center'],
    name: 'Tabs with photo panel',
    blurb: 'Pick a service from the list and its photo, description and checklist appear beside it. Pure CSS, no JavaScript.',
    tags: ['tabs', 'no-js', 'photo', 'showcase'],
    build: (c) => h('section', {},
      h('div.al-container', {},
        head('Services', D.h2(0), D.lead(1)),
        h('div.con-sv', {},
          [0, 1, 2, 3, 4].map((i) => h('input.al-sr.con-sv__radio', { type: 'radio', name: c.id('svc'), id: c.id('t' + i), checked: i === 0, 'aria-label': D.svc(i).title })),
          h('div.con-sv__tabs', {}, [0, 1, 2, 3, 4].map((i) => h('label.con-sv__tab', { for: c.id('t' + i) }, icon(SVC_ICONS[i], { size: 18 }), h('span', {}, D.svc(i).title)))),
          h('div.con-sv__panels', {}, [0, 1, 2, 3, 4].map((i) => { const s = D.svc(i); return h('article.con-sv__panel', {},
            photo({ theme: 'construction', n: i * 2 + 1, sizes: '(min-width: 62rem) 40vw, 100vw' }),
            h('div.con-sv__text', {}, h('h3.al-h3', {}, s.title), h('p.al-muted', {}, s.body), checkList(['Fixed price quote', 'Licensed crews', 'Cleared and inspected']), more('Ask about this service'))); }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .con-sv { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
      .con-sv__tabs { display: flex; gap: .5rem; overflow-x: auto; padding-bottom: .25rem; scrollbar-width: thin; }
      .con-sv__tab { display: inline-flex; flex: none; align-items: center; gap: .55rem; padding: .65rem 1rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius-btn); background: var(--al-surface); font-weight: 600; font-size: .9375rem; cursor: pointer; white-space: nowrap; }
      .con-sv__tab:hover { border-color: var(--al-border-strong); }
      .con-sv__panel { display: none; grid-template-columns: minmax(0, 1fr); gap: clamp(1.25rem, 3vw, 2.5rem); align-items: center; }
      .con-sv__panel .al-photo { --al-ratio: 16 / 10; }
      .con-sv__text { display: grid; justify-items: start; gap: 1rem; }
      ${tabCss(5)}
      @media (min-width: 62rem) {
        .con-sv { grid-template-columns: 18rem minmax(0, 1fr); gap: clamp(1.5rem, 3vw, 2.5rem); align-items: start; }
        .con-sv__tabs { flex-direction: column; overflow: visible; }
        .con-sv__tab { width: 100%; border-radius: var(--al-radius-sm); }
        .con-sv__panel { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); }
      }
    `,
  },
  {
    id: 'construction-services-menu',
    optional: ['con-head--center'],
    name: 'Price list with photo banner',
    blurb: 'A wide photo banner above a service menu with starting prices and quote links, laid out like a price list.',
    tags: ['price-list', 'menu', 'banner', 'photo'],
    build: () => h('section', {},
      h('div.al-container', {},
        head('Services and pricing', D.h2(0), D.lead(0)),
        photo({ theme: 'construction', n: 9, cls: 'con-sm__banner', sizes: '(min-width: 86rem) 1200px, 100vw' }),
        h('ul.con-sm__list', {}, six.map((i) => { const s = D.svc(i); return h('li', {},
          h('span.al-ico', {}, icon(SVC_ICONS[i], { size: 20 })),
          h('div.con-sm__text', {}, h('h3.al-h4', {}, s.title), h('p.al-muted', {}, s.body)),
          h('p.con-sm__price', {}, h('small', {}, 'From'), h('b', {}, ['$2,400', '$8,900', '$1,200', '$3,600', '$450', '$600'][i])),
          h('a.al-btn.al-btn--secondary.al-btn--sm', { href: '#quote' }, 'Quote')); })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .con-sm__banner { --al-ratio: 21 / 9; margin-bottom: clamp(1.25rem, 3vw, 2rem); }
      .con-sm__list li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .75rem 1rem; padding-block: 1.1rem; border-top: var(--al-hair) solid var(--al-border); }
      .con-sm__list li:last-child { border-bottom: var(--al-hair) solid var(--al-border); }
      .con-sm__text { display: grid; gap: .2rem; }
      .con-sm__price { grid-column: 2; display: flex; align-items: baseline; gap: .4rem; }
      .con-sm__price small { color: var(--al-muted); }
      .con-sm__price b { font: 700 1.25rem/1 var(--al-font-display); }
      .con-sm__list li .al-btn { grid-column: 2; justify-self: start; }
      @media (min-width: 48rem) {
        .con-sm__banner { --al-ratio: 3 / 1; }
        .con-sm__list li { grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 1.25rem; }
        .con-sm__price, .con-sm__list li .al-btn { grid-column: auto; }
        .con-sm__price { min-width: 7rem; justify-content: flex-end; }
      }
    `,
  },
];
