// Map panels. The map is a stylised SVG drawn from the palette tokens (blocks, roads, a park and water), so it matches every colorway
// and needs no tiles or keys. Pins are positioned in percentages, and lists, filters and pins talk to each other through radios and :has().
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';

// City blocks on a grid, with one cell left for a park.
const XS = [0, 76, 158, 236, 320, 400];
const YS = [0, 62, 128, 196];
const BLOCKS = [];
for (let j = 0; j < 3; j += 1) for (let i = 0; i < 5; i += 1) if (!(i === 2 && j === 1)) BLOCKS.push([XS[i] + 7, YS[j] + 7, XS[i + 1] - XS[i] - 14, YS[j + 1] - YS[j] - 14]);
const ROADS = ['M-10 128 C 100 120, 300 138, 410 126', 'M158 -10 C 150 80, 168 160, 160 230', 'M236 -6 L 410 160'];
const mapSvg = (...extra) => h('svg.map-svg', { viewBox: '0 0 400 300', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
  h('rect.map-bg', { width: '400', height: '300' }),
  h('path.map-water', { d: 'M-10 226 C 50 200, 110 252, 190 224 S 320 166, 410 210 L 410 310 L -10 310 Z' }),
  BLOCKS.map(([x, y, w, hh]) => h('rect.map-block', { x: String(x), y: String(y), width: String(w), height: String(hh), rx: '5' })),
  h('rect.map-park', { x: String(XS[2] + 7), y: String(YS[1] + 7), width: String(XS[3] - XS[2] - 14), height: String(YS[2] - YS[1] - 14), rx: '10' }),
  ROADS.map((d) => h('path.map-main', { d })),
  extra);
const MAPCSS = `
  .map-canvas { position: relative; overflow: hidden; background: var(--al-surface-2); }
  .map-svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
  .map-bg { fill: var(--al-surface-2); } .map-block { fill: color-mix(in oklab, var(--al-surface-2) 78%, var(--al-border-strong)); } .map-park { fill: color-mix(in oklab, var(--al-success) 24%, var(--al-surface-2)); } .map-water { fill: color-mix(in oklab, var(--al-accent) 26%, var(--al-surface-2)); }
  .map-main { fill: none; stroke: var(--al-surface); stroke-width: 9; stroke-linecap: round; }`;
const PIN = '.map-pin { position: absolute; z-index: 2; display: grid; place-items: center; translate: -50% -100%; color: var(--al-accent); filter: drop-shadow(0 .15rem .2rem color-mix(in oklab, var(--al-fg) 35%, transparent)); transition: scale .15s ease, color .15s ease; transform-origin: 50% 100%; } .map-pin svg { fill: currentColor; stroke: var(--al-bg); }';
const SEARCH = `.map-search { position: relative; display: flex; align-items: center; } .map-search > .al-icon { position: absolute; inset-inline-start: .85rem; color: var(--al-muted); pointer-events: none; } .map-search input { width: 100%; min-height: 2.75rem; padding: 0 3rem 0 2.5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-fg); font: inherit; } .map-search input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); } .map-search input::placeholder { color: var(--al-muted); }`;
const ROUND = `.map-round { display: grid; place-items: center; flex: none; width: 2.75rem; height: 2.75rem; padding: 0; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); cursor: pointer; transition: background-color .15s ease; } .map-round:hover { background: var(--al-surface-2); } .map-round:focus-visible { ${FOCUS} }`;
const pins = (list) => list.map(([x, y], i) => `.map-pin:nth-of-type(${i + 1}) { inset-inline-start: ${x}%; inset-block-start: ${y}%; }`).join(' ');

const STORES = [['Northwind Downtown', '120 Market St', '0.4 mi', 'Open until 9 pm', true], ['Riverside Market', '48 Quay Road', '1.2 mi', 'Open until 8 pm', true], ['Elm Park Store', '9 Elm Avenue', '2.8 mi', 'Opens at 9 am', false], ['Harbour Point', '77 Dock Lane', '4.1 mi', 'Open until 10 pm', true]];
const STORE_PINS = [[34, 36], [60, 58], [22, 72], [80, 30]];
const MODES = [['car', 'Drive', '14 min'], ['bike', 'Cycle', '22 min'], ['footprints', 'Walk', '48 min'], ['bus', 'Transit', '26 min']];
const STEPS = [['arrow-up', 'Head north on Market Street', '0.3 mi'], ['corner-up-right', 'Turn right onto Quay Road', '0.6 mi'], ['corner-up-left', 'Turn left at the roundabout', '1.1 mi'], ['flag', 'Arrive at Central Station', '']];
const LISTINGS = [['$485,000', '3 bd · 2 ba · 1,820 sqft', '128 Elm Avenue', 'house', 1], ['$612,000', '4 bd · 3 ba · 2,340 sqft', '9 Orchard Lane', 'house', 2], ['$398,000', '2 bd · 2 ba · 1,240 sqft', '55 Quay Road', 'interior', 3], ['$740,000', '5 bd · 4 ba · 3,100 sqft', '2 Harbour View', 'architecture', 4]];
const LISTING_PINS = [[30, 40], [56, 30], [44, 62], [74, 52]];
const ZONES = [['Same day delivery', 'Order before 2 pm', 'one'], ['Next day delivery', 'Order before 6 pm', 'two'], ['Coming soon', 'Join the waiting list', 'three']];
const HOURS = [['Mon', '9 am – 6 pm'], ['Tue', '9 am – 6 pm'], ['Wed', '9 am – 6 pm'], ['Thu', '9 am – 8 pm'], ['Fri', '9 am – 6 pm'], ['Sat', '10 am – 4 pm'], ['Sun', 'Closed']];
const STEP_LIST = [['Confirmed', 'done'], ['Preparing', 'done'], ['On the way', 'now'], ['Delivered', '']];

export default [
  {
    id: 'mapui-store-locator', name: 'Store locator with list',
    blurb: 'A store finder: a search field with a locate button and four stores as selectable rows on one side, a map with a pin for each on the other. Choosing a row, or a pin, highlights both. The map sits on top on phones.',
    tags: ['store-locator', 'list', 'pins', 'search'],
    build: (c) => h('div.al-card', {},
      h('div.map-find', {},
        h('div.map-list', {},
          h('div.map-search', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'City or zip code'), h('input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'City or zip code', autocomplete: 'off' }), h('button.map-loc', { type: 'button', 'aria-label': 'Use my location' }, icon('locate-fixed', { size: 18 }))),
          h('fieldset.map-set', {}, h('legend.al-sr', {}, 'Stores near you'),
            STORES.map(([name, addr, dist, hours, open], i) => h('label.map-row', {},
              h('input.al-sr', { type: 'radio', id: c.id(`s${i}`), name: c.id('store'), value: slug(name), checked: i === 0 }),
              h('span.map-info', {}, h('b', {}, name), h('small', {}, addr), h('small', { class: open ? 'map-open' : 'map-closed' }, hours)),
              h('span.map-dist', {}, dist))))),
        h('div.map-canvas', {}, mapSvg(), STORES.map(([name], i) => h('label.map-pin', { for: c.id(`s${i}`) }, icon('map-pin', { size: 32 }), h('span.al-sr', {}, name)))))),
    css: `
      width: min(100%, 56rem); padding: 0; overflow: hidden; ${MAPCSS} ${PIN} ${SEARCH}
      .map-find { display: grid; } .map-canvas { order: -1; min-height: 15rem; } @media (min-width: 48em) { .map-find { grid-template-columns: 20rem minmax(0, 1fr); } .map-canvas { order: 0; min-height: 28rem; } }
      .map-list { display: grid; align-content: start; gap: .85rem; padding: 1rem; } .map-set { display: grid; gap: .5rem; min-width: 0; margin: 0; padding: 0; border: 0; }
      .map-loc { position: absolute; inset-inline-end: .25rem; display: grid; place-items: center; width: 2.25rem; height: 2.25rem; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--al-accent-ink); cursor: pointer; } .map-loc:hover { background: var(--al-accent-soft); } .map-loc:focus-visible { ${FOCUS} }
      .map-row { display: flex; align-items: flex-start; justify-content: space-between; gap: .75rem; padding: .75rem .85rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius-sm); cursor: pointer; transition: border-color .15s ease, background-color .15s ease; } .map-row:hover { border-color: var(--al-border-strong); } .map-row:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); } .map-row:has(input:focus-visible) { ${FOCUS} }
      .map-info { display: grid; min-width: 0; } .map-info small { color: var(--al-muted); } .map-info .map-open { color: var(--al-success-ink); font-weight: 600; } .map-info .map-closed { color: var(--al-danger-ink); font-weight: 600; } .map-dist { flex: none; color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; }
      .map-pin { cursor: pointer; } .map-pin:hover { scale: 1.12; } .map-pin:has(+ .map-pin:focus-visible), .map-pin:focus-visible { ${FOCUS} } ${pins(STORE_PINS)}
      ${STORES.map((_, i) => `&:has(.map-row:nth-of-type(${i + 1}) input:checked) .map-pin:nth-of-type(${i + 1}) { z-index: 3; scale: 1.35; color: var(--al-fg); }`).join('\n')}
    `,
    motion: RISE,
  },
  {
    id: 'mapui-place-card', name: 'Map with place card',
    blurb: 'A map with a pin and an open place card above it: a photo, name, star rating, price level and opening hours, with Directions and Call buttons. The card shrinks to fit narrow screens and never leaves the map.',
    tags: ['place', 'popup', 'rating', 'directions'],
    build: () => h('div.al-card', {},
      h('div.map-canvas', {}, mapSvg(),
        h('div.map-spot', {},
          h('div.map-pop', {},
            photo({ theme: 'cafe', n: 2, ratio: '16 / 7', cls: 'al-photo--flat', sizes: '18rem' }),
            h('div.map-body', {},
              h('b', {}, 'Corner Roasters'),
              h('p.map-rate', {}, icon('star', { size: 14 }), h('b', {}, '4.7'), ' (312) · $$ · Coffee shop'),
              h('p.map-hours', {}, 'Open until 10 pm · 0.3 mi'),
              h('div.map-actions', {}, h('a.al-btn.al-btn--primary.al-btn--sm', { href: '/directions' }, icon('navigation', { size: 14 }), 'Directions'), h('a.map-round.map-call', { href: 'tel:+14155550142', 'aria-label': 'Call Corner Roasters' }, icon('phone', { size: 16 }))))),
          h('span.map-pin', { 'aria-hidden': 'true' }, icon('map-pin', { size: 36 }))))),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: hidden; ${MAPCSS} ${PIN} ${ROUND}
      .map-canvas { min-height: 26rem; } .map-spot { position: absolute; inset-block-start: 1rem; inset-inline-start: 50%; z-index: 3; display: grid; justify-items: center; gap: .15rem; width: min(17rem, calc(100% - 2rem)); translate: -50% 0; }
      .map-spot .map-pin { position: static; translate: none; }
      .map-pop { overflow: hidden; width: 100%; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-lg); } .map-body { display: grid; gap: .3rem; padding: .85rem 1rem 1rem; } .map-body > * { margin: 0; }
      .map-rate { display: flex; align-items: center; flex-wrap: wrap; gap: .25rem; color: var(--al-muted); font-size: .875rem; } .map-rate .al-icon { color: var(--al-warning); fill: currentColor; } .map-rate b { color: var(--al-fg); } .map-hours { color: var(--al-success-ink); font-size: .875rem; font-weight: 600; }
      .map-actions { display: flex; align-items: center; gap: .5rem; margin-top: .35rem; } .map-call { text-decoration: none; }
    `,
    motion: '.map-spot { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'mapui-directions', name: 'Directions panel with route',
    blurb: 'A route planner: start and destination fields, four travel modes with their times as radio buttons, turn by turn steps with icons and a map showing the route as a dashed line between two markers. Stacks on a phone.',
    tags: ['directions', 'route', 'travel-mode', 'steps'],
    build: (c) => h('form.al-card', { action: '/directions', method: 'get' },
      h('div.map-dir', {},
        h('div.map-panel', {},
          h('div.map-ends', {},
            h('div.map-end', {}, h('span.map-dota', { 'aria-hidden': 'true' }), h('label.al-sr', { for: c.id('from') }, 'Start'), h('input', { id: c.id('from'), type: 'text', name: 'from', value: 'Northwind Cafe' })),
            h('div.map-end', {}, icon('map-pin', { size: 18 }), h('label.al-sr', { for: c.id('to') }, 'Destination'), h('input', { id: c.id('to'), type: 'text', name: 'to', value: 'Central Station' }))),
          h('fieldset.map-modes', {}, h('legend.al-sr', {}, 'Travel mode'),
            MODES.map(([ic, name, time], i) => h('label.map-mode', {}, h('input.al-sr', { type: 'radio', name: c.id('mode'), value: slug(name), checked: i === 0 }), h('span', {}, icon(ic, { size: 18 }), h('small', {}, time))))),
          h('ol.map-steps', {}, STEPS.map(([ic, text, dist]) => h('li', {}, h('span.al-ico', {}, icon(ic, { size: 16 })), h('span.map-st', {}, text), h('small', {}, dist))))),
        h('div.map-canvas', {}, mapSvg(
          h('path.map-route', { d: 'M86 190 C 120 170, 140 150, 160 128 S 250 92, 318 52' }),
          h('circle.map-a', { cx: '86', cy: '190', r: '7' }),
          h('circle.map-b', { cx: '318', cy: '52', r: '8' }))))),
    css: `
      width: min(100%, 56rem); padding: 0; overflow: hidden; ${MAPCSS}
      .map-dir { display: grid; } .map-canvas { order: -1; min-height: 14rem; } @media (min-width: 48em) { .map-dir { grid-template-columns: 21rem minmax(0, 1fr); } .map-canvas { order: 0; min-height: 28rem; } }
      .map-panel { display: grid; align-content: start; gap: 1rem; padding: 1rem; }
      .map-ends { position: relative; display: grid; gap: .5rem; } .map-ends::before { content: ''; position: absolute; inset-block: 1.9rem 1.9rem; inset-inline-start: 1.28rem; border-inline-start: 2px dotted var(--al-border-strong); }
      .map-end { position: relative; display: flex; align-items: center; } .map-end > .al-icon, .map-dota { position: absolute; inset-inline-start: .9rem; z-index: 1; } .map-end > .al-icon { translate: -.15rem 0; color: var(--al-danger); } .map-dota { width: .75rem; height: .75rem; border: 3px solid var(--al-accent); border-radius: 50%; background: var(--al-surface); }
      .map-end input { width: 100%; min-height: 2.75rem; padding: 0 .85rem 0 2.6rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); font: inherit; } .map-end input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); }
      .map-modes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .4rem; min-width: 0; margin: 0; padding: 0; border: 0; } .map-mode { position: relative; cursor: pointer; } .map-mode > span { display: grid; justify-items: center; gap: .15rem; padding: .55rem .25rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius-sm); color: var(--al-muted); transition: border-color .15s ease, background-color .15s ease, color .15s ease; } .map-mode small { font-size: .75rem; font-weight: 600; font-variant-numeric: tabular-nums; } .map-mode:hover > span { border-color: var(--al-border-strong); } .map-mode input:checked + span { border-color: var(--al-accent); background: var(--al-accent-soft); color: var(--al-accent-ink); } .map-mode input:focus-visible + span { ${FOCUS} }
      .map-steps { display: grid; margin: 0; padding: 0; list-style: none; } .map-steps li { display: flex; align-items: center; gap: .75rem; min-height: 3rem; border-top: var(--al-hair) solid var(--al-border); } .map-st { flex: 1; min-width: 0; font-size: .9375rem; } .map-steps small { color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .map-route { fill: none; stroke: var(--al-accent); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 2 9; } .map-a { fill: var(--al-surface); stroke: var(--al-accent); stroke-width: 4; } .map-b { fill: var(--al-danger); stroke: var(--al-surface); stroke-width: 3; }
    `,
    motion: RISE,
  },
  {
    id: 'mapui-delivery-tracker', name: 'Delivery tracker',
    blurb: 'A live delivery screen: a map with the route, a pulsing courier marker and the destination, then an arrival time, the courier with message and call buttons and a four step progress line with the current step marked.',
    tags: ['delivery', 'tracking', 'courier', 'progress'],
    build: () => h('div.al-card', {},
      h('div.map-canvas', {}, mapSvg(
        h('path.map-route', { d: 'M70 205 C 110 190, 130 150, 160 128 S 270 110, 330 60' }),
        h('circle.map-courier', { cx: '160', cy: '128', r: '9' }),
        h('circle.map-ring', { cx: '160', cy: '128', r: '9' })),
        h('span.map-pin.map-home', { 'aria-hidden': 'true' }, icon('house', { size: 18 }))),
      h('div.map-sheet', {},
        h('div.map-eta', {}, h('span', {}, h('b', {}, 'Arriving in 12 min'), h('small', {}, 'Order #4821 · 1.2 mi away'))),
        h('div.map-courier-row', {}, avatar(4), h('span.map-who', {}, h('b', {}, 'Daniel K.'), h('small', {}, 'Your courier · 4.9 rating')), h('button.map-round', { type: 'button', 'aria-label': 'Message Daniel' }, icon('message-circle', { size: 18 })), h('button.map-round', { type: 'button', 'aria-label': 'Call Daniel' }, icon('phone', { size: 18 }))),
        h('ol.map-track', {}, STEP_LIST.map(([t, state]) => h('li', { class: state === 'done' ? 'map-done' : undefined, 'aria-current': state === 'now' ? 'step' : undefined }, h('span.map-node', {}, state === 'done' ? icon('check', { size: 12 }) : null), t))))),
    css: `
      width: min(100%, 26rem); padding: 0; overflow: hidden; ${MAPCSS} ${PIN} ${ROUND}
      .map-canvas { aspect-ratio: 16 / 11; min-height: 13rem; } .map-home { inset-inline-start: 82%; inset-block-start: 24%; display: grid; width: 2.25rem; height: 2.25rem; border: 3px solid var(--al-surface); border-radius: 50%; background: var(--al-fg); color: var(--al-bg); translate: -50% -50%; }
      .map-route { fill: none; stroke: var(--al-accent); stroke-width: 5; stroke-linecap: round; } .map-courier { fill: var(--al-accent); stroke: var(--al-surface); stroke-width: 3; } .map-ring { fill: none; stroke: var(--al-accent); stroke-width: 2; transform-box: fill-box; transform-origin: center; }
      .map-sheet { display: grid; gap: 1rem; padding: 1.1rem 1.25rem 1.25rem; } .map-eta b { display: block; font-family: var(--al-font-display); font-size: 1.5rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); } .map-eta small { color: var(--al-muted); }
      .map-courier-row { display: flex; align-items: center; gap: .75rem; padding-block: .75rem; border-block: var(--al-hair) solid var(--al-border); } .map-who { display: grid; flex: 1; min-width: 0; } .map-who small { color: var(--al-muted); }
      .map-track { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; } .map-track li { position: relative; display: grid; justify-items: center; align-content: start; gap: .4rem; color: var(--al-muted); font-size: .75rem; font-weight: 600; text-align: center; } .map-track li::before { content: ''; position: absolute; inset-block-start: .6rem; inset-inline-end: 50%; width: 100%; height: 2px; background: var(--al-border-strong); } .map-track li:first-child::before { display: none; } .map-track .map-done::before, .map-track [aria-current='step']::before { background: var(--al-accent); }
      .map-node { position: relative; z-index: 1; display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border: 2px solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); color: var(--al-accent-fg); } .map-done .map-node { border-color: var(--al-accent); background: var(--al-accent); } .map-track [aria-current='step'] { color: var(--al-fg); } .map-track [aria-current='step'] .map-node { border-color: var(--al-accent); box-shadow: 0 0 0 .25rem var(--al-ring); }
    `,
    motion: '.map-ring { animation: ping 1.6s ease-out infinite; }',
  },
  {
    id: 'mapui-search-overlay', name: 'Map with search and controls',
    blurb: 'A full map with a floating search bar and filter button, a scrolling row of category chips, a Search this area pill, five pins and zoom and locate buttons in the corner. Chips toggle with checkboxes.',
    tags: ['map', 'search', 'chips', 'zoom'],
    build: (c) => h('div.al-card', {},
      h('div.map-canvas', {}, mapSvg(),
        [[24, 34], [44, 60], [62, 28], [76, 54], [32, 74]].map(() => h('span.map-pin', { 'aria-hidden': 'true' }, icon('map-pin', { size: 28 }))),
        h('div.map-top', {},
          h('div.map-search', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search the map'), h('input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search places', autocomplete: 'off' }), h('button.map-loc', { type: 'button', 'aria-label': 'Filters' }, icon('sliders-horizontal', { size: 18 }))),
          h('div.map-chips', { role: 'group', 'aria-label': 'Categories' }, [['coffee', 'Coffee'], ['trees', 'Parks'], ['dumbbell', 'Gyms'], ['utensils', 'Food'], ['landmark', 'Banks']].map(([ic, t], i) => h('label.map-chip', {}, h('input.al-sr', { type: 'checkbox', name: c.id(`c${i}`), checked: i === 0 }), h('span', {}, icon(ic, { size: 14 }), t))))),
        h('button.map-area', { type: 'button' }, icon('refresh-cw', { size: 14 }), 'Search this area'),
        h('div.map-zoom', { role: 'group', 'aria-label': 'Map controls' }, h('button.map-round', { type: 'button', 'aria-label': 'Zoom in' }, icon('plus', { size: 18 })), h('button.map-round', { type: 'button', 'aria-label': 'Zoom out' }, icon('minus', { size: 18 })), h('button.map-round', { type: 'button', 'aria-label': 'Show my location' }, icon('locate-fixed', { size: 18 }))))),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: hidden; ${MAPCSS} ${PIN} ${SEARCH} ${ROUND}
      .map-canvas { min-height: 27rem; } .map-pin:nth-of-type(1) { inset-inline-start: 24%; inset-block-start: 44%; } .map-pin:nth-of-type(2) { inset-inline-start: 44%; inset-block-start: 66%; } .map-pin:nth-of-type(3) { inset-inline-start: 62%; inset-block-start: 40%; } .map-pin:nth-of-type(4) { inset-inline-start: 76%; inset-block-start: 62%; } .map-pin:nth-of-type(5) { inset-inline-start: 32%; inset-block-start: 80%; }
      .map-top { position: absolute; inset-block-start: .75rem; inset-inline: .75rem; z-index: 3; display: grid; gap: .5rem; } .map-top .map-search input { box-shadow: var(--al-shadow); } .map-loc { position: absolute; inset-inline-end: .25rem; display: grid; place-items: center; width: 2.25rem; height: 2.25rem; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--al-fg); cursor: pointer; } .map-loc:hover { background: var(--al-surface-2); } .map-loc:focus-visible { ${FOCUS} }
      .map-chips { display: flex; gap: .4rem; padding-bottom: .25rem; overflow-x: auto; scrollbar-width: none; } .map-chip { position: relative; flex: none; cursor: pointer; } .map-chip > span { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.5rem; padding: 0 .85rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface); box-shadow: var(--al-shadow-sm); font-size: .875rem; font-weight: 600; transition: background-color .15s ease, color .15s ease; } .map-chip input:checked + span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .map-chip input:focus-visible + span { ${FOCUS} }
      .map-area { position: absolute; inset-block-start: 7rem; inset-inline-start: 50%; z-index: 3; display: inline-flex; align-items: center; gap: .4rem; min-height: 2.5rem; padding: 0 1rem; translate: -50% 0; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface); color: var(--al-accent-ink); box-shadow: var(--al-shadow); font: inherit; font-size: .875rem; font-weight: 600; white-space: nowrap; cursor: pointer; } .map-area:hover { background: var(--al-surface-2); } .map-area:focus-visible { ${FOCUS} }
      .map-zoom { position: absolute; inset-block-end: 1rem; inset-inline-end: .75rem; z-index: 3; display: grid; gap: .4rem; }
    `,
    motion: RISE,
  },
  {
    id: 'mapui-listing-map', name: 'Listings map with price tags',
    blurb: 'A property map: four price tags on the map and a listing card at the bottom. Pick a tag and the card changes to that home, with its photo, price, beds, baths and address. Tags are radios, so no script.',
    tags: ['real-estate', 'price-tags', 'listing', 'map'],
    build: (c) => h('div.al-card', {},
      h('div.map-canvas', {}, mapSvg(),
        LISTINGS.map(([price], i) => h('label.map-tag', {}, h('input.al-sr', { type: 'radio', name: c.id('home'), value: slug(price), checked: i === 0, 'aria-label': `Home at ${price}` }), h('span', {}, price))),
        h('div.map-cards', {}, LISTINGS.map(([price, spec, addr, theme, n]) => h('article.map-listing', {},
          h('div.map-thumb', {}, photo({ theme, n, ratio: '1 / 1', cls: 'al-photo--fill al-photo--flat', sizes: '8rem' })),
          h('div.map-meta', {}, h('b', {}, price), h('small', {}, spec), h('small', {}, addr)),
          h('button.map-round', { type: 'button', 'aria-label': `Save ${addr}` }, icon('heart', { size: 18 }))))))),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: hidden; ${MAPCSS} ${ROUND}
      .map-canvas { min-height: 28rem; }
      .map-tag { position: absolute; z-index: 2; translate: -50% -50%; cursor: pointer; } .map-tag > span { display: block; padding: .4rem .7rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); font-size: .8125rem; font-weight: 700; font-variant-numeric: tabular-nums; transition: background-color .15s ease, color .15s ease, scale .15s ease; } .map-tag:hover > span { scale: 1.06; } .map-tag input:checked + span { border-color: var(--al-fg); background: var(--al-fg); color: var(--al-bg); scale: 1.12; } .map-tag input:focus-visible + span { ${FOCUS} }
      ${LISTING_PINS.map(([x, y], i) => `.map-tag:nth-of-type(${i + 1}) { inset-inline-start: ${x}%; inset-block-start: ${y}%; }`).join(' ')} .map-tag:has(input:checked) { z-index: 3; }
      .map-cards { position: absolute; inset-inline: .75rem; inset-block-end: .75rem; z-index: 4; } .map-listing { display: none; align-items: center; gap: .85rem; padding: .6rem .75rem .6rem .6rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-lg); }
      .map-thumb { position: relative; flex: none; width: 4.5rem; height: 4.5rem; overflow: hidden; border-radius: var(--al-radius-sm); } .map-meta { display: grid; flex: 1; min-width: 0; } .map-meta b { font-family: var(--al-font-display); font-size: 1.25rem; font-weight: var(--al-h-weight); } .map-meta small { overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; }
      ${LISTINGS.map((_, i) => `&:has(.map-tag:nth-of-type(${i + 1}) input:checked) .map-listing:nth-of-type(${i + 1}) { display: flex; }`).join('\n')}
    `,
    motion: RISE,
  },
  {
    id: 'mapui-location-card', name: 'Visit us location card',
    blurb: 'A contact card with a small map and a pin, the address, today\'s hours and a phone number with icons, a collapsible week of opening hours with today marked, and Get directions and Call buttons.',
    tags: ['location', 'contact', 'hours', 'address'],
    build: () => h('div.al-card', {},
      h('div.map-canvas', {}, mapSvg(), h('span.map-pin', { 'aria-hidden': 'true' }, icon('map-pin', { size: 36 }))),
      h('div.map-body', {},
        h('h3.al-h4', {}, 'Visit our studio'),
        h('ul.map-facts', {},
          h('li', {}, icon('map-pin', { size: 18 }), h('span', {}, '120 Market Street, San Francisco, CA 94105')),
          h('li', {}, icon('clock', { size: 18 }), h('span', {}, h('b.map-openbadge', {}, 'Open now'), ' · Closes at 6 pm')),
          h('li', {}, icon('phone', { size: 18 }), h('a', { href: 'tel:+14155550142' }, '(415) 555-0142'))),
        h('details.map-week', {}, h('summary', {}, 'Opening hours', icon('chevron-down', { size: 16 })), h('dl', {}, HOURS.map(([d, t], i) => h('div', { 'aria-current': i === 2 ? 'true' : undefined }, h('dt', {}, d), h('dd', {}, t))))),
        h('div.map-actions', {}, h('a.al-btn.al-btn--primary', { href: '/directions' }, icon('navigation', { size: 16 }), 'Get directions'), h('a.al-btn.al-btn--secondary', { href: 'tel:+14155550142' }, 'Call')))),
    css: `
      width: min(100%, 26rem); padding: 0; overflow: hidden; ${MAPCSS} ${PIN}
      .map-canvas { aspect-ratio: 16 / 9; min-height: 11rem; } .map-pin { inset-inline-start: 50%; inset-block-start: 62%; }
      .map-body { display: grid; gap: 1rem; padding: 1.25rem 1.5rem 1.5rem; } h3 { margin: 0; } .map-facts { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; } .map-facts li { display: flex; align-items: flex-start; gap: .75rem; } .map-facts .al-icon { flex: none; margin-top: .15rem; color: var(--al-muted); } .map-facts a { color: var(--al-accent-ink); font-weight: 600; text-decoration: none; } .map-facts a:hover { text-decoration: underline; } .map-facts a:focus-visible { ${FOCUS} } .map-openbadge { color: var(--al-success-ink); }
      .map-week { border-block: var(--al-hair) solid var(--al-border); } .map-week summary { display: flex; align-items: center; justify-content: space-between; min-height: 2.75rem; list-style: none; font-weight: 600; cursor: pointer; } .map-week summary::-webkit-details-marker { display: none; } .map-week summary:focus-visible { ${FOCUS} } .map-week summary .al-icon { transition: rotate .2s ease; } .map-week[open] summary .al-icon { rotate: 180deg; }
      .map-week dl { display: grid; margin: 0; padding-bottom: .6rem; } .map-week dl > div { display: flex; justify-content: space-between; gap: 1rem; padding: .3rem 0; color: var(--al-muted); font-size: .9375rem; font-variant-numeric: tabular-nums; } .map-week dl > div[aria-current='true'] { color: var(--al-fg); font-weight: 700; } .map-week dd { margin: 0; }
      .map-actions { display: flex; flex-wrap: wrap; gap: .6rem; }
    `,
    motion: RISE,
  },
  {
    id: 'mapui-coverage', name: 'Coverage map with toggles',
    blurb: 'A service area map with three shaded zones (same day, next day, coming soon), a legend where each zone has a checkbox that shows or hides it on the map, and a postcode field with a Check button.',
    tags: ['coverage', 'zones', 'legend', 'toggle'],
    build: (c) => h('form.al-card', { action: '/coverage', method: 'get' },
      h('div.map-canvas', {}, mapSvg(
        h('ellipse.map-zone', { cx: '200', cy: '138', rx: '120', ry: '96' }),
        h('ellipse.map-zone', { cx: '200', cy: '138', rx: '78', ry: '60' }),
        h('ellipse.map-zone', { cx: '200', cy: '138', rx: '36', ry: '28' })),
        h('span.map-pin', { 'aria-hidden': 'true' }, icon('map-pin', { size: 32 }))),
      h('div.map-body', {},
        h('fieldset.map-legend', {}, h('legend.map-lead', {}, 'Delivery areas'),
          ZONES.map(([name, text], i) => h('label.map-lg', {}, h('input', { type: 'checkbox', name: c.id(`z${i}`), checked: true }), h('span.map-sw', { 'aria-hidden': 'true' }), h('span.map-lt', {}, h('b', {}, name), h('small', {}, text))))),
        h('div.map-check', {}, h('label.al-sr', { for: c.id('zip') }, 'Postcode'), h('input', { id: c.id('zip'), type: 'text', name: 'zip', placeholder: 'Your postcode', autocomplete: 'postal-code' }), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Check')))),
    css: `
      width: min(100%, 34rem); padding: 0; overflow: hidden; ${MAPCSS} ${PIN}
      .map-canvas { aspect-ratio: 16 / 10; min-height: 13rem; } .map-pin { inset-inline-start: 50%; inset-block-start: 56%; }
      .map-zone { stroke-width: 2; transition: opacity .25s ease; } .map-zone:nth-of-type(1) { fill: color-mix(in oklab, var(--al-warning) 26%, transparent); stroke: var(--al-warning); } .map-zone:nth-of-type(2) { fill: color-mix(in oklab, var(--al-accent) 28%, transparent); stroke: var(--al-accent); } .map-zone:nth-of-type(3) { fill: color-mix(in oklab, var(--al-success) 34%, transparent); stroke: var(--al-success); }
      .map-body { display: grid; gap: 1rem; padding: 1.25rem 1.5rem 1.5rem; } .map-legend { display: grid; gap: .25rem; min-width: 0; margin: 0; padding: 0; border: 0; } .map-lead { padding: 0; margin: 0 0 .4rem; font-weight: 700; }
      .map-lg { display: flex; align-items: center; gap: .75rem; min-height: 2.75rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .map-lg:hover { background: var(--al-surface-2); } .map-lg:has(input:focus-visible) { ${FOCUS} } .map-lg input { flex: none; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--al-accent); }
      .map-sw { flex: none; width: 1rem; height: 1rem; border: 2px solid var(--sw); border-radius: .3rem; background: color-mix(in oklab, var(--sw) 30%, transparent); } .map-lg:nth-of-type(1) { --sw: var(--al-warning); } .map-lg:nth-of-type(2) { --sw: var(--al-accent); } .map-lg:nth-of-type(3) { --sw: var(--al-success); } .map-lt { display: grid; } .map-lt small { color: var(--al-muted); }
      .map-check { display: flex; flex-wrap: wrap; gap: .6rem; } .map-check input { flex: 1 1 10rem; min-width: 0; min-height: 2.75rem; padding: 0 .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-fg); font: inherit; } .map-check input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); }
      ${ZONES.map((_, i) => `&:has(.map-lg:nth-of-type(${i + 1}) input:not(:checked)) .map-zone:nth-of-type(${i + 1}) { opacity: 0; }`).join('\n')}
    `,
    motion: RISE,
  },
];
