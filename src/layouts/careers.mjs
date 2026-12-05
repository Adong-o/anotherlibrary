// Careers: filterable open roles, perks grid, single role page, culture with quote.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar } from '../engine/parts.mjs';

const HEAD = '.job-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .job-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .job-head > * { margin: 0; }';
const head = (i) => h('header.job-head', {}, h('h2.al-h2', {}, T.sec('careers', i)), h('p.al-lead', {}, T.secLead('careers', i)));
const ROLES = [['Senior product engineer', 'engineering', 'Remote, Europe', 'Full time'], ['Product designer', 'design', 'Lisbon or remote', 'Full time'], ['Account executive', 'sales', 'Toronto', 'Full time'], ['Staff backend engineer', 'engineering', 'Remote, anywhere', 'Full time'], ['Brand designer', 'design', 'Remote, Africa', 'Contract'], ['Customer success lead', 'sales', 'Nairobi', 'Full time']];
const DEPTS = ['All', 'Engineering', 'Design', 'Sales'];
const FILT_CSS = DEPTS.map((_, k) => { const n = k + 1; const rule = k > 0 ? `
      .job-board:has(.job-r${n}:checked) .job-role:not(.job-d--${DEPTS[k].toLowerCase()}) { display: none; }` : ''; return `${rule}
      .job-board:has(.job-r${n}:checked) .job-chip:nth-child(${n}) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .job-board:has(.job-r${n}:focus-visible) .job-chip:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');
const PERKS = [['heart-pulse', 'Health cover'], ['laptop', 'Equipment budget'], ['plane', 'Annual team retreat'], ['graduation-cap', 'Learning stipend'], ['calendar-days', 'Flexible hours'], ['baby', 'Parental leave']];
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .06s; } ${sel}:nth-child(3) { animation-delay: .12s; } ${sel}:nth-child(4) { animation-delay: .18s; } ${sel}:nth-child(5) { animation-delay: .24s; } ${sel}:nth-child(6) { animation-delay: .3s; }`;

export default [
  {
    id: 'careers-open-roles', name: 'Open roles with department filter',
    blurb: 'Department chips (All, Engineering, Design, Sales) filter a list of roles by location and contract type using radio inputs and :has(). Each row is a link to the role; no script needed.',
    tags: ['jobs', 'filter', 'chips', 'list'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.job-wrap.job-board', {},
      DEPTS.map((_, k) => h(`input.al-sr.job-r${k + 1}`, { type: 'radio', name: c.id('dept'), id: c.id(`d${k}`), checked: k === 0 })), head(3),
      h('div.job-chips', { role: 'group', 'aria-label': 'Filter by department' }, DEPTS.map((t, k) => h('label.job-chip', { for: c.id(`d${k}`) }, t))),
      h('ul.job-list', {}, ROLES.map(([t, d, loc, type], i) => h('li', { class: ['job-role', `job-d--${d}`] }, h('div.job-role__main', {}, h('h3.al-h4.job-t', {}, h('a', { href: `#role-${i + 1}` }, t)), h('span.al-small.al-muted', {}, `${d[0].toUpperCase()}${d.slice(1)}`)),
        h('span.job-meta', {}, icon('map-pin', { size: 16 }), loc), h('span.al-badge', {}, type), icon('arrow-right', { size: 20 })))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .job-board { position: relative; }
      .job-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; } .job-chip { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: 1.1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; font-size: .9375rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, color .15s ease, border-color .15s ease; } .job-chip:hover { border-color: var(--al-fg); }
      .job-list { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .job-role { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .5rem 1rem; padding-block: 1.25rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .job-role__main { display: grid; gap: .2rem; min-width: 0; } .job-t { margin: 0; } .job-t a::after { content: ""; position: absolute; inset: 0; } .job-t a:focus-visible { outline: none; } .job-role:has(.job-t a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .job-meta { display: inline-flex; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .9375rem; } .job-role > .al-icon { grid-column: 2; grid-row: 1; color: var(--al-muted); transition: translate .2s ease, color .2s ease; } .job-role:hover > .al-icon { translate: 3px 0; color: var(--al-accent-ink); }
      @media (min-width: 48em) { .job-role { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) auto auto; gap: 1.5rem; } .job-role > .al-icon { grid-column: auto; grid-row: auto; } }
      ${FILT_CSS}
    `,
  },
  {
    id: 'careers-perks-grid', name: 'Perks grid',
    blurb: 'Six benefits as simple icon cells in a three-by-two grid under a centered heading, with no boxes and only hairlines between them. Honest, short lines; two columns on tablets and one on phones.',
    tags: ['perks', 'benefits', 'icons', 'grid'],
    build: () => h('section', {}, h('div.al-container.job-wrap', {}, head(1),
      h('ul.job-perks', {}, PERKS.map(([ic, t], i) => h('li.job-perk', {}, h('span.al-ico', {}, icon(ic)), h('h3.al-h4', {}, t), h('p.al-muted', {}, T.p(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .job-perks { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); } @media (min-width: 40em) { .job-perks { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 64em) { .job-perks { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .job-perk { display: grid; align-content: start; justify-items: start; gap: .6rem; min-width: 0; padding: 1.75rem 1.5rem 1.75rem 0; border-bottom: var(--al-hair) solid var(--al-border); } .job-perk > * { margin: 0; } .job-perk .al-ico { margin-bottom: .4rem; }
    `,
    motion: RISE('.job-perk'),
  },
  {
    id: 'careers-role-detail', name: 'Single role with apply card',
    blurb: 'One job post: title and meta chips on top, responsibilities and requirements in the main column, and a sticky apply card with a button and the hiring manager on the right. Stacks on phones.',
    tags: ['job-post', 'apply', 'sticky', 'detail'],
    build: () => h('section', {}, h('div.al-container.job-detail', {},
      h('header.job-top', {}, h('p.al-kicker', {}, 'Engineering'), h('h2.al-h1', {}, 'Senior product engineer'), h('ul.job-tags', {}, [['map-pin', 'Remote, Europe'], ['briefcase', 'Full time'], ['banknote', '€90k to €120k']].map(([ic, t]) => h('li', {}, h('span.al-badge', {}, icon(ic, { size: 14 }), t))))),
      h('div.job-body', {}, h('div.job-copy', {}, h('h2.al-h4', {}, 'What you will do'), h('ul.job-bullets', {}, [0, 1, 2, 3].map((i) => h('li', {}, T.feat(i).title))), h('h2.al-h4', {}, 'What we look for'), h('ul.job-bullets', {}, [4, 5, 6].map((i) => h('li', {}, T.feat(i).title)))),
        h('aside.al-card.job-apply', { 'aria-label': 'Apply' }, h('a.al-btn.al-btn--primary.al-btn--block.al-btn--lg', { href: '#apply' }, 'Apply for this role'), h('div.job-mgr', {}, avatar(2), h('div', {}, h('b', {}, T.person(2).name), h('span.al-small.al-muted', {}, 'Hiring manager'))), h('p.al-small.al-muted', {}, 'We reply to every application within five working days.'))))),
    css: `
      padding-block: var(--al-section-y);
      .job-detail { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); } .job-top { display: grid; gap: 1rem; } .job-top > * { margin: 0; } .job-tags { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; list-style: none; } .job-tags .al-badge { display: inline-flex; align-items: center; gap: .4rem; }
      .job-body { display: grid; gap: clamp(1.75rem, 4vw, 3rem); align-items: start; } @media (min-width: 56em) { .job-body { grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); } .job-apply { position: sticky; top: 2rem; } }
      .job-copy { display: grid; gap: 1rem; min-width: 0; } .job-copy h2 { margin: .75rem 0 0; } .job-bullets { display: grid; gap: .6rem; margin: 0; padding-inline-start: 1.25rem; color: var(--al-muted); }
      .job-apply { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.1rem; } .job-apply p { margin: 0; } .job-mgr { display: flex; align-items: center; gap: .75rem; } .job-mgr div { display: grid; }
    `,
  },
  {
    id: 'careers-culture-quote', name: 'Culture photos with quote',
    blurb: 'A pair of candid team photographs beside a short culture statement, a quote from a teammate with a portrait and a button to the open roles. Shows how it feels to work there.',
    tags: ['culture', 'photos', 'quote', 'team'],
    build: () => h('section', {}, h('div.al-container.job-culture', {},
      h('div.job-photos', {}, photo({ theme: 'coworking', n: 2, ratio: '3 / 4', sizes: '(min-width: 56em) 22vw, 45vw' }), photo({ theme: 'office', n: 3, ratio: '3 / 4', sizes: '(min-width: 56em) 22vw, 45vw' })),
      h('div.job-story', {}, h('p.al-kicker', {}, 'Life here'), h('h2.al-h2', {}, T.sec('about', 0)), h('p.al-lead', {}, T.secLead('about', 2)),
        h('figure.job-quote', {}, h('blockquote', {}, h('p', {}, T.quote(1))), h('figcaption', {}, avatar(4), h('div', {}, h('b', {}, T.person(4).name), h('span.al-small.al-muted', {}, T.person(4).role)))),
        h('a.al-btn.al-btn--primary', { href: '#roles' }, 'See open roles', icon('arrow-right'))))),
    css: `
      padding-block: var(--al-section-y);
      .job-culture { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .job-culture { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
      .job-photos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; } .job-photos .al-photo { width: 100%; } .job-photos > :last-child { margin-top: 2rem; }
      .job-story { display: grid; justify-items: start; gap: 1.1rem; min-width: 0; } .job-story > * { margin: 0; }
      .job-quote { display: grid; gap: .9rem; margin: .5rem 0; padding-inline-start: 1.1rem; border-inline-start: 3px solid var(--al-accent); } .job-quote blockquote { margin: 0; } .job-quote p { margin: 0; font: var(--al-h-weight) 1.2rem / 1.4 var(--al-font-display); } .job-quote figcaption { display: flex; align-items: center; gap: .75rem; } .job-quote figcaption div { display: grid; }
    `,
    motion: '.job-photos > * { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; } .job-photos > :last-child { animation-delay: .12s; }',
  },
];
