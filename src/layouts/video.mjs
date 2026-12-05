// Video sections: centered player with chapters, copy beside player, playlist, testimonial trio. The play button is a link you point at your player.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { checkList } from '../engine/parts.mjs';

const poster = (theme, n, ratio, sizes, dur, label) => h('div.vid-poster', {}, photo({ theme, n, ratio, sizes }),
  h('a.vid-play', { href: '#play', 'aria-label': label || 'Play video' }, icon('play', { size: 26 })), dur ? h('span.vid-time', {}, icon('clock', { size: 14 }), dur) : null);
const POSTER = '.vid-poster { position: relative; min-width: 0; } .vid-poster .al-photo { width: 100%; } .vid-play { position: absolute; inset: 50% auto auto 50%; z-index: 4; display: grid; place-items: center; width: clamp(3.5rem, 9vw, 4.5rem); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); transition: scale .2s ease; } .vid-play:hover { scale: 1.06; } .vid-play:focus-visible { outline: 3px solid var(--al-ring); outline-offset: 4px; } .vid-play svg { margin-inline-start: 3px; } .vid-time { position: absolute; inset: .75rem auto auto .75rem; z-index: 4; display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .7rem; border-radius: 999px; background: color-mix(in oklab, var(--al-fg) 78%, transparent); color: var(--al-bg); font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; }';
const PING = '.vid-play::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 50%; background: var(--al-accent); animation: ping 2.4s cubic-bezier(0, 0, .2, 1) infinite; }';
const HEAD = '.vid-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); } .vid-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .vid-head > * { margin: 0; }';
const head = (i) => h('header.vid-head', {}, h('h2.al-h2', {}, T.sec('video', i)), h('p.al-lead', {}, T.secLead('video', i)));
const CHAPTERS = [['0:00', 'Overview'], ['0:42', 'Set up your workspace'], ['1:35', 'Share a report']];
const LIST = [['workspace', 1, '2:14'], ['office', 2, '3:05'], ['coworking', 0, '1:48'], ['gadgets', 1, '4:20']];
const TRIO = [['portrait', 0, '1:12'], ['portrait', 1, '0:58'], ['portrait', 2, '1:31']];

export default [
  {
    id: 'video-centered-player', name: 'Centered player with chapters',
    blurb: 'A heading, a wide poster with a round play button and duration chip, and a row of chapter links with timestamps underneath. The classic product-film section, centered and calm.',
    tags: ['player', 'poster', 'chapters', 'centered'],
    build: () => h('section', {}, h('div.al-container.vid-wrap', {}, head(0),
      h('div.vid-stage', {}, poster('office', 2, '16 / 9', '(min-width: 64em) 70vw, 100vw', '2:30', 'Play the product film'),
        h('ol.vid-chapters', {}, CHAPTERS.map(([t, l]) => h('li', {}, h('a', { href: `#t-${t.replace(':', '')}` }, h('span.vid-ts', {}, t), l))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${POSTER}
      .vid-stage { display: grid; gap: 1.1rem; width: min(100%, 60rem); margin-inline: auto; }
      .vid-chapters { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .vid-chapters { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .vid-chapters a { display: flex; align-items: center; gap: .75rem; min-height: 3rem; padding: .6rem .9rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); font-size: .9375rem; font-weight: 500; transition: border-color .15s ease, background-color .15s ease; } .vid-chapters a:hover { border-color: var(--al-accent); background: var(--al-accent-soft); }
      .vid-ts { color: var(--al-accent-ink); font: 600 .8125rem var(--al-font-mono); font-variant-numeric: tabular-nums; }
    `,
    motion: PING,
  },
  {
    id: 'video-split-copy', name: 'Copy beside the film',
    blurb: 'Text on one side with a kicker, headline, three checks and a watch-the-full-demo link, a poster with a play button and running time on the other. The film comes first on phones.',
    tags: ['split', 'poster', 'checklist', 'demo'],
    build: () => h('section', {}, h('div.al-container.vid-split', {},
      h('div.vid-copy', {}, h('p.al-kicker', {}, 'Product tour'), h('h2.al-h2', {}, T.sec('video', 0)), h('p.al-lead', {}, T.secLead('video', 1)), checkList(['See the full workflow in under three minutes', 'No sign-up needed', 'Subtitles in nine languages']), h('a.al-link', { href: '#demo' }, 'Watch the full demo', icon('arrow-right', { size: 16 }))),
      poster('workspace', 0, '4 / 3', '(min-width: 56em) 50vw, 100vw', '2:48', 'Play the demo'))),
    css: `
      padding-block: var(--al-section-y);
      .vid-split { display: grid; gap: clamp(1.75rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .vid-split { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } } .vid-split .vid-poster { order: -1; } @media (min-width: 56em) { .vid-split .vid-poster { order: 0; } }
      .vid-copy { display: grid; justify-items: start; gap: 1rem; min-width: 0; } .vid-copy > * { margin: 0; } ${POSTER}
    `,
    motion: PING,
  },
  {
    id: 'video-playlist', name: 'Player with playlist',
    blurb: 'A large featured poster beside a list of four episodes, each with a thumbnail, title and running time, the current one marked. Below the poster on tablets and phones.',
    tags: ['playlist', 'episodes', 'thumbnails', 'series'],
    build: () => h('section', {}, h('div.al-container.vid-wrap', {}, head(0),
      h('div.vid-pl', {}, poster('coworking', 1, '16 / 9', '(min-width: 56em) 60vw, 100vw', '3:12', 'Play episode one'),
        h('ol.vid-eps', {}, LIST.map(([th, n, d], i) => h('li', { class: ['vid-ep', i === 0 && 'vid-ep--now'] }, h('div.vid-ep__thumb', {}, photo({ theme: th, n, ratio: '16 / 9', sizes: '9rem' })),
          h('div.vid-ep__text', {}, h('a', { href: `#episode-${i + 1}`, 'aria-current': i === 0 ? 'true' : undefined }, T.h3(i + 1)), h('span.al-small.al-muted', {}, `Episode ${i + 1} · ${d}`)))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${POSTER}
      .vid-pl { display: grid; gap: 1.25rem; align-items: start; } @media (min-width: 64em) { .vid-pl { grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); } }
      .vid-eps { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; }
      .vid-ep { position: relative; display: grid; grid-template-columns: 7rem minmax(0, 1fr); align-items: center; gap: .9rem; padding: .5rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); } .vid-ep--now { border-color: var(--al-accent); background: var(--al-accent-soft); }
      .vid-ep__thumb { min-width: 0; } .vid-ep__thumb .al-photo { width: 100%; } .vid-ep__text { display: grid; gap: .2rem; min-width: 0; } .vid-ep__text a { font-weight: 600; } .vid-ep__text a::after { content: ""; position: absolute; inset: 0; } .vid-ep:has(a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; } .vid-ep__text a:focus-visible { outline: none; }
    `,
    motion: PING,
  },
  {
    id: 'video-testimonial-trio', name: 'Three customer films',
    blurb: 'Three portrait-format film posters with play buttons, each followed by the customer name, role and a one-line quote. Social proof that feels human, three across on desktop.',
    tags: ['testimonials', 'portrait', 'three-up', 'customers'],
    build: () => h('section', {}, h('div.al-container.vid-wrap', {}, head(3),
      h('div.vid-trio', {}, TRIO.map(([th, n, d], i) => h('figure.vid-fig', {}, poster(th, n + 2, '3 / 4', '(min-width: 56em) 30vw, 100vw', d, `Play ${T.person(i).name}'s story`),
        h('figcaption', {}, h('b', {}, T.person(i).name), h('span.al-small.al-muted', {}, T.person(i).role), h('p', {}, T.quote(i)))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${POSTER}
      .vid-trio { display: grid; gap: 2rem 1.25rem; } @media (min-width: 40em) { .vid-trio { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .vid-fig { display: grid; align-content: start; gap: .9rem; min-width: 0; margin: 0; } .vid-fig figcaption { display: grid; gap: .2rem; } .vid-fig figcaption p { margin: .4rem 0 0; color: var(--al-muted); }
      .vid-fig .vid-poster .al-photo { max-height: 26rem; }
    `,
    motion: PING,
  },
];
