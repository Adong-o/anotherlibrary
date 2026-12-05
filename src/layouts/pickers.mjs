// Pickers: month calendar, stay-length range, time slots, month and year, week strip, emoji grid, people multi-select, time zones, date fields.
// Every choice is a real radio or checkbox (hidden but focusable), so arrow keys, Tab and form submit work. CSS :has() and sibling selectors draw the state.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const iso = (d) => d.toISOString().slice(0, 10);
const TODAY = '2026-11-21';
const days = (y, m) => { // 42 cells from the Monday on or before the 1st
  const first = new Date(Date.UTC(y, m, 1)); const lead = (first.getUTCDay() + 6) % 7; const start = Date.UTC(y, m, 1 - lead);
  return Array.from({ length: 42 }, (_, i) => { const d = new Date(start + i * 864e5); return { iso: iso(d), n: d.getUTCDate(), out: d.getUTCMonth() !== m, long: `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` }; });
};
const NAV = (label) => [h('a.al-btn.al-btn--ghost.al-btn--icon', { href: '?prev', 'aria-label': `Previous ${label}` }, icon('chevron-left', { size: 20 })), h('a.al-btn.al-btn--ghost.al-btn--icon', { href: '?next', 'aria-label': `Next ${label}` }, icon('chevron-right', { size: 20 }))];
const HEAD = '.pick-head { display: flex; align-items: center; justify-content: space-between; gap: .5rem; } .pick-head > h3 { margin: 0; font-size: 1.0625rem; } .pick-head > div { display: flex; gap: .15rem; margin-inline-end: -.5rem; }';
const CHIP = `.pick-chip { position: relative; display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: 1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; font-size: .9375rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease; }
  .pick-chip:hover { border-color: var(--al-accent); } .pick-chip:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .pick-chip:has(input:focus-visible) { ${FOCUS} }`;
const NOV = days(2026, 10);

const SLOTS = { Morning: [['09:00'], ['09:30'], ['10:00', 1], ['10:30'], ['11:00'], ['11:30', 1]], Afternoon: [['13:00'], ['13:30'], ['14:00'], ['14:30', 1], ['15:00'], ['15:30']] };
const EMOJI = {
  Smileys: [['😀', 'grinning'], ['😃', 'smiley'], ['😄', 'smile'], ['😁', 'beaming'], ['😆', 'laughing'], ['😅', 'sweat smile'], ['😂', 'tears of joy'], ['🙂', 'slight smile'], ['😉', 'wink'], ['😊', 'blush'], ['😍', 'heart eyes'], ['😘', 'blowing a kiss'], ['😎', 'cool'], ['🤔', 'thinking'], ['😴', 'sleeping'], ['😢', 'crying'], ['😭', 'sobbing'], ['😡', 'angry'], ['🤯', 'mind blown'], ['🥳', 'partying'], ['😇', 'halo'], ['🤩', 'star-struck'], ['😬', 'grimace'], ['🙃', 'upside down']],
  Nature: [['🌱', 'seedling'], ['🌿', 'herb'], ['🍀', 'clover'], ['🌵', 'cactus'], ['🌴', 'palm tree'], ['🌳', 'tree'], ['🌸', 'blossom'], ['🌻', 'sunflower'], ['🌹', 'rose'], ['🍁', 'maple leaf'], ['🌍', 'earth'], ['🌙', 'moon'], ['⭐', 'star'], ['☀️', 'sun'], ['⛅', 'partly cloudy'], ['🌧️', 'rain'], ['⚡', 'lightning'], ['❄️', 'snowflake'], ['🌈', 'rainbow'], ['🔥', 'fire'], ['💧', 'droplet'], ['🐢', 'turtle'], ['🦋', 'butterfly'], ['🐝', 'bee']],
  Food: [['🍎', 'apple'], ['🍌', 'banana'], ['🍇', 'grapes'], ['🍓', 'strawberry'], ['🥑', 'avocado'], ['🥕', 'carrot'], ['🌽', 'corn'], ['🍞', 'bread'], ['🧀', 'cheese'], ['🍕', 'pizza'], ['🍔', 'burger'], ['🌮', 'taco'], ['🍣', 'sushi'], ['🍜', 'noodles'], ['🍩', 'donut'], ['🍪', 'cookie'], ['🎂', 'cake'], ['🍫', 'chocolate'], ['☕', 'coffee'], ['🍵', 'tea'], ['🍷', 'wine'], ['🍺', 'beer'], ['🥤', 'drink'], ['🧁', 'cupcake']],
};
const EMOJI_TABS = [['smile', 'Smileys'], ['leaf', 'Nature'], ['utensils', 'Food']];
const PEOPLE = [[1, 'Sofia Rossi', 'Design', true], [2, 'Daniel Kimani', 'Engineering', true], [3, 'Leila Hassan', 'Operations'], [4, 'Omar Diallo', 'Support'], [5, 'Grace Mwangi', 'Finance']];
const ZONES = { Africa: [['Nairobi', 'UTC+03:00', '14:20', true], ['Lagos', 'UTC+01:00', '12:20'], ['Cairo', 'UTC+02:00', '13:20']], Europe: [['London', 'UTC+00:00', '11:20'], ['Berlin', 'UTC+01:00', '12:20']], Americas: [['New York', 'UTC−05:00', '06:20'], ['São Paulo', 'UTC−03:00', '08:20']] };

const chain = (j) => `.pick-grid > input:checked + label${' + input + label'.repeat(j)}`;
const rangeRules = [2, 3, 5, 7].map((N) => {
  const base = `&:has(.pick-n${N}:checked)`; let css = '';
  for (let j = 1; j < N; j++) css += `${base} ${chain(j)} { background: var(--al-accent-soft); color: var(--al-accent-ink); } `;
  return `${css}${base} ${chain(N)} { background: var(--al-accent); color: var(--al-accent-fg); border-radius: 0 999px 999px 0; } `;
}).join('');

export default [
  {
    id: 'pickers-calendar-month', name: 'Month calendar',
    blurb: 'A single-date calendar table for one month: Monday-first weekday headers, days from the neighbouring months dimmed, today ringed, the chosen day filled and a Confirm button. Days are radio inputs.',
    tags: ['calendar', 'date', 'table', 'radio'],
    build: (c) => h('form.al-card', { action: '/pick-date', method: 'get' },
      h('header.pick-head', {}, h('h3', {}, 'November 2026'), h('div', {}, NAV('month'))),
      h('table.pick-cal', {}, h('caption.al-sr', {}, 'Choose a date, November 2026'),
        h('thead', {}, h('tr', {}, WEEK.map((d, i) => h('th', { scope: 'col', abbr: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i] }, d)))),
        h('tbody', {}, Array.from({ length: 6 }, (_, r) => h('tr', {}, NOV.slice(r * 7, r * 7 + 7).map((d) => h('td', {}, h('label', { class: ['pick-day', d.out && 'pick-day--out', d.iso === TODAY && 'pick-day--today'] },
          h('input.al-sr', { type: 'radio', name: c.id('date'), value: d.iso, 'aria-label': d.long, checked: d.iso === '2026-11-24' }), h('span', {}, d.n)))))))),
      h('div.pick-foot', {}, h('a.al-link', { href: '?today' }, 'Today'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Confirm date'))),
    css: `
      display: grid; gap: .6rem; width: min(100%, 24rem); padding: 1.1rem 1.1rem 1.25rem;
      ${HEAD}
      .pick-cal { width: 100%; border-collapse: separate; border-spacing: 0 .15rem; table-layout: fixed; text-align: center; } .pick-cal th { padding-block: .4rem; color: var(--al-muted); font-size: .75rem; font-weight: 600; } .pick-cal td { padding: 0; }
      .pick-day { position: relative; display: grid; place-items: center; cursor: pointer; } .pick-day > span { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 50%; font-size: .9375rem; font-variant-numeric: tabular-nums; transition: background-color .15s ease, color .15s ease; }
      .pick-day:hover > span { background: var(--al-surface-2); } .pick-day--out > span { color: var(--al-muted); opacity: .5; } .pick-day--today > span { box-shadow: inset 0 0 0 var(--al-border-w) var(--al-accent); }
      .pick-day input:checked + span { background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; box-shadow: none; opacity: 1; } .pick-day input:focus-visible + span { ${FOCUS} }
      .pick-foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: .5rem; }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-stay-range', name: 'Date range by length of stay',
    blurb: 'A range picker with no script: choose a start day, then 2, 3, 5 or 7 nights, and the whole stay highlights as one rounded bar, even across week rows. Sibling selectors and :has() draw the range.',
    tags: ['calendar', 'range', 'nights', 'booking'],
    build: (c) => h('form.al-card', { action: '/stays/search', method: 'get' },
      h('header.pick-head', {}, h('h3', {}, 'Choose your dates'), h('div', {}, NAV('month'))),
      h('p.pick-month', {}, 'November 2026'),
      h('div.pick-nights', { role: 'radiogroup', 'aria-label': 'Length of stay' }, [2, 3, 5, 7].map((n) => h('label.pick-chip', {}, h('input.al-sr', { type: 'radio', name: c.id('nights'), value: String(n), checked: n === 3, class: `pick-n${n}` }), `${n} nights`))),
      h('div.pick-wk', { 'aria-hidden': 'true' }, WEEK.map((d) => h('span', {}, d))),
      h('div.pick-grid', { role: 'radiogroup', 'aria-label': 'Check-in date' }, [...Array(6).fill(0).slice(0, 6).map((_, i) => h('span.pick-gap', { key: i, 'aria-hidden': 'true' })), ...NOV.filter((d) => !d.out).flatMap((d) => [
        h('input.al-sr', { type: 'radio', name: c.id('in'), id: c.id(d.iso), value: d.iso, 'aria-label': `Check in ${d.long}`, checked: d.iso === '2026-11-24', disabled: d.iso < TODAY }),
        h('label.pick-d', { for: c.id(d.iso) }, d.n)])]),
      h('p.pick-help', {}, 'Pick a check-in day, then how long you are staying.'),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Search stays')),
    css: `
      display: grid; gap: .75rem; width: min(100%, 24rem); padding: 1.1rem 1.1rem 1.25rem;
      ${HEAD} ${CHIP}
      .pick-month { margin: 0; font-weight: 600; } .pick-nights { display: flex; flex-wrap: wrap; gap: .4rem; }
      .pick-wk, .pick-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); } .pick-wk { margin-bottom: -.25rem; text-align: center; color: var(--al-muted); font-size: .75rem; font-weight: 600; } .pick-grid { row-gap: .15rem; }
      .pick-gap { min-height: 2.5rem; }
      .pick-d { display: grid; place-items: center; height: 2.5rem; font-size: .9375rem; font-variant-numeric: tabular-nums; cursor: pointer; transition: background-color .15s ease, color .15s ease; } .pick-d:hover { background: var(--al-surface-2); border-radius: 999px; }
      .pick-grid > input:disabled + label { color: var(--al-muted); opacity: .4; text-decoration: line-through; cursor: not-allowed; } .pick-grid > input:disabled + label:hover { background: none; }
      .pick-grid > input:checked + label { background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; border-radius: 999px 0 0 999px; } .pick-grid > input:focus-visible + label { ${FOCUS} }
      ${rangeRules}
      .pick-help { margin: 0; color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-time-slots', name: 'Day and time slots',
    blurb: 'A booking time picker: a five-day strip with weekday and date, then morning and afternoon slots as chips, booked ones struck through and disabled, and a Book this time button.',
    tags: ['time', 'slots', 'booking', 'radio'],
    build: (c) => h('form.al-card', { action: '/book', method: 'post' },
      h('header.pick-head', {}, h('div.pick-copy', {}, h('h3', {}, 'Pick a time'), h('p.al-muted.al-small', {}, 'Nairobi time, 30 minute sessions')), h('div', {}, NAV('week'))),
      h('div.pick-days', { role: 'radiogroup', 'aria-label': 'Day' }, [['Mon', 23], ['Tue', 24], ['Wed', 25], ['Thu', 26], ['Fri', 27]].map(([dow, n], i) => h('label.pick-dc', {}, h('input.al-sr', { type: 'radio', name: c.id('day'), value: `2026-11-${n}`, 'aria-label': `${dow} ${n} November`, checked: i === 1 }), h('span.pick-dow', {}, dow), h('b', {}, n)))),
      Object.entries(SLOTS).map(([part, slots]) => h('fieldset.pick-set', {}, h('legend', {}, part), h('div.pick-slots', {}, slots.map(([t, booked]) => h('label.pick-chip.pick-slot', {}, h('input.al-sr', { type: 'radio', name: c.id('slot'), value: t, disabled: !!booked, checked: t === '10:30' }), t))))),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Book this time')),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 26rem); padding: 1.25rem;
      ${HEAD} ${CHIP}
      .pick-copy { display: grid; gap: .15rem; } .pick-copy > * { margin: 0; }
      .pick-days { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .4rem; }
      .pick-dc { position: relative; display: grid; justify-items: center; gap: .1rem; padding: .6rem .25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); cursor: pointer; transition: background-color .15s ease, border-color .15s ease; } .pick-dc b { font-size: 1.125rem; font-variant-numeric: tabular-nums; } .pick-dow { color: var(--al-muted); font-size: .75rem; font-weight: 600; }
      .pick-dc:hover { border-color: var(--al-accent); } .pick-dc:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .pick-dc:has(input:checked) .pick-dow { color: inherit; opacity: .85; } .pick-dc:has(input:focus-visible) { ${FOCUS} }
      .pick-set { display: grid; gap: .6rem; min-width: 0; margin: 0; padding: 0; border: 0; } .pick-set legend { margin: 0 0 .5rem; padding: 0; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .pick-slots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; } .pick-slot { justify-content: center; padding-inline: .25rem; font-variant-numeric: tabular-nums; }
      .pick-slot:has(input:disabled) { border-style: dashed; color: var(--al-muted); text-decoration: line-through; cursor: not-allowed; opacity: .55; } .pick-slot:has(input:disabled):hover { border-color: var(--al-border-strong); }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-month-year', name: 'Month and year picker',
    blurb: 'A compact month picker: a year header with previous and next links, twelve month tiles in a 4 by 3 grid, the current month ringed and the chosen month filled. Months are radio inputs.',
    tags: ['month', 'year', 'grid', 'radio'],
    build: (c) => h('form.al-card', { action: '/reports', method: 'get' },
      h('header.pick-head', {}, h('h3', {}, '2026'), h('div', {}, NAV('year'))),
      h('div.pick-months', { role: 'radiogroup', 'aria-label': 'Month' }, MONTHS.map((m, i) => h('label', { class: ['pick-m', i === 10 && 'pick-m--now'] }, h('input.al-sr', { type: 'radio', name: c.id('month'), value: String(i + 1).padStart(2, '0'), 'aria-label': `${m} 2026`, checked: i === 8 }), h('span', {}, m.slice(0, 3))))),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Show September 2026')),
    css: `
      display: grid; gap: 1rem; width: min(100%, 20rem); padding: 1.1rem 1.1rem 1.25rem;
      ${HEAD}
      .pick-months { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .4rem; }
      .pick-m { position: relative; display: grid; place-items: center; min-height: 2.75rem; border-radius: var(--al-radius-sm); font-weight: 600; cursor: pointer; transition: background-color .15s ease, color .15s ease; } .pick-m:hover { background: var(--al-surface-2); }
      .pick-m--now { box-shadow: inset 0 0 0 var(--al-border-w) var(--al-accent); } .pick-m:has(input:checked) { background: var(--al-accent); color: var(--al-accent-fg); box-shadow: none; } .pick-m:has(input:focus-visible) { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-week-strip', name: 'Week strip',
    blurb: 'A two-week date strip that scrolls sideways with snap points: weekday, date and a small dot on days with events, today marked, the chosen day filled, and the day agenda listed underneath.',
    tags: ['date', 'strip', 'agenda', 'scroll-snap'],
    build: (c) => h('div.al-card', {},
      h('header.pick-head', {}, h('h3', {}, 'November 2026'), h('a.al-link', { href: '?today' }, 'Today')),
      h('div.pick-strip', { role: 'radiogroup', 'aria-label': 'Day' }, Array.from({ length: 14 }, (_, i) => {
        const d = new Date(Date.UTC(2026, 10, 16 + i)); const n = d.getUTCDate(); const dow = d.toUTCString().slice(0, 3);
        return h('label', { class: ['pick-sd', iso(d) === TODAY && 'pick-sd--now'] }, h('input.al-sr', { type: 'radio', name: c.id('day'), value: iso(d), 'aria-label': `${dow} ${n} November`, checked: n === 24 }), h('span.pick-dow', {}, dow), h('b', {}, n), h('i.pick-dot', { 'aria-hidden': 'true', class: [i % 3 !== 1 && 'pick-dot--off'] }));
      })),
      h('ul.pick-agenda', { 'aria-label': 'Tuesday 24 November' }, [['09:30', 'Design review', 'Studio room'], ['12:00', 'Lunch with Sofia', 'Kilimani'], ['15:00', 'Release planning', 'Video call']].map(([t, e, w]) => h('li', {}, h('time', {}, t), h('span', {}, h('b', {}, e), h('small', {}, w)))))),
    css: `
      display: grid; gap: .9rem; width: min(100%, 28rem); padding: 1.1rem 1.1rem 1.25rem;
      ${HEAD}
      .pick-strip { display: grid; grid-auto-flow: column; grid-auto-columns: 3.25rem; gap: .25rem; margin-inline: -.25rem; padding: .25rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
      @media (min-width: 30em) { .pick-strip { grid-auto-columns: calc((100% - 1.5rem) / 7); } }
      .pick-sd { position: relative; display: grid; justify-items: center; gap: .15rem; padding: .55rem 0 .45rem; border-radius: var(--al-radius); scroll-snap-align: start; cursor: pointer; transition: background-color .15s ease, color .15s ease; } .pick-sd b { font-size: 1.0625rem; font-variant-numeric: tabular-nums; } .pick-dow { color: var(--al-muted); font-size: .75rem; font-weight: 600; }
      .pick-sd:hover { background: var(--al-surface-2); } .pick-sd--now b { color: var(--al-accent-ink); } .pick-sd:has(input:checked) { background: var(--al-accent); color: var(--al-accent-fg); } .pick-sd:has(input:checked) .pick-dow, .pick-sd:has(input:checked) b { color: inherit; } .pick-sd:has(input:focus-visible) { ${FOCUS} }
      .pick-dot { width: .35rem; height: .35rem; border-radius: 50%; background: var(--al-accent); } .pick-dot--off { background: transparent; } .pick-sd:has(input:checked) .pick-dot { background: var(--al-accent-fg); } .pick-sd:has(input:checked) .pick-dot--off { background: transparent; }
      .pick-agenda { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); } .pick-agenda li { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr); gap: .75rem; padding-block: .75rem; border-bottom: var(--al-hair) solid var(--al-border); } .pick-agenda time { color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; } .pick-agenda span { display: grid; } .pick-agenda small { color: var(--al-muted); }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-emoji-grid', name: 'Emoji picker',
    blurb: 'An emoji picker card: a search field, three category tabs with icons (smileys, nature, food) that switch with radios, and a grid of 24 emoji buttons with a name for screen readers.',
    tags: ['emoji', 'grid', 'tabs', 'reactions'],
    build: (c) => h('div.al-card', {},
      EMOJI_TABS.map(([, name], i) => h(`input.al-sr.pick-r${i + 1}`, { type: 'radio', name: c.id('cat'), id: c.id(`c${i + 1}`), 'aria-label': `${name} emoji`, checked: i === 0 })),
      h('div.pick-find', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search emoji'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search emoji', autocomplete: 'off' })),
      h('div.pick-tabs', { 'aria-hidden': 'true' }, EMOJI_TABS.map(([ic, name], i) => h('label', { for: c.id(`c${i + 1}`) }, icon(ic, { size: 18 })))),
      h('div.pick-panels', {}, Object.entries(EMOJI).map(([name, list], i) => h(`div.pick-grid2.pick-p${i + 1}`, { role: 'group', 'aria-label': name }, list.map(([e, label]) => h('button.pick-emo', { type: 'button', 'aria-label': label }, e))))),
      h('p.pick-name', {}, 'Choose an emoji to react')),
    css: `
      display: grid; width: min(100%, 22rem); padding: 0; overflow: hidden;
      .pick-find { display: flex; align-items: center; gap: .6rem; padding-inline: 1rem; border-bottom: var(--al-hair) solid var(--al-border); } .pick-find > .al-icon { flex: none; color: var(--al-muted); }
      .pick-find .al-input { flex: 1; min-width: 0; min-height: 3rem; padding-inline: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .pick-find .al-input:focus-visible { box-shadow: none; } .pick-find:focus-within { box-shadow: inset 0 -2px 0 var(--al-accent); }
      .pick-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-bottom: var(--al-hair) solid var(--al-border); } .pick-tabs label { display: grid; place-items: center; min-height: 2.75rem; border-bottom: 2px solid transparent; color: var(--al-muted); cursor: pointer; transition: color .15s ease, border-color .15s ease; } .pick-tabs label:hover { color: var(--al-fg); }
      .pick-panels { padding: .6rem; } .pick-grid2 { display: none; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: .15rem; }
      .pick-emo { display: grid; place-items: center; aspect-ratio: 1; min-height: 2.5rem; border: 0; border-radius: var(--al-radius-sm); background: none; font-size: 1.5rem; line-height: 1; cursor: pointer; transition: background-color .15s ease, scale .15s ease; } .pick-emo:hover { background: var(--al-surface-2); scale: 1.12; } .pick-emo:focus-visible { ${FOCUS} }
      .pick-name { margin: 0; padding: .7rem 1rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; }
      ${[1, 2, 3].map((n) => `&:has(.pick-r${n}:checked) .pick-p${n} { display: grid; } &:has(.pick-r${n}:checked) .pick-tabs label:nth-child(${n}) { border-color: var(--al-accent); color: var(--al-accent-ink); } &:has(.pick-r${n}:focus-visible) .pick-tabs label:nth-child(${n}) { ${FOCUS} }`).join(' ')}
    `,
    motion: RISE,
  },
  {
    id: 'pickers-people-multiselect', name: 'People multi-select',
    blurb: 'An assignee picker: a search field, five people with avatars and teams as checkbox rows with a tick when chosen, a live count of how many are selected (CSS counters) and Clear and Assign buttons.',
    tags: ['multi-select', 'people', 'checkbox', 'counter'],
    build: (c) => h('form.al-card', { action: '/assign', method: 'post' },
      h('header.pick-head', {}, h('h3', {}, 'Assign to')),
      h('div.pick-find', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search people'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search people', autocomplete: 'off' })),
      h('ul.pick-people', {}, PEOPLE.map(([i, name, team, on]) => h('li', {}, h('label.pick-person', {}, h('input.al-sr', { type: 'checkbox', name: c.id('who'), value: slug(name), checked: !!on }), avatar(i), h('span', {}, h('b', {}, name), h('small', {}, team)), h('span.pick-tick', { 'aria-hidden': 'true' }, icon('check', { size: 16 })))))),
      h('div.pick-foot', {}, h('p.pick-count', { role: 'status' }, h('b.pick-num'), ' selected'), h('div.pick-btns', {}, h('button.al-btn.al-btn--ghost', { type: 'reset' }, 'Clear'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Assign')))),
    css: `
      display: grid; gap: .6rem; width: min(100%, 24rem); padding: 1.1rem 1.1rem 1.25rem; counter-reset: sel;
      ${HEAD}
      .pick-find { display: flex; align-items: center; gap: .6rem; padding-inline: .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); } .pick-find > .al-icon { flex: none; color: var(--al-muted); }
      .pick-find .al-input { flex: 1; min-width: 0; padding-inline: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .pick-find .al-input:focus-visible { box-shadow: none; } .pick-find:focus-within { border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-ring); }
      .pick-people { display: grid; margin: 0; padding: 0; list-style: none; } .pick-person { position: relative; display: flex; align-items: center; gap: .75rem; min-height: 3.5rem; padding: .4rem .5rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .pick-person:hover { background: var(--al-surface-2); }
      .pick-person > span:not(.pick-tick) { display: grid; flex: 1; min-width: 0; } .pick-person small { color: var(--al-muted); } .pick-person input:checked { counter-increment: sel; }
      .pick-tick { display: grid; place-items: center; flex: none; width: 1.5rem; height: 1.5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; color: var(--al-accent-fg); transition: background-color .15s ease, border-color .15s ease; } .pick-tick .al-icon { opacity: 0; }
      .pick-person:has(input:checked) .pick-tick { border-color: var(--al-accent); background: var(--al-accent); } .pick-person:has(input:checked) .pick-tick .al-icon { opacity: 1; } .pick-person:has(input:focus-visible) { ${FOCUS} }
      .pick-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .6rem 1rem; padding-top: .6rem; border-top: var(--al-hair) solid var(--al-border); } .pick-count { margin: 0; color: var(--al-muted); } .pick-num::before { content: counter(sel); color: var(--al-fg); } .pick-btns { display: flex; gap: .5rem; }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-timezone-list', name: 'Time zone list',
    blurb: 'A time zone chooser: a search field, cities grouped by region with their UTC offset and current local time, and the chosen city ticked. Rows are radio inputs and the list scrolls inside the card.',
    tags: ['timezone', 'list', 'radio', 'search'],
    build: (c) => h('form.al-card', { action: '/settings/timezone', method: 'post' },
      h('div.pick-find', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search cities'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search cities', autocomplete: 'off' })),
      h('div.pick-zones', {}, Object.entries(ZONES).map(([region, list]) => h('fieldset.pick-zone', {}, h('legend', {}, region), list.map(([city, off, time, on]) => h('label.pick-row', {}, h('input.al-sr', { type: 'radio', name: c.id('tz'), value: slug(city), checked: !!on }), h('span.pick-city', {}, city), h('span.pick-off', {}, off), h('time.pick-time', {}, time), h('span.pick-tick', { 'aria-hidden': 'true' }, icon('check', { size: 16 }))))))),
      h('div.pick-foot', {}, h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Save time zone'))),
    css: `
      display: grid; width: min(100%, 26rem); padding: 0; overflow: hidden;
      .pick-find { display: flex; align-items: center; gap: .6rem; padding-inline: 1rem; border-bottom: var(--al-hair) solid var(--al-border); } .pick-find > .al-icon { flex: none; color: var(--al-muted); }
      .pick-find .al-input { flex: 1; min-width: 0; min-height: 3.25rem; padding-inline: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .pick-find .al-input:focus-visible { box-shadow: none; } .pick-find:focus-within { box-shadow: inset 0 -2px 0 var(--al-accent); }
      .pick-zones { display: grid; gap: .25rem; max-height: 20rem; padding: .5rem; overflow-y: auto; } .pick-zone { display: grid; min-width: 0; margin: 0; padding: 0; border: 0; } .pick-zone legend { margin: .5rem .6rem .25rem; padding: 0; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .pick-row { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto 1.5rem; align-items: center; gap: .75rem; min-height: 2.75rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .pick-row:hover { background: var(--al-surface-2); }
      .pick-city { overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .pick-off, .pick-time { color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; white-space: nowrap; } .pick-time { min-width: 2.75rem; text-align: end; }
      .pick-tick { display: grid; place-items: center; color: var(--al-accent-ink); } .pick-tick .al-icon { opacity: 0; } .pick-row:has(input:checked) { background: var(--al-accent-soft); } .pick-row:has(input:checked) .pick-tick .al-icon { opacity: 1; } .pick-row:has(input:focus-visible) { ${FOCUS} outline-offset: -2px; }
      .pick-foot { padding: .9rem 1rem 1rem; border-top: var(--al-hair) solid var(--al-border); } .pick-off { display: none; } @media (min-width: 24em) { .pick-off { display: inline; } .pick-row { grid-template-columns: minmax(0, 1fr) auto auto 1.5rem; } }
    `,
    motion: RISE,
  },
  {
    id: 'pickers-date-fields', name: 'Day, month and year fields',
    blurb: 'A date of birth input in the plain-fields style: a legend, an example hint and three numeric boxes for day, month and year with the right autocomplete values, then a Continue button. Easy for every user.',
    tags: ['date', 'fields', 'numeric', 'form'],
    build: (c) => h('form.al-card', { action: '/continue', method: 'post' },
      h('fieldset.pick-fs', {}, h('legend', {}, 'What is your date of birth?'), h('p.al-help', { id: c.id('hint') }, 'For example, 27 3 1990'),
        h('div.pick-trio', { 'aria-describedby': c.id('hint') }, [['day', 'Day', 'bday-day', 2, 'pick-w2'], ['month', 'Month', 'bday-month', 2, 'pick-w2'], ['year', 'Year', 'bday-year', 4, 'pick-w4']].map(([k, label, ac, len, w]) => h('div.al-field', { class: w }, h('label.al-label', { for: c.id(k) }, label), h('input.al-input', { id: c.id(k), name: k, type: 'text', inputmode: 'numeric', pattern: '[0-9]*', maxlength: len, autocomplete: ac }))))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Continue')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 28rem); padding: clamp(1.25rem, 4vw, 1.75rem); justify-items: start;
      .pick-fs { display: grid; gap: .6rem; min-width: 0; margin: 0; padding: 0; border: 0; } .pick-fs legend { margin: 0 0 .35rem; padding: 0; font: var(--al-h-weight) 1.25rem / 1.3 var(--al-font-display); letter-spacing: var(--al-h-track); } .pick-fs .al-help { margin: 0; }
      .pick-trio { display: flex; gap: .75rem; } .pick-w2 { width: 4.5rem; } .pick-w4 { width: 6.5rem; } .pick-trio .al-input { text-align: center; font-variant-numeric: tabular-nums; }
    `,
    motion: RISE,
  },
];
