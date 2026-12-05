// More portfolio parts: two ways to show a process (expanding panels, a dashed route with a travelling dot), two ways to show client words
// (a quote wall, two-way tickers) and two footers (the email as the closing headline, a ticker above tidy columns).
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { me, NAV, mail, head, HEAD_CSS, HEAD_CENTER_CSS, stagger } from './_port-kit.mjs';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const STEP_ICONS = ['message-circle', 'pen-tool', 'code-xml', 'rocket'];
const nav = (cls) => h('nav', { class: cls, 'aria-label': 'Footer' }, h('ul', {}, NAV.map(([t, href]) => h('li', {}, h('a', { href }, t)))));

export default [
  // ------------------------------------------------------------------ process
  {
    id: 'portfolio-process-panels', name: 'Expanding step panels',
    blurb: 'Four tall panels side by side, each with a big numeral. Point at one and it widens and turns to the accent colour while the others make room. On phones they stack as rows.',
    tags: ['process', 'steps', 'panels', 'accordion', 'hover', 'numerals', 'motion'], h: 620, anchor: 'process',
    build: () => h('section', {},
      h('div.al-container', {},
        head('Process', D.h2(3), D.lead(0)),
        h('ol.port-pp__list', {}, [0, 1, 2, 3].map((i) => {
          const st = D.step(i);
          return h('li.port-pp__step', { style: `--k: ${i}` },
            h('span.port-pp__no', { 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
            h('div.port-pp__txt', {}, h('h3.port-pp__t', {}, st.title), h('p.port-pp__b', {}, st.body)),
            h('span.port-pp__ico', { 'aria-hidden': 'true' }, icon(STEP_ICONS[i], { size: 22 })));
        })))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-pp__list { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .port-pp__step { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 1rem; padding: 1.15rem 1.25rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); transition: background-color .45s ease, color .45s ease, border-color .45s ease, flex-grow .6s ${EASE}; }
      .port-pp__no { color: var(--al-border-strong); font: 800 clamp(2.25rem, 1.5rem + 3vw, 3.5rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; letter-spacing: -.04em; transition: color .45s ease, opacity .45s ease; }
      .port-pp__txt { display: grid; gap: .3rem; min-width: 0; }
      .port-pp__txt > * { margin: 0; }
      .port-pp__t { font: 800 clamp(1.25rem, 1rem + 1vw, 1.75rem)/1.15 var(--al-font-display); letter-spacing: -.02em; }
      .port-pp__b { color: var(--al-muted); font-size: .9375rem; transition: color .45s ease; }
      .port-pp__ico { display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-bg); color: var(--al-accent-ink); transition: rotate .6s ${EASE}; }
      .port-pp__step:hover { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .port-pp__step:hover .port-pp__no { color: var(--al-accent-fg); opacity: .55; }
      .port-pp__step:hover .port-pp__b { color: inherit; }
      .port-pp__step:hover .port-pp__ico { rotate: 90deg; }
      @media (min-width: 48em) {
        .port-pp__list { display: flex; }
        .port-pp__step { flex: 1 1 0; min-width: 0; min-height: 22rem; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr; align-items: start; padding: 1.5rem; }
        .port-pp__no { font-size: clamp(3rem, 1rem + 5vw, 5.5rem); }
        .port-pp__ico { grid-column: 2; grid-row: 1; }
        .port-pp__txt { grid-column: 1 / -1; grid-row: 2; align-self: end; }
        .port-pp__step:hover { flex-grow: 2.3; }
      }
    `,
    motion: `
      .port-pp__step { animation: pf-panel .9s ${EASE} both; animation-delay: calc(var(--k) * .12s); }
      @keyframes pf-panel { from { clip-path: inset(100% 0 0 0 round 1rem); } to { clip-path: inset(0 0 0 0 round 1rem); } }`,
  },
  {
    id: 'portfolio-process-route', name: 'Dashed route process',
    blurb: 'Four stops on a dashed route. A dot travels from the first stop to the last and each stop lights up as it arrives, then the trip starts over. On phones the route runs down the side.',
    tags: ['process', 'route', 'timeline', 'dashed', 'travelling-dot', 'steps', 'motion'], h: 560, anchor: 'process',
    build: () => h('section', {},
      h('div.al-container', {},
        head('Process', D.h2(3), D.lead(0), { center: true }),
        h('div.port-pr', {},
          h('span.port-pr__dot', { 'aria-hidden': 'true' }),
          h('ol.port-pr__stops', {}, [0, 1, 2, 3].map((i) => {
            const st = D.step(i);
            return h('li.port-pr__stop', { style: `--k: ${i}` },
              h('span.port-pr__node', {}, icon(STEP_ICONS[i], { size: 22 })),
              h('p.port-pr__no', {}, `Step ${i + 1}`),
              h('h3.port-pr__t', {}, st.title),
              h('p.port-pr__b', {}, st.body));
          }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${HEAD_CENTER_CSS}
      .port-pr { container-type: inline-size; position: relative; }
      .port-pr__dot { display: none; }
      .port-pr__stops { position: relative; display: grid; gap: 2rem; margin: 0; padding: 0; list-style: none; }
      .port-pr__stops::before { content: ''; position: absolute; inset-block: 1.75rem; inset-inline-start: 1.75rem; border-left: .125rem dashed var(--al-border-strong); }
      .port-pr__stop { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 1.25rem; row-gap: .25rem; align-items: start; }
      .port-pr__stop > * { margin: 0; }
      .port-pr__node { grid-row: 1 / span 3; z-index: 2; display: grid; place-items: center; width: 3.5rem; aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); color: var(--al-accent-ink); }
      .port-pr__no { color: var(--al-muted); font: 600 .8125rem/1.6 var(--al-font-body); letter-spacing: .08em; text-transform: uppercase; }
      .port-pr__t { font: 800 clamp(1.25rem, 1rem + 1vw, 1.75rem)/1.15 var(--al-font-display); letter-spacing: -.02em; }
      .port-pr__b { color: var(--al-muted); font-size: .9375rem; }
      @media (min-width: 48em) {
        .port-pr__stops { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.5rem; }
        .port-pr__stops::before { inset-block: auto; inset-inline: 12.5%; top: 1.75rem; border-left: 0; border-top: .125rem dashed var(--al-border-strong); }
        .port-pr__stop { grid-template-columns: minmax(0, 1fr); justify-items: center; text-align: center; row-gap: .45rem; }
        .port-pr__node { grid-row: auto; }
        .port-pr__b { max-width: 22ch; }
      }
    `,
    motion: `
      .port-pr__stop { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .12s); }
      @keyframes pf-route { 0% { translate: 0 0; opacity: 0; } 5% { translate: 0 0; opacity: 1; } 90% { translate: 75cqi 0; opacity: 1; } 96%, 100% { translate: 75cqi 0; opacity: 0; } }
      @keyframes pf-stop { 0% { background: var(--al-accent); color: var(--al-accent-fg); scale: 1.18; } 14%, 100% { background: var(--al-bg); color: var(--al-accent-ink); scale: 1; } }
      @media (min-width: 48em) {
        .port-pr__dot { position: absolute; z-index: 1; top: 1.25rem; left: calc(12.5% - .5rem); display: block; width: 1rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); box-shadow: 0 0 0 .4rem var(--al-accent-soft); animation: pf-route 10s linear infinite; }
        .port-pr__node { animation: pf-stop 10s ease-out infinite; animation-delay: calc(var(--k) * 2.83s + .5s); }
      }`,
  },

  // ------------------------------------------------------------------ client words
  {
    id: 'portfolio-proof-wall', name: 'Client quote wall',
    blurb: 'Six client quotes laid out like a wall of cards in uneven columns with a star rating on top. Cards rise in one by one and lift with an accent edge when you point at them.',
    tags: ['testimonials', 'quotes', 'wall', 'masonry', 'columns', 'stars', 'motion'], h: 980, anchor: 'reviews',
    build: () => {
      const s = D.stat(3);
      return h('section', {},
        h('div.al-container', {},
          head('Kind words', D.h2(4), null),
          h('p.port-pw__rate', {}, h('span.port-pw__stars', { 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(() => icon('star', { size: 18 }))), h('b', {}, s.v), ' ' + s.l.toLowerCase()),
          h('div.port-pw__wall', {}, [0, 1, 2, 3, 4, 5].map((i) => {
            const q = D.quote(i);
            return h('figure.port-pw__q', { style: `--k: ${i}` },
              icon('quote', { size: 26 }),
              h('blockquote', {}, h('p', {}, q.text)),
              h('figcaption', {}, avatar(i, 'lg'), h('span', {}, h('b', {}, q.name), q.role)));
          }))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-pw__rate { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .75rem; margin: calc(clamp(2rem, 5vw, 3.5rem) * -.55) 0 clamp(1.75rem, 4vw, 2.5rem); color: var(--al-muted); }
      .port-pw__stars { display: inline-flex; gap: .15rem; color: var(--al-accent); }
      .port-pw__stars .al-icon { fill: currentColor; }
      .port-pw__rate b { color: var(--al-fg); }
      .port-pw__wall { column-gap: 1.25rem; }
      .port-pw__q { display: grid; gap: 1rem; break-inside: avoid; margin: 0 0 1.25rem; padding: 1.5rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .4s ${EASE}, border-color .3s ease, box-shadow .4s ease; }
      .port-pw__q > .al-icon { color: var(--al-accent); }
      .port-pw__q blockquote { margin: 0; }
      .port-pw__q blockquote p { margin: 0; font: 600 1.125rem/1.45 var(--al-font-display); letter-spacing: -.01em; text-wrap: pretty; }
      .port-pw__q:first-child blockquote p { font-size: clamp(1.25rem, 1rem + 1vw, 1.625rem); font-weight: 700; }
      .port-pw__q figcaption { display: flex; align-items: center; gap: .75rem; }
      .port-pw__q figcaption span { display: grid; gap: .1rem; color: var(--al-muted); font-size: .875rem; }
      .port-pw__q figcaption b { color: var(--al-fg); }
      .port-pw__q:hover { translate: 0 -.35rem; border-color: var(--al-accent); box-shadow: var(--al-shadow-lg); }
      @media (min-width: 40em) { .port-pw__wall { columns: 2; } }
      @media (min-width: 64em) { .port-pw__wall { columns: 3; } }
    `,
    motion: `
      .port-pw__q { animation: rise .8s ${EASE} both; animation-delay: calc(var(--k) * .1s + .1s); }
      .port-pw__stars .al-icon { animation: pop .5s ${EASE} both; }
      ${stagger('.port-pw__stars .al-icon', 5, 0.08, 0.2)}`,
  },
  {
    id: 'portfolio-proof-marquee', name: 'Two-way quote tickers',
    blurb: 'Two rows of client quote cards drifting in opposite directions, forever and seamlessly; hover to pause. Without animation each row is a swipeable strip you can scroll by hand.',
    tags: ['testimonials', 'quotes', 'marquee', 'two-rows', 'ticker', 'cards', 'motion'], h: 720, anchor: 'reviews',
    build: () => {
      const set = (ids, hid) => h('div.port-pm__set', hid ? { 'aria-hidden': 'true' } : {}, ids.map((i) => {
        const q = D.quote(i);
        return h('figure.port-pm__q', {},
          h('blockquote', {}, h('p', {}, q.text)),
          h('figcaption', {}, avatar(i, 'lg'), h('span', {}, h('b', {}, q.name), q.role)));
      }));
      return h('section', {},
        h('div.port-pm', {},
          h('div.al-container', {}, head('Kind words', D.h2(4), null)),
          h('div.port-pm__row', {}, h('div.port-pm__track', {}, set([0, 1, 2], false), set([0, 1, 2], true))),
          h('div.port-pm__row.port-pm__row--rev', {}, h('div.port-pm__track', {}, set([3, 4, 5], false), set([3, 4, 5], true)))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .port-pm { display: grid; gap: 1rem; }
      .port-pm .port-head { margin-bottom: 1rem; }
      .port-pm__row { overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; }
      .port-pm__track { display: flex; width: max-content; }
      .port-pm__set { display: flex; gap: 1rem; padding-inline: var(--al-gutter); }
      [aria-hidden].port-pm__set { display: none; }
      .port-pm__q { flex: 0 0 min(82vw, 25rem); display: grid; gap: 1.25rem; align-content: space-between; margin: 0; padding: 1.5rem; scroll-snap-align: start; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); }
      .port-pm__q blockquote { margin: 0; }
      .port-pm__q blockquote p { margin: 0; font: 600 1.0625rem/1.5 var(--al-font-display); letter-spacing: -.01em; text-wrap: pretty; }
      .port-pm__q figcaption { display: flex; align-items: center; gap: .75rem; }
      .port-pm__q figcaption span { display: grid; gap: .1rem; color: var(--al-muted); font-size: .875rem; }
      .port-pm__q figcaption b { color: var(--al-fg); }
    `,
    motion: `
      .port-pm__row { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); }
      .port-pm__set { padding-inline: 0 1rem; }
      [aria-hidden].port-pm__set { display: flex; }
      .port-pm__track { animation: marquee 70s linear infinite; }
      .port-pm__row--rev .port-pm__track { animation: marquee-rev 85s linear infinite; }
      .port-pm__row:hover .port-pm__track { animation-play-state: paused; }`,
  },

  // ------------------------------------------------------------------ footers
  {
    id: 'portfolio-footer-sign', name: 'Sign-off footer',
    blurb: 'Your email address as the closing headline, set as large as the page allows, with an arrow that nudges and an underline that sweeps in on hover. Page links, a back-to-top button and a status line sit beneath.',
    tags: ['footer', 'email', 'giant-type', 'sign-off', 'availability', 'back-to-top', 'motion'], h: 520,
    build: () => {
      const m = me();
      return h('footer', {},
        h('div.al-container.port-fs', {},
          h('p.port-fs__status', {}, h('i.port-fs__dot', { 'aria-hidden': 'true' }), D.area(0)),
          h('p.port-fs__lead', {}, 'Have something in mind? Write it down and send it over.'),
          h('a.port-fs__mail', { href: mail('Hello'), style: `--len: ${T.email.length}` }, h('span.port-fs__addr', {}, T.email), h('span.port-fs__go', { 'aria-hidden': 'true' }, icon('arrow-up-right', { size: 32 }))),
          h('div.port-fs__bar', {},
            nav('port-fs__nav'),
            h('p.port-fs__copy', {}, `© 2026 ${m.full}`),
            h('a.port-fs__up', { href: '#top', 'aria-label': 'Back to top' }, icon('arrow-up', { size: 20 })))));
    },
    css: `
      overflow-x: clip;
      border-top: var(--al-hair) solid var(--al-border-strong);
      .port-fs { container-type: inline-size; display: grid; gap: clamp(1.1rem, 3vw, 1.75rem); padding-block: clamp(3rem, 8vw, 6rem) 1.5rem; }
      .port-fs > * { margin: 0; }
      .port-fs__status { display: inline-flex; align-items: center; gap: .6rem; width: fit-content; color: var(--al-muted); font-weight: 600; }
      .port-fs__dot { width: .6rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-success); }
      .port-fs__lead { max-width: 30ch; font: 700 clamp(1.25rem, 1rem + 1.2vw, 1.75rem)/1.25 var(--al-font-display); letter-spacing: -.02em; }
      .port-fs__mail { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: clamp(.75rem, 2vw, 1.25rem); border-block: var(--al-hair) solid var(--al-border-strong); font: 800 clamp(1.25rem, calc((100cqi - 5rem) / (var(--len) * .6)), 7rem)/1.05 var(--al-font-display); letter-spacing: -.035em; overflow-wrap: anywhere; }
      .port-fs__addr { padding-bottom: .08em; background: linear-gradient(currentColor, currentColor) 0 100% / 0 .05em no-repeat; transition: background-size .55s ${EASE}, color .3s ease; }
      .port-fs__mail:hover .port-fs__addr, .port-fs__mail:focus-visible .port-fs__addr { background-size: 100% .05em; color: var(--al-accent-ink); }
      .port-fs__go { display: grid; flex: none; place-items: center; width: clamp(2.75rem, 8cqi, 5rem); aspect-ratio: 1; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; transition: background-color .3s ease, color .3s ease, border-color .3s ease, rotate .5s ${EASE}; }
      .port-fs__mail:hover .port-fs__go, .port-fs__mail:focus-visible .port-fs__go { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); rotate: 45deg; }
      .port-fs__copy { margin: 0; }
      .port-fs__bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; color: var(--al-muted); font-size: .9375rem; }
      .port-fs__nav ul { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; margin: 0; padding: 0; list-style: none; }
      .port-fs__nav a { font-weight: 700; color: var(--al-fg); text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: .1em; text-underline-offset: .3em; transition: text-decoration-color .2s ease; }
      .port-fs__nav a:hover, .port-fs__nav a:focus-visible { text-decoration-color: currentColor; }
      .port-fs__up { display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; margin-left: auto; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; color: var(--al-fg); transition: background-color .3s ease, color .3s ease, translate .3s ${EASE}; }
      .port-fs__up:hover, .port-fs__up:focus-visible { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); translate: 0 -.25rem; }
    `,
    motion: `
      .port-fs__addr { animation: wipe 1.1s ${EASE} both; }
      .port-fs__go .al-icon { animation: pf-nudge 2.6s ease-in-out infinite; }
      .port-fs__dot { animation: ping 2.4s ease-out infinite; }
      @keyframes pf-nudge { 0%, 100% { translate: 0 0; } 50% { translate: .2rem -.2rem; } }`,
  },
  {
    id: 'portfolio-footer-ticker', name: 'Ticker and columns footer',
    blurb: 'A running strip of availability words across the top, then four tidy columns (who you are, the pages, recent work, how to reach you) and a thin base line. The strip pauses on hover.',
    tags: ['footer', 'ticker', 'marquee', 'columns', 'links', 'availability', 'motion'], h: 560,
    build: () => {
      const m = me();
      const words = [D.area(0), 'Say hello', D.word(0), D.word(1), 'Available for projects'];
      const set = (hid) => h('div.port-ft__set', hid ? { 'aria-hidden': 'true' } : {}, words.map((w) => h('span.port-ft__w', {}, w, icon('asterisk', { size: 22 }))));
      return h('footer', {},
        h('div.port-ft__strip', {}, h('div.port-ft__track', {}, set(false), set(true))),
        h('div.al-container.port-ft', {},
          h('div.port-ft__cols', {},
            h('div.port-ft__brand', {}, h('p.port-ft__name', {}, m.full), h('p.port-ft__about', {}, D.p(0)), h('a.port-ft__mail', { href: mail('Hello') }, T.email)),
            h('div', {}, h('h2.port-ft__h', {}, 'Pages'), nav('port-ft__list')),
            h('div', {}, h('h2.port-ft__h', {}, 'Recent work'), h('ul.port-ft__list', {}, [0, 1, 2, 3].map((i) => h('li', {}, h('a', { href: '#work' }, D.proj(i).title))))),
            h('div', {}, h('h2.port-ft__h', {}, 'Say hello'), h('ul.port-ft__list', {}, [0, 1].map((i) => h('li', {}, D.hours(i).days + ': ' + D.hours(i).time)), h('li', {}, D.area(1))))),
          h('div.port-ft__base', {}, h('p', {}, `© 2026 ${m.full}`), h('a', { href: '#top' }, 'Back to top', icon('arrow-up', { size: 16 })))));
    },
    css: `
      overflow-x: clip;
      border-top: var(--al-hair) solid var(--al-border-strong);
      .port-ft__strip { overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border-strong); background: var(--al-surface); scrollbar-width: none; }
      .port-ft__track { display: flex; width: max-content; }
      .port-ft__set { display: flex; gap: 2rem; padding: 1rem 2rem 1rem var(--al-gutter); }
      [aria-hidden].port-ft__set { display: none; }
      .port-ft__w { display: inline-flex; align-items: center; gap: 2rem; white-space: nowrap; font: 800 clamp(1.25rem, 1rem + 1.4vw, 2rem)/1.1 var(--al-font-display); letter-spacing: -.02em; text-transform: uppercase; }
      .port-ft__w .al-icon { flex: none; color: var(--al-accent); }
      .port-ft { display: grid; gap: clamp(2rem, 5vw, 3rem); padding-block: clamp(2.5rem, 6vw, 4.5rem) 1.5rem; }
      .port-ft__cols { display: grid; gap: 2rem; }
      .port-ft__cols > div { display: grid; align-content: start; gap: .6rem; min-width: 0; }
      .port-ft__cols p, .port-ft__cols h2 { margin: 0; }
      .port-ft__brand { min-width: 0; }
      .port-ft__name { font: 800 clamp(1.5rem, 1.2rem + 1.2vw, 2rem)/1.1 var(--al-font-display); letter-spacing: -.025em; }
      .port-ft__about { max-width: 34ch; color: var(--al-muted); font-size: .9375rem; }
      .port-ft__mail { width: fit-content; font-weight: 700; text-decoration: underline; text-decoration-thickness: .1em; text-underline-offset: .3em; overflow-wrap: anywhere; }
      .port-ft__h { color: var(--al-muted); font: 600 .8125rem/1.2 var(--al-font-body); letter-spacing: .1em; text-transform: uppercase; }
      .port-ft__list { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; }
      .port-ft__list ul { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .port-ft__list a, .port-ft__list li a { color: var(--al-fg); font-weight: 600; text-decoration: underline; text-decoration-color: transparent; text-decoration-thickness: .1em; text-underline-offset: .3em; transition: text-decoration-color .2s ease; }
      .port-ft__list a:hover, .port-ft__list a:focus-visible { text-decoration-color: currentColor; }
      .port-ft__base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem 1.5rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .875rem; }
      .port-ft__base p { margin: 0; }
      .port-ft__base a { display: inline-flex; align-items: center; gap: .4rem; color: var(--al-fg); font-weight: 600; }
      @media (min-width: 40em) { .port-ft__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .port-ft__cols { grid-template-columns: 1.5fr 1fr 1fr 1.2fr; gap: 3rem; } }
    `,
    motion: `
      .port-ft__strip { overflow: hidden; }
      .port-ft__set { padding: 1rem 2rem 1rem 0; }
      [aria-hidden].port-ft__set { display: flex; }
      .port-ft__track { animation: marquee 38s linear infinite; }
      .port-ft__strip:hover .port-ft__track { animation-play-state: paused; }
      .port-ft__w .al-icon { animation: spin-slow 8s linear infinite; }`,
  },
];
