// Designs only a conference gets: a programme with day tabs and a star to save a session, an agenda grid of rooms by time,
// ticket stubs with a barcode and a sold meter, and a wall of speaker portraits. All of them work with no script.
// Speakers and sessions come from the copy (team and proj, index i), so the names and titles follow the industry; the shape of the two days is here.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { head, HEAD_CSS, money, face, portrait, vocab, stagger } from './_biz-kit.mjs';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const ROOM = { main: 'Main hall', b: 'Room B', c: 'Room C', w: 'Workshop room' };
const room = (k) => h(`span.bz-room.bz-room--${k}`, {}, h('i', { 'aria-hidden': 'true' }), ROOM[k]);
const ROOM_CSS = `
  .bz-room { display: inline-flex; align-items: center; gap: .4rem; padding: .2rem .65rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-size: .78rem; font-weight: 600; line-height: 1.3; white-space: nowrap; }
  .bz-room i { display: block; width: .55rem; aspect-ratio: 1; border-radius: 50%; background: var(--room); }
  .bz-room--main { --room: var(--al-accent); }
  .bz-room--b { --room: var(--al-accent-2); }
  .bz-room--c { --room: var(--al-success); }
  .bz-room--w { --room: var(--al-warning); }`;

// A session with an `i` is session i of the copy, spoken by speaker i. `all` takes the whole width of the grid.
const DAYS = [
  { name: 'Thursday', tag: 'Day one', slots: [
    { time: '08:30', pause: ['Registration and coffee', 'Collect your badge and a coffee. Doors open at half past eight.', 'door-open'] },
    { time: '10:00', s: [{ i: 0, room: 'main', all: 1, tag: 'Keynote' }] },
    { time: '11:30', s: [{ i: 1, room: 'main', now: 1 }, { i: 2, room: 'b' }, { i: 3, room: 'c' }] },
    { time: '12:45', pause: ['Lunch in the courtyard', 'Vegetarian, vegan and halal choices at every meal.', 'utensils'] },
    { time: '13:30', s: [{ i: 4, room: 'w', all: 1, tag: 'Workshop' }] },
    { time: '14:30', s: [{ i: 5, room: 'main' }, { i: 6, room: 'b' }, { i: 7, room: 'c' }] },
    { time: '16:00', s: [{ title: 'Lightning talks', note: 'Eight speakers, five minutes each, and a bell at the end.', room: 'main', all: 1, tag: 'Lightning', ico: 'zap' }] },
    { time: '19:00', pause: ['Evening party', 'Food, music and the hallway track, a short walk from the venue.', 'party-popper'] },
  ] },
  { name: 'Friday', tag: 'Day two', slots: [
    { time: '09:30', pause: ['Coffee and pastries', 'Pick up the conversation where you left it yesterday.', 'coffee'] },
    { time: '10:00', s: [{ i: 8, room: 'main' }, { i: 9, room: 'b' }, { i: 10, room: 'c' }] },
    { time: '12:30', pause: ['Lunch in the courtyard', 'Vegetarian, vegan and halal choices at every meal.', 'utensils'] },
    { time: '13:30', s: [{ title: 'Open panel: ask the room', note: 'Bring your hardest question. Four speakers and no prepared slides.', room: 'main', all: 1, tag: 'Panel', ico: 'users' }] },
    { time: '16:30', s: [{ i: 11, room: 'main', all: 1, tag: 'Keynote' }] },
    { time: '17:30', pause: ['Closing drinks', 'One last conversation before the trains.', 'wine'] },
  ] },
];
const info = (s) => (s.i == null ? { title: s.title, who: null, note: s.note } : { title: D.proj(s.i).title, who: D.team(s.i), note: null });

/** The segmented day switch. `p` is the two letter prefix of the layout's own classes. */
const tabs = (p, name) => h(`div.bz-${p}__tabs`, { role: 'radiogroup', 'aria-label': 'Day' },
  DAYS.map((d, i) => h(`label.bz-${p}__tab`, {}, h('input', { type: 'radio', name, value: d.name, checked: i === 0 }), h('span', {}, h('b', {}, d.name), h('small', {}, d.tag)))),
  h(`span.bz-${p}__thumb`, { 'aria-hidden': 'true' }));
const tabsCss = (p) => `
  .bz-${p}__tabs { position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: min(100%, 24rem); padding: .25rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); }
  .bz-${p}__tab { position: relative; z-index: 1; cursor: pointer; }
  .bz-${p}__tab input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  .bz-${p}__tab span { display: grid; justify-items: center; gap: .1rem; padding: .6rem .5rem; transition: color .3s; }
  .bz-${p}__tab b { font: 700 1rem/1.2 var(--al-font-display); }
  .bz-${p}__tab small { color: var(--al-muted); font-size: .78rem; transition: color .3s; }
  .bz-${p}__tab input:checked + span, .bz-${p}__tab input:checked + span small { color: var(--al-accent-fg); }
  .bz-${p}__tab input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: -.125rem; border-radius: var(--al-radius-sm); }
  .bz-${p}__thumb { position: absolute; inset-block: .25rem; inset-inline-start: .25rem; width: calc((100% - .5rem) / 2); border-radius: var(--al-radius-sm); background: var(--al-accent); transition: translate .4s ${EASE}; }
  &:has(.bz-${p}__tab:nth-of-type(2) input:checked) .bz-${p}__thumb { translate: 100% 0; }
  .bz-${p}__day { display: none; }
  &:has(.bz-${p}__tab:nth-of-type(1) input:checked) .bz-${p}__day:nth-child(1),
  &:has(.bz-${p}__tab:nth-of-type(2) input:checked) .bz-${p}__day:nth-child(2) { display: block; }`;

const pauseIcon = (ico) => icon(ico, { size: 22 });

export default {
  'agenda-days': (F) => ({
    name: 'Programme with day tabs',
    blurb: 'A switch between the days, each a timeline of talks with the speaker, the room and a star to save a session. A counter keeps your picks, and meals and breaks sit between the blocks.',
    tags: ['agenda', 'schedule', 'tabs', 'timeline', 'events', 'interactive', 'motion'], h: 1100,
    build: (c) => {
      const day = c.id('day');
      const row = (s) => {
        const x = info(s);
        return h('article', { class: ['bz-ag__s', s.now && 'bz-ag__s--now'] },
          x.who ? face(s.i, 'lg') : h('span.bz-ag__ico', {}, icon(s.ico || 'mic', { size: 22 })),
          h('div.bz-ag__txt', {},
            s.now ? h('span.bz-ag__next', {}, h('i', { 'aria-hidden': 'true' }), 'Next up') : null,
            h('h3.bz-ag__title', {}, x.title),
            x.who ? h('p.bz-ag__who', {}, h('b', {}, x.who.name), ' · ', x.who.role) : h('p.bz-ag__who', {}, x.note)),
          h('div.bz-ag__meta', {},
            s.tag ? h('span.al-badge.al-badge--accent', {}, s.tag) : null,
            room(s.room),
            h('label.bz-ag__save', {}, h('input', { type: 'checkbox', 'aria-label': `Save ${x.title} to my schedule` }), icon('star', { size: 20 }))));
      };
      const pause = ([title, note, ico]) => h('div.bz-ag__break', {}, pauseIcon(ico), h('div', {}, h('b', {}, title), h('span', {}, note)));
      const slot = (sl) => h('li.bz-ag__slot', {}, h('time.bz-ag__time', { datetime: sl.time }, sl.time), h('div.bz-ag__sessions', {}, sl.pause ? pause(sl.pause) : sl.s.map(row)));
      return h('section', {},
        h('div.al-container.bz-ag', {},
          head(D.label(2, 'Programme'), D.h2(2), D.p(5)),
          tabs('ag', day),
          h('div', {}, DAYS.map((d) => h('div.bz-ag__day', { role: 'group', 'aria-label': d.name },
            h('ol.bz-ag__slots', {}, d.slots.map(slot)),
            h('p.bz-ag__saved', {}, 'Sessions you saved'))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${ROOM_CSS}
      ${tabsCss('ag')}
      .bz-ag { display: grid; gap: clamp(1.25rem, 3vw, 2rem); }
      .bz-ag .bz-head { margin-bottom: 0; }
      .bz-ag__day { counter-reset: sv; }
      .bz-ag__slots { display: grid; margin: 0; padding: 0; list-style: none; }
      .bz-ag__slot { display: grid; gap: .6rem 1.5rem; padding-block: 1.1rem; border-top: var(--al-hair) solid var(--al-border); }
      .bz-ag__time { padding-top: .2rem; color: var(--al-accent-ink); font: 700 1.05rem/1.2 var(--al-font-mono); font-variant-numeric: tabular-nums; }
      .bz-ag__sessions { display: grid; gap: .65rem; min-width: 0; }
      .bz-ag__s { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .55rem .9rem; min-width: 0; padding: .9rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); transition: border-color .25s, translate .3s ${EASE}, box-shadow .3s; }
      .bz-ag__s:hover { border-color: var(--al-accent); translate: .3rem 0; box-shadow: var(--al-shadow-sm); }
      .bz-ag__s--now { border-color: var(--al-accent); box-shadow: 0 0 0 .1875rem var(--al-accent-soft); }
      .bz-ag__ico { display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .bz-ag__txt { display: grid; gap: .2rem; min-width: 0; }
      .bz-ag__title { margin: 0; font: var(--al-h-weight) 1.125rem/1.25 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bz-ag__who { margin: 0; color: var(--al-muted); font-size: .9rem; line-height: 1.4; }
      .bz-ag__who b { color: var(--al-fg); font-weight: 600; }
      .bz-ag__meta { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; }
      .bz-ag__next { display: inline-flex; align-items: center; gap: .45rem; justify-self: start; color: var(--al-accent-ink); font-size: .72rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
      .bz-ag__next i { position: relative; display: block; width: .5rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); }
      .bz-ag__next i::after { content: ''; position: absolute; inset: 0; border: .125rem solid var(--al-accent); border-radius: inherit; }
      .bz-ag__save { position: relative; display: grid; place-items: center; width: 2.25rem; aspect-ratio: 1; margin-inline-start: auto; border-radius: 50%; color: var(--al-muted); cursor: pointer; transition: color .2s, background .2s; }
      .bz-ag__save input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .bz-ag__save input:checked { counter-increment: sv; }
      .bz-ag__save svg { fill: transparent; transition: fill .2s; }
      .bz-ag__save:hover { background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .bz-ag__save:has(input:checked) { color: var(--al-accent-ink); }
      .bz-ag__save:has(input:checked) svg { fill: var(--al-accent); }
      .bz-ag__save:has(input:focus-visible) { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .bz-ag__break { display: flex; align-items: center; gap: .9rem; padding: .85rem 1rem; border-radius: var(--al-radius); background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .bz-ag__break div { display: grid; gap: .1rem; color: var(--al-fg); }
      .bz-ag__break span { color: var(--al-muted); font-size: .9rem; }
      .bz-ag__saved { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin: 0; padding: .8rem 1rem; border: var(--al-hair) dashed var(--al-border-strong); border-radius: var(--al-radius); color: var(--al-muted); font-weight: 600; }
      .bz-ag__saved::after { content: counter(sv); display: grid; place-items: center; min-width: 1.9rem; height: 1.9rem; padding-inline: .45rem; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font-variant-numeric: tabular-nums; }
      @media (min-width: 40em) {
        .bz-ag__slot { grid-template-columns: 5.5rem minmax(0, 1fr); }
        .bz-ag__s { grid-template-columns: auto minmax(0, 1fr) auto; }
        .bz-ag__meta { grid-column: auto; flex-wrap: nowrap; }
        .bz-ag__save { margin-inline-start: .25rem; }
      }
    `,
    motion: `
      .bz-ag__slot { animation: rise .6s ${EASE} both; }
      ${stagger('.bz-ag__slot', 8, 0.06, 0.05)}
      .bz-ag__next i::after { animation: ping 1.8s ease-out infinite; }
      .bz-ag__save:has(input:checked) svg { animation: pop .45s ${EASE}; }
    `,
  }),

  'agenda-tracks': (F) => ({
    name: 'Agenda grid by room and time',
    blurb: 'Rooms across the top and times down the side, with keynotes, the workshop and the meals spanning the whole width. Each room has a colour. On a phone the grid becomes one list per time, labelled with its room.',
    tags: ['agenda', 'schedule', 'grid', 'tracks', 'tabs', 'events', 'interactive', 'motion'], h: 1200,
    build: (c) => {
      const day = c.id('day');
      const cell = (s) => {
        const x = info(s);
        return h('article', { class: ['bz-at__cell', `bz-at__cell--${s.room}`, s.all && 'bz-at__cell--all', s.tag && 'bz-at__cell--star'] },
          h('div.bz-at__top', {}, room(s.room), s.tag ? h('span.al-badge.al-badge--solid', {}, s.tag) : null),
          h('h3.bz-at__title', {}, x.title),
          x.who ? h('p.bz-at__who', {}, face(s.i, 'sm'), h('span', {}, h('b', {}, x.who.name), h('small', {}, x.who.role))) : h('p.bz-at__note', {}, x.note));
      };
      const pause = ([title, note, ico]) => h('div', { class: ['bz-at__cell', 'bz-at__cell--break'] }, pauseIcon(ico), h('p.bz-at__brk', {}, h('b', {}, title), h('span', {}, note)));
      return h('section', {},
        h('div.al-container.bz-at', {},
          head(D.label(2, 'Programme'), D.h2(2), D.p(5)),
          h('div.bz-at__bar', {}, tabs('at', day), h('ul.bz-at__key', {}, ['main', 'b', 'c', 'w'].map((k) => h('li', {}, room(k))))),
          h('div', {}, DAYS.map((d) => h('div.bz-at__day', { role: 'group', 'aria-label': d.name },
            h('div.bz-at__cols', { 'aria-hidden': 'true' }, h('span'), ['main', 'b', 'c'].map((k) => h('span', {}, ROOM[k]))),
            d.slots.map((sl) => h('div.bz-at__slot', {},
              h('time.bz-at__time', { datetime: sl.time }, sl.time),
              h('div.bz-at__cells', {}, sl.pause ? pause(sl.pause) : sl.s.map(cell)))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${ROOM_CSS}
      ${tabsCss('at')}
      .bz-at { display: grid; gap: clamp(1.25rem, 3vw, 2rem); }
      .bz-at .bz-head { margin-bottom: 0; }
      .bz-at__bar { display: grid; gap: 1rem; }
      .bz-at__key { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .bz-at__cols { display: none; }
      .bz-at__slot { display: grid; gap: .5rem; padding-block: .85rem; border-top: var(--al-hair) solid var(--al-border); }
      .bz-at__time { color: var(--al-accent-ink); font: 700 1.05rem/1.2 var(--al-font-mono); font-variant-numeric: tabular-nums; }
      .bz-at__cells { display: grid; gap: .65rem; min-width: 0; }
      .bz-at__cell { position: relative; display: grid; align-content: start; gap: .55rem; min-width: 0; overflow: hidden; padding: .9rem 1rem; border: var(--al-hair) solid var(--al-border); border-inline-start: .3125rem solid var(--room, var(--al-border-strong)); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .3s ${EASE}, box-shadow .3s, border-color .3s; }
      .bz-at__cell:hover { translate: 0 -.2rem; box-shadow: var(--al-shadow-sm); }
      .bz-at__cell--main { --room: var(--al-accent); }
      .bz-at__cell--b { --room: var(--al-accent-2); }
      .bz-at__cell--c { --room: var(--al-success); }
      .bz-at__cell--w { --room: var(--al-warning); }
      .bz-at__cell--star { background: var(--al-accent-soft); }
      .bz-at__cell--star::after { content: ''; position: absolute; inset-block: 0; inset-inline-start: 0; width: 40%; background: linear-gradient(100deg, transparent, color-mix(in oklab, var(--al-bg) 50%, transparent), transparent); translate: -120% 0; pointer-events: none; }
      .bz-at__top { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; }
      .bz-at__title { margin: 0; font: var(--al-h-weight) 1.0625rem/1.25 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bz-at__who { display: flex; align-items: center; gap: .6rem; margin: 0; }
      .bz-at__who span { display: grid; gap: .05rem; min-width: 0; font-size: .875rem; line-height: 1.3; }
      .bz-at__who small { color: var(--al-muted); font-size: .8125rem; }
      .bz-at__note { margin: 0; color: var(--al-muted); font-size: .9rem; line-height: 1.4; }
      .bz-at__cell--break { display: flex; align-items: center; gap: .85rem; border: var(--al-hair) dashed var(--al-border-strong); background: transparent; color: var(--al-accent-ink); }
      .bz-at__cell--break:hover { translate: 0 0; box-shadow: none; }
      .bz-at__brk { display: grid; gap: .1rem; margin: 0; color: var(--al-fg); }
      .bz-at__brk span { color: var(--al-muted); font-size: .9rem; }
      @media (min-width: 56em) {
        .bz-at__cols, .bz-at__slot { display: grid; grid-template-columns: 5rem repeat(3, minmax(0, 1fr)); gap: .65rem; }
        .bz-at__cols span { padding: 0 .25rem .5rem; color: var(--al-muted); font-size: .78rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        .bz-at__slot { padding-block: .4rem; border-top: 0; }
        .bz-at__cells { display: contents; }
        .bz-at__time { padding-top: .9rem; }
        .bz-at__cell--main { grid-column: 2; }
        .bz-at__cell--b { grid-column: 3; }
        .bz-at__cell--c { grid-column: 4; }
        .bz-at__cell--all, .bz-at__cell--break { grid-column: 2 / -1; }
        .bz-at__cell:not(.bz-at__cell--all) .bz-at__top { display: none; }
      }
    `,
    motion: `
      .bz-at__slot { animation: rise .6s ${EASE} both; }
      ${stagger('.bz-at__slot', 8, 0.06, 0.05)}
      .bz-at__cell--star::after { animation: bz-sweep 4.2s ${EASE} .8s infinite; }
      @keyframes bz-sweep { 0% { translate: -120% 0; } 45%, 100% { translate: 320% 0; } }
    `,
  }),

  'menu-stubs': (F) => ({
    name: 'Ticket stubs',
    blurb: 'Tickets as perforated stubs with a notch, a barcode and a sold meter that fills in. The price sits on the tear-off end beside the button, and each stub lifts and tilts when you reach for it.',
    tags: ['tickets', 'pricing', 'cards', 'events', 'motion'], h: 900,
    build: () => {
      const v = vocab(F);
      const SOLD = [82, 64, 48, 71, 37, 55];
      return h('section', {},
        h('div.al-container', {},
          head(D.sells.nav, D.h2(0), D.p(0)),
          h('ul.bz-st__list', {}, SOLD.map((pct, i) => {
            const s = D.svc(i);
            return h('li', { class: ['bz-st__tk', i === 0 && 'bz-st__tk--hot'], style: `--sold: ${pct}%` },
              h('div.bz-st__ticket', {},
                h('div.bz-st__main', {},
                  i === 0 ? h('span.al-badge.al-badge--solid', {}, v.flag) : null,
                  h('h3.bz-st__name', {}, s.title),
                  h('p.bz-st__body', {}, s.body),
                  h('div.bz-st__sold', {}, h('span.bz-st__meter', { 'aria-hidden': 'true' }), h('small', {}, `${pct}% sold`))),
                h('div.bz-st__stub', {},
                  h('span.bz-st__admit', {}, 'Admit one'),
                  h('b.bz-st__price', {}, money(s.price) || 'Free'),
                  h('span.bz-st__bars', { 'aria-hidden': 'true' }),
                  h('a', { class: ['al-btn', i === 0 ? 'al-btn--inverse' : 'al-btn--primary', 'al-btn--sm', 'bz-st__go'], href: '#book' }, v.go))));
          }))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-st__list { display: grid; gap: clamp(1rem, 2.4vw, 1.5rem); margin: 0; padding: 0; list-style: none; }
      .bz-st__tk { display: grid; filter: drop-shadow(0 .4rem .75rem color-mix(in oklab, var(--al-fg) 11%, transparent)); transition: translate .35s ${EASE}, rotate .35s ${EASE}, filter .35s; }
      .bz-st__tk:hover, .bz-st__tk:focus-within { translate: 0 -.3rem; rotate: -.4deg; filter: drop-shadow(0 .8rem 1.1rem color-mix(in oklab, var(--al-fg) 18%, transparent)); }
      .bz-st__ticket { --stub: 7.75rem; --notch: .7rem; display: grid; grid-template-columns: minmax(0, 1fr) var(--stub); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface);
        mask: radial-gradient(circle var(--notch) at calc(100% - var(--stub)) 0, transparent 96%, var(--al-fg) 100%), radial-gradient(circle var(--notch) at calc(100% - var(--stub)) 100%, transparent 96%, var(--al-fg) 100%); mask-composite: intersect; }
      .bz-st__main { display: grid; align-content: start; justify-items: start; gap: .5rem; min-width: 0; padding: 1rem 1rem 1rem 1.15rem; }
      .bz-st__name { margin: 0; font: var(--al-h-weight) 1.25rem/1.15 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bz-st__body { margin: 0; color: var(--al-muted); font-size: .9375rem; line-height: 1.5; }
      .bz-st__sold { display: grid; gap: .3rem; width: 100%; margin-top: auto; padding-top: .45rem; }
      .bz-st__sold small { color: var(--al-muted); font-size: .78rem; font-weight: 600; }
      .bz-st__meter { position: relative; display: block; height: .375rem; overflow: hidden; border-radius: var(--al-radius-chip); background: var(--al-border); }
      .bz-st__meter::after { content: ''; position: absolute; inset: 0; width: var(--sold); border-radius: inherit; background: var(--al-accent); transform-origin: left; }
      .bz-st__stub { display: grid; align-content: space-between; justify-items: center; gap: .6rem; padding: .85rem .6rem; border-inline-start: .125rem dashed var(--al-border-strong); background: color-mix(in oklab, var(--al-accent) 7%, var(--al-surface)); text-align: center; }
      .bz-st__admit { color: var(--al-muted); font-size: .65rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
      .bz-st__price { font: 800 clamp(1.45rem, 5vw, 1.85rem)/1 var(--al-font-display); font-variant-numeric: tabular-nums; }
      .bz-st__bars { --bar: var(--al-fg); position: relative; display: block; width: 100%; height: 2rem; overflow: hidden; opacity: .85; background: repeating-linear-gradient(90deg, var(--bar) 0 .11rem, transparent .11rem .27rem), repeating-linear-gradient(90deg, var(--bar) 0 .21rem, transparent .21rem .73rem); }
      .bz-st__bars::after { content: ''; position: absolute; inset-block: 0; inset-inline-start: 0; width: .2rem; background: var(--al-accent); }
      .bz-st__go { justify-content: center; width: 100%; padding-inline: .4rem; text-align: center; white-space: normal; line-height: 1.15; }
      .bz-st__tk--hot .bz-st__ticket { background: var(--al-accent-soft); }
      .bz-st__tk--hot .bz-st__stub { background: var(--al-accent); color: var(--al-accent-fg); }
      .bz-st__tk--hot .bz-st__admit { color: inherit; opacity: .8; }
      .bz-st__tk--hot .bz-st__bars { --bar: var(--al-accent-fg); }
      .bz-st__tk--hot .bz-st__bars::after { background: var(--al-bg); }
      @media (min-width: 48em) {
        .bz-st__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .bz-st__ticket { --stub: 9.5rem; }
        .bz-st__main { padding: 1.25rem 1.25rem 1.25rem 1.5rem; }
        .bz-st__stub { padding: 1.1rem .85rem; }
      }
    `,
    motion: `
      .bz-st__tk { animation: rise .7s ${EASE} both; }
      ${stagger('.bz-st__tk', 6, 0.08, 0.05)}
      .bz-st__meter::after { animation: grow-x 1.1s .5s ${EASE} both; }
      .bz-st__bars::after { animation: bz-scan 3.4s ease-in-out infinite; }
      @keyframes bz-scan { 0%, 100% { inset-inline-start: 0; } 50% { inset-inline-start: calc(100% - .2rem); } }
    `,
  }),

  'team-wall': (F) => ({
    name: 'Speaker portrait wall',
    blurb: 'A wall of portraits with the opening keynote on a double tile and a tile that counts the rest. Names sit on a dark fade, the portraits drift slowly and zoom when you point at one.',
    tags: ['team', 'speakers', 'portrait', 'grid', 'photo', 'events', 'motion'], h: 1000,
    build: () => {
      const tile = (i, lead) => {
        const t = D.team(i);
        return h('li', { class: ['bz-tw__t', 'al-onphoto', lead && 'bz-tw__t--lead'] },
          portrait(i, { cls: 'al-photo--bg', sizes: lead ? '(min-width: 62rem) 50vw, 100vw' : '(min-width: 62rem) 25vw, 50vw', w: lead ? 1000 : 640 }),
          h('span.al-scrim', { 'aria-hidden': 'true' }),
          h('div.al-onphoto__body.bz-tw__over', {},
            lead ? h('span.al-badge.al-badge--solid', {}, 'Opening keynote') : null,
            h('h3.bz-tw__name', {}, t.name),
            h('p.bz-tw__role', {}, t.role),
            h('p.bz-tw__talk', {}, t.spec)));
      };
      return h('section', {},
        h('div.al-container', {},
          head(D.label(1, 'Speakers'), D.h2(1), D.p(1)),
          h('ul.bz-tw__grid', {},
            tile(0, true), [1, 2, 3, 4, 5, 6, 7].map((i) => tile(i, false)),
            h('li.bz-tw__more', {},
              h('b', {}, '+32'),
              h('span', {}, 'more speakers across three tracks'),
              h('a.al-link', { href: '#gallery' }, 'See the programme', icon('arrow-right', { size: 18 }))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-tw__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(.5rem, 1.6vw, .85rem); margin: 0; padding: 0; list-style: none; }
      .bz-tw__t { aspect-ratio: 4 / 5; border-radius: var(--al-radius); }
      .bz-tw__t--lead { grid-column: 1 / -1; aspect-ratio: 4 / 3; }
      .bz-tw__t .al-photo { transition: scale .9s ${EASE}; }
      .bz-tw__t:hover .al-photo { scale: 1.06; }
      .bz-tw__over { position: absolute; inset-inline: 0; inset-block-end: 0; display: grid; justify-items: start; gap: .2rem; padding: 1rem 1rem 2.1rem; }
      .bz-tw__name { margin: .15rem 0 0; font: var(--al-h-weight) 1.05rem/1.15 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bz-tw__role { margin: 0; color: var(--al-muted); font-size: .8125rem; line-height: 1.3; }
      .bz-tw__talk { display: none; margin: .35rem 0 0; padding-top: .4rem; border-top: var(--al-hair) solid var(--al-border-strong); font-size: .875rem; font-weight: 600; line-height: 1.3; }
      .bz-tw__t--lead .bz-tw__name { font-size: clamp(1.5rem, 5vw, 2.1rem); }
      .bz-tw__t--lead .bz-tw__role { font-size: .9375rem; }
      .bz-tw__t--lead .bz-tw__talk { display: block; font-size: 1rem; }
      .bz-tw__more { display: grid; align-content: center; justify-items: start; gap: .5rem; aspect-ratio: 4 / 5; padding: 1rem; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); }
      .bz-tw__more b { font: 800 clamp(2.4rem, 9vw, 3.75rem)/1 var(--al-font-display); letter-spacing: -.03em; }
      .bz-tw__more span { font-weight: 600; line-height: 1.3; }
      .bz-tw__more .al-link { color: inherit; font-weight: 700; }
      @media (min-width: 48em) {
        .bz-tw__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .bz-tw__t--lead { grid-column: span 2; grid-row: span 2; aspect-ratio: auto; }
        .bz-tw__over { padding: 1.15rem 1.15rem 2.25rem; }
      }
      @media (min-width: 62em) {
        .bz-tw__talk { display: block; }
        .bz-tw__name { font-size: 1.15rem; }
      }
    `,
    motion: `
      .bz-tw__grid > li { animation: rise .7s ${EASE} both; }
      ${stagger('.bz-tw__grid > li', 12, 0.06, 0.05)}
      .bz-tw__t--lead .al-photo img { animation: bz-drift 16s ease-in-out infinite alternate; }
      @keyframes bz-drift { to { scale: 1.09; } }
    `,
  }),
};
