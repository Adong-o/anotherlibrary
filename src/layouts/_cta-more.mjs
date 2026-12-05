// CTA layouts: full-bleed photo, social proof, self-serve vs sales.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatars, stars, checkList } from '../engine/parts.mjs';

const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; }`;

export default [
  {
    id: 'cta-photo-full', name: 'Full-bleed photo band',
    blurb: 'A wide photograph under a dark scrim with a left-aligned headline, a supporting line and two actions. The scrim keeps the text readable in every style and on every screen width.',
    tags: ['photo', 'full-bleed', 'scrim', 'left-aligned'],
    build: () => h('section', {}, h('div.al-onphoto.cta-photo', {},
      photo({ theme: 'office', n: 1, cls: 'al-photo--bg', sizes: '100vw', w: 1800 }),
      h('div.al-scrim.al-scrim--side', { 'aria-hidden': 'true' }),
      h('div.al-container.al-onphoto__body.cta-photo__body', {}, h('h2.al-h2', {}, T.close(4)), h('p.al-lead', {}, T.lead(0)),
        h('div.cta-photo__actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#start' }, T.cta(0), icon('arrow-right')), h('a.al-btn.al-btn--inverse.al-btn--lg', { href: '#sales' }, T.cta(1)))))),
    css: `
      padding: 0;
      .cta-photo { display: grid; align-items: center; min-height: clamp(22rem, 52vw, 32rem); padding-block: clamp(3.5rem, 8vw, 6rem); }
      .cta-photo__body { display: grid; gap: 1.1rem; justify-items: start; } .cta-photo__body > * { max-width: 36rem; margin: 0; }
      .cta-photo__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
    `,
    motion: RISE('.cta-photo__body > *'),
  },
  {
    id: 'cta-social-proof', name: 'Centered with social proof',
    blurb: 'A centered headline and one primary action backed by a row of customer portraits, a five-star rating and a line about how many teams joined. Stays calm, lets the proof carry the push.',
    tags: ['centered', 'avatars', 'rating', 'social-proof'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow.cta-proof', {},
      h('div.cta-proof__who', {}, avatars(5, 3), h('div.cta-proof__rate', {}, stars(5), h('span.al-small.al-muted', {}, 'Rated 4.9 by 2,300 teams'))),
      h('h2.al-h2', {}, T.close(5)), h('p.al-lead', {}, T.lead(2)),
      h('div.cta-proof__actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#start' }, T.cta(0), icon('arrow-right')), h('a.al-link', { href: '#plans' }, 'See plans and pricing')),
      h('p.al-small.al-muted', {}, 'Free for 14 days. No credit card required.'))),
    css: `
      padding-block: var(--al-section-y);
      .cta-proof { display: grid; justify-items: center; gap: 1.25rem; text-align: center; } .cta-proof > * { margin: 0; }
      .cta-proof__who { display: grid; justify-items: center; gap: .6rem; }
      .cta-proof__rate { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem .75rem; }
      .cta-proof__actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .75rem 1.5rem; }
    `,
    motion: RISE('.cta-proof > *'),
  },
  {
    id: 'cta-two-paths', name: 'Self-serve or talk to sales',
    blurb: 'Two equal cards that split the decision: start on your own with a checklist and a primary button, or book time with the team. The second card is tinted so the paths read as distinct.',
    tags: ['two-cards', 'sales', 'self-serve', 'checklist'],
    build: () => h('section', {}, h('div.al-container.cta-paths', {},
      h('header.cta-paths__head', {}, h('h2.al-h2', {}, T.close(6)), h('p.al-lead', {}, T.lead(1))),
      h('div.cta-paths__grid', {},
        h('article.al-card.cta-path', {}, h('span.al-ico', {}, icon('rocket')), h('h3.al-h4', {}, 'Start on your own'), h('p.al-muted', {}, T.p(0)),
          checkList(['Free for 14 days', 'Set up in minutes', 'Cancel any time']), h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0), icon('arrow-right'))),
        h('article.al-card.al-card--accent.cta-path', {}, h('span.cta-path__ico', {}, icon('headset')), h('h3.al-h4', {}, 'Talk to our team'), h('p', {}, T.p(1)),
          checkList(['A walkthrough for your team', 'Custom security review', 'Volume pricing']), h('a.al-btn.al-btn--inverse', { href: '#sales' }, T.cta(1), icon('arrow-right')))))),
    css: `
      padding-block: var(--al-section-y);
      .cta-paths { display: grid; gap: clamp(2rem, 5vw, 3rem); }
      .cta-paths__head { display: grid; justify-items: center; gap: 1rem; text-align: center; } .cta-paths__head .al-lead { max-width: 36rem; margin: 0; }
      .cta-paths__grid { display: grid; gap: 1.25rem; } @media (min-width: 48em) { .cta-paths__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .cta-path { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; justify-items: start; gap: 1rem; min-width: 0; padding: clamp(1.5rem, 4vw, 2.25rem); } .cta-path > * { margin: 0; }
      .cta-path .al-check-list { margin-block: .25rem .5rem; }
      .cta-path .al-check-list .al-icon { color: currentColor; }
      .cta-path__ico { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); background: color-mix(in oklab, currentColor 18%, transparent); color: inherit; }
    `,
  },
];
