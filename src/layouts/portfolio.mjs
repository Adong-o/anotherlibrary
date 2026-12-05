// Portfolio and personal sites: floating and editorial navigation, four heroes (giant name, cycling roles, tilting business card, terminal),
// four ways to show work (hover-preview index, offset grid, sideways rail, case study). The rest is in _port-more.mjs.
// Everything works without JavaScript and everything moves when animations are on.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';
import { me, NAV, shot, face, mail, year, head, HEAD_CSS, fitLines, FIT_CSS, FIT_MOTION, ringText, ringNodes, stagger } from './_port-kit.mjs';
import more from './_port-more.mjs';
import extra from './_port-extra.mjs';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const base = [
  // ------------------------------------------------------------------ navigation
  {
    id: 'portfolio-nav-pill', name: 'Floating pill navigation',
    blurb: 'A glass pill that floats at the top and stays there while you scroll: monogram, four links with a soft highlight, a pulsing availability dot and one button. Folds into a menu on phones.',
    tags: ['nav', 'sticky', 'pill', 'glass', 'floating', 'status', 'motion'], h: 240,
    build: () => {
      const m = me();
      return h('header', {},
        h('div.al-container.port-np', {},
          h('nav.port-np__bar', { 'aria-label': 'Primary' },
            h('a.port-np__brand', { href: '#top', 'aria-label': `${m.full}, back to top` }, h('span.port-np__mono', {}, m.initials), h('span.port-np__name', {}, m.first)),
            h('ul.port-np__links', {}, NAV.map(([t, href]) => h('li', {}, h('a', { href }, t)))),
            h('span.port-np__status', {}, h('i.port-np__dot', { 'aria-hidden': 'true' }), D.area(0)),
            h('a.al-btn.al-btn--primary.al-btn--sm.port-np__cta', { href: '#contact' }, D.cta(0)),
            h('details.port-np__menu', {},
              h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'port-i-open' }), icon('x', { class: 'port-i-close' })),
              h('div.port-np__sheet', {}, h('ul', {}, NAV.map(([t, href]) => h('li', {}, h('a', { href }, t)))), h('a.al-btn.al-btn--primary.al-btn--block', { href: '#contact' }, D.cta(0)))))));
    },
    css: `
      position: sticky; top: 0; z-index: 30; padding-block: .75rem;
      .port-np { position: relative; }
      .port-np__bar { display: flex; align-items: center; gap: .75rem; padding: .4rem .45rem .4rem .5rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: color-mix(in oklab, var(--al-bg) 80%, transparent); backdrop-filter: blur(14px) saturate(1.4); box-shadow: var(--al-shadow-sm); }
      .port-np__brand { display: inline-flex; align-items: center; gap: .6rem; margin-right: auto; font: 700 1rem/1 var(--al-font-display); }
      .port-np__name { white-space: nowrap; }
      .port-np__mono { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; border-radius: 50%; background: var(--al-fg); color: var(--al-bg); font-size: .8125rem; letter-spacing: .02em; transition: rotate .6s ${EASE}; }
      .port-np__brand:hover .port-np__mono { rotate: 360deg; }
      .port-np__links { display: none; margin: 0; padding: 0; list-style: none; }
      .port-np__links a { display: block; padding: .55rem 1rem; border-radius: var(--al-radius-chip); color: var(--al-muted); font-size: .9375rem; font-weight: 600; transition: color .2s ease, background-color .2s ease; }
      .port-np__links a:hover, .port-np__links a:focus-visible { color: var(--al-fg); background: var(--al-surface-2); }
      .port-np__status { display: none; align-items: center; gap: .5rem; color: var(--al-muted); font-size: .8125rem; font-weight: 600; white-space: nowrap; }
      .port-np__dot { position: relative; width: .55rem; height: .55rem; border-radius: 50%; background: var(--al-success); }
      .port-np__cta { display: none; }
      .port-np__menu > summary { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; list-style: none; cursor: pointer; border-radius: 50%; background: var(--al-surface-2); }
      .port-np__menu > summary::-webkit-details-marker { display: none; }
      .port-i-close { display: none; }
      .port-np__menu[open] .port-i-open { display: none; }
      .port-np__menu[open] .port-i-close { display: inline-block; }
      .port-np__sheet { position: absolute; inset: calc(100% + .35rem) 0 auto; display: grid; gap: .75rem; padding: .75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-bg); box-shadow: var(--al-shadow-lg); }
      .port-np__sheet ul { display: grid; margin: 0; padding: 0; list-style: none; }
      .port-np__sheet li a { display: block; padding: .8rem 1rem; border-radius: var(--al-radius-sm); font: 700 1.25rem/1.2 var(--al-font-display); }
      .port-np__sheet li a:hover { background: var(--al-surface-2); }
      @media (min-width: 52em) { .port-np__links { display: flex; } .port-np__cta { display: inline-flex; } .port-np__menu { display: none; } }
      @media (min-width: 70em) { .port-np__status { display: inline-flex; } }
    `,
    motion: `
      .port-np { animation: drop .7s ${EASE} both; }
      .port-np__links li { animation: rise .6s ${EASE} both; }
      ${stagger('.port-np__links li', 5, 0.07, 0.25)}
      .port-np__dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: var(--al-success); animation: pf-ping 2.2s ease-out infinite; }
      @keyframes pf-ping { to { scale: 3.4; opacity: 0; } }
      @supports (animation-timeline: scroll()) {
        .port-np__bar { animation: pf-np-scroll linear both; animation-timeline: scroll(root); animation-range: 0 9rem; }
        @keyframes pf-np-scroll { to { box-shadow: var(--al-shadow-lg); background: color-mix(in oklab, var(--al-bg) 94%, transparent); } }
      }`,
  },
  {
    id: 'portfolio-nav-index', name: 'Numbered index navigation',
    blurb: 'An editorial header with your name set large on the left and a numbered index of links on the right, each label rolling upward on hover. On phones a menu opens a full-width list of big numbered links.',
    tags: ['nav', 'editorial', 'numbered', 'roll-hover', 'mobile-menu', 'motion'], h: 300,
    build: () => {
      const m = me();
      const rows = NAV.map(([t, href], i) => [String(i + 1).padStart(2, '0'), t, href]);
      return h('header', {},
        h('div.al-container.port-ni', {},
          h('a.port-ni__brand', { href: '#top' }, m.full),
          h('p.port-ni__where', {}, D.hours(0).time),
          h('nav.port-ni__nav', { 'aria-label': 'Primary' },
            h('ol.port-ni__list', {}, rows.map(([n, t, href]) => h('li', {}, h('a.port-ni__link', { href }, h('span.port-ni__no', {}, n), h('span.port-ni__roll', {}, h('span', {}, t), h('span', { 'aria-hidden': 'true' }, t))))))),
          h('details.port-ni__menu', {},
            h('summary', {}, h('span', {}, 'Menu'), icon('menu', { class: 'port-i-open' }), icon('x', { class: 'port-i-close' })),
            h('ol.port-ni__sheet', {}, rows.map(([n, t, href]) => h('li', {}, h('a', { href }, h('span.port-ni__no', {}, n), t)))))));
    },
    css: `
      position: relative; z-index: 20; border-bottom: var(--al-hair) solid var(--al-border-strong);
      .port-ni { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 1rem; min-height: 4.5rem; padding-block: .85rem; }
      .port-ni__brand { font: 800 clamp(1.35rem, 1rem + 1.6vw, 2rem)/1 var(--al-font-display); letter-spacing: -.03em; }
      .port-ni__where, .port-ni__nav { display: none; }
      .port-ni__no { color: var(--al-muted); font: 600 .8125rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; letter-spacing: .08em; }
      .port-ni__menu > summary { display: inline-flex; align-items: center; gap: .6rem; min-height: 2.75rem; padding: 0 1rem; list-style: none; cursor: pointer; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-weight: 700; }
      .port-ni__menu > summary::-webkit-details-marker { display: none; }
      .port-i-close { display: none; }
      .port-ni__menu[open] .port-i-open { display: none; }
      .port-ni__menu[open] .port-i-close { display: inline-block; }
      .port-ni__sheet { position: absolute; inset: 100% 0 auto; z-index: 5; display: grid; margin: 0; padding: .5rem 1rem 1rem; list-style: none; border: var(--al-hair) solid var(--al-border-strong); border-top: 0; background: var(--al-bg); box-shadow: var(--al-shadow-lg); }
      .port-ni__sheet a { display: flex; align-items: baseline; gap: 1rem; padding-block: .6rem; border-bottom: var(--al-hair) solid var(--al-border); font: 800 clamp(2rem, 9vw, 3rem)/1.1 var(--al-font-display); letter-spacing: -.03em; }
      .port-ni__sheet li:last-child a { border-bottom: 0; }
      @media (min-width: 52em) {
        .port-ni { grid-template-columns: auto minmax(0, 1fr) auto; gap: 2rem; }
        .port-ni__where { display: block; justify-self: center; margin: 0; color: var(--al-muted); font-size: .875rem; }
        .port-ni__nav { display: block; }
        .port-ni__menu { display: none; }
        .port-ni__list { display: flex; gap: clamp(1rem, 2.5vw, 2.25rem); margin: 0; padding: 0; list-style: none; }
        .port-ni__link { display: inline-flex; align-items: baseline; gap: .45rem; font-weight: 700; }
        .port-ni__roll { display: inline-block; overflow: hidden; height: 1.3em; line-height: 1.3; }
        .port-ni__roll > span { display: block; transition: translate .4s ${EASE}; }
        .port-ni__link:hover .port-ni__roll > span, .port-ni__link:focus-visible .port-ni__roll > span { translate: 0 -100%; }
        .port-ni__link:hover .port-ni__no, .port-ni__link:focus-visible .port-ni__no { color: var(--al-accent-ink); }
      }
    `,
    motion: `
      .port-ni__brand { animation: rise .7s ${EASE} both; }
      .port-ni__list li { animation: rise .7s ${EASE} both; }
      ${stagger('.port-ni__list li', 5, 0.08, 0.2)}
      .port-ni__where { animation: fade 1s .5s both; }
      .port-ni::after { content: ''; position: absolute; inset: auto 0 -1px; height: .1875rem; background: var(--al-accent); transform-origin: 0 50%; animation: grow-x 1.2s .1s ${EASE} both; }`,
  },

  // ------------------------------------------------------------------ heroes
  {
    id: 'portfolio-hero-giant', name: 'Giant name with turning badge',
    blurb: 'Your name set as large as the screen allows, letter by letter, the last name in outline. A round badge turns beside the intro, with a portrait, two buttons and a ticker of the things you make.',
    tags: ['hero', 'giant-type', 'name', 'outline', 'badge', 'ticker', 'motion'], h: 900, pageLevel: true,
    build: () => {
      const m = me();
      const lines = [m.first, m.last].filter(Boolean);
      const ring = ringText(`${D.area(0)} · ${D.area(1)} · `);
      const set = (hid) => Array.from({ length: 6 }, (_, i) => h('span.port-hg__tick', hid ? { 'aria-hidden': 'true' } : {}, D.word(i), icon('asterisk', { size: 18 })));
      return h('section', {},
        h('div.al-container.port-hg', {},
          h('div.port-hg__meta', {}, h('p.al-kicker', {}, D.kicker), h('p.port-hg__avail', {}, h('i.port-hg__dot', { 'aria-hidden': 'true' }), D.area(0))),
          h('h1.port-hg__name', { 'aria-label': m.full }, fitLines(lines, { cls: 'port-hg__ln', outline: [1] })),
          h('div.port-hg__row', {},
            face(2, { cls: 'port-hg__ph', ratio: '4 / 5', sizes: '(min-width: 56em) 16vw, 40vw', w: 700, eager: true }),
            h('div.port-hg__intro', {}, h('p.al-lead', {}, D.lead(0)),
              h('div.port-hg__actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#work' }, D.cta(1), icon('arrow-down')), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#contact' }, D.cta(2)))),
            h('a.port-hg__badge', { href: '#contact', 'aria-label': D.area(0) }, h('span.port-hg__ring', { 'aria-hidden': 'true', style: `--n: ${ring.length}` }, ringNodes(ring)), icon('arrow-up-right', { size: 28 })))),
        h('div.port-hg__ticker', {}, h('div.port-hg__track', {}, set(false), set(true))));
    },
    css: `
      overflow-x: clip;
      .port-hg { display: grid; gap: clamp(1.25rem, 3vw, 2.25rem); padding-block: clamp(1rem, 3vw, 2.5rem) clamp(1.5rem, 4vw, 3rem); }
      .port-hg__meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.5rem; }
      .port-hg__meta .al-kicker, .port-hg__avail { margin: 0; }
      .port-hg__avail { display: inline-flex; align-items: center; gap: .55rem; padding: .4rem .9rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-surface); font-size: .875rem; font-weight: 600; }
      .port-hg__dot { position: relative; width: .55rem; height: .55rem; border-radius: 50%; background: var(--al-success); }
      .port-hg__name { display: grid; gap: clamp(.25rem, 1.4vw, 1rem); margin: 0; }
      ${FIT_CSS('port-hg__ln')}
      .port-hg__row { display: grid; grid-template-columns: auto auto; grid-template-areas: "ph badge" "intro intro"; justify-content: space-between; align-items: center; gap: 1.5rem; }
      .port-hg__ph { grid-area: ph; width: clamp(7rem, 34vw, 9.5rem); border-radius: var(--al-radius); rotate: -3deg; box-shadow: var(--al-shadow-lg); }
      .port-hg__intro { grid-area: intro; display: grid; gap: 1.25rem; max-width: 38rem; }
      .port-hg__intro > p { margin: 0; }
      .port-hg__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .port-hg__badge { grid-area: badge; position: relative; display: grid; place-items: center; width: clamp(6rem, 26vw, 7.5rem); aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); transition: scale .3s ${EASE}; }
      .port-hg__badge:hover { scale: 1.08; }
      .port-hg__ring { position: absolute; inset: 0; font: 700 .625rem/1 var(--al-font-body); }
      .port-hg__ring span { position: absolute; inset: .45rem; text-align: center; transform: rotate(calc(var(--i) * 360deg / var(--n))); }
      .port-hg__ticker { overflow: hidden; padding-block: .9rem; border-block: var(--al-hair) solid var(--al-border-strong); }
      .port-hg__track { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem 2rem; }
      .port-hg__tick { display: inline-flex; align-items: center; gap: 2rem; white-space: nowrap; font: 700 clamp(1.1rem, .9rem + 1vw, 1.75rem)/1.2 var(--al-font-display); letter-spacing: .03em; text-transform: uppercase; }
      .port-hg__tick .al-icon { flex: none; color: var(--al-accent-ink); }
      .port-hg__tick[aria-hidden] { display: none; }
      @media (min-width: 56em) {
        .port-hg__row { grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: "ph intro badge"; justify-content: stretch; gap: clamp(2rem, 4vw, 3.5rem); }
        .port-hg__ph { width: clamp(9rem, 15vw, 13rem); }
        .port-hg__badge { width: clamp(7.5rem, 11vw, 9.5rem); }
      }
    `,
    motion: `
      ${FIT_MOTION('port-hg__ln')}
      .port-hg__meta, .port-hg__row { animation: rise .8s .7s ${EASE} both; }
      .port-hg__ph { animation: pop .9s .9s ${EASE} both; }
      .port-hg__ring { animation: spin-slow 18s linear infinite; }
      .port-hg__dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: var(--al-success); animation: pf-ping 2.2s ease-out infinite; }
      @keyframes pf-ping { to { scale: 3.4; opacity: 0; } }
      .port-hg__ticker { mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
      .port-hg__track { flex-wrap: nowrap; justify-content: flex-start; gap: 2rem; width: max-content; animation: marquee 40s linear infinite; }
      .port-hg__tick[aria-hidden] { display: inline-flex; }`,
  },
  {
    id: 'portfolio-hero-roles', name: 'Cycling roles in an arch',
    blurb: 'A short "I make" headline whose last word keeps changing, sliding up through what you do, beside a portrait in an arch with four tool tags floating around it.',
    tags: ['hero', 'cycling-words', 'arch', 'portrait', 'tags', 'floating', 'motion'], h: 860, pageLevel: true,
    build: () => {
      const WORDS = [0, 1, 2, 3].map((i) => D.word(i));
      return h('section', {},
        h('div.al-container.port-hr', {},
          h('div.port-hr__text', {},
            h('p.al-kicker', {}, D.kicker),
            h('h1.al-h1.port-hr__title', {}, h('span.port-hr__pre', {}, 'I make'),
              h('span.port-hr__verbs', {}, WORDS.map((w, k) => h('span', { style: `--k: ${k}`, 'aria-hidden': k ? 'true' : undefined }, w)))),
            h('p.al-lead', {}, D.lead(0)),
            h('div.port-hr__actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#work' }, D.cta(1), icon('arrow-right')), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#contact' }, D.cta(2))),
            h('p.port-hr__avail', {}, h('i.port-hr__dot', { 'aria-hidden': 'true' }), D.area(0))),
          h('div.port-hr__stage', {},
            face(5, { cls: 'port-hr__ph', ratio: '4 / 5', sizes: '(min-width: 56em) 36vw, 90vw', w: 1000, eager: true }),
            [['pen-tool', 0], ['code-xml', 1], ['sparkles', 2], ['layers', 3]].map(([ic, k]) => h('span', { class: ['port-hr__chip', `port-hr__chip--${'abcd'[k]}`], style: `--k: ${k}` }, icon(ic, { size: 16 }), D.word(k + 1))))));
    },
    css: `
      overflow-x: clip;
      .port-hr { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; padding-block: clamp(1.5rem, 5vw, 4.5rem); }
      .port-hr__text { container-type: inline-size; display: grid; justify-items: start; gap: clamp(1rem, 2.4vw, 1.6rem); }
      .port-hr__text > p, .port-hr__text > h1 { margin: 0; }
      .port-hr__title { max-width: 100%; font-size: clamp(2.25rem, 12cqi, 6.25rem); line-height: .98; letter-spacing: -.035em; }
      .port-hr__pre { display: block; color: var(--al-muted); font-size: .5em; font-weight: 600; letter-spacing: -.01em; }
      .port-hr__verbs { display: inline-grid; overflow: clip; padding-bottom: .14em; margin-bottom: -.14em; vertical-align: bottom; color: var(--al-accent-ink); }
      .port-hr__verbs > span { grid-area: 1 / 1; white-space: nowrap; }
      .port-hr__verbs > span:not(:first-child) { display: none; }
      .port-hr__text .al-lead { max-width: 34rem; }
      .port-hr__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .port-hr__avail { display: inline-flex; align-items: center; gap: .55rem; color: var(--al-muted); font-size: .9375rem; font-weight: 600; }
      .port-hr__dot { width: .55rem; height: .55rem; border-radius: 50%; background: var(--al-success); }
      .port-hr__stage { position: relative; justify-self: center; width: min(100%, 27rem); padding: .75rem; }
      .port-hr__ph { border-radius: 999px 999px var(--al-radius) var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .port-hr__chip { position: absolute; display: inline-flex; align-items: center; gap: .5rem; padding: .55rem .9rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); box-shadow: var(--al-shadow-sm); font: 700 .875rem/1 var(--al-font-display); white-space: nowrap; }
      .port-hr__chip .al-icon { color: var(--al-accent-ink); }
      .port-hr__chip--a { top: 10%; left: 0; rotate: -5deg; }
      .port-hr__chip--b { top: 34%; right: 0; rotate: 4deg; }
      .port-hr__chip--c { bottom: 24%; left: 0; rotate: 3deg; }
      .port-hr__chip--d { bottom: 7%; right: 3%; rotate: -4deg; }
      @media (min-width: 56em) { .port-hr { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); } .port-hr__stage { justify-self: end; } .port-hr__chip--a { left: -2.5rem; } .port-hr__chip--c { left: -3rem; } }
    `,
    motion: `
      .port-hr__verbs > span, .port-hr__verbs > span:not(:first-child) { display: block; animation: pf-verb 12s ${EASE} infinite both; animation-delay: calc(var(--k) * 3s); }
      @keyframes pf-verb { 0% { translate: 0 105%; opacity: 0; } 5%, 25% { translate: 0 0; opacity: 1; } 30%, 100% { translate: 0 -105%; opacity: 0; } }
      .port-hr__text > * { animation: rise .8s ${EASE} both; }
      ${stagger('.port-hr__text > *', 6, 0.09, 0.05)}
      .port-hr__ph { animation: pf-arch 1.1s ${EASE} both; }
      @keyframes pf-arch { from { clip-path: inset(100% 0 0 0 round 999px 999px 0 0); } }
      .port-hr__chip { animation: am-float 5s ease-in-out infinite; animation-delay: calc(var(--k) * -1.3s); }
      .port-hr__dot { animation: pulse 1.8s ease-in-out infinite; }`,
  },
  {
    id: 'portfolio-hero-card', name: 'Tilting business card',
    blurb: 'A business card that turns slowly in 3D, with a portrait, your name, three tags and a status line, stacked on two ghost cards beside the headline, two buttons and three quick facts.',
    tags: ['hero', 'business-card', '3d', 'tilt', 'portrait', 'facts', 'motion'], h: 880, pageLevel: true,
    build: () => {
      const m = me();
      return h('section', {},
        h('div.al-container.port-hc', {},
          h('div.port-hc__text', {},
            h('p.al-kicker', {}, D.kicker),
            h('h1.al-h1.port-hc__title', {}, D.h1(0)),
            h('p.al-lead', {}, D.lead(0)),
            h('div.port-hc__actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#work' }, D.cta(1), icon('arrow-right')), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#contact' }, D.cta(2))),
            h('dl.port-hc__facts', {}, [0, 1, 2].map((i) => h('div', {}, h('dt', {}, D.hours(i).days), h('dd', {}, D.hours(i).time))))),
          h('div.port-hc__stage', {},
            h('article.port-hc__card', { 'aria-label': `${m.full}, business card` },
              h('div.port-hc__top', {}, h('span.port-hc__mono', {}, m.initials), icon('asterisk', { size: 22 })),
              face(1, { cls: 'port-hc__ph', ratio: '1 / 1', sizes: '(min-width: 56em) 22rem, 90vw', w: 800, eager: true }),
              h('div.port-hc__id', {}, h('p.port-hc__name', {}, m.full), h('p.port-hc__role', {}, D.kicker)),
              h('ul.port-hc__tags', {}, [0, 1, 2].map((i) => h('li', {}, D.word(i)))),
              h('p.port-hc__foot', {}, h('span', {}, h('i.port-hc__dot', { 'aria-hidden': 'true' }), D.area(0)), icon('arrow-up-right', { size: 18 }))))));
    },
    css: `
      overflow-x: clip;
      .port-hc { display: grid; gap: clamp(2rem, 6vw, 4.5rem); align-items: center; padding-block: clamp(1.5rem, 5vw, 4.5rem); }
      .port-hc__text { container-type: inline-size; display: grid; justify-items: start; gap: clamp(1rem, 2.4vw, 1.5rem); }
      .port-hc__text > p, .port-hc__text > h1 { margin: 0; }
      .port-hc__title { max-width: 100%; font-size: clamp(2.25rem, 9.5cqi, 5.5rem); line-height: .98; letter-spacing: -.035em; text-wrap: balance; }
      .port-hc__text .al-lead { max-width: 34rem; }
      .port-hc__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .port-hc__facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; width: 100%; margin: .5rem 0 0; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-hc__facts dt { color: var(--al-muted); font-size: .8125rem; }
      .port-hc__facts dd { margin: .2rem 0 0; font: 700 clamp(.9375rem, .85rem + .4vw, 1.125rem)/1.25 var(--al-font-display); }
      .port-hc__stage { position: relative; isolation: isolate; display: grid; place-items: center; padding-block: 1.5rem; perspective: 70rem; }
      .port-hc__stage::before, .port-hc__stage::after { content: ''; position: absolute; z-index: -1; inset: 2rem calc(50% - 10.5rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: calc(var(--al-radius) * 1.5); background: var(--al-accent-soft); }
      .port-hc__stage::before { rotate: 7deg; translate: .75rem .25rem; }
      .port-hc__stage::after { rotate: 12deg; translate: 1.5rem .5rem; background: var(--al-surface-2); }
      .port-hc__card { position: relative; overflow: hidden; display: grid; gap: .9rem; width: min(100%, 21rem); padding: 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: calc(var(--al-radius) * 1.5); background: var(--al-surface); box-shadow: var(--al-shadow-lg); rotate: -3deg; transition: rotate .6s ${EASE}; }
      .port-hc__stage:hover .port-hc__card { rotate: 0deg; }
      .port-hc__card::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(105deg, transparent 36%, color-mix(in oklab, var(--al-bg) 50%, transparent) 50%, transparent 64%); translate: -130% 0; pointer-events: none; }
      .port-hc__top { display: flex; align-items: center; justify-content: space-between; color: var(--al-accent-ink); }
      .port-hc__mono { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; border-radius: 50%; background: var(--al-fg); color: var(--al-bg); font: 700 .8125rem/1 var(--al-font-display); }
      .port-hc__ph { border-radius: var(--al-radius); }
      .port-hc__id p { margin: 0; }
      .port-hc__name { font: 800 1.5rem/1.1 var(--al-font-display); letter-spacing: -.02em; }
      .port-hc__role { margin-top: .25rem; color: var(--al-muted); font-size: .875rem; }
      .port-hc__tags { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0; padding: 0; list-style: none; }
      .port-hc__tags li { padding: .3rem .7rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-size: .8125rem; font-weight: 600; }
      .port-hc__foot { display: flex; align-items: center; justify-content: space-between; margin: 0; padding-top: .75rem; border-top: var(--al-hair) solid var(--al-border); font-size: .875rem; font-weight: 600; }
      .port-hc__foot span { display: inline-flex; align-items: center; gap: .5rem; }
      .port-hc__dot { width: .55rem; height: .55rem; border-radius: 50%; background: var(--al-success); }
      @media (min-width: 56em) { .port-hc { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); } }
    `,
    motion: `
      .port-hc__text > * { animation: rise .8s ${EASE} both; }
      ${stagger('.port-hc__text > *', 6, 0.09, 0.05)}
      .port-hc__card { rotate: none; transform-style: preserve-3d; animation: pf-card 9s ease-in-out infinite alternate; }
      @keyframes pf-card { 0% { transform: rotateY(-16deg) rotateX(5deg) rotate(-3deg); } 100% { transform: rotateY(14deg) rotateX(-4deg) rotate(2deg); } }
      .port-hc__stage:hover .port-hc__card { animation-play-state: paused; }
      .port-hc__card::after { animation: pf-shine 6s ease-in-out infinite; }
      @keyframes pf-shine { 0%, 55% { translate: -130% 0; } 100% { translate: 130% 0; } }
      .port-hc__stage::before { animation: pf-ghost 9s ease-in-out infinite alternate; }
      @keyframes pf-ghost { to { rotate: 3deg; translate: -.5rem .5rem; } }
      .port-hc__dot { animation: pulse 1.8s ease-in-out infinite; }`,
  },
  {
    id: 'portfolio-hero-terminal', name: 'Terminal that types your intro',
    blurb: 'A terminal window that types out your introduction line by line: whoami, about, a list of projects and a contact command, ending on a blinking caret. Three headline numbers sit beneath it.',
    tags: ['hero', 'terminal', 'typing', 'developer', 'code', 'stats', 'motion'], h: 860, pageLevel: true,
    build: () => {
      const m = me();
      const CMDS = ['whoami', 'cat about.txt', 'ls work/', 'open contact'];
      let t = 0.3; const at = CMDS.map((c) => { const d = t; t += c.length * 0.07 + 1.1; return d.toFixed(2); });
      const step = (k, ...kids) => h('div.port-ht__step', { style: `--d: ${at[k]}s; --n: ${CMDS[k].length}` },
        h('p.port-ht__ln', {}, h('span.port-ht__ps', { 'aria-hidden': 'true' }, '$'), h('span.port-ht__cmd', {}, CMDS[k])), kids);
      return h('section', {},
        h('div.al-container.port-ht', {},
          h('div.port-ht__win', { role: 'group', 'aria-label': 'Terminal' },
            h('div.port-ht__bar', {}, h('span.port-ht__dots', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), h('span.port-ht__title', {}, `${m.first.toLowerCase()} — zsh`)),
            h('div.port-ht__body', {},
              step(0, h('h1.port-ht__out.port-ht__h1', {}, m.full, h('span', {}, D.kicker))),
              step(1, h('p.port-ht__out', {}, D.lead(0))),
              step(2, h('ul.port-ht__out.port-ht__ls', {}, [0, 1, 2, 3].map((i) => h('li', {}, h('a', { href: '#work' }, `${slug(D.proj(i).title)}/`))))),
              step(3, h('p.port-ht__out', {}, h('a.port-ht__mail', { href: mail('Hello') }, 'Start a project'), ' or write to ', h('b', {}, T.email)),
                h('p.port-ht__ln.port-ht__ln--end', {}, h('span.port-ht__ps', { 'aria-hidden': 'true' }, '$'), h('span.port-ht__caret', { 'aria-hidden': 'true' }))))),
          h('dl.port-ht__stats', {}, [0, 1, 2].map((i) => h('div', {}, h('dd', {}, D.stat(i).v), h('dt', {}, D.stat(i).l))))));
    },
    css: `
      .port-ht { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); padding-block: clamp(1.5rem, 5vw, 4.5rem); }
      .port-ht__win { overflow: hidden; width: min(100%, 56rem); margin-inline: auto; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-lg); font-family: var(--al-font-mono); }
      .port-ht__bar { display: flex; align-items: center; gap: .75rem; padding: .7rem 1rem; border-bottom: var(--al-hair) solid var(--al-border-strong); background: var(--al-surface-2); }
      .port-ht__dots { display: inline-flex; gap: .4rem; }
      .port-ht__dots i { width: .7rem; height: .7rem; border-radius: 50%; background: var(--al-border-strong); }
      .port-ht__dots i:first-child { background: var(--al-danger); }
      .port-ht__dots i:nth-child(2) { background: var(--al-warning); }
      .port-ht__dots i:nth-child(3) { background: var(--al-success); }
      .port-ht__title { color: var(--al-muted); font-size: .8125rem; }
      .port-ht__body { display: grid; gap: 1.1rem; padding: clamp(1rem, 3vw, 2rem); font-size: clamp(.8125rem, .75rem + .3vw, .9375rem); line-height: 1.6; }
      .port-ht__step { display: grid; gap: .35rem; min-width: 0; }
      .port-ht__ln { display: flex; align-items: baseline; gap: .6ch; margin: 0; }
      .port-ht__ps { color: var(--al-accent-ink); font-weight: 700; }
      .port-ht__cmd { display: inline-block; overflow: hidden; width: calc(var(--n) * 1ch); white-space: nowrap; vertical-align: bottom; }
      .port-ht__out { margin: 0; padding-left: calc(1ch + .6ch); color: var(--al-muted); }
      .port-ht__h1 { display: grid; gap: .25rem; color: var(--al-fg); font: 800 clamp(1.75rem, 1.2rem + 3vw, 3.25rem)/1.05 var(--al-font-display); letter-spacing: -.03em; }
      .port-ht__h1 span { color: var(--al-muted); font: 500 clamp(.8125rem, .75rem + .3vw, .9375rem)/1.4 var(--al-font-mono); letter-spacing: 0; }
      .port-ht__ls { display: flex; flex-wrap: wrap; gap: .25rem 1.75ch; list-style: none; }
      .port-ht__ls a { color: var(--al-accent-ink); text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .2em; }
      .port-ht__ls a:hover { background: var(--al-accent-soft); }
      .port-ht__mail { color: var(--al-accent-ink); font-weight: 700; text-underline-offset: .2em; }
      .port-ht__out b { color: var(--al-fg); }
      .port-ht__caret { display: inline-block; width: .6ch; height: 1.1em; background: var(--al-fg); }
      .port-ht__stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; width: min(100%, 56rem); margin: 0 auto; }
      .port-ht__stats div { display: grid; gap: .25rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-ht__stats dd { margin: 0; font: 800 clamp(1.5rem, 1.1rem + 2vw, 2.75rem)/1 var(--al-font-display); letter-spacing: -.03em; }
      .port-ht__stats dt { color: var(--al-muted); font-size: .875rem; }
    `,
    motion: `
      .port-ht__cmd { animation: pf-type calc(var(--n) * .07s) steps(var(--n), end) both; animation-delay: var(--d); }
      @keyframes pf-type { from { width: 0; } }
      .port-ht__ps { animation: fade .01s both; animation-delay: var(--d); }
      .port-ht__out { animation: fade .5s both; animation-delay: calc(var(--d) + var(--n) * .07s + .15s); }
      .port-ht__ln--end { animation: fade .01s both; animation-delay: calc(var(--d) + var(--n) * .07s + .6s); }
      .port-ht__caret { animation: blink 1s steps(1) infinite; }
      .port-ht__win { animation: pop .8s ${EASE} both; }
      .port-ht__stats div { animation: rise .8s ${EASE} both; }
      ${stagger('.port-ht__stats div', 3, 0.12, 0.6)}`,
  },

  // ------------------------------------------------------------------ work
  {
    id: 'portfolio-work-index', name: 'Project index with hover previews',
    blurb: 'Projects as a big typographic list. Point at a row and a tall preview fades in beside it while the other rows dim. On phones each row carries its own picture. No script needed.',
    tags: ['work', 'index', 'list', 'hover-preview', 'typographic', 'sticky', 'motion'], h: 1100, anchor: 'work',
    build: () => h('section', {},
      h('div.al-container', {},
        head(D.sells.many.replace(/^./, (c) => c.toUpperCase()), D.h2(2), null),
        h('ol.port-wi__list', {}, [0, 1, 2, 3, 4, 5].map((i) => {
          const p = D.proj(i);
          return h('li.port-wi__item', {},
            h('a.port-wi__row', { href: mail('About: ' + p.title) },
              h('span.port-wi__no', {}, String(i + 1).padStart(2, '0')),
              h('span.port-wi__t', {}, p.title),
              h('span.port-wi__meta', {}, h('span', {}, p.kind), h('span', {}, p.place), h('span', {}, year(i)), icon('arrow-up-right', { size: 18 }))),
            shot(i, { cls: 'port-wi__pv', sizes: '(min-width: 56em) 26rem, 90vw', w: 900 }));
        })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-wi__list { display: grid; margin: 0; padding: 0; list-style: none; }
      .port-wi__item { display: grid; gap: .9rem; padding-block: 1.25rem; border-top: var(--al-hair) solid var(--al-border-strong); }
      .port-wi__item:last-child { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .port-wi__row { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; gap: .35rem 1rem; color: inherit; }
      .port-wi__no { color: var(--al-muted); font: 600 .8125rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; letter-spacing: .08em; }
      .port-wi__t { min-width: 0; font: 800 clamp(1.75rem, 1rem + 4.2vw, 4.25rem)/1 var(--al-font-display); letter-spacing: -.035em; text-wrap: balance; }
      .port-wi__meta { grid-column: 2; display: flex; flex-wrap: wrap; align-items: center; gap: .3rem 1rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; }
      .port-wi__meta > span:first-child { padding: .15rem .65rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); color: var(--al-fg); }
      .port-wi__meta .al-icon { margin-left: auto; color: var(--al-accent-ink); }
      .port-wi__pv { --al-ratio: 16 / 10; border-radius: var(--al-radius); }
      @media (min-width: 56em) {
        .port-wi__list { grid-template-columns: minmax(0, 1fr) minmax(0, 26rem); column-gap: clamp(2rem, 5vw, 5rem); }
        .port-wi__item, .port-wi__item:last-child { display: contents; }
        .port-wi__row { grid-column: 1; padding-block: 1.4rem; border-top: var(--al-hair) solid var(--al-border-strong); transition: translate .35s ${EASE}, opacity .3s ease; }
        .port-wi__item:last-child .port-wi__row { border-bottom: var(--al-hair) solid var(--al-border-strong); }
        .port-wi__row:hover, .port-wi__row:focus-visible { translate: .75rem 0; }
        .port-wi__pv { --al-ratio: 4 / 5; grid-column: 2; grid-row: 1 / span 6; position: sticky; top: 5.5rem; align-self: start; opacity: 0; scale: .96; pointer-events: none; transition: opacity .35s ease, scale .5s ${EASE}; }
        .port-wi__list:not(:has(.port-wi__row:is(:hover, :focus-visible))) .port-wi__item:first-child .port-wi__pv { opacity: 1; scale: 1; }
        .port-wi__list:has(.port-wi__row:is(:hover, :focus-visible)) .port-wi__row:not(:hover, :focus-visible) { opacity: .35; }
        ${[0, 1, 2, 3, 4, 5].map((k) => `.port-wi__list:has(.port-wi__item:nth-child(${k + 1}) .port-wi__row:is(:hover, :focus-visible)) .port-wi__item:nth-child(${k + 1}) .port-wi__pv { opacity: 1; scale: 1; }`).join('\n        ')}
      }
    `,
    motion: `
      .port-wi__row { animation: slide-in .7s ${EASE} both; }
      @media (min-width: 56em) { ${stagger('.port-wi__item .port-wi__row', 1, 0, 0)} }
      @supports (animation-timeline: view()) {
        .port-wi__item { animation: rise-in linear both; animation-timeline: view(); animation-range: entry 0% entry 60%; }
        .port-wi__row { animation: none; }
      }`,
  },
  {
    id: 'portfolio-work-grid', name: 'Filterable project grid',
    blurb: 'Six projects in a staggered grid with Brand, Product and Web chips that filter without a script: other cards leave on a phone and fade back on a wide screen. Pictures zoom and arrows turn on hover.',
    tags: ['work', 'grid', 'filter', 'chips', 'staggered', 'hover', 'scroll-reveal', 'motion'], h: 1500, anchor: 'work',
    build: (c) => {
      const P = [0, 1, 2, 3, 4, 5].map((i) => D.proj(i));
      const kinds = [...new Set(P.map((p) => p.kind))].slice(0, 3);
      const group = c.id('kind');
      return h('section', {},
        h('div.al-container', {},
          head(D.sells.many.replace(/^./, (x) => x.toUpperCase()), D.h2(2), D.lead(1)),
          h('fieldset.port-wg__bar', {}, h('legend.al-sr', {}, 'Show projects'),
            ['All', ...kinds].map((t, k) => h('label.port-wg__chip', {},
              h('input', { type: 'radio', name: group, value: k ? String(k - 1) : 'all', checked: k === 0 }),
              h('span', {}, t, h('b', {}, String(k ? P.filter((p) => p.kind === t).length : P.length)))))),
          h('ul.port-wg__grid', {}, P.map((p, i) => h('li.port-wg__item', { style: `--k: ${i}`, 'data-g': String(kinds.indexOf(p.kind)) },
            h('article.port-wg__card', {},
              shot(i, { cls: 'port-wg__ph', sizes: '(min-width: 64em) 30vw, (min-width: 40em) 45vw, 90vw', w: 900 }),
              h('div.port-wg__cap', {},
                h('p.port-wg__no', {}, String(i + 1).padStart(2, '0'), h('span', {}, p.kind)),
                h('h3.port-wg__t', {}, h('a.port-wg__link', { href: mail('About: ' + p.title) }, h('span', {}, p.title))),
                h('p.port-wg__m', {}, p.place)),
              h('span.port-wg__go', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 20 }))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-wg__bar { display: flex; flex-wrap: wrap; gap: .5rem; min-width: 0; margin: 0 0 clamp(1.75rem, 4vw, 2.75rem); padding: 0; border: 0; }
      .port-wg__chip { position: relative; }
      .port-wg__chip input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .port-wg__chip span { display: inline-flex; align-items: center; gap: .6rem; min-height: 2.75rem; padding-inline: 1.15rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 600; transition: background-color .25s ease, color .25s ease, border-color .25s ease, translate .25s ease; }
      .port-wg__chip b { font: 600 .75rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; opacity: .6; }
      .port-wg__chip:hover span { translate: 0 -.15rem; }
      .port-wg__chip input:checked + span { background: var(--al-fg); color: var(--al-bg); border-color: var(--al-fg); }
      .port-wg__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .port-wg__grid { display: grid; gap: clamp(2rem, 5vw, 3rem) clamp(1rem, 3vw, 2rem); margin: 0; padding: 0; list-style: none; }
      .port-wg__card { position: relative; display: grid; gap: 1rem; transition: opacity .45s ease, filter .45s ease, scale .45s ${EASE}; }
      .port-wg__link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
      .port-wg__ph { --al-ratio: 4 / 5; border-radius: var(--al-radius); }
      .port-wg__item:nth-child(3n + 2) .port-wg__ph { --al-ratio: 1 / 1; }
      .port-wg__item:nth-child(3n) .port-wg__ph { --al-ratio: 5 / 4; }
      .port-wg__ph img { transition: scale .7s ${EASE}; }
      .port-wg__card:is(:hover, :focus-within) .port-wg__ph img { scale: 1.06; }
      .port-wg__cap { display: grid; gap: .35rem; padding-right: 3.5rem; }
      .port-wg__cap > * { margin: 0; }
      .port-wg__no { display: flex; align-items: baseline; gap: .75rem; color: var(--al-muted); font: 600 .8125rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; letter-spacing: .08em; }
      .port-wg__no span { color: var(--al-accent-ink); text-transform: uppercase; }
      .port-wg__t { font: 800 clamp(1.4rem, 1.1rem + 1.3vw, 2.1rem)/1.1 var(--al-font-display); letter-spacing: -.025em; text-wrap: balance; }
      .port-wg__t span { background: linear-gradient(currentColor, currentColor) 0 100% / 0 .09em no-repeat; transition: background-size .45s ${EASE}; }
      .port-wg__card:is(:hover, :focus-within) .port-wg__t span { background-size: 100% .09em; }
      .port-wg__m { color: var(--al-muted); font-size: .9375rem; }
      .port-wg__go { position: absolute; right: 0; bottom: .25rem; pointer-events: none; display: grid; place-items: center; width: 3rem; height: 3rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); transition: background-color .3s ease, color .3s ease, rotate .4s ${EASE}; }
      .port-wg__card:is(:hover, :focus-within) .port-wg__go { background: var(--al-accent); color: var(--al-accent-fg); border-color: var(--al-accent); rotate: 45deg; }
      &:has(input[value="0"]:checked) .port-wg__item:not([data-g="0"]),
      &:has(input[value="1"]:checked) .port-wg__item:not([data-g="1"]),
      &:has(input[value="2"]:checked) .port-wg__item:not([data-g="2"]) { display: none; }
      @media (min-width: 40em) {
        .port-wg__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .port-wg__item:nth-child(even) { margin-top: clamp(2rem, 8vw, 6rem); }
        &:has(input[value="0"]:checked) .port-wg__item:not([data-g="0"]),
        &:has(input[value="1"]:checked) .port-wg__item:not([data-g="1"]),
        &:has(input[value="2"]:checked) .port-wg__item:not([data-g="2"]) { display: block; }
        &:has(input[value="0"]:checked) .port-wg__item:not([data-g="0"]) .port-wg__card,
        &:has(input[value="1"]:checked) .port-wg__item:not([data-g="1"]) .port-wg__card,
        &:has(input[value="2"]:checked) .port-wg__item:not([data-g="2"]) .port-wg__card { opacity: .14; filter: grayscale(1); scale: .97; pointer-events: none; }
      }
      @media (min-width: 64em) {
        .port-wg__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .port-wg__item:nth-child(even) { margin-top: 0; }
        .port-wg__item:nth-child(3n + 2) { margin-top: 4.5rem; }
        .port-wg__item:nth-child(3n) { margin-top: 9rem; }
      }
    `,
    motion: `
      .port-wg__bar { animation: rise .7s ${EASE} both; }
      .port-wg__item { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .09s); }
      @supports (animation-timeline: view()) {
        .port-wg__item { animation: rise-in linear both; animation-timeline: view(); animation-range: entry 0% entry 50%; animation-delay: 0s; }
      }`,
  },
  {
    id: 'portfolio-work-rail', name: 'Sideways project rail',
    blurb: 'A rail of tall project cards that snaps as you swipe or scroll sideways, each card growing as it reaches the middle, with a progress line underneath that fills as you move along.',
    tags: ['work', 'carousel', 'scroll-snap', 'horizontal', 'progress', 'swipe', 'motion'], h: 900, anchor: 'work',
    build: () => h('section', {},
      h('div.port-wr', {},
        h('div.al-container.port-wr__top', {}, head(D.sells.many.replace(/^./, (c) => c.toUpperCase()), D.h2(2), null), h('p.port-wr__hint', {}, 'Swipe or scroll', icon('arrow-right', { size: 18 }))),
        h('div.al-container', {},
          h('div.port-wr__rail', { tabindex: '0', role: 'region', 'aria-label': `${D.h2(2)}, scrolls sideways` },
            h('ol.port-wr__track', {}, [0, 1, 2, 3, 4, 5].map((i) => {
              const p = D.proj(i);
              return h('li.port-wr__card', {},
                h('article.port-wr__link', {},
                  shot(i, { cls: 'port-wr__ph', sizes: '(min-width: 64em) 24rem, 80vw', w: 800 }),
                  h('p.port-wr__no', {}, String(i + 1).padStart(2, '0'), h('span', {}, year(i))),
                  h('h3.port-wr__t', {}, h('a.port-wr__a', { href: mail('About: ' + p.title) }, p.title)),
                  h('p.port-wr__m', {}, p.kind, ' \u00b7 ', p.place)));
            }))),
          h('div.port-wr__bar', { 'aria-hidden': 'true' }, h('i.port-wr__fill'))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-wr__top { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1rem; }
      .port-wr__top .port-head { margin-bottom: clamp(1.25rem, 3vw, 2rem); }
      .port-wr__hint { display: inline-flex; align-items: center; gap: .5rem; margin: 0 0 clamp(1.25rem, 3vw, 2rem); color: var(--al-muted); font-size: .875rem; font-weight: 600; }
      .port-wr__rail { overflow-x: auto; overscroll-behavior-x: contain; margin-inline: calc(var(--al-gutter) * -1); padding: .5rem var(--al-gutter) 1.25rem; scroll-snap-type: x mandatory; scroll-padding-inline: var(--al-gutter); scrollbar-width: none; }
      .port-wr__rail::-webkit-scrollbar { display: none; }
      .port-wr__rail:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: .15rem; }
      .port-wr__track { display: flex; gap: clamp(1rem, 2.5vw, 1.75rem); width: max-content; margin: 0; padding: 0; list-style: none; }
      .port-wr__card { flex: none; width: min(78vw, 20rem); scroll-snap-align: start; }
      .port-wr__link { position: relative; display: grid; gap: .6rem; }
      .port-wr__a::after { content: ''; position: absolute; inset: 0; z-index: 1; }
      .port-wr__ph { --al-ratio: 3 / 4; border-radius: var(--al-radius); transition: translate .4s ${EASE}; }
      .port-wr__link:is(:hover, :focus-within) .port-wr__ph { translate: 0 -.4rem; }
      .port-wr__link > p, .port-wr__link > h3 { margin: 0; }
      .port-wr__no { display: flex; justify-content: space-between; color: var(--al-muted); font: 600 .8125rem/1 var(--al-font-body); font-variant-numeric: tabular-nums; letter-spacing: .08em; }
      .port-wr__t { font: 800 clamp(1.35rem, 1.1rem + 1vw, 1.85rem)/1.1 var(--al-font-display); letter-spacing: -.025em; text-wrap: balance; }
      .port-wr__m { color: var(--al-muted); font-size: .9375rem; }
      .port-wr__bar { height: .25rem; overflow: hidden; border-radius: 999px; background: var(--al-border); }
      .port-wr__fill { display: block; height: 100%; border-radius: inherit; background: var(--al-accent); transform-origin: 0 50%; scale: .3 1; }
      @media (min-width: 64em) { .port-wr__card { width: 24rem; } }
    `,
    motion: `
      .port-wr__card { animation: slide-in-end .8s ${EASE} both; }
      ${stagger('.port-wr__card', 6, 0.1, 0.1)}
      @supports (animation-timeline: scroll()) {
        .port-wr { timeline-scope: --pf-rail; }
        .port-wr__rail { scroll-timeline: --pf-rail x; }
        .port-wr__fill { animation: pf-fill linear both; animation-timeline: --pf-rail; }
        @keyframes pf-fill { from { scale: .18 1; } to { scale: 1 1; } }
      }`,
  },
  {
    id: 'portfolio-work-case', name: 'Featured case study',
    blurb: 'One project told properly: its name in huge type, three tilted photographs, three result numbers with bars that grow, a short list of role, time and team, and a bar to move on to the next project.',
    tags: ['work', 'case-study', 'results', 'collage', 'facts', 'next-project', 'motion'], h: 1500, anchor: 'work',
    build: () => {
      const p = D.proj(0), nx = D.proj(1);
      const RES = [['+38%', 'Online orders in the first 90 days', 38], ['96', 'Performance score on phones', 96], ['6 wks', 'From brief to launch', 60]];
      return h('section', {},
        h('div.al-container.port-wc', {},
          h('header.port-wc__head', {}, h('p.al-kicker', {}, `Case study · ${p.kind}`), h('h2.port-wc__title', {}, p.title), h('p.al-lead', {}, D.p(0))),
          h('div.port-wc__stage', {}, [0, 1, 2].map((i) => shot(i * 2 + 1, { cls: ['port-wc__ph', `port-wc__ph--${'abc'[i]}`].join(' '), sizes: '(min-width: 56em) 30vw, 80vw', w: 900 }))),
          h('dl.port-wc__res', {}, RES.map(([v, l, pct], i) => h('div', { style: `--p: ${pct}%; --k: ${i}` }, h('dd', {}, v), h('dt', {}, l), h('i.port-wc__bar', { 'aria-hidden': 'true' })))),
          h('dl.port-wc__facts', {}, [['Role', p.place], ['Year', year(0)], ['Team', 'Me and two friends'], ['Kind', p.kind]].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
          h('a.port-wc__next', { href: mail('About: ' + nx.title) }, h('span', {}, 'Next project'), h('b', {}, nx.title), icon('arrow-right', { size: 28 }))));
    },
    css: `
      padding-block: var(--al-section-y);
      .port-wc { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .port-wc__head { display: grid; justify-items: start; gap: 1rem; }
      .port-wc__head > * { margin: 0; }
      .port-wc__title { max-width: 100%; font: 800 clamp(2.5rem, 1rem + 8vw, 8rem)/.92 var(--al-font-display); letter-spacing: -.045em; text-wrap: balance; overflow-wrap: anywhere; }
      .port-wc__head .al-lead { max-width: 40rem; }
      .port-wc__stage { display: grid; gap: 1rem; padding-block: 1rem; }
      .port-wc__ph { --al-ratio: 4 / 3; border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); transition: rotate .5s ${EASE}, translate .5s ${EASE}; }
      .port-wc__ph--a { rotate: -1.5deg; } .port-wc__ph--b { rotate: 1.2deg; } .port-wc__ph--c { rotate: -.8deg; }
      .port-wc__stage:hover .port-wc__ph { rotate: 0deg; }
      .port-wc__res { display: grid; gap: 1.5rem; margin: 0; }
      .port-wc__res > div { display: grid; gap: .35rem; align-content: start; }
      .port-wc__res dd { margin: 0; font: 800 clamp(2.75rem, 1.6rem + 5vw, 6rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; letter-spacing: -.04em; }
      .port-wc__res dt { color: var(--al-muted); }
      .port-wc__bar { display: block; width: var(--p); height: .375rem; margin-top: .5rem; border-radius: 999px; background: var(--al-accent); transform-origin: 0 50%; }
      .port-wc__facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem 2rem; margin: 0; padding-block: 1.5rem; border-block: var(--al-hair) solid var(--al-border-strong); }
      .port-wc__facts dt { color: var(--al-muted); font-size: .8125rem; }
      .port-wc__facts dd { margin: .2rem 0 0; font: 700 1.125rem/1.25 var(--al-font-display); }
      .port-wc__next { position: relative; overflow: hidden; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .25rem 1rem; padding: clamp(1.1rem, 3vw, 1.75rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); color: inherit; transition: color .4s ease; }
      .port-wc__next::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--al-accent); translate: -101% 0; transition: translate .5s ${EASE}; }
      .port-wc__next:hover, .port-wc__next:focus-visible { color: var(--al-accent-fg); }
      .port-wc__next:hover::before, .port-wc__next:focus-visible::before { translate: 0 0; }
      .port-wc__next span { grid-column: 1; font-size: .875rem; font-weight: 600; opacity: .75; }
      .port-wc__next b { grid-column: 1; font: 800 clamp(1.6rem, 1rem + 3.2vw, 3.5rem)/1.05 var(--al-font-display); letter-spacing: -.03em; }
      .port-wc__next .al-icon { grid-column: 2; grid-row: 1 / span 2; transition: translate .4s ${EASE}; }
      .port-wc__next:hover .al-icon { translate: .5rem 0; }
      @media (min-width: 48em) { .port-wc__stage { grid-template-columns: repeat(3, minmax(0, 1fr)); } .port-wc__ph--b { translate: 0 2.5rem; } .port-wc__res { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; } .port-wc__facts { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `
      .port-wc__head > * { animation: rise .8s ${EASE} both; }
      ${stagger('.port-wc__head > *', 3, 0.1, 0.05)}
      .port-wc__ph { animation: pop .9s ${EASE} both; }
      ${stagger('.port-wc__ph', 3, 0.14, 0.2)}
      @supports (animation-timeline: view()) {
        .port-wc__res > div { animation: rise-in linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }
        .port-wc__bar { animation: grow-x linear both; animation-timeline: view(); animation-range: entry 10% cover 40%; }
      }`,
  },
];

export default [...base, ...more, ...extra];
