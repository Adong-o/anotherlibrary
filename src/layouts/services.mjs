// Services for studios, firms and local businesses: numbered list, photo cards, package tiers, accordion with contact card.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar, checkList } from '../engine/parts.mjs';

const HEAD = '.svc-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .svc-head { display: grid; gap: 1rem; max-width: 42rem; } .svc-head > * { margin: 0; }';
const CENTER = '.svc-head--center { justify-items: center; margin-inline: auto; text-align: center; }';
const head = (i, center) => h('header.svc-head', { class: center ? 'svc-head--center' : undefined }, h('h2.al-h2', {}, T.sec('services', i)), h('p.al-lead', {}, T.secLead('services', i)));
const SERVICES = [['Strategy and research', ['Workshops', 'Audits']], ['Brand and identity', ['Logo', 'Guidelines']], ['Websites and apps', ['Design', 'Build']], ['Content and photography', ['Shoots', 'Copy']], ['Launch and growth', ['SEO', 'Campaigns']]];
const CARDS = [['interior', 0, 'Interior design', 'From $2,400'], ['architecture', 1, 'Architecture and plans', 'From $4,800'], ['renovation', 2, 'Renovation and build', 'From $9,500']];
const PACKS = [['Starter', '$149', 'one visit', ['Site assessment', 'Written report', 'Fixed quote'], false], ['Standard', '$449', 'per project', ['Everything in Starter', 'Design and drawings', 'Project manager', 'Two revisions'], true], ['Premium', '$1,290', 'per project', ['Everything in Standard', 'On-site supervision', 'Priority scheduling', 'Aftercare for a year'], false]];
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .07s; } ${sel}:nth-child(3) { animation-delay: .14s; } ${sel}:nth-child(4) { animation-delay: .21s; } ${sel}:nth-child(5) { animation-delay: .28s; }`;

export default [
  {
    id: 'services-numbered-list', name: 'Numbered service list',
    blurb: 'Five services as large rows: index number, name in display type, a short description and tags, with an arrow that nudges on hover. Agency-style and typographic, no icons or cards.',
    tags: ['list', 'numbered', 'agency', 'typographic'],
    build: () => h('section', {}, h('div.al-container.svc-wrap', {}, head(1, false),
      h('ol.svc-rows', {}, SERVICES.map(([n, tags], i) => h('li.svc-row', {}, h('span.svc-no', {}, `0${i + 1}`), h('h3.svc-name', {}, h('a', { href: `#service-${i + 1}` }, n)), h('p.al-muted.svc-desc', {}, T.p(i)),
        h('ul.svc-tags', {}, tags.map((t) => h('li', {}, h('span.al-badge', {}, t)))), icon('arrow-up-right', { size: 26 })))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .svc-rows { margin: 0; padding: 0; list-style: none; border-top: calc(var(--al-hair) * 2) solid var(--al-fg); }
      .svc-row { position: relative; display: grid; grid-template-columns: 2.5rem minmax(0, 1fr) auto; align-items: center; gap: .5rem 1rem; padding-block: clamp(1.1rem, 3vw, 1.75rem); border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .svc-no { color: var(--al-muted); font: 600 .875rem var(--al-font-mono); } .svc-name { margin: 0; font: var(--al-h-weight) clamp(1.35rem, 1rem + 1.8vw, 2.25rem) / 1.15 var(--al-font-display); letter-spacing: var(--al-h-track); } .svc-name a::after { content: ""; position: absolute; inset: 0; } .svc-name a:focus-visible { outline: none; } .svc-row:has(.svc-name a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .svc-desc { grid-column: 2 / -1; margin: 0; max-width: 48ch; } .svc-tags { display: none; gap: .4rem; margin: 0; padding: 0; list-style: none; } .svc-row > .al-icon { grid-column: 3; grid-row: 1; color: var(--al-muted); transition: translate .2s ease, color .2s ease; } .svc-row:hover > .al-icon { translate: 4px -4px; color: var(--al-accent-ink); }
      @media (min-width: 56em) { .svc-row { grid-template-columns: 3rem minmax(0, 1.2fr) minmax(0, 1fr) auto auto; gap: 1.5rem; } .svc-desc { grid-column: auto; } .svc-tags { display: flex; } .svc-row > .al-icon { grid-column: auto; grid-row: auto; } }
    `,
    motion: RISE('.svc-row'),
  },
  {
    id: 'services-photo-cards', name: 'Service cards with photos',
    blurb: 'Three services as photo cards with a title, a short description, a from-price line and an enquire link. Real photographs of the work make an offering easy to picture.',
    tags: ['cards', 'photo', 'pricing-from', 'three-up'],
    build: () => h('section', {}, h('div.al-container.svc-wrap', {}, head(1, true),
      h('div.svc-cards', {}, CARDS.map(([theme, n, t, price], i) => h('article.al-card.al-card--interactive.svc-card', {}, photo({ theme, n, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 56em) 30vw, 100vw' }),
        h('div.svc-card__body', {}, h('h3.al-h4.svc-t', {}, h('a', { href: `#service-${i + 1}` }, t)), h('p.al-muted', {}, T.p(i)), h('div.svc-card__foot', {}, h('b', {}, price), h('span.al-link', {}, 'Enquire', icon('arrow-right', { size: 16 })))))))),),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .svc-cards { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .svc-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .svc-card { position: relative; display: grid; grid-template-rows: auto 1fr; min-width: 0; padding: 0; overflow: hidden; } .svc-card__body { display: grid; align-content: start; gap: .7rem; padding: 1.25rem 1.4rem 1.4rem; } .svc-card__body > p, .svc-t { margin: 0; }
      .svc-t a::after { content: ""; position: absolute; inset: 0; z-index: 2; } .svc-t a:focus-visible { outline: none; } .svc-card:has(.svc-t a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 3px; }
      .svc-card__foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: .5rem; padding-top: .9rem; border-top: var(--al-hair) solid var(--al-border); }
    `,
    motion: RISE('.svc-card'),
  },
  {
    id: 'services-package-tiers', name: 'Service packages',
    blurb: 'Three fixed-price packages for local services (Starter, Standard, Premium) with what is included and one clear button each. The middle one is raised and labelled the most chosen.',
    tags: ['packages', 'prices', 'checklist', 'local-business'],
    build: () => h('section', {}, h('div.al-container.svc-wrap', {}, head(2, true),
      h('div.svc-packs', {}, PACKS.map(([n, price, per, items, pop]) => h('article', { class: ['al-card', pop && 'al-card--accent', 'svc-pack'] },
        pop ? h('span.svc-flag', {}, 'Most chosen') : null, h('h3.al-h4', {}, n), h('p.svc-price', {}, price, h('span.svc-per', {}, ` ${per}`)), checkList(items),
        h('a', { class: ['al-btn', pop ? 'al-btn--inverse' : 'al-btn--secondary', 'al-btn--block'], href: `#book-${n.toLowerCase()}` }, `Choose ${n}`)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${CENTER}
      .svc-packs { display: grid; gap: 1.25rem; align-items: stretch; } @media (min-width: 56em) { .svc-packs { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .svc-pack { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 1rem; min-width: 0; padding: clamp(1.5rem, 4vw, 2rem); } .svc-pack > h3, .svc-pack > p { margin: 0; } .svc-pack .al-check-list { margin-block: .25rem .75rem; } .svc-pack .al-check-list .al-icon { color: currentColor; }
      .svc-price { font: var(--al-h-weight) clamp(2.25rem, 1.8rem + 2vw, 3.25rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); } .svc-per { font: 500 .9375rem var(--al-font-body); letter-spacing: 0; opacity: .75; }
      .svc-flag { justify-self: start; padding: .2rem .7rem; border: 1px solid currentColor; border-radius: 999px; font-size: .75rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
      @media (min-width: 56em) { .svc-packs > .al-card--accent { translate: 0 -.75rem; } }
    `,
  },
  {
    id: 'services-accordion-contact', name: 'Service list with contact card',
    blurb: 'An exclusive accordion of five services, each opening to a description and a checklist, beside a sticky card with a team portrait and a book-a-call button. Stacks on phones.',
    tags: ['accordion', 'contact-card', 'sticky', 'two-column'],
    build: (c) => h('section', {}, h('div.al-container.svc-split', {},
      h('div.svc-list', {}, h('h2.al-h2', {}, T.sec('services', 0)),
        h('div.svc-acc', {}, SERVICES.map(([n], i) => h('details.svc-item', { name: c.id('svc'), open: i === 0 }, h('summary.svc-sum', {}, h('span', {}, n), icon('plus')),
          h('div.svc-panel', {}, h('p.al-muted', {}, T.p(i)), checkList([T.feat(i).title, T.feat(i + 1).title])))))),
      h('aside.al-card.svc-contact', { 'aria-label': 'Talk to us' }, avatar(2, 'xl'), h('b', {}, 'Not sure what you need?'), h('p.al-muted', {}, 'Book a free 20 minute call and we will point you in the right direction.'), h('a.al-btn.al-btn--primary.al-btn--block', { href: '#book' }, icon('calendar-check'), 'Book a call')))),
    css: `
      padding-block: var(--al-section-y);
      .svc-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; } @media (min-width: 56em) { .svc-split { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } .svc-contact { position: sticky; top: 2rem; } }
      .svc-list { display: grid; gap: 1.5rem; min-width: 0; } .svc-list > h2 { margin: 0; }
      .svc-acc { border-top: var(--al-hair) solid var(--al-border-strong); } .svc-item { border-bottom: var(--al-hair) solid var(--al-border); }
      .svc-sum { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; padding-block: 1.1rem; font: var(--al-h-weight) 1.2rem / 1.2 var(--al-font-display); letter-spacing: var(--al-h-track); cursor: pointer; list-style: none; } .svc-sum::-webkit-details-marker { display: none; } .svc-sum:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .svc-sum .al-icon { flex: none; transition: rotate .2s ease; } .svc-item[open] .svc-sum .al-icon { rotate: 45deg; color: var(--al-accent-ink); } .svc-panel { display: grid; gap: .9rem; padding-bottom: 1.4rem; } .svc-panel p { margin: 0; max-width: 56ch; }
      .svc-contact { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: .9rem; } .svc-contact > p { margin: 0; } .svc-contact .al-avatar { width: 4.5rem; height: 4.5rem; font-size: 1.4rem; }
    `,
  },
];
