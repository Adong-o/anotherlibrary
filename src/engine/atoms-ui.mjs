// UI atoms: brand mark, avatars, placeholders, mock product UI, overlays, dropdowns, marquee.

export const ATOMS_UI = [
  { id: 'brand', test: /^al-brand/, css: `
.al-brand { display: inline-flex; align-items: center; gap: .6rem; font-family: var(--al-font-display); font-weight: 700; font-size: 1.1875rem; line-height: 1; letter-spacing: var(--al-h-track); color: var(--al-fg); }
.al-brand__mark { display: grid; place-items: center; width: 1.875rem; height: 1.875rem; border-radius: calc(var(--al-radius-sm) + 2px); background: var(--al-btn-bg); color: var(--al-accent-fg); }
.al-brand__glyph { width: 1.1rem; height: 1.1rem; }` },

  { id: 'avatar', test: /^al-avatar/, css: `
.al-avatar { --_c: var(--al-accent); position: relative; overflow: hidden; display: inline-grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; font-size: .8125rem; font-weight: 700; line-height: 1; letter-spacing: 0; background: color-mix(in oklab, var(--_c) 22%, var(--al-surface)); color: color-mix(in oklab, var(--_c) 78%, var(--al-fg)); }
.al-avatar > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
.al-avatar--1 { --_c: var(--al-accent); }
.al-avatar--2 { --_c: var(--al-accent-2); }
.al-avatar--3 { --_c: color-mix(in oklab, var(--al-accent) 55%, var(--al-accent-2)); }
.al-avatar--4 { --_c: var(--al-muted); }
.al-avatar--lg { width: 3.5rem; height: 3.5rem; font-size: 1.0625rem; }
.al-avatar--xl { width: 5rem; height: 5rem; font-size: 1.5rem; }
.al-avatar--sm { width: 1.75rem; height: 1.75rem; font-size: .6875rem; }
.al-avatars { display: inline-flex; }
.al-avatars .al-avatar { box-shadow: 0 0 0 2px var(--al-bg); }
.al-avatars .al-avatar + .al-avatar { margin-inline-start: -.55rem; }` },

  { id: 'ph', test: /^al-ph/, css: `
.al-ph { position: relative; display: grid; place-items: center; aspect-ratio: var(--al-ratio, 16 / 10); overflow: hidden; color: var(--al-muted); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: repeating-linear-gradient(135deg, var(--al-surface-2) 0 .6rem, var(--al-surface) .6rem 1.2rem); }
.al-ph--accent { background: linear-gradient(135deg, color-mix(in oklab, var(--al-accent) 22%, var(--al-surface)), color-mix(in oklab, var(--al-accent-2) 22%, var(--al-surface))); }` },

  { id: 'backdrop', test: /^al-backdrop/, css: `
.al-backdrop { position: absolute; inset: 0; z-index: -1; pointer-events: none; background: var(--al-backdrop); }
.al-backdrop--fade { -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent); mask-image: linear-gradient(to bottom, #000 55%, transparent); }` },

  { id: 'stars', test: /^al-stars/, css: `
.al-stars { display: inline-flex; gap: .15rem; color: var(--al-accent); }
.al-stars .al-icon { fill: currentColor; }` },

  { id: 'logo', test: /^al-logo/, css: `
.al-logo { display: inline-flex; align-items: center; gap: .5rem; color: var(--al-muted); font-family: var(--al-font-display); font-size: 1.25rem; font-weight: 700; line-height: 1; white-space: nowrap; letter-spacing: -.02em; opacity: .9; }
.al-logo--serif { font-family: var(--al-font-serif, Georgia, serif); font-style: italic; font-weight: 600; letter-spacing: 0; }
.al-logo--mono { font-family: var(--al-font-mono); font-weight: 600; letter-spacing: -.04em; }
.al-logo--wide { font-weight: 300; letter-spacing: .14em; font-size: 1.0625rem; }
.al-logo--heavy { font-weight: 800; letter-spacing: -.045em; }` },

  { id: 'mock', test: /^al-(mock|sk)/, css: `
.al-mock { container-type: inline-size; display: grid; grid-template-rows: auto minmax(0, 1fr); overflow: hidden; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); font-size: .75rem; line-height: 1.4; color: var(--al-fg); text-align: start; text-wrap: nowrap; }
.al-mock__bar { display: flex; align-items: center; gap: .4rem; padding: .6rem .875rem; background: var(--al-surface-2); border-bottom: var(--al-hair) solid var(--al-border); }
.al-mock__dot { width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-border-strong); }
.al-mock__url { margin-inline: auto; min-width: 40%; padding: .15rem .75rem; border-radius: 99px; background: var(--al-bg); color: var(--al-muted); font-size: .6875rem; text-align: center; }
.al-mock__body { display: grid; grid-template-columns: minmax(0, 1fr); min-height: 0; }
.al-mock__body--side { grid-template-columns: 8rem minmax(0, 1fr); }
.al-mock__side { display: grid; align-content: start; gap: .55rem; padding: .875rem; background: var(--al-surface-2); border-inline-end: var(--al-hair) solid var(--al-border); }
.al-mock__nav { display: flex; align-items: center; gap: .5rem; padding: .3rem .4rem; border-radius: 6px; color: var(--al-muted); font-weight: 500; }
.al-mock__nav[aria-current] { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; }
.al-mock__nav .al-icon { width: .9rem; height: .9rem; }
.al-mock__main { display: grid; align-content: start; gap: .875rem; padding: .875rem; min-width: 0; }
.al-mock__head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; font-weight: 700; font-size: .875rem; font-family: var(--al-font-display); }
.al-mock__kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .6rem; }
.al-mock__kpi { display: grid; gap: .1rem; padding: .6rem .7rem; background: var(--al-bg); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); }
.al-mock__kpi b { font: 700 1.0625rem/1.1 var(--al-font-display); }
.al-mock__kpi span { color: var(--al-muted); font-size: .6875rem; }
.al-mock__kpi i { font-style: normal; font-size: .6875rem; font-weight: 600; color: var(--al-accent-ink); }
.al-mock__chart { display: block; width: 100%; height: auto; color: var(--al-accent); background: var(--al-bg); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); }
.al-mock__row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .6rem; padding: .5rem 0; border-top: var(--al-hair) solid var(--al-border); }
.al-mock__row b { font-weight: 600; display: block; }
.al-mock__row small { color: var(--al-muted); font-size: .6875rem; }
.al-mock__pill { padding: .1rem .55rem; border-radius: 99px; background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; font-size: .6875rem; }
.al-mock__code { margin: 0; padding: .875rem 1rem; font: 500 .75rem/1.75 var(--al-font-mono); color: var(--al-fg); white-space: pre; overflow: hidden; background: var(--al-bg); }
.al-mock__code .k { color: var(--al-accent-ink); } .al-mock__code .s { color: color-mix(in oklab, var(--al-accent-2) 70%, var(--al-fg)); } .al-mock__code .c { color: var(--al-muted); }
.al-mock__chat { display: grid; gap: .6rem; padding: .875rem; }
.al-mock__msg { max-width: 82%; padding: .55rem .75rem; border-radius: calc(var(--al-radius-sm) + 4px); background: var(--al-surface-2); white-space: normal; }
.al-mock__msg--me { justify-self: end; background: var(--al-btn-bg); color: var(--al-accent-fg); }
.al-mock__board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .6rem; padding: .875rem; }
.al-mock__col { display: grid; align-content: start; gap: .5rem; padding: .5rem; background: var(--al-surface-2); border-radius: var(--al-radius-sm); }
.al-mock__col > b { padding: .1rem .2rem; font-size: .6875rem; color: var(--al-muted); }
.al-mock__task { display: grid; gap: .4rem; padding: .6rem; background: var(--al-surface); border: var(--al-hair) solid var(--al-border); border-radius: 6px; white-space: normal; }
.al-mock__cal { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .25rem; padding: .875rem; }
.al-mock__cal span { display: grid; place-items: center; aspect-ratio: 1; border-radius: 6px; color: var(--al-muted); }
.al-mock__cal span.on { background: var(--al-btn-bg); color: var(--al-accent-fg); font-weight: 700; }
.al-mock__cal span.soft { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; }
.al-mock__toggle { position: relative; width: 1.9rem; height: 1.05rem; border-radius: 99px; background: var(--al-border-strong); }
.al-mock__toggle::after { content: ""; position: absolute; top: .15rem; inset-inline-start: .15rem; width: .75rem; height: .75rem; border-radius: 50%; background: var(--al-surface); }
.al-mock__toggle.on { background: var(--al-accent); }
.al-mock__toggle.on::after { inset-inline-start: 1rem; }
.al-mock__phone { width: min(100%, 17rem); margin-inline: auto; padding: .6rem; border-radius: 2.25rem; border: calc(var(--al-hair) * 3) solid var(--al-fg); background: var(--al-bg); box-shadow: var(--al-shadow-lg); }
.al-mock__phone .al-mock__main { padding: 1rem .6rem; }
.al-sk { display: block; height: .5rem; border-radius: 99px; background: var(--al-border); }
.al-sk--accent { background: var(--al-accent); } .al-sk--soft { background: var(--al-accent-soft); }
.al-sk--w30 { width: 30%; } .al-sk--w50 { width: 50%; } .al-sk--w70 { width: 70%; } .al-sk--w90 { width: 90%; }
@container (max-width: 30rem) { .al-mock__body--side { grid-template-columns: minmax(0, 1fr); } .al-mock__side { display: none; } .al-mock__kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } .al-mock__kpis > :nth-child(3) { display: none; } }` },

  { id: 'pop', test: /^al-pop/, css: `
.al-pop { margin: auto; padding: 0; width: min(30rem, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem); overflow: auto; background: var(--al-surface); color: var(--al-fg); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg);
  opacity: 0; transform: translateY(10px) scale(.98); transition: opacity .22s ease, transform .22s ease, overlay .22s allow-discrete, display .22s allow-discrete; }
.al-pop:popover-open { opacity: 1; transform: none; @starting-style { opacity: 0; transform: translateY(10px) scale(.98); } }
.al-pop::backdrop { background: color-mix(in oklab, var(--al-fg, #000) 45%, transparent); backdrop-filter: blur(3px); opacity: 0; transition: opacity .22s ease, overlay .22s allow-discrete, display .22s allow-discrete; }
.al-pop:popover-open::backdrop { opacity: 1; @starting-style { opacity: 0; } }
.al-pop--wide { width: min(46rem, calc(100vw - 2rem)); }
.al-pop--top { margin: 12vh auto auto; }
.al-pop--bottom { margin: auto auto 1.25rem; }
.al-pop--drawer, .al-pop--drawer-left { height: 100dvh; max-height: none; width: min(24rem, 100vw); border-radius: 0; border-block: 0; }
.al-pop--drawer { margin: 0 0 0 auto; border-inline-end: 0; transform: translateX(100%); }
.al-pop--drawer-left { margin: 0 auto 0 0; border-inline-start: 0; transform: translateX(-100%); }
.al-pop--drawer:popover-open, .al-pop--drawer-left:popover-open { transform: none; }
.al-pop--drawer:popover-open { @starting-style { transform: translateX(100%); } }
.al-pop--drawer-left:popover-open { @starting-style { transform: translateX(-100%); } }
@supports not selector(:popover-open) { .al-pop { display: none; } }` },

  { id: 'dd', test: /^al-dd/, css: `
.al-dd { position: relative; }
.al-dd > summary { display: inline-flex; align-items: center; gap: .35rem; list-style: none; cursor: pointer; border-radius: var(--al-radius-sm); }
.al-dd > summary::-webkit-details-marker { display: none; }
.al-dd > summary .al-icon { transition: rotate .2s ease; }
.al-dd[open] > summary .al-icon { rotate: 180deg; }
.al-dd__panel { position: absolute; z-index: 30; top: calc(100% + .6rem); inset-inline-start: 0; min-width: 16rem; padding: .5rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
.al-dd__panel--end { inset-inline-start: auto; inset-inline-end: 0; }
.al-dd__item { display: flex; align-items: flex-start; gap: .75rem; padding: .6rem .7rem; border-radius: var(--al-radius-sm); color: var(--al-fg); }
.al-dd__item:hover { background: var(--al-surface-2); }
.al-dd__item b { display: block; font-size: .9375rem; line-height: 1.3; }
.al-dd__item small { display: block; font-size: .8125rem; color: var(--al-muted); line-height: 1.4; }` },

  { id: 'marquee', test: /^al-marquee/, css: `
.al-marquee { display: block; overflow: hidden; }
.al-marquee__track { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: clamp(1.25rem, 3vw, 2.5rem) clamp(2rem, 5vw, 4rem); }
.al-marquee__track[aria-hidden="true"] { display: none; }`,
    motion: `
.al-marquee { display: flex; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.al-marquee__track, .al-marquee__track[aria-hidden="true"] { display: flex; flex: none; flex-wrap: nowrap; justify-content: flex-start; padding-inline-end: clamp(2rem, 5vw, 4rem); animation: marq 38s linear infinite; }
.al-marquee:hover .al-marquee__track { animation-play-state: paused; }
@keyframes marq { to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) {
  .al-marquee { display: block; -webkit-mask-image: none; mask-image: none; }
  .al-marquee__track { flex-wrap: wrap; justify-content: center; padding-inline-end: 0; }
  .al-marquee__track[aria-hidden="true"] { display: none; }
}` },
  { id: 'photo', test: /^al-(photo|onphoto|scrim)/, css: `
.al-photo { position: relative; display: block; container-type: inline-size; margin: 0; overflow: hidden; isolation: isolate; aspect-ratio: var(--al-ratio, 4 / 3); border-radius: var(--al-radius); background: linear-gradient(135deg, var(--al-surface-2), var(--al-border)); }
.al-photo > img { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; color: transparent; font-size: 0; }
.al-photo--fill { aspect-ratio: auto; height: 100%; min-height: 12rem; }
.al-photo--bg { position: absolute; inset: 0; z-index: 0; height: auto; min-height: 0; aspect-ratio: auto; border-radius: 0; }
.al-photo--round { border-radius: 50%; }
.al-photo--flat { border-radius: 0; }
.al-photo__credit { position: absolute; z-index: 3; inset-inline-end: .5rem; inset-block-end: .5rem; max-width: calc(100% - 1rem); padding: .125rem .55rem; overflow: hidden; border-radius: 99px; background: color-mix(in oklab, #07090c 58%, transparent); color: #fff; font: 500 .6875rem/1.55 var(--al-font-body); letter-spacing: 0; text-overflow: ellipsis; text-transform: none; white-space: nowrap; backdrop-filter: blur(6px); }
.al-photo > .al-photo__credit { display: block; inset-inline-start: auto; margin: 0; translate: none; text-align: start; }
.al-photo__credit a { color: inherit; text-decoration: underline; text-decoration-color: color-mix(in oklab, #fff 45%, transparent); text-underline-offset: 2px; }
.al-photo__credit a:hover { text-decoration-color: currentColor; }
.al-photo__src { white-space: nowrap; }
@container (max-width: 17rem) { .al-photo__src { display: none; } }
.al-photo__credit--hide { width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.al-onphoto { --al-bg: #0e1116; --al-fg: #fff; --al-muted: color-mix(in oklab, #fff 78%, transparent); --al-surface: color-mix(in oklab, #fff 9%, #0e1116); --al-surface-2: color-mix(in oklab, #fff 13%, #0e1116);
  --al-border: color-mix(in oklab, #fff 24%, transparent); --al-border-strong: color-mix(in oklab, #fff 42%, transparent);
  --al-accent-soft: color-mix(in oklab, var(--al-accent) 30%, #0e1116); --al-accent-ink: color-mix(in oklab, var(--al-accent) 50%, #fff);
  position: relative; isolation: isolate; overflow: clip; color: var(--al-fg); background: color-mix(in oklab, var(--al-accent) 18%, #0e1116); }
.al-onphoto__body { position: relative; z-index: 2; }
.al-scrim { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(to top, color-mix(in oklab, #07090c 84%, transparent), color-mix(in oklab, #07090c 40%, transparent) 55%, color-mix(in oklab, #07090c 58%, transparent)); }
.al-scrim--side { background: linear-gradient(to right, color-mix(in oklab, #07090c 88%, transparent) 6%, color-mix(in oklab, #07090c 30%, transparent) 96%); }
.al-scrim--flat { background: color-mix(in oklab, #07090c 60%, transparent); }
@media (max-width: 47.99rem) { .al-scrim--side { background: linear-gradient(to top, color-mix(in oklab, #07090c 88%, transparent), color-mix(in oklab, #07090c 52%, transparent)); } }` },
];
