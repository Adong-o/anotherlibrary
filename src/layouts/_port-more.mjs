// The rest of the portfolio designs: about (sticky portrait, career timeline), skills (two-way marquee, orbit), a week-by-week process,
// cross-fading testimonials, two contact sections, a giant-name footer, a link-in-bio page and a resume.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { me, NAV, face, mail, head, HEAD_CSS, fitLines, FIT_CSS, FIT_MOTION, ringText, ringNodes, stagger } from './_port-kit.mjs';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';

// A scribbled signature on a 168 x 52 canvas. pathLength="1" lets the shared "draw" frames write it out whatever its real length.
const SIG = 'M6 38 C10 22 16 8 22 10 C28 12 18 34 14 40 C12 44 20 38 26 30 C30 24 34 22 34 28 C34 34 30 40 36 38 C44 34 48 22 54 24 C60 26 52 40 58 40 C66 40 72 26 80 26 C86 26 80 40 88 38 C98 34 102 18 110 18 C118 18 108 40 116 40 C126 40 130 28 138 30 C144 32 142 42 150 36 C156 32 160 26 162 24 M20 47 C60 43 110 47 160 41';
const NOW = [['book-open', 'Reading', 'A history of typefaces'], ['headphones', 'Listening to', 'Jazz, mostly on repeat'], ['coffee', 'Drinking', 'Strong black coffee'], ['pencil', 'Sketching', 'Letterforms on the bus']];
const JOBS = [
  ['2024 to now', 'Independent designer and developer', 'Working with founders and small teams on brands, websites and products.'],
  ['2020 to 2024', 'Lead designer, Northgate', 'Built the design system and led a team of four across web and mobile.'],
  ['2017 to 2020', 'Front end developer, Fieldnote', 'Websites and tools for newsrooms and non-profits, in plain HTML, CSS and a little JavaScript.'],
  ['2014 to 2017', 'Designer, Common Room', 'Print and web for a community arts centre, and my first real clients.'],
  ['2013', 'BA in Design', 'Graduated, then spent a year learning to code at night.'],
];
const TOOLS = [['command', 'Typography'], ['layers', 'Design systems'], ['eye', 'Accessibility'], ['code-xml', 'HTML and CSS'], ['terminal', 'JavaScript'], ['wand-sparkles', 'Motion'], ['pencil', 'Writing'], ['ruler', 'Prototyping']];
const RINGS = [
  { name: 'Brand and type', d: 36, t: 34, rev: false, items: [['pen-tool', 'Brand'], ['palette', 'Colour'], ['type', 'Type']] },
  { name: 'Layout and motion', d: 64, t: 52, rev: true, items: [['layout', 'Layout'], ['layers', 'Systems'], ['shapes', 'Illustration'], ['wand-sparkles', 'Motion']] },
  { name: 'Code and speed', d: 90, t: 74, rev: false, items: [['code-xml', 'HTML and CSS'], ['terminal', 'JavaScript'], ['cpu', 'Performance'], ['globe', 'Accessibility'], ['smartphone', 'Mobile']] },
];
const WEEKS = [[1, 2, 'W1', 'Week 1'], [2, 3, 'W2', 'Week 2'], [3, 6, 'W3–5', 'Weeks 3 to 5'], [6, 7, 'W6', 'Week 6']];
const NEED = ['Brand', 'Website', 'Product design', 'Something else'];
const BUDGET = ['Under 5k', '5k to 10k', '10k to 20k', '20k and up'];
// A link-in-bio page is a list of links to other places: they point at example.com until the person puts in their own pages (the README of a generated site says so).
const BIO = [['layout', 'Selected work', 'See what I made recently', 'https://example.com/work'], ['send', 'Start a project', 'Tell me what you are building', null], ['layers', 'How I work', 'Four steps, six weeks', 'https://example.com/process'], ['file-text', 'Resume', 'Ten years in two minutes', 'https://example.com/resume']];
const XP = [
  ['2024 to now', 'Independent designer and developer', 'Self-employed', ['Brand, web and product work for founders and small teams.', 'Fixed price projects with a weekly demo and a clean handover.']],
  ['2020 to 2024', 'Lead designer', 'Northgate', ['Built and ran the design system used by five product teams.', 'Led a team of four designers across web and mobile.']],
  ['2017 to 2020', 'Front end developer', 'Fieldnote', ['Shipped websites and tools for newsrooms and non-profits.', 'Moved the studio to plain, accessible HTML and CSS.']],
  ['2014 to 2017', 'Designer', 'Common Room', ['Print and web for a community arts centre.', 'Won the first three clients that became my own practice.']],
];
const SKILLS = ['Brand identity', 'Interface design', 'Design systems', 'HTML and CSS', 'JavaScript', 'Accessibility', 'Motion', 'Writing'];
const LANGS = ['English, fluent', 'Swahili, native', 'French, working'];

export default [
  // ------------------------------------------------------------------ about
  {
    id: 'portfolio-about-sticky', name: 'About with a sticky portrait',
    blurb: 'A portrait that stays in view while you read, with a signature that writes itself underneath. Beside it: a large opening paragraph, two shorter ones, a "right now" list and three numbers.',
    tags: ['about', 'sticky', 'portrait', 'signature', 'now-list', 'stats', 'motion'], h: 1000, anchor: 'about',
    build: () => {
      const m = me();
      return h('section', {},
        h('div.al-container.port-as', {},
          h('div.port-as__side', {},
            face(3, { cls: 'port-as__ph', ratio: '4 / 5', sizes: '(min-width: 56em) 30vw, 90vw', w: 900 }),
            h('svg.port-as__sig', { viewBox: '0 0 168 52', role: 'img', 'aria-label': `${m.full}, signature` },
              h('path', { d: SIG, pathLength: '1', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }))),
          h('div.port-as__main', {},
            h('p.al-kicker', {}, 'About'),
            h('h2.al-h2.port-as__title', {}, D.h1(1)),
            h('p.port-as__big', {}, D.lead(1)),
            h('div.port-as__cols', {}, h('p', {}, D.p(0)), h('p', {}, D.p(1))),
            h('dl.port-as__now', {}, NOW.map(([ic, k, v]) => h('div', {}, h('dt', {}, icon(ic, { size: 18 }), k), h('dd', {}, v)))),
            h('dl.port-as__stats', {}, [0, 1, 2].map((i) => h('div', {}, h('dd', {}, D.stat(i).v), h('dt', {}, D.stat(i).l)))),
            h('a.al-btn.al-btn--primary.al-btn--lg', { href: mail('Hello') }, D.cta(2), icon('arrow-right')))));
    },
    css: `
      padding-block: var(--al-section-y);
      .port-as { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      .port-as__side { display: grid; gap: 1rem; }
      .port-as__ph { --al-ratio: 4 / 5; width: min(100%, 26rem); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .port-as__sig { width: min(100%, 12rem); height: auto; color: var(--al-accent-ink); }
      .port-as__main { display: grid; justify-items: start; gap: clamp(1.1rem, 2.4vw, 1.6rem); min-width: 0; }
      .port-as__main > * { margin: 0; }
      .port-as__title { max-width: 22ch; text-wrap: balance; }
      .port-as__big { font: 600 clamp(1.4rem, 1.05rem + 1.7vw, 2.4rem)/1.25 var(--al-font-display); letter-spacing: -.02em; text-wrap: pretty; }
      .port-as__cols { display: grid; gap: 1rem; color: var(--al-muted); }
      .port-as__cols p { margin: 0; }
      .port-as__now { display: grid; gap: .75rem; width: 100%; margin: .25rem 0 0; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-as__now > div { display: grid; grid-template-columns: 8.5rem minmax(0, 1fr); align-items: baseline; gap: .5rem 1rem; }
      .port-as__now dt { display: inline-flex; align-items: center; gap: .5rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; }
      .port-as__now dt .al-icon { color: var(--al-accent-ink); }
      .port-as__now dd { margin: 0; font-weight: 600; }
      .port-as__stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; width: 100%; margin: 0; }
      .port-as__stats div { display: grid; gap: .2rem; align-content: start; }
      .port-as__stats dd { margin: 0; font: 800 clamp(1.5rem, 1rem + 2vw, 2.5rem)/1 var(--al-font-display); letter-spacing: -.03em; }
      .port-as__stats dt { color: var(--al-muted); font-size: .8125rem; }
      @media (min-width: 56em) {
        .port-as { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
        .port-as__side { position: sticky; top: 6rem; }
        .port-as__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; }
      }
    `,
    motion: `
      .port-as__ph { animation: pf-reveal 1.1s ${EASE} both; }
      @keyframes pf-reveal { from { clip-path: inset(0 0 100% 0 round var(--al-radius)); scale: 1.08; } to { clip-path: inset(0 0 0 0 round var(--al-radius)); scale: 1; } }
      .port-as__sig path { stroke-dasharray: 1; animation: draw 2.6s .7s ease-in-out both; }
      .port-as__main > * { animation: rise .8s ${EASE} both; }
      ${stagger('.port-as__main > *', 7, 0.08, 0.1)}`,
  },
  {
    id: 'portfolio-about-timeline', name: 'About as a drawing timeline',
    blurb: 'A short introduction that stays put on the left and a career timeline on the right. As you scroll, the line draws itself down the page and each dot lights up when its year arrives.',
    tags: ['about', 'timeline', 'career', 'scroll-driven', 'sticky', 'history', 'motion'], h: 1000, anchor: 'about',
    build: () => h('section', {},
      h('div.al-container.port-at', {},
        h('div.port-at__intro', {},
          h('p.al-kicker', {}, 'About'),
          h('h2.al-h2', {}, D.h1(1)),
          h('p.al-lead', {}, D.lead(1)),
          h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#contact' }, D.cta(2), icon('arrow-right'))),
        h('ol.port-at__list', {}, JOBS.map(([when, role, what], i) => h('li.port-at__item', { style: `--k: ${i}` },
          h('p.port-at__when', {}, when), h('h3.port-at__role', {}, role), h('p.port-at__what', {}, what)))))),
    css: `
      padding-block: var(--al-section-y);
      .port-at { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      .port-at__intro { display: grid; justify-items: start; gap: 1.1rem; }
      .port-at__intro > * { margin: 0; }
      .port-at__list { position: relative; display: grid; gap: clamp(1.75rem, 4vw, 2.75rem); margin: 0; padding: 0 0 0 1.75rem; list-style: none; }
      .port-at__list::before { content: ''; position: absolute; inset: .4rem auto .4rem .3125rem; width: .125rem; background: var(--al-border-strong); }
      .port-at__item { position: relative; display: grid; gap: .4rem; }
      .port-at__item > * { margin: 0; }
      .port-at__item::before { content: ''; position: absolute; top: .2rem; left: -1.75rem; width: .75rem; height: .75rem; border: .1875rem solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); }
      .port-at__when { color: var(--al-accent-ink); font: 700 .8125rem/1.2 var(--al-font-body); letter-spacing: .1em; text-transform: uppercase; }
      .port-at__role { font: 800 clamp(1.25rem, 1rem + 1vw, 1.75rem)/1.15 var(--al-font-display); letter-spacing: -.02em; text-wrap: balance; }
      .port-at__what { max-width: 36rem; color: var(--al-muted); }
      @media (min-width: 56em) { .port-at { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); } .port-at__intro { position: sticky; top: 6rem; } }
    `,
    motion: `
      .port-at__item { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .1s); }
      @supports (animation-timeline: view()) {
        .port-at__item { animation: rise-in linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; animation-delay: 0s; }
        .port-at__item::before { animation: pf-dot linear both; animation-timeline: view(); animation-range: entry 40% entry 90%; }
        @keyframes pf-dot { to { background: var(--al-accent); border-color: var(--al-accent); scale: 1.3; } }
        .port-at__list::after { content: ''; position: absolute; inset: .4rem auto .4rem .3125rem; width: .125rem; background: var(--al-accent); transform-origin: 50% 0; animation: pf-line linear both; animation-timeline: view(); animation-range: entry 55% exit 25%; }
        @keyframes pf-line { from { scale: 1 0; } to { scale: 1 1; } }
      }`,
  },

  // ------------------------------------------------------------------ skills
  {
    id: 'portfolio-skills-marquee', name: 'Two-way skills marquee',
    blurb: 'Your skills as giant outlined words drifting one way and, beneath them, tool chips drifting the other. Hover to pause either row; without animation both rows simply wrap and stay readable.',
    tags: ['skills', 'marquee', 'outline', 'chips', 'two-rows', 'tools', 'motion'], h: 700, anchor: 'skills',
    build: () => {
      const big = (hid) => h('div.port-sm__set', hid ? { 'aria-hidden': 'true' } : {}, Array.from({ length: 6 }, (_, i) => h('span.port-sm__big', {}, D.word(i), icon('asterisk', { size: 30 }))));
      const chips = (hid) => h('div.port-sm__set', hid ? { 'aria-hidden': 'true' } : {}, TOOLS.map(([ic, t]) => h('span.port-sm__chip', {}, icon(ic, { size: 18 }), t)));
      return h('section', {},
        h('div.port-sm', {},
          h('div.al-container', {}, head('Skills', D.h2(0), D.lead(1))),
          h('div.port-sm__row', {}, h('div.port-sm__track.port-sm__track--big', {}, big(false), big(true))),
          h('div.port-sm__row', {}, h('div.port-sm__track', {}, chips(false), chips(true)))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-sm { display: grid; gap: clamp(1.25rem, 3vw, 2rem); }
      .port-sm .port-head { margin-bottom: 0; }
      .port-sm__row { overflow: hidden; }
      .port-sm__track { display: flex; }
      .port-sm__set { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem; width: 100%; padding-inline: var(--al-gutter); }
      .port-sm__track--big .port-sm__set { gap: .25rem 1.5rem; }
      .port-sm__big { display: inline-flex; align-items: center; gap: 1.5rem; white-space: nowrap; color: var(--al-bg); font: 800 clamp(2.25rem, 1rem + 6vw, 6rem)/1.05 var(--al-font-display); letter-spacing: -.03em; text-transform: uppercase; -webkit-text-stroke: clamp(2px, .032em, 6px) var(--al-fg); paint-order: stroke fill; transition: color .3s ease; }
      .port-sm__big:hover { color: var(--al-fg); }
      .port-sm__big .al-icon { flex: none; color: var(--al-accent); }
      .port-sm__chip { display: inline-flex; align-items: center; gap: .6rem; padding: .65rem 1.15rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface-2); font-size: 1rem; font-weight: 600; white-space: nowrap; }
      .port-sm__chip .al-icon { color: var(--al-accent-ink); }
      [aria-hidden].port-sm__set { display: none; }
    `,
    motion: `
      .port-sm__row { mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
      .port-sm__track { width: max-content; animation: marquee-rev 58s linear infinite; }
      .port-sm__track--big { animation: marquee 46s linear infinite; }
      .port-sm__set { flex-wrap: nowrap; justify-content: flex-start; width: auto; gap: .75rem; padding-inline: 0 .75rem; }
      .port-sm__track--big .port-sm__set { gap: 1.5rem; padding-inline: 0 1.5rem; }
      [aria-hidden].port-sm__set { display: flex; }
      .port-sm__row:hover .port-sm__track { animation-play-state: paused; }`,
  },
  {
    id: 'portfolio-skills-orbit', name: 'Skills in orbit',
    blurb: 'Three rings of skill icons circle a portrait, each ring at its own speed and one going the other way, while the icons stay upright. A plain list of every skill sits beside it for people and search.',
    tags: ['skills', 'orbit', 'rings', 'icons', 'portrait', 'rotating', 'motion'], h: 900, anchor: 'skills',
    build: () => h('section', {},
      h('div.al-container.port-so', {},
        h('div.port-so__text', {},
          head('Skills', D.h2(0), D.lead(1)),
          h('ul.port-so__groups', {}, RINGS.map((r) => h('li', {}, h('h3', {}, r.name), h('p', {}, r.items.map((x) => x[1]).join(' · ')))))),
        h('div.port-so__orbit', { 'aria-hidden': 'true' },
          h('span.port-so__core', {}, avatar(0, 'xl')),
          RINGS.map((r, ri) => h('div', { style: `--d: ${r.d}; --t: ${r.t}s`, class: ['port-so__ring', r.rev && 'port-so__ring--rev'] },
            r.items.map((it, k) => h('span.port-so__bubble', { style: `--a: ${Math.round((360 / r.items.length) * k + ri * 24)}deg`, title: it[1] }, h('span.port-so__ico', {}, icon(it[0], { size: 20 })))))))))
    ,
    css: `
      padding-block: var(--al-section-y);
      overflow-x: clip;
      ${HEAD_CSS}
      .port-so { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .port-so .port-head { margin-bottom: 1.5rem; }
      .port-so__text { min-width: 0; }
      .port-so__groups { display: grid; gap: 1.1rem; margin: 0; padding: 0; list-style: none; }
      .port-so__groups li { display: grid; gap: .2rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-so__groups h3 { margin: 0; font: 800 1.125rem/1.2 var(--al-font-display); }
      .port-so__groups p { margin: 0; color: var(--al-muted); }
      .port-so__orbit { --b: clamp(2.25rem, 9cqi, 3.25rem); container-type: inline-size; position: relative; justify-self: center; width: min(100%, 34rem); aspect-ratio: 1; }
      .port-so__core { position: absolute; inset: 37%; display: grid; border-radius: 50%; box-shadow: 0 0 0 .375rem var(--al-accent-soft); }
      .port-so__core .al-avatar { width: 100%; height: 100%; font-size: clamp(1rem, 6cqi, 2.5rem); }
      .port-so__ring { position: absolute; inset: calc((100% - var(--d) * 1%) / 2); border: var(--al-hair) dashed var(--al-border-strong); border-radius: 50%; }
      .port-so__bubble { position: absolute; top: 50%; left: 50%; width: var(--b); height: var(--b); margin: calc(var(--b) / -2); transform: rotate(var(--a)) translateX(calc(var(--d) * .5cqi)) rotate(calc(var(--a) * -1)); }
      .port-so__ico { display: grid; place-items: center; width: 100%; height: 100%; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); color: var(--al-accent-ink); box-shadow: var(--al-shadow-sm); }
      @media (min-width: 56em) { .port-so { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); } }
    `,
    motion: `
      .port-so__ring { animation: spin-slow var(--t) linear infinite; }
      .port-so__ring--rev { animation-direction: reverse; }
      .port-so__ico { animation: spin-slow var(--t) linear infinite reverse; }
      .port-so__ring--rev .port-so__ico { animation-direction: normal; }
      .port-so__core { animation: pf-breathe 5s ease-in-out infinite; }
      @keyframes pf-breathe { 50% { box-shadow: 0 0 0 1rem var(--al-accent-soft); } }`,
  },

  // ------------------------------------------------------------------ process
  {
    id: 'portfolio-process-gantt', name: 'Six-week process chart',
    blurb: 'How a project runs, drawn as a chart: four steps down the side and six weeks across, each step a bar that grows into place. On phones every step keeps its own bar beneath its description.',
    tags: ['process', 'gantt', 'timeline', 'weeks', 'steps', 'chart', 'motion'], h: 780, anchor: 'process',
    build: () => h('section', {},
      h('div.al-container', {},
        head('Process', D.h2(3), D.lead(0)),
        h('div.port-pg__chart', {},
          h('div.port-pg__weeks', { 'aria-hidden': 'true' }, h('div', {}, [1, 2, 3, 4, 5, 6].map((w) => h('span', {}, `W${w}`)))),
          h('ol.port-pg__rows', {}, WEEKS.map(([s, e, short, long], i) => {
            const st = D.step(i);
            return h('li.port-pg__row', { style: `--s: ${s}; --e: ${e}; --k: ${i}` },
              h('div.port-pg__info', {}, h('span.port-pg__no', {}, String(i + 1).padStart(2, '0')), h('h3.port-pg__t', {}, st.title), h('p.port-pg__b', {}, st.body)),
              h('div.port-pg__track', {}, h('span.port-pg__bar', { title: long }, short)));
          }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-pg__chart { min-width: 0; }
      .port-pg__weeks { display: none; }
      .port-pg__rows { display: grid; margin: 0; padding: 0; list-style: none; }
      .port-pg__row { display: grid; gap: .9rem; padding-block: 1.4rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-pg__row:last-child { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .port-pg__info { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .25rem 1rem; align-items: baseline; }
      .port-pg__info > * { margin: 0; }
      .port-pg__no { color: var(--al-muted); font: 600 .8125rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; letter-spacing: .08em; }
      .port-pg__t { font: 800 clamp(1.25rem, 1rem + 1vw, 1.75rem)/1.15 var(--al-font-display); letter-spacing: -.02em; }
      .port-pg__b { grid-column: 2; color: var(--al-muted); font-size: .9375rem; }
      .port-pg__track { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); align-items: center; height: 2.75rem; border-radius: var(--al-radius-sm); background: repeating-linear-gradient(90deg, transparent 0, transparent calc(100% / 6 - 1px), var(--al-border) calc(100% / 6 - 1px), var(--al-border) calc(100% / 6)); }
      .port-pg__bar { grid-column: var(--s) / var(--e); display: flex; align-items: center; height: 2.125rem; padding-inline: .6rem; overflow: hidden; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font-size: .8125rem; font-weight: 700; white-space: nowrap; transform-origin: 0 50%; }
      @media (min-width: 48em) {
        .port-pg__weeks { display: grid; grid-template-columns: minmax(0, 18rem) minmax(0, 1fr); gap: 2rem; padding-bottom: .75rem; }
        .port-pg__weeks > div { grid-column: 2; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); color: var(--al-muted); font-size: .8125rem; font-weight: 600; }
        .port-pg__weeks span { padding-left: .6rem; }
        .port-pg__row { grid-template-columns: minmax(0, 18rem) minmax(0, 1fr); align-items: center; gap: 2rem; }
      }
    `,
    motion: `
      .port-pg__bar { animation: grow-x .9s ${EASE} both; animation-delay: calc(var(--k) * .18s + .3s); }
      .port-pg__info { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .12s); }
      @supports (animation-timeline: view()) {
        .port-pg__bar { animation: grow-x linear both; animation-timeline: view(); animation-range: entry 10% cover 35%; animation-delay: 0s; }
        .port-pg__info { animation: rise-in linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; animation-delay: 0s; }
      }`,
  },

  // ------------------------------------------------------------------ testimonials
  {
    id: 'portfolio-proof-cross', name: 'Cross-fading client quotes',
    blurb: 'One large client quote at a time, fading to the next every six seconds with a row of dots showing where you are; hover to hold it. Without animation all the quotes stack and read in order.',
    tags: ['testimonials', 'quotes', 'cross-fade', 'carousel', 'clients', 'dots', 'motion'], h: 760, anchor: 'reviews',
    build: () => h('section', {},
      h('div.al-container', {},
        head('Kind words', D.h2(4), null),
        h('div.port-pc__stage', {}, [0, 1, 2].map((i) => {
          const q = D.quote(i);
          return h('figure.port-pc__q', { style: `--k: ${i}` },
            icon('quote', { size: 36 }),
            h('blockquote', {}, h('p', {}, q.text)),
            h('figcaption', {}, avatar(i, 'lg'), h('span', {}, h('b', {}, q.name), q.role)));
        })),
        h('ol.port-pc__dots', { 'aria-hidden': 'true' }, [0, 1, 2].map((i) => h('li', { style: `--k: ${i}` }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-pc__stage { display: grid; gap: clamp(1.75rem, 4vw, 3rem); margin: 0; }
      .port-pc__q { display: grid; gap: 1.1rem; align-content: start; margin: 0; padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-pc__q > .al-icon { color: var(--al-accent); }
      .port-pc__q blockquote { margin: 0; }
      .port-pc__q blockquote p { margin: 0; max-width: 40ch; font: 700 clamp(1.5rem, 1rem + 2.6vw, 3.25rem)/1.15 var(--al-font-display); letter-spacing: -.025em; text-wrap: balance; }
      .port-pc__q figcaption { display: flex; align-items: center; gap: .9rem; }
      .port-pc__q figcaption span { display: grid; gap: .1rem; color: var(--al-muted); font-size: .9375rem; }
      .port-pc__q figcaption b { color: var(--al-fg); }
      .port-pc__dots { display: none; }
    `,
    motion: `
      .port-pc__stage { position: relative; gap: 0; }
      .port-pc__q { grid-area: 1 / 1; animation: pf-q 18s ${EASE} infinite both; animation-delay: calc(var(--k) * 6s); }
      @keyframes pf-q { 0% { opacity: 0; translate: 0 1.25rem; } 4%, 33.3% { opacity: 1; translate: 0 0; } 37.3%, 100% { opacity: 0; translate: 0 -1.25rem; } }
      .port-pc__stage:hover .port-pc__q, .port-pc__stage:hover ~ .port-pc__dots li { animation-play-state: paused; }
      .port-pc__dots { display: flex; gap: .5rem; margin: clamp(1.5rem, 3vw, 2.25rem) 0 0; padding: 0; list-style: none; }
      .port-pc__dots li { height: .375rem; border-radius: 999px; background: var(--al-border-strong); animation: pf-dot 18s ${EASE} infinite both; animation-delay: calc(var(--k) * 6s); }
      @keyframes pf-dot { 0% { width: .5rem; background: var(--al-border-strong); } 4%, 33.3% { width: 2.75rem; background: var(--al-accent); } 37.3%, 100% { width: .5rem; background: var(--al-border-strong); } }`,
  },

  // ------------------------------------------------------------------ contact
  {
    id: 'portfolio-contact-big', name: 'Giant "let’s talk" with email',
    blurb: 'Two lines of enormous type, one outlined, and your email address as a link that always fits its row and draws an underline on hover. Facts about where you are and how fast you reply, plus a turning "say hello" badge.',
    tags: ['contact', 'giant-type', 'email', 'badge', 'outline', 'facts', 'motion'], h: 820, anchor: 'contact',
    build: () => {
      const ring = ringText('Say hello · ');
      return h('section', {},
        h('div.al-container.port-cb', {},
          h('p.al-kicker', {}, D.area(0)),
          h('h2.port-cb__title', { 'aria-label': 'Let’s talk.' }, fitLines(['Let’s', 'talk.'], { cls: 'port-cb__ln', outline: [1], max: 230 })),
          h('a.port-cb__mail', { href: mail('Hello'), style: `--len: ${T.email.length}` }, h('span.port-cb__addr', {}, T.email), h('span.port-cb__go', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 28 }))),
          h('div.port-cb__row', {},
            h('dl.port-cb__facts', {}, [0, 1, 2].map((i) => h('div', {}, h('dt', {}, D.hours(i).days), h('dd', {}, D.hours(i).time)))),
            h('a.port-cb__badge', { href: mail('Hello'), 'aria-label': 'Say hello by email' }, h('span.port-cb__ring', { 'aria-hidden': 'true', style: `--n: ${ring.length}` }, ringNodes(ring)), icon('arrow-up-right', { size: 26 })))));
    },
    css: `
      padding-block: var(--al-section-y);
      overflow-x: clip;
      .port-cb { container-type: inline-size; display: grid; gap: clamp(1.25rem, 3vw, 2.25rem); }
      .port-cb > p { margin: 0; }
      .port-cb__title { display: grid; gap: clamp(.25rem, 1.4vw, 1rem); margin: 0; }
      ${FIT_CSS('port-cb__ln')}
      .port-cb__mail { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: clamp(.9rem, 2.5vw, 1.6rem); border-block: var(--al-hair) solid var(--al-border-strong); font: 700 clamp(1rem, calc((100cqi - 5.5rem) / (var(--len) * .6)), 5rem)/1.1 var(--al-font-display); letter-spacing: -.02em; overflow-wrap: anywhere; }
      .port-cb__addr { min-width: 0; background: linear-gradient(currentColor, currentColor) 0 100% / 0 .06em no-repeat; transition: background-size .5s ${EASE}; }
      .port-cb__mail:hover .port-cb__addr, .port-cb__mail:focus-visible .port-cb__addr { background-size: 100% .06em; }
      .port-cb__go { display: grid; flex: none; place-items: center; width: clamp(2.5rem, 7cqi, 4.5rem); aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; transition: background-color .3s ease, color .3s ease, rotate .4s ${EASE}; }
      .port-cb__mail:hover .port-cb__go, .port-cb__mail:focus-visible .port-cb__go { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); rotate: 45deg; }
      .port-cb__row { display: grid; gap: 1.5rem; align-items: center; }
      .port-cb__facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1.25rem 2rem; margin: 0; }
      .port-cb__facts dt { color: var(--al-muted); font-size: .8125rem; }
      .port-cb__facts dd { margin: .2rem 0 0; font: 700 1.125rem/1.25 var(--al-font-display); }
      .port-cb__badge { position: relative; display: grid; place-items: center; justify-self: start; width: 7.5rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); transition: scale .3s ${EASE}; }
      .port-cb__badge:hover { scale: 1.08; }
      .port-cb__ring { position: absolute; inset: 0; font: 700 .625rem/1 var(--al-font-body); }
      .port-cb__ring span { position: absolute; inset: .45rem; text-align: center; transform: rotate(calc(var(--i) * 360deg / var(--n))); }
      @media (min-width: 48em) { .port-cb__row { grid-template-columns: minmax(0, 1fr) auto; } .port-cb__badge { justify-self: end; } }
    `,
    motion: `
      ${FIT_MOTION('port-cb__ln')}
      .port-cb__mail, .port-cb__row { animation: rise .8s .55s ${EASE} both; }
      .port-cb__ring { animation: spin-slow 16s linear infinite; }
      .port-cb__go .al-icon { animation: pf-nudge 2.4s ease-in-out infinite; }
      @keyframes pf-nudge { 50% { translate: .2rem -.2rem; } }`,
  },
  {
    id: 'portfolio-contact-brief', name: 'Project brief form',
    blurb: 'A friendly brief instead of a blank box: tap what you need, pick a budget, add your name, email and a few words, and it opens an email ready to send. Beside it, your direct email and where you are based.',
    tags: ['contact', 'form', 'brief', 'chips', 'budget', 'mailto', 'motion'], h: 900, anchor: 'contact',
    build: (c) => h('section', {},
      h('div.al-container.port-cf', {},
        h('div.port-cf__intro', {},
          h('p.al-kicker', {}, D.area(0)),
          h('h2.al-h2', {}, 'Tell me about your project'),
          h('p.al-lead', {}, D.lead(0)),
          h('dl.port-cf__facts', {}, [0, 1, 2].map((i) => h('div', {}, h('dt', {}, D.hours(i).days), h('dd', {}, D.hours(i).time)))),
          h('a.port-cf__mail', { href: mail('Hello') }, icon('mail', { size: 20 }), T.email)),
        h('form.al-card.port-cf__form', { action: 'mailto:' + T.email, method: 'post', enctype: 'text/plain', 'data-subject': 'Project brief', 'data-thanks': 'Thank you. Your email app should now be open with your brief ready to send. I reply within two working days.' },
          h('fieldset.port-cf__set', {}, h('legend.al-label', {}, 'What do you need?'),
            h('div.port-cf__chips', {}, NEED.map((n) => h('label.port-cf__chip', {}, h('input', { type: 'checkbox', name: c.id('need'), value: n }), h('span', {}, n))))),
          h('fieldset.port-cf__set', {}, h('legend.al-label', {}, 'Budget'),
            h('div.port-cf__chips', {}, BUDGET.map((b, i) => h('label.port-cf__chip', {}, h('input', { type: 'radio', name: c.id('budget'), value: b, checked: i === 1 }), h('span', {}, b))))),
          h('div.port-cf__two', {},
            h('div.al-field', {}, h('label.al-label', { for: c.id('name') }, 'Your name'), h('input.al-input', { id: c.id('name'), name: 'name', type: 'text', autocomplete: 'name', required: true })),
            h('div.al-field', {}, h('label.al-label', { for: c.id('email') }, 'Your email'), h('input.al-input', { id: c.id('email'), name: 'email', type: 'email', autocomplete: 'email', required: true }))),
          h('div.al-field', {}, h('label.al-label', { for: c.id('note') }, 'A few words about it'), h('textarea.al-textarea', { id: c.id('note'), name: 'message', rows: '4', required: true })),
          h('button.al-btn.al-btn--primary.al-btn--lg', { type: 'submit' }, 'Send the brief', icon('send', { size: 18 })),
          h('p.port-cf__small', {}, 'Replies within two working days. No newsletters, ever.')))),
    css: `
      padding-block: var(--al-section-y);
      .port-cf { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      .port-cf__intro { display: grid; justify-items: start; gap: 1.1rem; }
      .port-cf__intro > * { margin: 0; }
      .port-cf__facts { display: grid; gap: .9rem; width: 100%; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-cf__facts div { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); gap: .5rem 1rem; align-items: baseline; }
      .port-cf__facts dt { color: var(--al-muted); font-size: .875rem; }
      .port-cf__facts dd { margin: 0; font-weight: 700; }
      .port-cf__mail { display: inline-flex; align-items: center; gap: .6rem; font: 700 1.125rem/1.2 var(--al-font-display); overflow-wrap: anywhere; text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .25em; }
      .port-cf__mail .al-icon { color: var(--al-accent-ink); }
      .port-cf__form { display: grid; gap: 1.25rem; padding: clamp(1.1rem, 3vw, 2rem); }
      .port-cf__set { display: grid; gap: .6rem; min-width: 0; margin: 0; padding: 0; border: 0; }
      .port-cf__set legend { padding: 0; }
      .port-cf__chips { display: flex; flex-wrap: wrap; gap: .5rem; }
      .port-cf__chip { position: relative; }
      .port-cf__chip input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
      .port-cf__chip span { display: inline-flex; align-items: center; min-height: 2.5rem; padding: .45rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); font-size: .9375rem; font-weight: 600; transition: background-color .2s ease, color .2s ease, border-color .2s ease, translate .2s ease; }
      .port-cf__chip:hover span { translate: 0 -.1rem; }
      .port-cf__chip input:checked + span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .port-cf__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .port-cf__two { display: grid; gap: 1.25rem; }
      .port-cf__small { margin: 0; color: var(--al-muted); font-size: .875rem; }
      @media (min-width: 40em) { .port-cf__two { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .port-cf { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); } }
    `,
    motion: `
      .port-cf__intro > *, .port-cf__form { animation: rise .8s ${EASE} both; }
      ${stagger('.port-cf__intro > *', 5, 0.08, 0.05)}
      .port-cf__form { animation-delay: .25s; }
      .port-cf__chip span { animation: pop .5s ${EASE} both; }
      ${stagger('.port-cf__chip', 8, 0.05, 0.5)}`,
  },

  // ------------------------------------------------------------------ footer
  {
    id: 'portfolio-footer-giant', name: 'Giant name footer',
    blurb: 'A closing question with one button, four links and a back-to-top circle, then your full name across the whole width of the page in outline type that lifts as you reach the bottom.',
    tags: ['footer', 'giant-type', 'name', 'outline', 'back-to-top', 'scroll-driven', 'motion'], h: 560,
    build: () => {
      const m = me();
      return h('footer', {},
        h('div.al-container.port-fg', {},
          h('div.port-fg__top', {},
            h('div.port-fg__ask', {}, h('p.port-fg__q', {}, 'Have a project in mind?'), h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#contact' }, D.cta(0), icon('arrow-up-right'))),
            h('nav.port-fg__nav', { 'aria-label': 'Footer' }, h('ul', {}, NAV.map(([t, href]) => h('li', {}, h('a', { href }, t))))),
            h('a.port-fg__up', { href: '#top', 'aria-label': 'Back to top' }, icon('arrow-up', { size: 22 }))),
          h('div.port-fg__word', { 'aria-hidden': 'true' }, fitLines([m.full], { cls: 'port-fg__ln', max: 420, outline: [0] })),
          h('div.port-fg__base', {}, h('p', {}, `© 2026 ${m.full}`), h('p', {}, D.hours(0).time), h('a', { href: mail('Hello') }, T.email))));
    },
    css: `
      overflow-x: clip;
      border-top: var(--al-hair) solid var(--al-border-strong);
      .port-fg { display: grid; gap: clamp(1.5rem, 4vw, 3rem); padding-block: clamp(2rem, 6vw, 4rem) clamp(1rem, 2vw, 1.5rem); }
      .port-fg__top { display: grid; gap: 1.75rem; align-items: start; }
      .port-fg__ask { display: grid; justify-items: start; gap: 1rem; }
      .port-fg__q { margin: 0; font: 800 clamp(1.75rem, 1rem + 3.4vw, 3.5rem)/1.05 var(--al-font-display); letter-spacing: -.03em; text-wrap: balance; }
      .port-fg__nav ul { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; margin: 0; padding: 0; list-style: none; }
      .port-fg__nav a { font-weight: 700; text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: .1em; text-underline-offset: .3em; transition: text-decoration-color .2s ease; }
      .port-fg__nav a:hover, .port-fg__nav a:focus-visible { text-decoration-color: currentColor; }
      .port-fg__up { display: grid; place-items: center; width: 3.25rem; aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; transition: background-color .3s ease, color .3s ease, translate .3s ${EASE}; }
      .port-fg__up:hover, .port-fg__up:focus-visible { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); translate: 0 -.25rem; }
      .port-fg__word { overflow: hidden; user-select: none; }
      ${FIT_CSS('port-fg__ln', 2)}
      .port-fg__base { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem 1.5rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .875rem; }
      .port-fg__base p { margin: 0; }
      .port-fg__base a { text-underline-offset: .2em; }
      @media (min-width: 48em) { .port-fg__top { grid-template-columns: minmax(0, 1fr) auto auto; gap: 3rem; align-items: center; } }
    `,
    motion: `
      ${FIT_MOTION('port-fg__ln')}
      @supports (animation-timeline: view()) {
        .port-fg__ln text { animation: pf-line linear both; animation-timeline: view(); animation-range: entry 0% entry 90%; animation-delay: 0s; }
      }`,
  },

  // ------------------------------------------------------------------ whole pages
  {
    id: 'portfolio-bio-links', name: 'Link-in-bio page',
    blurb: 'A one-column page for your social profiles: a portrait with a turning colour ring, your name, a status line and four big link buttons that lift on hover. Soft glowing shapes drift behind it.',
    tags: ['link-in-bio', 'links', 'profile', 'avatar', 'mobile-first', 'glow', 'motion'], h: 900, pageLevel: true,
    build: () => {
      const m = me();
      return h('section', {},
        h('div.al-container.port-bl', {},
          h('div.port-bl__card', {},
            h('div.port-bl__head', {},
              h('span.port-bl__avatar', {}, avatar(4, 'xl')),
              h('h1.port-bl__name', {}, m.full),
              h('p.port-bl__role', {}, D.kicker),
              h('p.port-bl__status', {}, h('i.port-bl__dot', { 'aria-hidden': 'true' }), D.area(0))),
            h('ul.port-bl__links', {}, BIO.map(([ic, t, sub, href], i) => h('li', { style: `--k: ${i}` },
              h('a.port-bl__link', { href: href || mail('Project') }, h('span.port-bl__ico', {}, icon(ic, { size: 20 })), h('span.port-bl__txt', {}, h('b', {}, t), h('small', {}, sub)), icon('arrow-up-right', { size: 18 })))),
            ),
            h('p.port-bl__foot', {}, `© 2026 ${m.full}`))));
    },
    css: `
      overflow-x: clip;
      .port-bl { position: relative; isolation: isolate; display: grid; justify-items: center; padding-block: clamp(2rem, 6vw, 4.5rem); }
      .port-bl::before, .port-bl::after { content: ''; position: absolute; z-index: -1; aspect-ratio: 1; border-radius: 50%; }
      .port-bl::before { top: 0; left: 50%; width: min(120%, 34rem); translate: -75% -10%; background: radial-gradient(closest-side, var(--al-accent-soft), transparent); }
      .port-bl::after { bottom: 0; left: 50%; width: min(100%, 26rem); translate: -10% 10%; background: radial-gradient(closest-side, var(--al-surface-2), transparent); }
      .port-bl__card { display: grid; gap: 1.75rem; width: min(100%, 28rem); }
      .port-bl__head { display: grid; justify-items: center; gap: .6rem; text-align: center; }
      .port-bl__head > * { margin: 0; }
      .port-bl__avatar { position: relative; display: block; width: 6.5rem; aspect-ratio: 1; padding: .3rem; }
      .port-bl__avatar::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(var(--al-accent), var(--al-accent-2), var(--al-accent)); }
      .port-bl__avatar .al-avatar { position: relative; width: 100%; height: 100%; border: .25rem solid var(--al-bg); font-size: 1.75rem; }
      .port-bl__name { font: 800 clamp(1.75rem, 1.2rem + 2.4vw, 2.5rem)/1.05 var(--al-font-display); letter-spacing: -.03em; }
      .port-bl__role { color: var(--al-muted); }
      .port-bl__status { display: inline-flex; align-items: center; gap: .5rem; margin-top: .25rem; padding: .35rem .85rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); font-size: .8125rem; font-weight: 600; }
      .port-bl__dot { width: .5rem; height: .5rem; border-radius: 50%; background: var(--al-success); }
      .port-bl__links { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .port-bl__link { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 1rem; padding: .85rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .3s ${EASE}, box-shadow .3s ease, border-color .3s ease; }
      .port-bl__link:hover, .port-bl__link:focus-visible { translate: 0 -.2rem; border-color: var(--al-accent); box-shadow: var(--al-shadow-lg); }
      .port-bl__ico { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .port-bl__txt { display: grid; min-width: 0; }
      .port-bl__txt small { color: var(--al-muted); font-size: .8125rem; }
      .port-bl__link > .al-icon { color: var(--al-muted); transition: translate .3s ${EASE}, color .3s ease; }
      .port-bl__link:hover > .al-icon { translate: .15rem -.15rem; color: var(--al-accent-ink); }
      .port-bl__foot { margin: 0; color: var(--al-muted); font-size: .8125rem; text-align: center; }
    `,
    motion: `
      .port-bl__head > * { animation: rise .8s ${EASE} both; }
      ${stagger('.port-bl__head > *', 4, 0.09, 0.05)}
      .port-bl__links li { animation: rise .7s ${EASE} both; }
      ${stagger('.port-bl__links li', 4, 0.1, 0.45)}
      .port-bl__avatar::before { animation: spin-slow 6s linear infinite; }
      .port-bl__dot { animation: pulse 1.8s ease-in-out infinite; }
      .port-bl::before { animation: pf-glow 11s ease-in-out infinite alternate; }
      .port-bl::after { animation: pf-glow 14s ease-in-out infinite alternate-reverse; }
      @keyframes pf-glow { to { scale: 1.18; translate: -65% 0; } }`,
  },
  {
    id: 'portfolio-resume-sheet', name: 'Resume sheet',
    blurb: 'A resume laid out like a sheet of paper: name and contact line on top, skills, languages and education in a narrow column, experience in the wide one. Sections rise in one by one, with a turning "available" stamp.',
    tags: ['resume', 'cv', 'experience', 'skills', 'paper', 'two-column', 'motion'], h: 1200, pageLevel: true, anchor: 'about',
    build: () => {
      const m = me();
      const ring = ringText('Available · ');
      return h('section', {},
        h('div.al-container.port-rs', {},
          h('article.port-rs__sheet', {},
            h('header.port-rs__head', {},
              h('div', {}, h('h1.port-rs__name', {}, m.full), h('p.port-rs__role', {}, D.kicker)),
              h('ul.port-rs__contact', {}, h('li', {}, icon('mail', { size: 16 }), h('a', { href: mail('Hello') }, T.email)), h('li', {}, icon('map-pin', { size: 16 }), D.hours(0).time), h('li', {}, icon('calendar', { size: 16 }), D.hours(1).time)),
              h('span.port-rs__stamp', { 'aria-hidden': 'true' }, h('span.port-rs__ring', { style: `--n: ${ring.length}` }, ringNodes(ring)), icon('check', { size: 22 }))),
            h('div.port-rs__cols', {},
              h('aside.port-rs__side', {},
                h('section', {}, h('h2.port-rs__h', {}, 'Skills'), h('ul.port-rs__tags', {}, SKILLS.map((s) => h('li', {}, s)))),
                h('section', {}, h('h2.port-rs__h', {}, 'Languages'), h('ul.port-rs__list', {}, LANGS.map((l) => h('li', {}, l)))),
                h('section', {}, h('h2.port-rs__h', {}, 'Education'), h('p.port-rs__edu', {}, h('b', {}, 'BA in Design'), 'University of Nairobi, 2013'))),
              h('div.port-rs__main', {},
                h('section', {}, h('h2.port-rs__h', {}, 'Experience'),
                  h('div.port-rs__jobs', {}, XP.map(([when, role, org, pts], i) => h('article.port-rs__job', { style: `--k: ${i}` },
                    h('header', {}, h('div', {}, h('h3', {}, role), h('p', {}, org)), h('p.port-rs__when', {}, when)),
                    h('ul', {}, pts.map((p) => h('li', {}, p))))))))),
            h('a.al-btn.al-btn--primary.al-btn--lg.port-rs__cta', { href: mail('Hello') }, D.cta(0), icon('arrow-right')))));
    },
    css: `
      padding-block: var(--al-section-y);
      overflow-x: clip;
      .port-rs { display: grid; }
      .port-rs__sheet { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); width: min(100%, 60rem); margin-inline: auto; padding: clamp(1.25rem, 4vw, 3rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-lg); }
      .port-rs__head { position: relative; display: grid; gap: 1.1rem; padding-bottom: clamp(1.25rem, 3vw, 2rem); border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .port-rs__head > div { padding-right: 5.75rem; }
      .port-rs__name, .port-rs__role { margin: 0; }
      .port-rs__name { font: 800 clamp(2rem, 1rem + 5vw, 4.5rem)/1 var(--al-font-display); letter-spacing: -.04em; text-wrap: balance; }
      .port-rs__role { margin: .5rem 0 0; color: var(--al-muted); font-size: 1.0625rem; }
      .port-rs__contact { display: flex; flex-wrap: wrap; gap: .4rem 1.5rem; margin: 0; padding: 0; list-style: none; font-size: .9375rem; font-weight: 600; }
      .port-rs__contact li { display: inline-flex; align-items: center; gap: .5rem; overflow-wrap: anywhere; }
      .port-rs__contact .al-icon { color: var(--al-accent-ink); }
      .port-rs__contact a { text-underline-offset: .2em; }
      .port-rs__stamp { position: absolute; top: 0; right: 0; display: grid; place-items: center; width: 4.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); rotate: 8deg; }
      .port-rs__ring { position: absolute; inset: 0; font: 700 .5rem/1 var(--al-font-body); }
      .port-rs__ring span { position: absolute; inset: .3rem; text-align: center; transform: rotate(calc(var(--i) * 360deg / var(--n))); }
      .port-rs__cols { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); }
      .port-rs__side, .port-rs__main { display: grid; align-content: start; gap: clamp(1.5rem, 3vw, 2rem); min-width: 0; }
      .port-rs__h { margin: 0 0 .75rem; padding-bottom: .5rem; border-bottom: var(--al-hair) solid var(--al-border-strong); color: var(--al-muted); font: 700 .8125rem/1 var(--al-font-body); letter-spacing: .12em; text-transform: uppercase; }
      .port-rs__tags { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0; padding: 0; list-style: none; }
      .port-rs__tags li { padding: .3rem .7rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-size: .8125rem; font-weight: 600; }
      .port-rs__list { display: grid; gap: .35rem; margin: 0; padding: 0; list-style: none; font-size: .9375rem; }
      .port-rs__edu { display: grid; gap: .15rem; margin: 0; font-size: .9375rem; }
      .port-rs__jobs { display: grid; gap: 1.5rem; }
      .port-rs__job { display: grid; gap: .6rem; }
      .port-rs__job > header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .25rem 1rem; }
      .port-rs__job h3 { margin: 0; font: 800 1.1875rem/1.2 var(--al-font-display); letter-spacing: -.01em; }
      .port-rs__job header p { margin: 0; color: var(--al-muted); font-size: .9375rem; }
      .port-rs__job header .port-rs__when { color: var(--al-accent-ink); font-weight: 700; font-variant-numeric: tabular-nums; }
      .port-rs__job ul { display: grid; gap: .35rem; margin: 0; padding-left: 1.1rem; font-size: .9375rem; }
      .port-rs__cta { justify-self: start; }
      @media (min-width: 48em) { .port-rs__cols { grid-template-columns: minmax(0, 15rem) minmax(0, 1fr); } .port-rs__stamp { width: 6rem; } .port-rs__ring { font-size: .5625rem; } .port-rs__head > div { padding-right: 7.5rem; } }
    `,
    motion: `
      .port-rs__sheet { animation: pop .9s ${EASE} both; }
      .port-rs__side section, .port-rs__job { animation: rise .8s ${EASE} both; }
      ${stagger('.port-rs__side section', 3, 0.12, 0.35)}
      .port-rs__job { animation-delay: calc(var(--k) * .12s + .45s); }
      .port-rs__ring { animation: spin-slow 14s linear infinite; }
      .port-rs__tags li { animation: pop .5s ${EASE} both; }
      ${stagger('.port-rs__tags li', 8, 0.05, 0.6)}`,
  },
];
