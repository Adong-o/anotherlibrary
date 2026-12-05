// Shared parts for the mobile app website designs (src/layouts/appsite*.mjs): a made up habit app whose four screens are drawn in the page's own tokens,
// so every phone follows the style, the colourway and dark mode. The phones are decorative: no links or buttons inside, so nothing in them can be tabbed to or rewired.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { statusBar, stars, avatar, qr } from '../engine/parts.mjs';

export { h, icon, stars, avatar, qr };

/** Heading block for an app section (kicker, h2, lead). */
export const head = (kicker, title, lead, o = {}) => h('header', { class: ['apx-head', o.center && 'apx-head--center'] },
  kicker ? h('p.al-kicker', {}, kicker) : null,
  h('h2.al-h2', {}, title),
  lead ? h('p.al-lead', {}, lead) : null);
export const HEAD_CSS = `
  .apx-head { display: grid; gap: .8rem; max-width: 42rem; margin-bottom: clamp(1.75rem, 4.5vw, 3rem); }
  .apx-head > * { margin: 0; }`;
export const HEAD_CENTER_CSS = `
  .apx-head--center { justify-items: center; margin-inline: auto; text-align: center; }`;
export const EASE = 'cubic-bezier(.2, .7, .2, 1)';
/** Motion for a phone made with cycle(): each screen shows for a quarter of the loop. */
export const APX_CYCLE = (sec = 12) => `
  .apx-cyc__s { animation: apx-cyc ${sec}s ease-in-out infinite both; animation-delay: calc(var(--i) * ${sec / 4}s); }
  @keyframes apx-cyc { 0% { opacity: 0; translate: 0 .9rem; } 5%, 22% { opacity: 1; translate: 0 0; } 27%, 100% { opacity: 0; translate: 0 -.9rem; } }`;

const TABS = [['house', 'Today'], ['calendar', 'Plan'], ['flame', 'Streaks'], ['chart-column', 'Insights']];
const tabs = (on) => h('div.al-tabbar.apx-tabs', {}, TABS.map(([ic, t], k) => h('span', { class: 'al-tabbar__item', 'aria-current': k === on ? 'page' : null }, icon(ic, { size: 22 }), t)));
const bar = (title, ic = 'bell') => h('div.al-appbar', {}, h('p.al-appbar__title.al-appbar__title--lg', {}, title), h('span.apx-bell', {}, icon(ic, { size: 20 })));
const row = (ic, title, sub, done) => h('li', {}, h('div.al-cell', {}, h('span.apx-ico', {}, icon(ic, { size: 20 })), h('div.al-cell__body', {}, h('b', {}, title), h('small', {}, sub)), done ? h('span.apx-tick', {}, icon('check', { size: 18 })) : h('span.apx-todo', {})));
/** The phone itself, with the screen's content inside. */
const phone = (body, label) => h('div.al-device', { 'aria-hidden': 'true', 'data-screen': label },
  h('div.al-device__screen', {}, statusBar(), h('div.al-device__body', {}, body), h('span.al-device__home', {})));

/** Four screens: [name, active tab, content]. */
const DEFS = [
  ['today', 0, () => [bar('Today'), h('div.apx-ring', { style: '--p: 62' }, h('b', {}, '5'), h('span', {}, 'of 8 done')),
    h('ul.al-list.apx-list', {}, row('droplets', 'Drink water', '6 of 8 glasses', false), row('book-open', 'Read 20 pages', 'Finished', true), row('dumbbell', 'Stretch', 'Finished', true))]],
  ['plan', 1, () => [bar('Plan'), h('div.apx-week', {}, ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, k) => h('span', { class: k === 2 ? 'on' : null }, d, h('b', {}, String(10 + k))))),
    h('ul.al-list.apx-list', {}, row('sun', '08:00 Morning run', 'Park loop, 5 km', true), row('footprints', '12:30 Lunch walk', 'With Sam', false), row('book-open', '21:00 Read', 'Wind down', false))]],
  ['streaks', 2, () => [bar('Streaks'), h('div.apx-streak', {}, icon('flame', { size: 40 }), h('b', {}, '12'), h('span', {}, 'day streak')),
    h('div.apx-dots', {}, Array.from({ length: 28 }, (_, k) => h('i', { class: k < 22 && ![4, 11, 16].includes(k) ? 'on' : null }))),
    h('p.apx-best', {}, 'Best streak: 31 days')]],
  ['insights', 3, () => [bar('Insights'), h('div.apx-bars', {}, [46, 62, 38, 80, 70, 92, 58].map((v, k) => h('i', { style: `--h: ${v}`, class: k === 5 ? 'on' : null }))),
    h('div.apx-stats', {}, h('p', {}, h('b', {}, '86%'), h('span', {}, 'done this week')), h('p', {}, h('b', {}, '+12%'), h('span', {}, 'vs last week'))),
    h('ul.al-list.apx-list', {}, row('award', 'Best day: Saturday', '8 of 8 done', true))]],
];
const inner = (k) => { const [, on, body] = DEFS[((k % 4) + 4) % 4]; return [body(), tabs(on)]; };
/** One phone showing screen `k` (0 Today, 1 Plan, 2 Streaks, 3 Insights). */
export const screen = (k) => phone(inner(k), DEFS[((k % 4) + 4) % 4][0]);
/** One phone that cycles through the screens by itself (animation is in the design's motion, using APX_CYCLE). */
export const cycle = (order = [0, 1, 2, 3]) => phone(h('div.apx-cyc', {}, order.map((k, i) => h('div.apx-cyc__s', { style: `--i: ${i}` }, inner(k)))), 'cycle');
/** A phone that scales with the design's `--z` (1 is full size, 21.5rem wide); pass `z` to set it here instead. */
export const ph = (node, z) => h('div.apx-ph', z ? { style: `--z: ${z}` } : {}, node);

/** Styles for what is inside the phones. `screenCss([0])` gives only what screen 0 needs, so a design that shows one screen carries no unused rules. */
const BASE = `
  .apx-ph { zoom: var(--z, 1); }
  .apx-ph > .al-device { width: 21.5rem; }
  .apx-tabs { margin-top: auto; }
  .apx-bell { display: grid; place-items: center; width: 2.5rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-surface-2); }
  .apx-ico { display: grid; place-items: center; flex: none; width: 2.5rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); }
  .apx-tick { color: var(--al-success); }
  .apx-todo { width: 1.25rem; aspect-ratio: 1; border: .125rem solid var(--al-border-strong); border-radius: 50%; }
  .apx-list { margin: 0; padding: 0; list-style: none; }`;
const PART = [`
  .apx-ring { --p: 60; position: relative; display: grid; place-content: center; justify-items: center; width: 9rem; aspect-ratio: 1; margin: .4rem auto 1rem; border-radius: 50%; background: conic-gradient(var(--al-accent) calc(var(--p) * 1%), var(--al-surface-2) 0); }
  .apx-ring::before { content: ''; position: absolute; inset: .8rem; border-radius: 50%; background: var(--al-bg); }
  .apx-ring > * { position: relative; }
  .apx-ring b { font: 800 2.5rem/1 var(--al-font-display); }
  .apx-ring span { color: var(--al-muted); font-size: .75rem; }`, `
  .apx-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .2rem; margin: .25rem .75rem 1rem; text-align: center; color: var(--al-muted); font-size: .6875rem; font-weight: 600; }
  .apx-week span { display: grid; gap: .25rem; }
  .apx-week b { display: grid; place-items: center; aspect-ratio: 1; border-radius: 50%; color: var(--al-fg); font-size: .8125rem; }
  .apx-week .on b { background: var(--al-accent); color: var(--al-accent-fg); }`, `
  .apx-streak { display: grid; justify-items: center; gap: 0; padding: .5rem 1rem 1rem; }
  .apx-streak .al-icon { color: var(--al-accent); }
  .apx-streak b { font: 800 3.25rem/1 var(--al-font-display); }
  .apx-streak span { color: var(--al-muted); font-size: .875rem; }
  .apx-dots { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .45rem; margin-inline: 1rem; }
  .apx-dots i { aspect-ratio: 1; border-radius: 50%; background: var(--al-surface-2); }
  .apx-dots i.on { background: var(--al-accent); }
  .apx-best { margin: 1rem; color: var(--al-muted); font-size: .8125rem; text-align: center; }`, `
  .apx-bars { display: flex; align-items: end; gap: .45rem; height: 8.5rem; margin: .5rem 1rem 1rem; }
  .apx-bars i { flex: 1; height: calc(var(--h) * 1%); border-radius: .4rem .4rem .15rem .15rem; background: var(--al-accent-soft); }
  .apx-bars i.on { background: var(--al-accent); }
  .apx-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; margin: 0 1rem .5rem; }
  .apx-stats p { display: grid; gap: .1rem; margin: 0; padding: .7rem .8rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); }
  .apx-stats b { font: 800 1.25rem/1 var(--al-font-display); }
  .apx-stats span { color: var(--al-muted); font-size: .6875rem; }`];
export const screenCss = (ks = [0, 1, 2, 3]) => BASE + ks.map((k) => PART[k]).join('');
export const SCREEN_CSS = screenCss();

/** Extra styles for a phone made with cycle() (screens stacked on top of each other, only the first one showing). */
export const CYCLE_CSS = `
  .apx-cyc { position: relative; flex: 1; }
  .apx-cyc__s { position: absolute; inset: 0; display: flex; flex-direction: column; }
  .apx-cyc__s:not(:first-child) { opacity: 0; }`;
