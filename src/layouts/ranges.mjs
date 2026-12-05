// Range sliders. Every control is a real range input or a radio group, so it works with no script: chunky bars, classic sliders,
// a stepped plan slider with live price, a dual handle range, tick marks, a vertical mixer, bipolar adjusters and a gradient track.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { photo } from '../engine/photos.mjs';

const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const LAB = '.rng-lab { margin: 0; color: var(--al-fg); font-size: .9375rem; font-weight: 600; }';
const HEAD = '.rng-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; } .rng-head > * { margin: 0; }';
// A range input that keeps the browser fill (accent-color) and a large hit area.
const PLAIN = '.rng-plain { display: block; width: 100%; height: 2.75rem; margin: 0; accent-color: var(--al-accent); cursor: pointer; } .rng-plain:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: 999px; }';
// A range input with a custom round handle and a thin neutral track. Two separate vendor blocks: browsers drop a rule that mixes them.
const FINE = `
  .rng-fine { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 2.75rem; margin: 0; background: transparent; cursor: pointer; }
  .rng-fine::-webkit-slider-runnable-track { height: .375rem; border-radius: 999px; background: var(--al-border-strong); }
  .rng-fine::-moz-range-track { height: .375rem; border-radius: 999px; background: var(--al-border-strong); }
  .rng-fine::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 1.5rem; height: 1.5rem; margin-top: -.5625rem; border: .1875rem solid var(--al-accent); border-radius: 50%; background: var(--al-surface); }
  .rng-fine::-moz-range-thumb { box-sizing: border-box; width: 1.5rem; height: 1.5rem; border: .1875rem solid var(--al-accent); border-radius: 50%; background: var(--al-surface); }
  .rng-fine:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: 999px; }
  .rng-fine:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 .25rem var(--al-ring); }
  .rng-fine:focus-visible::-moz-range-thumb { box-shadow: 0 0 0 .25rem var(--al-ring); }`;

const SEATS = [['5', '$29'], ['10', '$49'], ['25', '$99'], ['50', '$179'], ['100', '$299']];
const STEP_RULES = SEATS.map((_, i) => {
  const on = `&:has(.rng-stop:nth-of-type(${i + 1}) input:checked)`;
  return `${on} .rng-fill { width: ${i * 25}%; } ${on} .rng-price:nth-of-type(${i + 1}) { display: block; } ${on} .rng-stop:nth-of-type(-n + ${i + 1}) .rng-dot { border-color: var(--al-accent); background: var(--al-accent); }`;
}).join('\n');
const BARS = [3, 5, 8, 12, 18, 24, 30, 34, 38, 36, 31, 27, 22, 18, 14, 11, 8, 6, 4, 3];
const BAR_RULES = BARS.map((v, i) => `.rng-histo > :nth-child(${i + 1}) { height: ${Math.round(v * 2.5)}%; }`).join(' ');
const CHANNELS = [['Bass', 'bass', 70], ['Low', 'low', 55], ['Mid', 'mid', 50], ['High', 'high', 62], ['Gain', 'gain', 40]];
const ADJUST = [['Exposure', 'exposure', 0], ['Contrast', 'contrast', 12], ['Saturation', 'saturation', 24], ['Warmth', 'warmth', -8]];

export default [
  {
    id: 'ranges-volume', name: 'Chunky slider bars',
    blurb: 'Three large, touch-friendly sliders for volume, brightness and microphone level. The bar fills as the handle moves, an icon sits inside each bar and every control is a real range input.',
    tags: ['slider', 'volume', 'brightness', 'touch'],
    build: (c) => h('form.al-card', { action: '/settings/device', method: 'post' },
      h('h3.al-h4', {}, 'Sound and display'),
      [['volume-2', 'Volume', 'volume', 65], ['sun', 'Brightness', 'brightness', 40], ['mic', 'Microphone', 'mic', 80]].map(([ic, label, key, v]) =>
        h('div.rng-row', {},
          h('label.rng-lab', { for: c.id(key) }, label),
          h('div.rng-bar', {}, icon(ic, { size: 20 }), h('input.rng-chunk', { id: c.id(key), type: 'range', name: key, min: '0', max: '100', value: String(v) }))))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 26rem); padding: 1.5rem;
      h3 { margin: 0; } .rng-row { display: grid; gap: .5rem; } ${LAB}
      .rng-bar { position: relative; overflow: hidden; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); }
      .rng-bar > .al-icon { position: absolute; inset-block-start: 50%; inset-inline-start: 1rem; z-index: 1; translate: 0 -50%; pointer-events: none; color: var(--al-accent-ink); }
      .rng-chunk { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 3.25rem; margin: 0; background: transparent; cursor: pointer; }
      .rng-chunk:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -4px; }
      .rng-chunk::-webkit-slider-runnable-track { height: 3.25rem; background: transparent; }
      .rng-chunk::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: .5rem; height: 3.25rem; border: 0; border-radius: 0; background: var(--al-accent); box-shadow: -100vmax 0 0 100vmax var(--al-accent-soft); }
      .rng-chunk::-moz-range-track { height: 3.25rem; background: transparent; }
      .rng-chunk::-moz-range-progress { height: 3.25rem; background: var(--al-accent-soft); }
      .rng-chunk::-moz-range-thumb { box-sizing: border-box; width: .5rem; height: 3.25rem; border: 0; border-radius: 0; background: var(--al-accent); }
    `,
    motion: RISE,
  },
  {
    id: 'ranges-classic', name: 'Classic sliders with end labels',
    blurb: 'Three everyday sliders (text size, playback speed, line height) with a bold label, a filled track in the accent colour and short captions at both ends. Steps snap to whole numbers.',
    tags: ['slider', 'preferences', 'labels', 'steps'],
    build: (c) => h('form.al-card', { action: '/preferences', method: 'post' },
      h('h3.al-h4', {}, 'Reading preferences'),
      [['Text size', 'size', 1, 5, 3, 'Small', 'Large'], ['Playback speed', 'speed', 1, 7, 4, '0.5×', '2×'], ['Line height', 'leading', 1, 4, 2, 'Tight', 'Airy']].map(([label, key, min, max, v, a, b]) =>
        h('div.rng-row', {},
          h('label.rng-lab', { for: c.id(key) }, label),
          h('input.rng-plain', { id: c.id(key), type: 'range', name: key, min: String(min), max: String(max), step: '1', value: String(v) }),
          h('p.rng-ends', {}, h('span', {}, a), h('span', {}, b))))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 26rem); padding: 1.5rem;
      h3 { margin: 0; } .rng-row { display: grid; gap: .1rem; } ${LAB} ${PLAIN}
      .rng-ends { display: flex; justify-content: space-between; margin: -.4rem 0 0; color: var(--al-muted); font-size: .8125rem; }
    `,
    motion: RISE,
  },
  {
    id: 'ranges-stepped-plan', name: 'Stepped slider with live price',
    blurb: 'A team-size slider made from radio stops: pick 5, 10, 25, 50 or 100 seats and the track fills, the dots light up and the monthly price changes at once. No script, and fully keyboard friendly.',
    tags: ['slider', 'stepped', 'pricing', 'radio'],
    build: (c) => h('form.al-card', { action: '/checkout', method: 'post' },
      h('div.rng-live', { 'aria-live': 'polite' }, SEATS.map(([n, price]) => h('p.rng-price', {}, h('b', {}, price), h('span', {}, ` per month for ${n} seats`)))),
      h('fieldset.rng-steps', {},
        h('legend.rng-lab', {}, 'Team size'),
        h('div.rng-stops', {},
          h('div.rng-rail', { 'aria-hidden': 'true' }, h('span.rng-fill')),
          SEATS.map(([n], i) => h('label.rng-stop', {},
            h('input.al-sr', { type: 'radio', name: c.id('seats'), value: n, checked: i === 2 }),
            h('span.rng-dot', { 'aria-hidden': 'true' }),
            h('span.rng-num', {}, n))))),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Start 14-day trial'),
      h('p.rng-note', {}, 'Billed monthly. Cancel any time.')),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 30rem); padding: 1.5rem;
      .rng-live { min-height: 4.5rem; }
      .rng-price { display: none; margin: 0; color: var(--al-muted); } .rng-price b { display: block; color: var(--al-fg); font-family: var(--al-font-display); font-size: 2.5rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); line-height: 1.15; }
      .rng-steps { min-width: 0; margin: 0; padding: 0; border: 0; } .rng-lab { padding: 0; margin: 0 0 1rem; color: var(--al-fg); font-size: .9375rem; font-weight: 600; }
      .rng-stops { position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); }
      .rng-rail { position: absolute; inset-block-start: .6875rem; inset-inline: 10%; height: .375rem; border-radius: 999px; background: var(--al-border-strong); }
      .rng-fill { display: block; width: 0; height: 100%; border-radius: inherit; background: var(--al-accent); transition: width .3s ease; }
      .rng-stop { position: relative; display: grid; justify-items: center; align-content: start; gap: .5rem; min-height: 3.5rem; cursor: pointer; }
      .rng-dot { width: 1.75rem; height: 1.75rem; border: .1875rem solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); transition: border-color .2s ease, background-color .2s ease, box-shadow .2s ease; }
      .rng-num { color: var(--al-muted); font-size: .875rem; font-weight: 600; font-variant-numeric: tabular-nums; }
      .rng-stop input:checked + .rng-dot { border-color: var(--al-accent); background: var(--al-accent); box-shadow: 0 0 0 .3rem var(--al-ring); } .rng-stop:has(input:checked) .rng-num { color: var(--al-fg); }
      .rng-stop:has(input:focus-visible) .rng-dot { outline: 2px solid var(--al-ring); outline-offset: 4px; }
      .rng-note { margin: -.5rem 0 0; color: var(--al-muted); font-size: .8125rem; text-align: center; }
      ${STEP_RULES}
    `,
  },
  {
    id: 'ranges-dual-price', name: 'Dual handle price range',
    blurb: 'A price range with two handles over a histogram of how many stays cost what. Each handle is its own range input, so both can be dragged or moved with the arrow keys. Includes a scale and a search button.',
    tags: ['range', 'dual', 'histogram', 'price'],
    build: () => h('form.al-card', { action: '/search', method: 'get' },
      h('header.rng-head', {}, h('h3.al-h4', {}, 'Price per night'), h('p.al-muted.al-small', {}, 'Drag the handles to set your range')),
      h('div.rng-histo', { 'aria-hidden': 'true' }, BARS.map(() => h('span'))),
      h('div.rng-dual', {},
        h('input.rng-lo', { type: 'range', name: 'min', min: '0', max: '500', value: '60', 'aria-label': 'Minimum price per night' }),
        h('input.rng-hi', { type: 'range', name: 'max', min: '0', max: '500', value: '320', 'aria-label': 'Maximum price per night' })),
      h('p.rng-scale', { 'aria-hidden': 'true' }, h('span', {}, '$0'), h('span', {}, '$250'), h('span', {}, '$500+')),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Show 1,240 stays')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 30rem); padding: 1.5rem; justify-items: stretch;
      .rng-head { display: grid; gap: .2rem; } .rng-head > * { margin: 0; }
      .rng-histo { display: flex; align-items: flex-end; gap: .125rem; height: 4.5rem; margin-bottom: -.75rem; } .rng-histo > span { flex: 1; border-radius: .15rem .15rem 0 0; background: var(--al-border-strong); } ${BAR_RULES}
      .rng-dual { position: relative; height: 3rem; overflow: hidden; border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-accent) 28%, var(--al-surface-2)); }
      .rng-lo, .rng-hi { -webkit-appearance: none; appearance: none; position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; background: transparent; pointer-events: none; } .rng-lo { z-index: 2; } .rng-hi { z-index: 1; }
      .rng-lo::-webkit-slider-runnable-track, .rng-hi::-webkit-slider-runnable-track { height: 3rem; background: transparent; }
      .rng-lo::-webkit-slider-thumb, .rng-hi::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 1rem; height: 3rem; border: .25rem solid var(--al-surface); border-radius: var(--al-radius-sm); background: var(--al-accent); pointer-events: auto; cursor: ew-resize; }
      .rng-lo::-webkit-slider-thumb { box-shadow: -100vmax 0 0 100vmax var(--al-surface-2); } .rng-hi::-webkit-slider-thumb { box-shadow: 100vmax 0 0 100vmax var(--al-surface-2); }
      .rng-lo::-moz-range-track { height: 3rem; background: transparent; } .rng-lo::-moz-range-progress { height: 3rem; background: var(--al-surface-2); }
      .rng-hi::-moz-range-track { height: 3rem; background: var(--al-surface-2); } .rng-hi::-moz-range-progress { height: 3rem; background: color-mix(in oklab, var(--al-accent) 28%, var(--al-surface-2)); }
      .rng-lo::-moz-range-thumb, .rng-hi::-moz-range-thumb { box-sizing: border-box; width: 1rem; height: 3rem; border: .25rem solid var(--al-surface); border-radius: var(--al-radius-sm); background: var(--al-accent); pointer-events: auto; cursor: ew-resize; }
      .rng-lo:focus-visible::-webkit-slider-thumb, .rng-hi:focus-visible::-webkit-slider-thumb { outline: 2px solid var(--al-ring); outline-offset: 2px; } .rng-lo:focus-visible::-moz-range-thumb, .rng-hi:focus-visible::-moz-range-thumb { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .rng-scale { display: flex; justify-content: space-between; margin: -.5rem 0 0; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      & > .al-btn { justify-self: start; }
    `,
    motion: '.rng-histo > span { transform-origin: bottom; animation: grow-y .8s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'ranges-marks', name: 'Slider with tick marks',
    blurb: 'A budget slider that snaps to five marks, with a tick and a label under each one. The handle moves in whole steps, so the value always lines up with a label. Tick labels stay readable at 320 pixels.',
    tags: ['slider', 'marks', 'steps', 'budget'],
    build: (c) => h('form.al-card', { action: '/quote', method: 'post' },
      h('div.rng-row', {},
        h('label.rng-lab', { for: c.id('budget') }, 'Monthly budget'),
        h('p.rng-hint', {}, 'Drag to the nearest mark. Use the arrow keys for precision.'),
        h('input.rng-plain', { id: c.id('budget'), type: 'range', name: 'budget', min: '0', max: '4', step: '1', value: '2' }),
        h('ul.rng-ticks', { 'aria-hidden': 'true' }, ['$0', '$500', '$1k', '$5k', '$10k+'].map((t) => h('li', {}, t)))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Get matched')),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 28rem); padding: 1.5rem; justify-items: start;
      .rng-row { display: grid; gap: .25rem; justify-self: stretch; } ${LAB} ${PLAIN}
      .rng-hint { margin: 0 0 .25rem; color: var(--al-muted); font-size: .875rem; }
      .rng-ticks { display: flex; justify-content: space-between; margin: -.25rem 0 0; padding: 0 .5rem; list-style: none; }
      .rng-ticks li { position: relative; display: flex; justify-content: center; width: 0; padding-top: .6rem; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .rng-ticks li::before { content: ''; position: absolute; inset-block-start: 0; inset-inline-start: 0; height: .35rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); }
    `,
    motion: RISE,
  },
  {
    id: 'ranges-mixer', name: 'Vertical equaliser sliders',
    blurb: 'Five vertical sliders for bass, low, mid, high and gain, each with its own label, plus a Reset button that returns every handle to its starting value. Built from rotated range inputs, so touch and keyboard work.',
    tags: ['vertical', 'equaliser', 'mixer', 'audio'],
    build: (c) => h('form.al-card', { action: '/audio/eq', method: 'post' },
      h('header.rng-head', {}, h('h3.al-h4', {}, 'Equaliser'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'reset' }, 'Reset')),
      h('div.rng-channels', {}, CHANNELS.map(([label, key, v]) => h('div.rng-ch', {},
        h('div.rng-v', {}, h('input.rng-fine', { id: c.id(key), type: 'range', name: key, min: '0', max: '100', value: String(v), 'aria-orientation': 'vertical' })),
        h('label.rng-name', { for: c.id(key) }, label))))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 26rem); padding: 1.5rem; ${HEAD}
      h3 { margin: 0; } ${FINE}
      .rng-channels { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .25rem; }
      .rng-ch { display: grid; justify-items: center; gap: .5rem; }
      .rng-v { position: relative; width: 2.75rem; height: 11rem; } .rng-v .rng-fine { position: absolute; inset-block-start: 50%; inset-inline-start: 50%; width: 11rem; translate: -50% -50%; rotate: -90deg; }
      .rng-name { color: var(--al-muted); font-size: .8125rem; font-weight: 600; }
    `,
    motion: RISE,
  },
  {
    id: 'ranges-adjust', name: 'Photo adjustment panel',
    blurb: 'An image editor panel: a photo on top and four bipolar sliders below (exposure, contrast, saturation, warmth) with a notch at zero, a Reset button that restores the defaults and an Apply button.',
    tags: ['sliders', 'photo', 'editor', 'bipolar'],
    build: (c) => h('form.al-card', { action: '/photos/adjust', method: 'post' },
      photo({ theme: 'travel', n: 3, ratio: '16 / 9', cls: 'al-photo--flat', sizes: '28rem' }),
      h('div.rng-body', {},
        h('header.rng-head', {}, h('h3.al-h4', {}, 'Adjust'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'reset' }, 'Reset')),
        ADJUST.map(([label, key, v]) => h('div.rng-row', {},
          h('label.rng-lab', { for: c.id(key) }, label),
          h('input.rng-fine.rng-bi', { id: c.id(key), type: 'range', name: key, min: '-100', max: '100', value: String(v) }))),
        h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Apply changes'))),
    css: `
      width: min(100%, 28rem); padding: 0; overflow: hidden; ${HEAD}
      .rng-body { display: grid; gap: .25rem; padding: 1.25rem 1.5rem 1.5rem; } h3 { margin: 0; } .rng-row { display: grid; gap: 0; } ${LAB} ${FINE}
      .rng-bi::-webkit-slider-runnable-track { background: linear-gradient(var(--al-muted), var(--al-muted)) center / 2px 100% no-repeat, var(--al-border-strong); }
      .rng-bi::-moz-range-track { background: linear-gradient(var(--al-muted), var(--al-muted)) center / 2px 100% no-repeat, var(--al-border-strong); }
      .rng-body > .al-btn { margin-top: .75rem; }
    `,
    motion: RISE,
  },
  {
    id: 'ranges-properties', name: 'Design property rows',
    blurb: 'A design-tool inspector: radius, opacity, blur and spread, each as a label, a slider and a number field with its unit. The row folds into two lines on small screens so nothing is squeezed.',
    tags: ['inspector', 'sliders', 'number-field', 'properties'],
    build: (c) => h('form.al-card', { action: '/inspector', method: 'post' },
      h('h3.al-h4', {}, 'Appearance'),
      [['Radius', 'radius', 0, 48, 12, 'px'], ['Opacity', 'opacity', 0, 100, 100, '%'], ['Blur', 'blur', 0, 40, 8, 'px'], ['Spread', 'spread', 0, 24, 2, 'px']].map(([label, key, min, max, v, unit]) =>
        h('div.rng-prop', {},
          h('label.rng-lab', { for: c.id(key) }, label),
          h('input.rng-plain', { id: c.id(key), type: 'range', name: key, min: String(min), max: String(max), value: String(v) }),
          h('label.rng-field', {}, h('input', { type: 'number', name: `${key}-value`, min: String(min), max: String(max), value: String(v), inputmode: 'numeric', 'aria-label': `${label} value` }), h('span', {}, unit))))),
    css: `
      display: grid; gap: .25rem; width: min(100%, 30rem); padding: 1.5rem;
      h3 { margin: 0 0 .5rem; } ${LAB} ${PLAIN}
      .rng-prop { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0 .75rem; padding-block: .25rem; border-top: var(--al-hair) solid var(--al-border); } .rng-prop > .rng-plain { grid-column: 1 / -1; grid-row: 2; }
      .rng-field { display: flex; align-items: center; gap: .3rem; width: 5.5rem; min-height: 2.5rem; padding-inline: .6rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); transition: border-color .15s ease, box-shadow .15s ease; } .rng-field:focus-within { border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-ring); }
      .rng-field input { width: 100%; min-width: 0; border: 0; background: transparent; color: var(--al-fg); font: inherit; text-align: end; font-variant-numeric: tabular-nums; outline: none; } .rng-field span { color: var(--al-muted); font-size: .8125rem; }
      @media (min-width: 36em) { .rng-prop { grid-template-columns: 5.5rem minmax(0, 1fr) 5.5rem; gap: 0 1rem; } .rng-prop > .rng-plain { grid-column: auto; grid-row: auto; } }
    `,
    motion: RISE,
  },
  {
    id: 'ranges-risk', name: 'Gradient track slider',
    blurb: 'A preference slider whose track shades from calm to bold using the success, warning and danger colours, with three zone labels beneath. The handle is a large round knob with a clear focus ring.',
    tags: ['slider', 'gradient', 'risk', 'preference'],
    build: (c) => h('form.al-card', { action: '/profile/style', method: 'post' },
      h('header.rng-intro', {}, h('h3.al-h4', {}, 'Investment style'), h('p.al-muted', {}, 'How much ups and downs can you live with? You can change this any time.')),
      h('div.rng-row', {},
        h('label.al-sr', { for: c.id('risk') }, 'Risk level'),
        h('input.rng-fine.rng-risk', { id: c.id('risk'), type: 'range', name: 'risk', min: '1', max: '5', step: '1', value: '3' }),
        h('ul.rng-zones', { 'aria-hidden': 'true' }, ['Cautious', 'Balanced', 'Bold'].map((t) => h('li', {}, t)))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save my style')),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 28rem); padding: 1.5rem; justify-items: start;
      .rng-intro { display: grid; gap: .35rem; } .rng-intro > * { margin: 0; } .rng-row { display: grid; gap: 0; justify-self: stretch; } ${FINE}
      .rng-risk::-webkit-slider-runnable-track { height: .625rem; background: linear-gradient(90deg, var(--al-success), var(--al-warning), var(--al-danger)); }
      .rng-risk::-moz-range-track { height: .625rem; background: linear-gradient(90deg, var(--al-success), var(--al-warning), var(--al-danger)); }
      .rng-risk::-webkit-slider-thumb { margin-top: -.4375rem; } .rng-risk::-moz-range-thumb { margin-top: 0; }
      .rng-zones { display: flex; justify-content: space-between; margin: 0; padding: 0; color: var(--al-muted); font-size: .8125rem; font-weight: 600; list-style: none; }
    `,
    motion: RISE,
  },
];
