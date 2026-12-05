// Ready-made building blocks for layouts: brand mark, avatars, logos, fake product UI.
// They use the shared atoms (al-brand, al-avatar, al-mock...) so they restyle with every style.
// icons: sparkles, box, mountain, layers, orbit, triangle, zap, aperture, globe, hexagon, layout-dashboard, chart-column, users, inbox, settings, image
import { h } from './tree.mjs';
import { icon } from './icon.mjs';
import { T } from './copy.mjs';
import { photosOf, avatarUrl } from './photos.mjs';

export const brand = (o = {}) => h('a.al-brand', { href: o.href || '/', 'aria-label': o.label || undefined },
  h('span.al-brand__mark', {}, h('svg.al-brand__glyph', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('rect', { x: '4', y: '9', width: '4', height: '11', rx: '1.2', fill: 'currentColor' }), h('rect', { x: '10', y: '4', width: '4', height: '16', rx: '1.2', fill: 'currentColor' }), h('rect', { x: '16', y: '7', width: '4', height: '13', rx: '1.2', fill: 'currentColor', transform: 'rotate(-12 16 20)' }))),
  o.mark ? null : h('span', {}, T.brand));

const AV_PX = { sm: 96, lg: 176, xl: 256 };
/** A real portrait (Unsplash, credited in CREDITS.md and the editor) over the person's initials, which stay as the offline fallback. Even i = woman, odd i = man. */
export const avatar = (i = 0, size = '') => {
  const p = T.person(i);
  const pool = photosOf('portrait');
  const pic = pool.length ? pool[((i % pool.length) + pool.length) % pool.length] : null;
  const w = AV_PX[size] || 128;
  return h('span', { class: ['al-avatar', `al-avatar--${(i % 4) + 1}`, size && `al-avatar--${size}`], 'aria-hidden': 'true' }, p.initials,
    pic ? h('img', { src: avatarUrl(pic, w), alt: '', width: String(w / 2), height: String(w / 2), loading: 'lazy', decoding: 'async' }) : null);
};
export const avatars = (n = 4, start = 0) => h('span.al-avatars', {}, Array.from({ length: n }, (_, i) => avatar(start + i)));

export const stars = (n = 5) => h('span.al-stars', { role: 'img', 'aria-label': `${n} out of 5 stars` }, Array.from({ length: n }, () => icon('star', { size: 16 })));

const LOGOS = [
  ['Lumio', 'sparkles', ''], ['Parcel', 'box', 'al-logo--mono'], ['Northgate', 'mountain', 'al-logo--serif'], ['Stackly', 'layers', 'al-logo--heavy'],
  ['Orbit', 'orbit', 'al-logo--wide'], ['Vertex', 'triangle', ''], ['Kinetic', 'zap', 'al-logo--heavy'], ['Aperture', 'aperture', 'al-logo--serif'],
  ['Meridian', 'globe', 'al-logo--wide'], ['Cobalt', 'hexagon', 'al-logo--mono'],
];
/** Invented placeholder wordmark (never a real company). */
export const logo = (i = 0) => { const [name, ic, cls] = LOGOS[i % LOGOS.length]; return h('span', { class: ['al-logo', cls] }, icon(ic, { size: 22 }), name); };
export const logos = (n = 6, start = 0) => Array.from({ length: n }, (_, i) => logo(start + i));

/** Two identical tracks for a seamless CSS marquee. The copy is hidden from assistive tech. */
export const marquee = (items) => h('div.al-marquee', {},
  h('div.al-marquee__track', {}, items),
  h('div.al-marquee__track', { 'aria-hidden': 'true' }, items.map((x) => x)));

export const ph = (ratio = '16 / 10', o = {}) => h('div', { class: ['al-ph', o.accent && 'al-ph--accent', o.class], style: `--al-ratio:${ratio}`, role: 'img', 'aria-label': o.label || 'Placeholder image' }, icon(o.icon || 'image', { size: 28 }));

const sk = (w = '', extra = '') => h('span', { class: ['al-sk', w && `al-sk--${w}`, extra] });
const LINE = ['M0 78 C22 70 32 40 58 46 S98 72 124 54 S168 18 198 30 S252 62 300 20', 'M0 70 C30 74 40 52 70 56 S110 30 140 38 S190 64 220 44 S270 14 300 26', 'M0 82 C25 60 45 66 75 48 S120 52 150 34 S200 40 230 22 S280 30 300 12'];
export function chart(i = 0) {
  const d = LINE[i % LINE.length];
  return h('svg.al-mock__chart', { viewBox: '0 0 300 100', preserveAspectRatio: 'none', role: 'img', 'aria-label': 'Line chart of growth over time' },
    h('path', { d: d + ' L300 100 L0 100Z', fill: 'currentColor', 'fill-opacity': '.14' }),
    h('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' }));
}

const bar = (title) => h('div.al-mock__bar', {}, h('span.al-mock__dot'), h('span.al-mock__dot'), h('span.al-mock__dot'), title ? h('span.al-mock__url', {}, title) : null);
const kpi = (v, l, d) => h('div.al-mock__kpi', {}, h('span', {}, l), h('b', {}, v), h('i', {}, d));
const navItem = (ic, label, cur) => h('div.al-mock__nav', { 'aria-current': cur ? 'page' : undefined }, icon(ic, { size: 14 }), label);
const row = (i, title, sub, pill) => h('div.al-mock__row', {}, avatar(i, 'sm'), h('div', {}, h('b', {}, title), h('small', {}, sub)), h('span.al-mock__pill', {}, pill));

/** Fake product UI. kind: dashboard | chart | list | code | chat | board | calendar | settings | phone */
export function mock(kind = 'dashboard', o = {}) {
  const title = o.title ?? 'app.example.com';
  const wrap = (body) => h('div.al-mock', { role: 'img', 'aria-label': o.label || 'Illustration of the product interface' }, o.bare ? null : bar(title), body);
  const people = [0, 1, 2].map((i) => row(i, T.person(i).name, T.person(i).role, ['Active', 'Invited', 'Active'][i]));
  switch (kind) {
    case 'chart': return wrap(h('div.al-mock__main', {}, h('div.al-mock__head', {}, 'Revenue', h('span.al-mock__pill', {}, 'Last 30 days')),
      h('div.al-mock__kpis', {}, kpi('$48.2k', 'Revenue', '+12.4%'), kpi('2,840', 'Customers', '+8.1%'), kpi('3.6%', 'Conversion', '+0.6%')), chart(o.seed || 0)));
    case 'list': return wrap(h('div.al-mock__main', {}, h('div.al-mock__head', {}, 'Team members', h('span.al-mock__pill', {}, '12')), ...people));
    case 'code': return wrap(h('pre.al-mock__code', {}, h('code', {},
      '// Create a project\n', h('span.k', {}, 'import'), ' { Client } ', h('span.k', {}, 'from'), ' ', h('span.s', {}, '"brand-sdk"'), ';\n\n',
      h('span.k', {}, 'const'), ' client = ', h('span.k', {}, 'new'), ' Client(process.env.KEY);\n',
      h('span.k', {}, 'const'), ' project = ', h('span.k', {}, 'await'), ' client.projects.create({\n  name: ', h('span.s', {}, '"Launch"'), ',\n  region: ', h('span.s', {}, '"eu-west"'), ',\n});\n\n', h('span.c', {}, '// Ready in under a second'))));
    case 'chat': return wrap(h('div.al-mock__chat', {}, h('div.al-mock__msg', {}, 'Can you summarise this week?'), h('div.al-mock__msg.al-mock__msg--me', {}, 'Shipped 14 tasks, 2 in review.'), h('div.al-mock__msg', {}, 'Great. Share it with the team.'), h('div.al-mock__msg.al-mock__msg--me', {}, 'Done. Sent to 8 people.')));
    case 'board': return wrap(h('div.al-mock__board', {}, ...['To do', 'In progress', 'Done'].map((c, ci) => h('div.al-mock__col', {}, h('b', {}, c), ...[0, 1].slice(0, ci === 1 ? 2 : 1 + (ci % 2)).map((k) => h('div.al-mock__task', {}, sk('w90'), sk('w50', k ? 'al-sk--soft' : 'al-sk--accent')))))));
    case 'calendar': return wrap(h('div.al-mock__cal', {}, ...Array.from({ length: 28 }, (_, i) => h('span', { class: i === 9 ? 'on' : [3, 12, 17, 23].includes(i) ? 'soft' : '' }, String(i + 1)))));
    case 'settings': return wrap(h('div.al-mock__main', {}, h('div.al-mock__head', {}, 'Notifications'), ...['Email digest', 'Push alerts', 'Weekly report'].map((t, i) => h('div.al-mock__row', {}, h('span.al-sk.al-sk--accent', { style: 'width:.5rem;height:.5rem' }), h('b', {}, t), h('span', { class: ['al-mock__toggle', i !== 1 && 'on'] })))));
    case 'phone': return h('div.al-mock__phone', { role: 'img', 'aria-label': 'Illustration of the mobile app' }, h('div.al-mock__main', {}, h('div.al-mock__head', {}, 'Today', h('span.al-mock__pill', {}, '3 new')),
      h('div.al-mock__kpis', { style: 'grid-template-columns:repeat(2,minmax(0,1fr))' }, kpi('$1.2k', 'Sales', '+4%'), kpi('86', 'Orders', '+9%')), chart(1), ...people.slice(0, 2)));
    default: return wrap(h('div.al-mock__body.al-mock__body--side', {},
      h('div.al-mock__side', {}, h('div.al-brand', {}, h('span.al-brand__mark', { style: 'width:1.4rem;height:1.4rem' }), T.brand), navItem('layout-dashboard', 'Overview', true), navItem('chart-column', 'Reports'), navItem('users', 'Team'), navItem('inbox', 'Inbox'), navItem('settings', 'Settings')),
      h('div.al-mock__main', {}, h('div.al-mock__head', {}, 'Overview', h('span.al-mock__pill', {}, 'This week')),
        h('div.al-mock__kpis', {}, kpi('12.4k', 'Visitors', '+14%'), kpi('3.2%', 'Conversion', '+0.4%'), kpi('$48k', 'Revenue', '+9%')), chart(o.seed || 0), ...people.slice(0, 2))));
  }
}

/** Small helper used by checklists in pricing and features. */
export const checkList = (items, o = {}) => h('ul.al-check-list', { class: o.class }, items.map((t) => h('li', {}, icon('check', { size: 16 }), h('span', {}, t))));

/** Light/dark switch. Works with theme.js (shown next to the code of any layout that uses it). */
// icons: sun-moon
export const themeToggle = (o = {}) => h('button.al-btn.al-btn--ghost.al-btn--icon', { type: 'button', 'data-theme-toggle': true, 'aria-label': o.label || 'Toggle color theme', 'aria-pressed': 'false' }, icon('sun-moon', { size: 20 }));

// ---------------------------------------------------------------- mobile kit
// icons: signal, wifi, battery-full, chevron-left, download, smartphone, search, bell, house, compass, user, heart, plus, ellipsis, qr-code
export const statusBar = () => h('div.al-status', {}, h('span', {}, '9:30'), h('span.al-status__icons', { 'aria-hidden': 'true' }, icon('signal', { size: 14 }), icon('wifi', { size: 14 }), icon('battery-full', { size: 18 })));

/** Phone frame. Put the app UI (appbar, content, tabbar) in `body`. The body grows; content scrolls off the bottom. */
export const device = (body, o = {}) => h('div.al-device', { role: 'group', 'aria-label': o.label || 'Mobile app screen' },
  h('div.al-device__screen', {}, statusBar(), h('div.al-device__body', {}, body), h('span.al-device__home', { 'aria-hidden': 'true' })));

export const appbarButton = (ic, label) => h('button.al-appbar__btn', { type: 'button', 'aria-label': label }, icon(ic, { size: 20 }));
/** Top bar of an app screen. o: { back: true, large: true, right: node } */
export const appbar = (title, o = {}) => h('header.al-appbar', {},
  o.back ? h('a.al-appbar__btn', { href: '#back', 'aria-label': 'Back' }, icon('chevron-left', { size: 22 })) : null,
  h('h2', { class: ['al-appbar__title', o.large && 'al-appbar__title--lg'] }, title), o.right || null);

/** Bottom tab bar. items: [['house','Home'], ['compass','Explore'], ...], current = index of the active tab. */
export const tabbar = (items, current = 0) => h('nav.al-tabbar', { 'aria-label': 'Main' },
  items.map(([ic, label], i) => h('a.al-tabbar__item', { href: '#' + label.toLowerCase().replace(/\W+/g, '-'), 'aria-current': i === current ? 'page' : undefined }, icon(ic, { size: 22 }), label)));

/** List row. { lead: node, title, sub, end, href } */
export const cell = ({ lead, title, sub, end, href } = {}) => h(href ? 'a.al-cell' : 'div.al-cell', href ? { href } : {},
  lead || null, h('div.al-cell__body', {}, h('b', {}, title), sub ? h('small', {}, sub) : null), end ? h('span.al-cell__end', {}, end) : null);

export const chip = (label, on = false) => h('span', { class: ['al-chip', on && 'al-chip--on'] }, label);

/** Two generic store buttons ("Download for iOS", "Get it for Android"): no store trademarks. */
export const storeButtons = (o = {}) => [
  h('a', { class: ['al-btn', 'al-btn--primary', o.lg && 'al-btn--lg'], href: '#ios' }, icon('smartphone'), 'Download for iOS'),
  h('a', { class: ['al-btn', 'al-btn--secondary', o.lg && 'al-btn--lg'], href: '#android' }, icon('download'), 'Get it for Android'),
];

/** A decorative QR-like code (not scannable). seed changes the pattern. */
export function qr(seed = 3) {
  const N = 21;
  const g = Array.from({ length: N }, () => Array(N).fill(0));
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) g[y][x] = rnd() > 0.52 ? 1 : 0;
  const finder = (ox, oy) => {
    for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
      const X = ox + x, Y = oy + y;
      if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
      const out = x < 0 || y < 0 || x > 6 || y > 6;
      g[Y][X] = out ? 0 : (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4) ? 1 : 0);
    }
  };
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  let d = '';
  for (let y = 0; y < N; y++) { let x = 0; while (x < N) { if (!g[y][x]) { x++; continue; } let e = x; while (e < N && g[y][e]) e++; d += `M${x} ${y}h${e - x}v1h-${e - x}z`; x = e; } }
  return h('svg.al-qr', { viewBox: `-1 -1 ${N + 2} ${N + 2}`, role: 'img', 'aria-label': 'QR code placeholder' }, h('path', { d, fill: 'currentColor' }));
}
