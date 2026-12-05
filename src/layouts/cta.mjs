import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { mock } from '../engine/parts.mjs';
import more from './_cta-more.mjs';

const actions = (cls = '') => h('div.cta-actions', { class: cls }, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/signup' }, T.cta(0), icon('arrow-right')), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '/contact' }, T.cta(1)));
const ACT = '.cta-actions { display: flex; flex-wrap: wrap; gap: .75rem; }';
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; }`;

const base = [
  {
    id: 'cta-centered-band', name: 'Centered band',
    blurb: 'A calm centered closing band on a softly tinted surface: one headline, one supporting line and two actions between hairline borders.',
    tags: ['centered', 'band', 'two-actions'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow.cta-inner', {}, h('h2.al-h2', {}, T.close(0)), h('p.al-lead', {}, T.lead(1)), actions('cta-actions--center'))),
    css: `
      padding-block: var(--al-section-y);
      background: var(--al-surface-2);
      border-block: var(--al-hair) solid var(--al-border);
      .cta-inner { display: grid; gap: 1.25rem; justify-items: center; text-align: center; }
      ${ACT}
      .cta-actions--center { justify-content: center; }
    `,
    motion: RISE('.cta-inner > *'),
  },
  {
    id: 'cta-split-card', name: 'Split card',
    blurb: 'A bordered card that pairs the pitch on the left with a stacked action column and a reassurance line on the right; collapses to one column on phones.',
    tags: ['card', 'split', 'stacked-actions'],
    build: () => h('section', {}, h('div.al-container', {}, h('div.al-card.cta-card', {},
      h('div.cta-copy', {}, h('h2.al-h2', {}, T.close(1)), h('p.al-lead', {}, T.lead(3))),
      h('div.cta-side', {}, actions('cta-actions--stack'), h('p.al-small.al-muted', {}, T.p(2)))))),
    css: `
      padding-block: var(--al-section-y);
      .cta-card { display: grid; gap: 2rem; align-items: center; padding: clamp(1.5rem, 5vw, 3.5rem); }
      @media (min-width: 48em) { .cta-card { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 3rem; } }
      .cta-copy, .cta-side { display: grid; gap: 1rem; min-width: 0; }
      ${ACT}
      .cta-actions--stack { flex-direction: column; }
      .cta-actions--stack .al-btn { width: 100%; justify-content: center; }
    `,
  },
  {
    id: 'cta-inline-email', name: 'Inline email capture',
    blurb: 'A narrow centered pitch with a single-line email field and join button, plus a small no-spam note: the lightest way to collect a waitlist.',
    tags: ['email', 'form', 'waitlist', 'centered'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.cta-inner', {},
      h('h2.al-h2', {}, T.close(2)), h('p.al-lead', {}, T.lead(0)),
      h('form.al-inline-form.cta-form', { action: '/subscribe', method: 'post' },
        h('label.al-sr', { for: c.id('email') }, 'Email address'),
        h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }),
        h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Join the waitlist')),
      h('p.al-small.al-muted', {}, 'No spam. Unsubscribe any time.'))),
    css: `
      padding-block: var(--al-section-y);
      .cta-inner { display: grid; gap: 1.25rem; justify-items: center; text-align: center; }
      .cta-form { width: min(100%, 30rem); }
    `,
    motion: RISE('.cta-inner > *'),
  },
  {
    id: 'cta-big-type', name: 'Big type statement',
    blurb: 'An oversized left-aligned statement with a short lead and one arrow button on the baseline: type does the persuading, no boxes.',
    tags: ['typographic', 'left-aligned', 'single-action'],
    build: () => h('section', {}, h('div.al-container.cta-big', {},
      h('h2.cta-statement', {}, T.h1(2)),
      h('div.cta-row', {}, h('p.al-lead', {}, T.lead(2)), h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/signup' }, T.cta(0), icon('arrow-up-right'))))),
    css: `
      padding-block: var(--al-section-y);
      .cta-big { display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      .cta-statement { margin: 0; max-width: 14ch; font-family: var(--al-font-display); font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); line-height: .98; font-size: clamp(2.5rem, 9vw, 7rem); text-wrap: balance; overflow-wrap: anywhere; }
      .cta-row { display: grid; gap: 1.5rem; align-items: end; justify-items: start; }
      @media (min-width: 48em) { .cta-row { grid-template-columns: minmax(0, 1fr) auto; } .cta-row .al-lead { max-width: 38ch; } }
    `,
    motion: `.cta-statement { animation: rise .9s cubic-bezier(.2, .7, .2, 1) both; } .cta-row { animation: rise .9s .12s cubic-bezier(.2, .7, .2, 1) both; }`,
  },
  {
    id: 'cta-with-mock', name: 'Pitch with product peek',
    blurb: 'A framed panel with the pitch and actions on one side and a dashboard fragment cropped at the bottom edge on the other, so the product is part of the ask.',
    tags: ['product', 'split', 'mockup'],
    build: () => h('section', {}, h('div.al-container', {}, h('div.cta-stage', {},
      h('div.cta-copy', {}, h('h2.al-h2', {}, T.close(3)), h('p.al-lead', {}, T.lead(4)), actions()),
      h('div.cta-media', {}, mock('dashboard', { bare: true, seed: 3 }))))),
    css: `
      padding-block: var(--al-section-y);
      .cta-stage { display: grid; gap: 2rem; overflow: hidden; padding: clamp(1.5rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 3.5rem) 0; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      @media (min-width: 56em) { .cta-stage { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); align-items: center; padding-bottom: clamp(1.5rem, 5vw, 3.5rem); } }
      .cta-copy { display: grid; gap: 1.25rem; justify-items: start; min-width: 0; }
      .cta-media { align-self: end; min-width: 0; }
      ${ACT}
    `,
    motion: `.cta-media { animation: rise .9s .1s cubic-bezier(.2, .7, .2, 1) both; }`,
  },
];

export default [...base, ...more];
