// Atoms for mobile app screens (phone frame, app bar, tab bar, list cells, chips, sheet).
// Like every atom they only use tokens, so every style restyles the phone UI too.

export const ATOMS_MOBILE = [
  { id: 'device', test: /^al-(device|status)/, css: `
.al-device { --_bezel: color-mix(in oklab, #0d0d12 90%, var(--al-accent)); position: relative; width: min(100%, var(--al-device-w, 21.5rem)); margin-inline: auto; padding: .5rem; background: var(--_bezel); border-radius: 2.9rem; box-shadow: var(--al-shadow-lg), inset 0 0 0 1px color-mix(in oklab, #fff 16%, transparent); }
.al-device__screen { position: relative; display: flex; flex-direction: column; min-height: var(--al-device-h, 41rem); overflow: hidden; background: var(--al-bg); color: var(--al-fg); border-radius: 2.45rem; }
.al-device__screen::before { content: ""; position: absolute; z-index: 3; top: .55rem; left: 50%; width: 5.4rem; height: 1.5rem; translate: -50% 0; border-radius: 999px; background: var(--_bezel); }
.al-device__body { display: flex; flex: 1; flex-direction: column; min-height: 0; }
.al-device__home { flex: none; align-self: center; width: 36%; height: .3rem; margin-block: .55rem .5rem; border-radius: 999px; background: color-mix(in oklab, var(--al-fg) 78%, transparent); }
.al-status { display: flex; flex: none; align-items: center; justify-content: space-between; padding: .95rem 1.6rem .4rem; font-size: .8125rem; font-weight: 650; font-variant-numeric: tabular-nums; }
.al-status__icons { display: inline-flex; align-items: center; gap: .3rem; }` },

  { id: 'appbar', test: /^al-appbar/, css: `
.al-appbar { display: flex; flex: none; align-items: center; gap: .6rem; min-height: 3.25rem; padding: .35rem .85rem; }
.al-appbar__title { flex: 1; min-width: 0; font-family: var(--al-font-display); font-size: 1.125rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.al-appbar__title--lg { font-size: 1.75rem; }
.al-appbar__btn { display: inline-grid; flex: none; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; background: transparent; color: var(--al-fg); border: 0; border-radius: 50%; }
.al-appbar__btn:hover { background: var(--al-surface-2); }` },

  { id: 'tabbar', test: /^al-tabbar/, css: `
.al-tabbar { display: grid; flex: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); padding: .45rem .4rem .2rem; background: var(--al-surface); border-top: var(--al-hair) solid var(--al-border); }
.al-tabbar__item { display: grid; justify-items: center; gap: .15rem; min-height: 2.75rem; padding: .25rem 0; font-size: .6875rem; font-weight: 600; line-height: 1.2; color: var(--al-muted); border-radius: var(--al-radius-sm); }
.al-tabbar__item[aria-current="page"] { color: var(--al-accent-ink); }` },

  { id: 'cell', test: /^al-(cell|list)/, css: `
.al-list { display: grid; }
.al-list > li + li { border-top: var(--al-hair) solid var(--al-border); }
.al-cell { display: flex; align-items: center; gap: .8rem; min-height: 3.5rem; padding: .7rem 1rem; color: inherit; }
.al-cell__body { flex: 1; min-width: 0; }
.al-cell__body b { display: block; font-size: .9375rem; font-weight: 600; line-height: 1.3; }
.al-cell__body small { display: block; font-size: .8125rem; line-height: 1.4; color: var(--al-muted); }
.al-cell__end { flex: none; font-size: .875rem; font-weight: 600; font-variant-numeric: tabular-nums; }` },

  { id: 'chip', test: /^al-chip/, css: `
.al-chip { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.25rem; padding: .35rem .85rem; font-size: .8125rem; font-weight: 600; line-height: 1.2; white-space: nowrap; color: var(--al-fg); background: var(--al-surface); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-chip); }
.al-chip--on { color: var(--al-accent-fg); background: var(--al-accent); border-color: transparent; }
.al-chips { display: flex; gap: .5rem; overflow-x: auto; padding: .15rem 1rem; scrollbar-width: none; }` },

  { id: 'sheet', test: /^al-sheet/, css: `
.al-sheet { display: grid; gap: .9rem; padding: .6rem 1.1rem 1.1rem; background: var(--al-surface); border-radius: calc(var(--al-radius) * 1.5) calc(var(--al-radius) * 1.5) 0 0; box-shadow: 0 -12px 32px -16px color-mix(in oklab, var(--al-fg) 35%, transparent); }
.al-sheet__grab { justify-self: center; width: 2.5rem; height: .28rem; border-radius: 999px; background: var(--al-border-strong); }` },

  { id: 'fab', test: /^al-fab/, css: `
.al-fab { display: inline-grid; place-items: center; width: 3.5rem; height: 3.5rem; padding: 0; color: var(--al-accent-fg); background: var(--al-btn-bg); border: 0; border-radius: calc(var(--al-radius) * 1.2); box-shadow: var(--al-shadow-lg); }` },

  { id: 'qr', test: /^al-qr/, css: `
.al-qr { display: block; width: 100%; height: auto; padding: .6rem; color: var(--al-fg); background: var(--al-surface); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); }` },
];
