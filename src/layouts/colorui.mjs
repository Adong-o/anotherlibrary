// Color and style pickers. Swatches are derived from the palette tokens, so every colorway and style gets its own set.
// Choices are radios, and the live previews react through :has(), so nothing needs a script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const SET = '.clr-set { min-width: 0; margin: 0; padding: 0; border: 0; } .clr-lab { padding: 0; margin: 0 0 .85rem; color: var(--al-fg); font-size: .9375rem; font-weight: 600; }';
// Shared look for a selectable card: a border, a soft fill and a tick when its radio is checked.
const PICK = `
  .clr-card { position: relative; display: grid; align-content: start; gap: .35rem; padding: 1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); cursor: pointer; transition: border-color .15s ease, background-color .15s ease, box-shadow .15s ease; }
  .clr-card:hover { border-color: var(--al-accent); } .clr-card:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); box-shadow: 0 0 0 1px var(--al-accent); } .clr-card:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
  .clr-tick { position: absolute; inset-block-start: .75rem; inset-inline-end: .75rem; display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); opacity: 0; scale: .6; transition: opacity .15s ease, scale .15s ease; } .clr-card:has(input:checked) .clr-tick { opacity: 1; scale: 1; }`;

const HUES = [
  ['Primary', 'var(--al-accent)'],
  ['Fresh', 'color-mix(in oklab, var(--al-accent) 55%, var(--al-success))'],
  ['Success', 'var(--al-success)'],
  ['Citrus', 'color-mix(in oklab, var(--al-success) 50%, var(--al-warning))'],
  ['Warning', 'var(--al-warning)'],
  ['Ember', 'color-mix(in oklab, var(--al-warning) 55%, var(--al-danger))'],
  ['Danger', 'var(--al-danger)'],
  ['Berry', 'color-mix(in oklab, var(--al-danger) 55%, var(--al-accent))'],
  ['Deep', 'color-mix(in oklab, var(--al-accent) 65%, var(--al-fg))'],
  ['Forest', 'color-mix(in oklab, var(--al-success) 65%, var(--al-fg))'],
  ['Slate', 'color-mix(in oklab, var(--al-fg) 55%, var(--al-surface))'],
  ['Ink', 'var(--al-fg)'],
];
const HUE_VARS = HUES.map(([, v], i) => `.clr-sw:nth-of-type(${i + 1}) { --sw: ${v}; }`).join(' ');
const HUE_LIVE = HUES.map((_, i) => `&:has(.clr-sw:nth-of-type(${i + 1}) input:checked) .clr-name:nth-of-type(${i + 1}) { display: inline; }`).join('\n');

const ACCENTS = [0, 1, 2, 7, 6, 11].map((i) => HUES[i]);
const ACCENT_VARS = ACCENTS.map(([, v], i) => `.clr-opt:nth-of-type(${i + 1}) { --sw: ${v}; }`).join(' ');
const ACCENT_LIVE = ACCENTS.map(([, v], i) => `&:has(.clr-opt:nth-of-type(${i + 1}) input:checked) .clr-preview { --pv: ${v}; }`).join('\n');
const CORNER_LIVE = ['0', '.5rem', '1.25rem'].map((r, i) => `&:has(.al-seg label:nth-child(${i + 1}) input:checked) .clr-preview { --pv-r: ${r}; }`).join('\n');

const GRADS = [
  ['Dusk', 'linear-gradient(135deg, var(--al-accent), var(--al-danger))'],
  ['Lagoon', 'linear-gradient(135deg, var(--al-accent), var(--al-success))'],
  ['Sunrise', 'linear-gradient(135deg, var(--al-warning), var(--al-danger))'],
  ['Meadow', 'linear-gradient(135deg, var(--al-success), var(--al-warning))'],
  ['Midnight', 'linear-gradient(135deg, var(--al-fg), var(--al-accent))'],
  ['Haze', 'linear-gradient(135deg, var(--al-accent-soft), var(--al-surface-2))'],
];
const GRAD_VARS = GRADS.map(([, g], i) => `.clr-tile:nth-of-type(${i + 1}) { --g: ${g}; }`).join(' ');
const GRAD_LIVE = GRADS.map(([, g], i) => `&:has(.clr-tile:nth-of-type(${i + 1}) input:checked) .clr-big { background: ${g}; }`).join('\n');

const FONTS = [['Display', 'var(--al-font-display)', 'Sharp and expressive'], ['Body', 'var(--al-font-body)', 'Calm and readable'], ['Mono', 'var(--al-font-mono)', 'Technical and precise']];
const FONT_VARS = FONTS.map(([, f], i) => `.clr-font:nth-of-type(${i + 1}) .clr-aa { font-family: ${f}; }`).join(' ');
const FONT_LIVE = FONTS.map(([, f], i) => `&:has(.clr-font:nth-of-type(${i + 1}) input:checked) .clr-sample { font-family: ${f}; }`).join('\n');

const SCALE = [
  ['50', 'color-mix(in oklab, var(--al-accent) 8%, var(--al-bg))'], ['100', 'color-mix(in oklab, var(--al-accent) 16%, var(--al-bg))'], ['200', 'color-mix(in oklab, var(--al-accent) 28%, var(--al-bg))'],
  ['300', 'color-mix(in oklab, var(--al-accent) 46%, var(--al-bg))'], ['400', 'color-mix(in oklab, var(--al-accent) 72%, var(--al-bg))'], ['500', 'var(--al-accent)'],
  ['600', 'color-mix(in oklab, var(--al-accent) 82%, var(--al-fg))'], ['700', 'color-mix(in oklab, var(--al-accent) 64%, var(--al-fg))'], ['800', 'color-mix(in oklab, var(--al-accent) 46%, var(--al-fg))'], ['900', 'color-mix(in oklab, var(--al-accent) 30%, var(--al-fg))'],
];
const SCALE_VARS = SCALE.map(([, v], i) => `.clr-step:nth-child(${i + 1}) { --sh: ${v}; }`).join(' ');

const RANGE = `
  .clr-range { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 1.5rem; margin: 0; background: transparent; cursor: pointer; }
  .clr-range::-webkit-slider-runnable-track { height: .75rem; border-radius: 999px; }
  .clr-range::-moz-range-track { height: .75rem; border-radius: 999px; }
  .clr-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 1.5rem; height: 1.5rem; margin-top: -.375rem; border: .1875rem solid var(--al-surface); border-radius: 50%; background: var(--al-fg); box-shadow: 0 0 0 1px var(--al-border-strong); }
  .clr-range::-moz-range-thumb { box-sizing: border-box; width: 1.5rem; height: 1.5rem; border: .1875rem solid var(--al-surface); border-radius: 50%; background: var(--al-fg); box-shadow: 0 0 0 1px var(--al-border-strong); }
  .clr-range:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: 999px; }
  .clr-hue::-webkit-slider-runnable-track { background: linear-gradient(90deg, var(--al-danger), var(--al-warning), var(--al-success), var(--al-accent), var(--al-danger)); }
  .clr-hue::-moz-range-track { background: linear-gradient(90deg, var(--al-danger), var(--al-warning), var(--al-success), var(--al-accent), var(--al-danger)); }
  .clr-alpha::-webkit-slider-runnable-track { background: linear-gradient(90deg, transparent, var(--al-accent)), var(--al-border-strong); }
  .clr-alpha::-moz-range-track { background: linear-gradient(90deg, transparent, var(--al-accent)), var(--al-border-strong); }`;

export default [
  {
    id: 'colorui-swatch-grid', name: 'Swatch grid',
    blurb: 'A brand color picker: twelve round swatches built from the current palette, a check mark and a ring on the chosen one, and the colour name written below. Swatches wrap to fit any width.',
    tags: ['swatches', 'color', 'radio', 'palette'],
    build: (c) => h('form.al-card', { action: '/brand', method: 'post' },
      h('fieldset.clr-set', {},
        h('legend.clr-lab', {}, 'Brand color'),
        h('div.clr-grid', {}, HUES.map(([name], i) => h('label.clr-sw', {},
          h('input.al-sr', { type: 'radio', name: c.id('hue'), value: slug(name), 'aria-label': name, checked: i === 0 }),
          h('span.clr-dot', {}, icon('check', { size: 18 }))))),
        h('p.clr-live', { 'aria-live': 'polite' }, 'Selected: ', HUES.map(([name]) => h('b.clr-name', {}, name)))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save color')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 26rem); padding: 1.5rem; justify-items: start; & > .clr-set { justify-self: stretch; } ${SET}
      .clr-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(2.75rem, 1fr)); gap: .25rem; }
      .clr-sw { position: relative; display: grid; place-items: center; min-height: 2.75rem; cursor: pointer; }
      .clr-dot { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; border-radius: 50%; background: var(--sw); color: var(--al-bg); transition: box-shadow .15s ease, scale .15s ease; } .clr-dot .al-icon { opacity: 0; scale: .5; transition: opacity .15s ease, scale .15s ease; }
      .clr-sw:hover .clr-dot { scale: 1.08; } .clr-sw input:checked + .clr-dot { box-shadow: 0 0 0 .1875rem var(--al-surface), 0 0 0 .3125rem var(--sw); } .clr-sw input:checked + .clr-dot .al-icon { opacity: 1; scale: 1; } .clr-sw:has(input:focus-visible) .clr-dot { outline: 2px solid var(--al-ring); outline-offset: 5px; }
      .clr-live { margin: .75rem 0 0; color: var(--al-muted); font-size: .9375rem; } .clr-name { display: none; color: var(--al-fg); }
      ${HUE_VARS}
      ${HUE_LIVE}
    `,
    motion: RISE,
  },
  {
    id: 'colorui-theme-cards', name: 'Theme cards',
    blurb: 'Light, dark or system: three selectable cards with an icon, a name and a one-line description, a tick on the chosen card and a Save button. Stacks on phones, three across from tablet width.',
    tags: ['theme', 'dark-mode', 'radio-cards', 'settings'],
    build: (c) => h('form.al-card', { action: '/settings/theme', method: 'post' },
      h('fieldset.clr-set', {},
        h('legend.clr-lab', {}, 'Theme'),
        h('div.clr-cards', {}, [['sun', 'Light', 'Bright surfaces for the daytime'], ['moon', 'Dark', 'Easier on the eyes at night'], ['monitor', 'System', 'Match your device setting']].map(([ic, name, text], i) => h('label.clr-card', {},
          h('input.al-sr', { type: 'radio', name: c.id('theme'), value: slug(name), checked: i === 0 }),
          h('span.al-ico.al-ico--round', {}, icon(ic, { size: 22 })),
          h('span.clr-t', {}, name),
          h('span.clr-d', {}, text),
          h('span.clr-tick', { 'aria-hidden': 'true' }, icon('check', { size: 14 })))))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save theme')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 40rem); padding: 1.5rem; justify-items: start; & > .clr-set { justify-self: stretch; } ${SET} ${PICK}
      .clr-cards { display: grid; gap: .75rem; } @media (min-width: 36em) { .clr-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .clr-card { grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: .9rem; row-gap: .1rem; } .clr-card .al-ico { grid-row: 1 / 3; } @media (min-width: 36em) { .clr-card { grid-template-columns: 1fr; align-items: start; row-gap: .35rem; } .clr-card .al-ico { grid-row: auto; margin-bottom: .35rem; } }
      .clr-t { color: var(--al-fg); font-weight: 700; } .clr-d { color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
  {
    id: 'colorui-appearance', name: 'Accent and corners with live preview',
    blurb: 'An appearance panel: six accent swatches and a Sharp, Soft or Round corner switch beside a small preview card that changes the moment you choose. The preview moves below the controls on phones.',
    tags: ['accent', 'corners', 'preview', 'settings'],
    build: (c) => h('form.al-card', { action: '/settings/appearance', method: 'post' },
      h('div.clr-split', {},
        h('div.clr-controls', {},
          h('fieldset.clr-set', {}, h('legend.clr-lab', {}, 'Accent color'),
            h('div.clr-row', {}, ACCENTS.map(([name], i) => h('label.clr-opt', {},
              h('input.al-sr', { type: 'radio', name: c.id('accent'), value: slug(name), 'aria-label': name, checked: i === 0 }),
              h('span.clr-dot', {}, icon('check', { size: 16 })))))),
          h('fieldset.clr-set', {}, h('legend.clr-lab', {}, 'Corners'),
            h('div.al-seg', {}, ['Sharp', 'Soft', 'Round'].map((t, i) => h('label', {}, h('input', { type: 'radio', name: c.id('corners'), value: slug(t), checked: i === 1 }), h('span', {}, t)))))),
        h('div.clr-preview', { role: 'group', 'aria-label': 'Live preview' },
          h('div.clr-pv-head', {}, h('span.clr-pv-av', { 'aria-hidden': 'true' }), h('span', {}, h('b', {}, 'Studio Nine'), h('small', {}, 'Team plan'))),
          h('p.clr-pv-text', {}, 'Your choices show up here as you make them.'),
          h('div.clr-pv-row', { 'aria-hidden': 'true' }, h('span.clr-pv-btn', {}, 'Invite team'), h('span.clr-pv-tag', {}, 'New')))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save appearance')),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 40rem); padding: 1.5rem; justify-items: start; ${SET}
      .clr-split { display: grid; gap: 1.5rem; justify-self: stretch; } @media (min-width: 40em) { .clr-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; } }
      .clr-controls { display: grid; gap: 1.5rem; }
      .clr-row { display: flex; flex-wrap: wrap; gap: .25rem; } .clr-opt { position: relative; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; cursor: pointer; }
      .clr-dot { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; border-radius: 50%; background: var(--sw); color: var(--al-bg); transition: box-shadow .15s ease; } .clr-dot .al-icon { opacity: 0; transition: opacity .15s ease; }
      .clr-opt input:checked + .clr-dot { box-shadow: 0 0 0 .1875rem var(--al-surface), 0 0 0 .3125rem var(--sw); } .clr-opt input:checked + .clr-dot .al-icon { opacity: 1; } .clr-opt:has(input:focus-visible) .clr-dot { outline: 2px solid var(--al-ring); outline-offset: 5px; }
      .clr-preview { --pv: var(--al-accent); --pv-r: .5rem; display: grid; align-content: start; gap: .85rem; padding: 1.1rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--pv-r); background: var(--al-surface-2); transition: border-radius .25s ease; }
      .clr-pv-head { display: flex; align-items: center; gap: .7rem; } .clr-pv-head > span:last-child { display: grid; } .clr-pv-head small { color: var(--al-muted); }
      .clr-pv-av { width: 2.5rem; height: 2.5rem; border-radius: var(--pv-r); background: var(--pv); transition: background-color .25s ease, border-radius .25s ease; }
      .clr-pv-text { margin: 0; color: var(--al-muted); font-size: .9375rem; } .clr-pv-row { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
      .clr-pv-btn { display: inline-flex; align-items: center; min-height: 2.5rem; padding-inline: 1rem; border-radius: var(--pv-r); background: var(--pv); color: var(--al-bg); font-weight: 600; transition: background-color .25s ease, border-radius .25s ease; }
      .clr-pv-tag { padding: .25rem .65rem; border-radius: var(--pv-r); background: color-mix(in oklab, var(--pv) 16%, var(--al-surface)); color: color-mix(in oklab, var(--pv) 70%, var(--al-fg)); font-size: .8125rem; font-weight: 700; transition: border-radius .25s ease; }
      ${ACCENT_VARS}
      ${ACCENT_LIVE}
      ${CORNER_LIVE}
    `,
  },
  {
    id: 'colorui-gradient-presets', name: 'Gradient presets',
    blurb: 'Six gradient tiles built from the palette. Pick one and a wide banner above shows it at full size, with the name and a tick on the tile. Two columns on phones, three on larger screens.',
    tags: ['gradient', 'presets', 'background', 'tiles'],
    build: (c) => h('form.al-card', { action: '/site/background', method: 'post' },
      h('div.clr-big', { role: 'img', 'aria-label': 'Preview of the selected gradient' }),
      h('fieldset.clr-set', {},
        h('legend.clr-lab', {}, 'Hero background'),
        h('div.clr-tiles', {}, GRADS.map(([name], i) => h('label.clr-tile', {},
          h('input.al-sr', { type: 'radio', name: c.id('grad'), value: slug(name), checked: i === 0 }),
          h('span.clr-fill', {}, h('span.clr-tick', { 'aria-hidden': 'true' }, icon('check', { size: 14 }))),
          h('span.clr-gname', {}, name))))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Use this gradient')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 36rem); padding: 1.5rem; justify-items: start; & > .clr-set { justify-self: stretch; } ${SET}
      .clr-big { align-self: stretch; justify-self: stretch; aspect-ratio: 3 / 1; border-radius: var(--al-radius); background: linear-gradient(135deg, var(--al-accent), var(--al-danger)); transition: background .3s ease; }
      .clr-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; } @media (min-width: 32em) { .clr-tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .clr-tile { display: grid; gap: .4rem; min-width: 0; cursor: pointer; }
      .clr-fill { position: relative; display: block; aspect-ratio: 16 / 10; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--g); transition: outline-color .15s ease; outline: 2px solid transparent; outline-offset: 3px; }
      .clr-tile:has(input:checked) .clr-fill { outline-color: var(--al-accent); } .clr-tile:has(input:focus-visible) .clr-fill { outline-color: var(--al-ring); }
      .clr-tick { position: absolute; inset-block-start: .5rem; inset-inline-end: .5rem; display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); opacity: 0; scale: .6; transition: opacity .15s ease, scale .15s ease; } .clr-tile:has(input:checked) .clr-tick { opacity: 1; scale: 1; }
      .clr-gname { color: var(--al-fg); font-size: .875rem; font-weight: 600; }
      ${GRAD_VARS}
      ${GRAD_LIVE}
    `,
    motion: RISE,
  },
  {
    id: 'colorui-font-cards', name: 'Font style cards',
    blurb: 'Three typeface cards (display, body and mono), each showing a large Aa in its own font. A sample sentence below switches to the chosen font as you pick. Stacks on phones, three across from tablet width.',
    tags: ['font', 'typography', 'radio-cards', 'preview'],
    build: (c) => h('form.al-card', { action: '/settings/type', method: 'post' },
      h('fieldset.clr-set', {},
        h('legend.clr-lab', {}, 'Typeface'),
        h('div.clr-fonts', {}, FONTS.map(([name, , text], i) => h('label.clr-card.clr-font', {},
          h('input.al-sr', { type: 'radio', name: c.id('font'), value: slug(name), checked: i === 0 }),
          h('span.clr-aa', {}, 'Aa'),
          h('span.clr-t', {}, name),
          h('span.clr-d', {}, text),
          h('span.clr-tick', { 'aria-hidden': 'true' }, icon('check', { size: 14 })))))),
      h('p.clr-sample', {}, 'Pack my box with five dozen liquor jugs, then sketch a quick plan.'),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Apply typeface')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 34rem); padding: 1.5rem; justify-items: start; & > .clr-set, & > .clr-sample { justify-self: stretch; } ${SET} ${PICK}
      .clr-fonts { display: grid; gap: .75rem; } @media (min-width: 36em) { .clr-fonts { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .clr-aa { font-size: 2.25rem; line-height: 1.1; } .clr-t { color: var(--al-fg); font-weight: 700; } .clr-d { color: var(--al-muted); font-size: .875rem; }
      .clr-sample { margin: 0; padding: 1rem 1.1rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-fg); font-family: var(--al-font-display); font-size: 1.125rem; line-height: 1.5; }
      ${FONT_VARS}
      ${FONT_LIVE}
    `,
    motion: RISE,
  },
  {
    id: 'colorui-picker-panel', name: 'Color picker panel',
    blurb: 'A full color picker panel: a saturation and brightness square, hue and opacity sliders, a row of recent colors and Cancel and Apply buttons. Sized to sit inside a popover or a drawer.',
    tags: ['picker', 'hue', 'opacity', 'popover'],
    build: (c) => h('form.al-card', { action: '/color', method: 'post' },
      h('div.al-onphoto.clr-sat', { role: 'img', 'aria-label': 'Saturation and brightness area' }, h('span.clr-knob')),
      h('div.clr-sliders', {},
        h('div', {}, h('label.al-sr', { for: c.id('hue') }, 'Hue'), h('input.clr-range.clr-hue', { id: c.id('hue'), type: 'range', name: 'hue', min: '0', max: '360', value: '215' })),
        h('div', {}, h('label.al-sr', { for: c.id('alpha') }, 'Opacity'), h('input.clr-range.clr-alpha', { id: c.id('alpha'), type: 'range', name: 'opacity', min: '0', max: '100', value: '100' }))),
      h('div.clr-recent', {},
        h('p.clr-lab', {}, 'Recent'),
        h('div.clr-row', {}, HUES.slice(0, 7).map(([name], i) => h('button.clr-sw', { type: 'button', 'aria-label': name }, h('span.clr-dot')))) ),
      h('div.clr-actions', {}, h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'reset' }, 'Cancel'), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, 'Apply'))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 20rem); padding: 1rem;
      .clr-sat { aspect-ratio: 5 / 3; border-radius: var(--al-radius-sm); background: linear-gradient(to top, var(--al-bg), transparent), linear-gradient(to right, var(--al-fg), var(--al-accent)); }
      .clr-knob { position: absolute; inset-block-start: 28%; inset-inline-start: 72%; width: 1.25rem; height: 1.25rem; translate: -50% -50%; border: .1875rem solid var(--al-fg); border-radius: 50%; box-shadow: 0 0 0 1px var(--al-bg), inset 0 0 0 1px var(--al-bg); }
      .clr-sliders { display: grid; gap: .25rem; } ${RANGE}
      .clr-recent { display: grid; gap: .35rem; } .clr-lab { margin: 0; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .clr-row { display: flex; flex-wrap: wrap; gap: .1rem; } .clr-sw { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border: 0; background: none; cursor: pointer; } .clr-sw:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; border-radius: 50%; }
      .clr-dot { width: 1.75rem; height: 1.75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--sw); transition: scale .15s ease; } .clr-sw:hover .clr-dot { scale: 1.12; }
      .clr-actions { display: flex; justify-content: flex-end; gap: .5rem; }
      ${HUE_VARS}
    `,
    motion: RISE,
  },
  {
    id: 'colorui-contrast', name: 'Contrast checker',
    blurb: 'A contrast report card: a sample of text on its background, the ratio in large type, and a checklist for normal text, large text and interface parts at the AA and AAA levels, each with a tick.',
    tags: ['contrast', 'accessibility', 'wcag', 'checker'],
    build: () => h('div.al-card', {},
      h('header.clr-head', {}, h('h3.al-h4', {}, 'Contrast checker'), h('span.al-badge.al-badge--success', {}, 'Passes AAA')),
      h('div.clr-pair', {},
        h('div.clr-view', {}, h('b', {}, 'Aa'), h('span', {}, 'Readable body text')),
        h('dl.clr-ratio', {}, h('dt', {}, 'Contrast ratio'), h('dd', {}, '12.6 : 1'))),
      h('ul.clr-checks', {}, [['Normal text', 'AA'], ['Large text', 'AA'], ['Normal text', 'AAA'], ['Interface parts', 'AA']].map(([t, level]) => h('li', {}, icon('check', { size: 18 }), h('span', {}, t), h('b', {}, level))))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 26rem); padding: 1.5rem;
      .clr-head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; } h3 { margin: 0; }
      .clr-pair { display: grid; gap: .75rem; } @media (min-width: 28em) { .clr-pair { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); align-items: stretch; } }
      .clr-view { display: grid; align-content: center; gap: .15rem; padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-bg); color: var(--al-fg); } .clr-view b { font-family: var(--al-font-display); font-size: 2.5rem; line-height: 1.1; } .clr-view span { color: var(--al-muted); }
      .clr-ratio { display: grid; align-content: center; gap: .15rem; margin: 0; padding: 1rem 1.1rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); } .clr-ratio dt { color: var(--al-muted); font-size: .8125rem; } .clr-ratio dd { margin: 0; color: var(--al-fg); font-family: var(--al-font-display); font-size: 1.75rem; font-weight: var(--al-h-weight); font-variant-numeric: tabular-nums; }
      .clr-checks { display: grid; margin: 0; padding: 0; list-style: none; } .clr-checks li { display: flex; align-items: center; gap: .6rem; min-height: 2.75rem; border-top: var(--al-hair) solid var(--al-border); } .clr-checks .al-icon { color: var(--al-success-ink); } .clr-checks span { flex: 1; } .clr-checks b { padding: .1rem .5rem; border-radius: 999px; background: var(--al-surface-2); font-size: .75rem; }
    `,
    motion: RISE,
  },
  {
    id: 'colorui-shades', name: 'Shade scale',
    blurb: 'A ten-step shade scale from 50 to 900 generated from the accent colour, each chip labelled with its step and the base step marked. Five chips per row on phones, all ten in one row from tablet width.',
    tags: ['shades', 'scale', 'palette', 'tokens'],
    build: () => h('div.al-card', {},
      h('header.clr-head', {}, h('h3.al-h4', {}, 'Accent scale'), h('p.al-muted.al-small', {}, 'Generated from the brand color')),
      h('ol.clr-scale', {}, SCALE.map(([step]) => h('li.clr-step', {}, h('span.clr-chip', {}, step === '500' ? h('b', {}, 'Base') : null), h('span.clr-num', {}, step))))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 44rem); padding: 1.5rem;
      .clr-head { display: grid; gap: .2rem; } .clr-head > * { margin: 0; }
      .clr-scale { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .75rem .5rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .clr-scale { grid-template-columns: repeat(10, minmax(0, 1fr)); } }
      .clr-step { display: grid; gap: .4rem; justify-items: center; } .clr-chip { display: grid; place-items: end center; width: 100%; height: 3.75rem; padding-bottom: .3rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--sh); } .clr-chip b { color: var(--al-bg); font-size: .6875rem; letter-spacing: .04em; }
      .clr-num { color: var(--al-muted); font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; }
      ${SCALE_VARS}
    `,
    motion: '.clr-step { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } .clr-step:nth-child(2) { animation-delay: .04s; } .clr-step:nth-child(3) { animation-delay: .08s; } .clr-step:nth-child(4) { animation-delay: .12s; } .clr-step:nth-child(5) { animation-delay: .16s; } .clr-step:nth-child(6) { animation-delay: .2s; } .clr-step:nth-child(7) { animation-delay: .24s; } .clr-step:nth-child(8) { animation-delay: .28s; } .clr-step:nth-child(9) { animation-delay: .32s; } .clr-step:nth-child(10) { animation-delay: .36s; }',
  },
  {
    id: 'colorui-style-cards', name: 'Component style cards',
    blurb: 'Pick the shape of the interface: Sharp, Soft or Pill. Each card previews a button, a field and a toggle drawn with that corner style, so the choice is clear before you commit.',
    tags: ['style', 'radius', 'radio-cards', 'preview'],
    build: (c) => h('form.al-card', { action: '/settings/style', method: 'post' },
      h('fieldset.clr-set', {},
        h('legend.clr-lab', {}, 'Component style'),
        h('div.clr-cards', {}, [['Sharp', 'Square corners and firm outlines'], ['Soft', 'Gently rounded, the safe default'], ['Pill', 'Fully rounded buttons and fields']].map(([name, text], i) => h('label.clr-card.clr-shape', {},
          h('input.al-sr', { type: 'radio', name: c.id('shape'), value: slug(name), checked: i === 1 }),
          h('span.clr-mini', { 'aria-hidden': 'true' }, h('i.clr-m-btn'), h('i.clr-m-in'), h('i.clr-m-tog')),
          h('span.clr-t', {}, name),
          h('span.clr-d', {}, text),
          h('span.clr-tick', { 'aria-hidden': 'true' }, icon('check', { size: 14 })))))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save style')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 40rem); padding: 1.5rem; justify-items: start; & > .clr-set { justify-self: stretch; } ${SET} ${PICK}
      .clr-cards { display: grid; gap: .75rem; } @media (min-width: 36em) { .clr-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .clr-shape:nth-of-type(1) { --r: 0; } .clr-shape:nth-of-type(2) { --r: var(--al-radius-sm); } .clr-shape:nth-of-type(3) { --r: 999px; }
      .clr-mini { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: .5rem; margin-bottom: .5rem; padding: .85rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface-2); }
      .clr-mini i { display: block; } .clr-m-btn { grid-column: 1 / -1; height: 1.75rem; border-radius: var(--r); background: var(--al-accent); } .clr-m-in { height: 1.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--r); background: var(--al-surface); } .clr-m-tog { width: 2.25rem; height: 1.25rem; border-radius: var(--r); background: var(--al-accent-soft); box-shadow: inset 0 0 0 var(--al-border-w) var(--al-accent); }
      .clr-t { color: var(--al-fg); font-weight: 700; } .clr-d { color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
];
