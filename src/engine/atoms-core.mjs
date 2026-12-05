// Shared building blocks. Every colour, radius, border, shadow and font comes from a token,
// so a style (or the user's colour pickers) restyles every layout at once.
// Each atom is only included in an export when its classes are actually used.
// CSS here is written for nesting under the component root (`.al-<id> { ... }`).

export const BASE = `
display: block;
position: relative;
isolation: isolate;
box-sizing: border-box;
background: var(--al-bg);
color: var(--al-fg);
font-family: var(--al-font-body);
font-size: 1rem;
line-height: 1.6;
-webkit-font-smoothing: antialiased;
text-rendering: optimizeLegibility;
*, *::before, *::after { box-sizing: border-box; }
h1, h2, h3, h4, h5, h6 { margin: 0; overflow-wrap: anywhere; font-family: var(--al-font-display); font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); line-height: var(--al-h-leading); text-wrap: balance; }
p { margin: 0; text-wrap: pretty; }
figure, blockquote, dl, dd { margin: 0; }
ul, ol { margin: 0; padding: 0; list-style: none; }
a { color: inherit; text-decoration: none; }
img, video { display: block; max-width: 100%; height: auto; }
svg { flex: none; }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 2px solid var(--al-accent); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
}
@media print {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}`;

export const ATOMS = [
  { id: 'layout', test: /^al-(container|section)/, css: `
.al-container { width: min(100% - 2 * var(--al-gutter), var(--al-max)); margin-inline: auto; position: relative; }
.al-container--narrow { --al-max: 48rem; }
.al-container--wide { --al-max: 86rem; }
.al-section { padding-block: var(--al-section-y); }` },

  { id: 'type', test: /^al-(h[1-4]|lead|muted|small|mono|kicker|grad-text|prose)/, css: `
.al-h1 { font-size: clamp(2.5rem, 1.5rem + 4.6vw, 4.75rem); text-transform: var(--al-h-transform, none); }
.al-h2 { font-size: clamp(1.875rem, 1.3rem + 2.6vw, 3.25rem); text-transform: var(--al-h-transform, none); }
.al-h3 { font-size: clamp(1.25rem, 1.1rem + .7vw, 1.625rem); }
.al-h4 { font-size: 1.125rem; line-height: 1.3; }
.al-lead { font-size: clamp(1.0625rem, .95rem + .5vw, 1.3125rem); line-height: 1.55; color: var(--al-muted); text-wrap: pretty; max-width: 62ch; }
.al-muted { color: var(--al-muted); }
.al-small { font-size: .875rem; line-height: 1.5; }
.al-mono { font-family: var(--al-font-mono); }
.al-kicker { font-size: .875rem; font-weight: 600; line-height: 1.2; color: var(--al-accent-ink); }
.al-grad-text { background: linear-gradient(100deg, var(--al-accent), var(--al-accent-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }` },

  { id: 'btn', test: /^al-btn/, css: `
.al-btn { --_bg: transparent; --_fg: var(--al-fg); --_bd: transparent;
  display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-height: 2.75rem; padding: .65rem 1.2rem;
  font-family: var(--al-font-body); font-size: .9375rem; font-weight: 600; line-height: 1.2; white-space: nowrap; text-decoration: none;
  background: var(--_bg); color: var(--_fg); border: var(--al-border-w) solid var(--_bd); border-radius: var(--al-radius-btn);
  box-shadow: var(--al-btn-shadow); cursor: pointer;
  transition: transform .15s ease, background-color .15s ease, border-color .15s ease, box-shadow .15s ease, filter .15s ease; }
.al-btn:hover { filter: brightness(1.07); }
.al-btn:active { transform: translateY(1px); }
.al-btn--primary { --_bg: var(--al-btn-bg); --_fg: var(--al-accent-fg); --_bd: var(--al-btn-border); }
.al-btn--secondary { --_bg: var(--al-surface); --_fg: var(--al-fg); --_bd: var(--al-border-strong); }
.al-btn--ghost { --_fg: var(--al-fg); box-shadow: none; }
.al-btn--ghost:hover { background: var(--al-surface-2); filter: none; }
.al-btn--soft { --_bg: var(--al-accent-soft); --_fg: var(--al-accent-ink); box-shadow: none; }
.al-btn--inverse { --_bg: var(--al-fg); --_fg: var(--al-bg); box-shadow: none; }
.al-btn--danger { --_bg: var(--al-danger); --_fg: #ffffff; --_bd: transparent; box-shadow: none; }
.al-btn--lg { min-height: 3.25rem; padding: .8rem 1.6rem; font-size: 1rem; }
.al-btn--sm { min-height: 2.25rem; padding: .4rem .9rem; font-size: .875rem; }
.al-btn--block { width: 100%; }
.al-btn--icon { padding: 0; width: 2.75rem; }
.al-btn--icon.al-btn--sm { width: 2.25rem; }` },

  { id: 'badge', test: /^al-(badge|chip|tag)/, css: `
.al-badge { display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .75rem; border-radius: var(--al-radius-chip); font-size: .8125rem; font-weight: 600; line-height: 1.2; background: var(--al-surface); color: var(--al-fg); border: var(--al-hair) solid var(--al-border-strong); }
.al-badge--accent { background: var(--al-accent-soft); color: var(--al-accent-ink); border-color: color-mix(in oklab, var(--al-accent) 28%, transparent); }
.al-badge--solid { background: var(--al-accent); color: var(--al-accent-fg); border-color: transparent; }
.al-badge--quiet { background: var(--al-surface-2); border-color: transparent; color: var(--al-muted); }
.al-badge--success { background: color-mix(in oklab, var(--al-success) 14%, var(--al-bg)); color: var(--al-success-ink); border-color: color-mix(in oklab, var(--al-success) 30%, transparent); }
.al-badge--warning { background: color-mix(in oklab, var(--al-warning) 14%, var(--al-bg)); color: var(--al-warning-ink); border-color: color-mix(in oklab, var(--al-warning) 30%, transparent); }
.al-badge--danger { background: color-mix(in oklab, var(--al-danger) 12%, var(--al-bg)); color: var(--al-danger-ink); border-color: color-mix(in oklab, var(--al-danger) 30%, transparent); }
.al-dot { width: .5rem; height: .5rem; border-radius: 50%; background: var(--al-accent); flex: none; }` },

  { id: 'card', test: /^al-card/, css: `
.al-card { position: relative; padding: clamp(1.25rem, 1rem + 1vw, 2rem); background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow); }
.al-card--flat { background: var(--al-surface-2); border-color: transparent; box-shadow: none; }
.al-card--outline { background: transparent; box-shadow: none; }
.al-card.al-card--accent { --al-muted: color-mix(in oklab, var(--al-accent-fg) 80%, var(--al-accent)); background: var(--al-btn-bg); color: var(--al-accent-fg); border-color: transparent; }
.al-card--interactive { transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
.al-card--interactive:hover { transform: translateY(-3px); border-color: var(--al-border-strong); }` },

  { id: 'form', test: /^al-(field|label|input|textarea|select|check|seg|inline-form|help)/, css: `
.al-field { display: grid; gap: .4rem; min-width: 0; }
.al-label { font-size: .875rem; font-weight: 600; }
.al-help { font-size: .8125rem; color: var(--al-muted); }
.al-input, .al-textarea, .al-select { width: 100%; min-height: 2.75rem; padding: .65rem .9rem; background: var(--al-surface); color: var(--al-fg); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); font-size: 1rem; line-height: 1.4; transition: border-color .15s ease, box-shadow .15s ease; }
.al-textarea { min-height: 7.5rem; resize: vertical; }
.al-input::placeholder, .al-textarea::placeholder { color: var(--al-muted); opacity: .9; }
.al-input:focus-visible, .al-textarea:focus-visible, .al-select:focus-visible { outline: none; border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-ring); }
.al-check { display: flex; align-items: flex-start; gap: .6rem; font-size: .9375rem; cursor: pointer; }
.al-check input { accent-color: var(--al-accent); width: 1.1rem; height: 1.1rem; margin: .22rem 0 0; flex: none; }
.al-inline-form { display: flex; flex-wrap: wrap; gap: .6rem; }
.al-inline-form .al-input { flex: 1 1 14rem; width: auto; }
.al-seg { display: inline-flex; gap: .25rem; padding: .25rem; background: var(--al-surface-2); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-btn); }
.al-seg label { position: relative; display: block; }
.al-seg input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.al-seg span { display: block; padding: .5rem 1rem; border-radius: max(calc(var(--al-radius-btn) - 4px), 0px); font-size: .875rem; font-weight: 600; color: var(--al-muted); transition: background-color .15s ease, color .15s ease; }
.al-seg input:checked + span { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
.al-seg input:focus-visible + span { outline: 2px solid var(--al-accent); outline-offset: 1px; }` },

  { id: 'link', test: /^al-link/, css: `
.al-link { display: inline-flex; align-items: center; gap: .35rem; font-weight: 600; color: var(--al-accent-ink); text-decoration: underline; text-decoration-color: color-mix(in oklab, var(--al-accent) 40%, transparent); text-underline-offset: .25em; transition: text-decoration-color .15s ease; }
.al-link:hover { text-decoration-color: currentColor; }
.al-link--plain { color: var(--al-muted); font-weight: 500; text-decoration: none; }
.al-link--plain:hover { color: var(--al-fg); }` },

  { id: 'icon', test: /^al-(icon|ico)/, css: `
.al-icon { display: inline-block; flex: none; vertical-align: -.2em; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.al-ico { display: inline-grid; place-items: center; flex: none; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); border: var(--al-hair) solid color-mix(in oklab, var(--al-accent) 22%, transparent); }
.al-ico--solid { background: var(--al-btn-bg); color: var(--al-accent-fg); border-color: transparent; }
.al-ico--round { border-radius: 50%; }
.al-ico--success { background: color-mix(in oklab, var(--al-success) 14%, var(--al-bg)); color: var(--al-success-ink); border-color: color-mix(in oklab, var(--al-success) 26%, transparent); }
.al-ico--warning { background: color-mix(in oklab, var(--al-warning) 14%, var(--al-bg)); color: var(--al-warning-ink); border-color: color-mix(in oklab, var(--al-warning) 26%, transparent); }
.al-ico--danger { background: color-mix(in oklab, var(--al-danger) 12%, var(--al-bg)); color: var(--al-danger-ink); border-color: color-mix(in oklab, var(--al-danger) 26%, transparent); }
.al-ico--lg { width: 3.5rem; height: 3.5rem; }` },

  { id: 'misc', test: /^al-(divider|kbd|sr|hr|list|check-list|stack)/, css: `
.al-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.al-divider { height: var(--al-hair); background: var(--al-border); border: 0; margin: 0; }
.al-kbd { display: inline-grid; place-items: center; min-width: 1.5rem; padding: .1rem .4rem; font: 600 .75rem/1.4 var(--al-font-mono); color: var(--al-muted); background: var(--al-surface-2); border: var(--al-hair) solid var(--al-border-strong); border-bottom-width: calc(var(--al-hair) + 1px); border-radius: 6px; }
.al-check-list { display: grid; gap: .7rem; }
.al-check-list li { display: flex; align-items: flex-start; gap: .65rem; font-size: .9375rem; }
.al-check-list .al-icon { margin-top: .2rem; color: var(--al-accent-ink); }` },
];
