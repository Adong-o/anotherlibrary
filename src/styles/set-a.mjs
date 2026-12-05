// Styles 1-6. Each style = tokens (colors, type, shape, effects) + small overlay rules (`o`)
// keyed by atom id. Layouts never mention a style; they only use tokens and atoms.

export default [
  {
    id: 'plain', name: 'Plain', tagline: 'Quiet, neutral, built to disappear.',
    fonts: { display: 'Inter', body: 'Inter', mono: 'Geist Mono' },
    shape: { radius: '12px', radiusSm: '8px', radiusBtn: '8px' },
    type: { hWeight: '650', hTrack: '-0.03em', hLeading: '1.07' },
    fx: { shadow: '0 1px 2px rgb(16 24 40 / .05)', backdrop: 'none' },
    light: { bg: '#ffffff', surface: '#fbfbfc', fg: '#0f1419', muted: '#586274', border: '#e4e7ec', accent: '#2f5df0', accentFg: '#ffffff', accent2: '#0f8f94' },
    dark: { bg: '#0c0e12', surface: '#12151b', fg: '#eef1f6', muted: '#9aa4b6', border: '#232a35', accent: '#7b9bff', accentFg: '#0c0e12', accent2: '#3dd6c6' },
    o: {},
  },
  {
    id: 'pulse', name: 'Pulse', tagline: 'Saturated brand gradient with a soft glow.',
    fonts: { display: 'Plus Jakarta Sans', body: 'Plus Jakarta Sans', mono: 'Geist Mono' },
    shape: { radius: '18px', radiusSm: '10px', radiusBtn: '12px' },
    type: { hWeight: '800', hTrack: '-0.035em', hLeading: '1.05' },
    fx: {
      btnBg: 'linear-gradient(135deg, var(--al-accent), var(--al-accent-2))',
      btnShadow: '0 10px 24px -8px color-mix(in oklab, var(--al-accent) 60%, transparent)',
      shadow: '0 1px 2px rgb(20 10 60 / .05), 0 16px 36px -16px color-mix(in oklab, var(--al-accent) 32%, transparent)',
      backdrop: 'radial-gradient(70% 55% at 50% -12%, color-mix(in oklab, var(--al-accent) 22%, transparent), transparent 70%)',
    },
    light: { bg: '#fbfaff', surface: '#ffffff', fg: '#17142b', muted: '#5c5878', border: '#e6e3f5', accent: '#6439ff', accentFg: '#ffffff', accent2: '#d4287f' },
    dark: { bg: '#0e0b1f', surface: '#171330', fg: '#f3f1ff', muted: '#a9a4c9', border: '#2a2550', accent: '#7a52ff', accentFg: '#ffffff', accent2: '#d4287f' },
    o: { btn: '.al-btn--primary:hover { box-shadow: 0 14px 30px -8px color-mix(in oklab, var(--al-accent) 70%, transparent); transform: translateY(-1px); }' },
  },
  {
    id: 'aurora', name: 'Aurora', tagline: 'Glass panels and glowing gradients.',
    fonts: { display: 'Sora', body: 'Onest', mono: 'Geist Mono' },
    shape: { radius: '22px', radiusSm: '12px', radiusBtn: '14px' },
    type: { hWeight: '600', hTrack: '-0.04em', hLeading: '1.06' },
    fx: {
      btnBg: 'linear-gradient(135deg, var(--al-accent), var(--al-accent-2))',
      shadow: '0 0 0 1px color-mix(in oklab, var(--al-fg) 7%, transparent), 0 24px 50px -24px rgb(10 10 50 / .35)',
      backdrop: 'radial-gradient(60% 50% at 12% 0%, color-mix(in oklab, var(--al-accent) 36%, transparent), transparent 70%), radial-gradient(50% 45% at 92% 8%, color-mix(in oklab, var(--al-accent-2) 30%, transparent), transparent 70%)',
    },
    light: { bg: '#f5f6ff', surface: '#ffffff', fg: '#101230', muted: '#555a80', border: '#dfe2f7', accent: '#4a40e0', accentFg: '#ffffff', accent2: '#0b86a8' },
    dark: { bg: '#070816', surface: '#0f1129', fg: '#eef0ff', muted: '#9ea3cc', border: '#23264d', accent: '#8577ff', accentFg: '#070816', accent2: '#22d3ee' },
    o: {
      card: '.al-card { background: color-mix(in oklab, var(--al-surface) 72%, transparent); backdrop-filter: blur(14px) saturate(1.3); }',
      badge: '.al-badge:not([class*="al-badge--"]) { background: color-mix(in oklab, var(--al-surface) 60%, transparent); backdrop-filter: blur(10px); }',
    },
  },
  {
    id: 'brutal', name: 'Brutal', tagline: 'Thick borders, hard shadows, loud color.',
    fonts: { display: 'Space Grotesk', body: 'Space Grotesk', mono: 'Space Mono' },
    shape: { radius: '6px', radiusSm: '4px', radiusBtn: '6px', radiusChip: '6px', borderW: '3px', hair: '2px' },
    type: { hWeight: '700', hTrack: '-0.045em', hLeading: '1' },
    fx: {
      shadow: '6px 6px 0 var(--al-fg)', shadowSm: '3px 3px 0 var(--al-fg)', shadowLg: '10px 10px 0 var(--al-fg)',
      btnShadow: '4px 4px 0 var(--al-fg)', btnBorder: 'var(--al-fg)',
      backdrop: 'radial-gradient(color-mix(in oklab, var(--al-fg) 20%, transparent) 1.5px, transparent 2px) 0 0 / 22px 22px',
    },
    light: { bg: '#ebe6ff', surface: '#ffffff', fg: '#0a0a0a', muted: '#40404c', border: '#0a0a0a', accent: '#ff5c97', accentFg: '#0a0a0a', accent2: '#ffd23f' , fx: { accentInk: 'color-mix(in oklab, var(--al-accent) 36%, var(--al-fg))' } },
    dark: { bg: '#14121f', surface: '#1f1c30', fg: '#fffdf5', muted: '#bdb8d6', border: '#fffdf5', accent: '#ff6fa5', accentFg: '#14121f', accent2: '#ffd23f' },
    o: {
      btn: '.al-btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--al-fg); filter: none; } .al-btn:active { transform: translate(3px, 3px); box-shadow: 0 0 0 var(--al-fg); } .al-btn--secondary, .al-btn--ghost { --_bd: var(--al-fg); } .al-btn--ghost { box-shadow: none; }',
      card: '.al-card--interactive:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--al-fg); }',
      badge: '.al-badge { border-color: var(--al-fg); box-shadow: 2px 2px 0 var(--al-fg); } .al-badge--accent { background: var(--al-accent); color: var(--al-accent-fg); }',
    },
  },
  {
    id: 'editorial', name: 'Editorial', tagline: 'Serif headlines, hairline rules, generous measure.',
    fonts: { display: 'Fraunces', body: 'Hanken Grotesk', mono: 'DM Mono' },
    shape: { radius: '2px', radiusSm: '2px', radiusBtn: '2px', radiusChip: '2px' },
    type: { hWeight: '500', hTrack: '-0.025em', hLeading: '1.04' },
    fx: { shadow: 'none', shadowLg: '0 34px 60px -34px rgb(0 0 0 / .4)', backdrop: 'none' },
    light: { bg: '#fcfcfa', surface: '#ffffff', fg: '#161814', muted: '#575c52', border: '#dcddd6', accent: '#1f5f46', accentFg: '#ffffff', accent2: '#2f4f7f' },
    dark: { bg: '#121411', surface: '#191c17', fg: '#eef0e8', muted: '#a3a99a', border: '#2a2e27', accent: '#7fcf9f', accentFg: '#0e130f', accent2: '#8fb0e6' },
    o: {
      btn: '.al-btn { letter-spacing: .01em; }',
      card: '.al-card { border-width: 0; border-top: var(--al-hair) solid var(--al-fg); background: transparent; padding-inline: 0; } .al-card--flat { background: var(--al-surface-2); padding-inline: clamp(1.25rem, 1rem + 1vw, 2rem); }',
    },
  },
  {
    id: 'swiss', name: 'Swiss', tagline: 'Strict grid, heavy type, one loud red.',
    fonts: { display: 'Archivo', body: 'Archivo', mono: 'IBM Plex Mono' },
    shape: { radius: '0px', radiusSm: '0px', radiusBtn: '0px', radiusChip: '0px' },
    type: { hWeight: '800', hTrack: '-0.05em', hLeading: '.96' },
    fx: {
      shadow: 'none', shadowSm: 'none', shadowLg: '0 0 0 var(--al-border-w) var(--al-fg)',
      backdrop: 'repeating-linear-gradient(90deg, color-mix(in oklab, var(--al-fg) 8%, transparent) 0 1px, transparent 1px calc(100% / 12))',
    },
    light: { bg: '#f3f3f1', surface: '#ffffff', fg: '#0b0b0b', muted: '#525252', border: '#0b0b0b', accent: '#d90f1b', accentFg: '#ffffff', accent2: '#0b0b0b' },
    dark: { bg: '#0b0b0b', surface: '#151515', fg: '#f5f5f5', muted: '#a3a3a3', border: '#3b3b3b', accent: '#ff4237', accentFg: '#0b0b0b', accent2: '#f5f5f5' },
    o: {
      card: '.al-card { border-width: 0; border-top: 3px solid var(--al-fg); background: transparent; padding-inline: 0; } .al-card--flat { background: var(--al-surface-2); padding-inline: clamp(1.25rem, 1rem + 1vw, 2rem); }',
      btn: '.al-btn { font-weight: 700; letter-spacing: .01em; }',
      badge: '.al-badge--accent { background: var(--al-accent); color: var(--al-accent-fg); border-color: transparent; }',
    },
  },
];
