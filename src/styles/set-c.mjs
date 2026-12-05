// Styles 13-18.

export default [
  {
    id: 'marine', name: 'Marine', tagline: 'Cool blues, clean and confident.',
    fonts: { display: 'Manrope', body: 'Manrope', mono: 'JetBrains Mono' },
    shape: { radius: '14px', radiusSm: '8px', radiusBtn: '10px' },
    type: { hWeight: '800', hTrack: '-0.04em', hLeading: '1.05' },
    fx: {
      shadow: '0 1px 2px rgb(8 47 73 / .06), 0 12px 26px -14px rgb(8 47 73 / .22)',
      backdrop: 'linear-gradient(180deg, color-mix(in oklab, var(--al-accent) 11%, transparent), transparent 58%)',
    },
    light: { bg: '#f5fafc', surface: '#ffffff', fg: '#08283a', muted: '#456578', border: '#d6e6ee', accent: '#0a6cb0', accentFg: '#ffffff', accent2: '#0b8f8f' },
    dark: { bg: '#061a26', surface: '#0b2535', fg: '#e6f4fb', muted: '#93b6c9', border: '#17394d', accent: '#4cb8ff', accentFg: '#04202f', accent2: '#2dd4bf' },
    o: {},
  },
  {
    id: 'noir', name: 'Noir', tagline: 'Luxury dark with gold hairlines.',
    fonts: { display: 'Playfair Display', body: 'DM Sans', mono: 'DM Mono' },
    shape: { radius: '2px', radiusSm: '2px', radiusBtn: '2px', radiusChip: '2px' },
    type: { hWeight: '500', hTrack: '-0.02em', hLeading: '1.07' },
    fx: {
      shadow: 'none', shadowLg: '0 40px 80px -30px rgb(0 0 0 / .65)',
      backdrop: 'radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, var(--al-accent) 14%, transparent), transparent 70%)',
    },
    light: { bg: '#faf8f3', surface: '#ffffff', fg: '#17140f', muted: '#5c5546', border: '#e6dfd0', accent: '#85661c', accentFg: '#ffffff', accent2: '#5c4a2a' },
    dark: { bg: '#0c0b0a', surface: '#151311', fg: '#f3eee4', muted: '#a79f90', border: '#2c2822', accent: '#d4af6a', accentFg: '#1a1409', accent2: '#b0865a' },
    o: {
      card: '.al-card { border-color: color-mix(in oklab, var(--al-accent) 30%, var(--al-border)); }',
      btn: '.al-btn { letter-spacing: .02em; } .al-btn--secondary { --_bd: color-mix(in oklab, var(--al-accent) 55%, var(--al-border)); }',
    },
  },
  {
    id: 'sticker', name: 'Sticker', tagline: 'Chunky outlines, offset color and a playful tilt.',
    fonts: { display: 'Syne', body: 'Lexend', mono: 'Space Mono' },
    shape: { radius: '18px', radiusSm: '10px', radiusBtn: '14px', borderW: '2px', hair: '2px' },
    type: { hWeight: '800', hTrack: '-0.035em', hLeading: '1.02' },
    fx: {
      shadow: '4px 5px 0 var(--al-accent-2)', shadowSm: '2px 3px 0 var(--al-accent-2)', shadowLg: '8px 10px 0 var(--al-accent-2)',
      btnShadow: '3px 4px 0 var(--al-fg)', btnBorder: 'var(--al-fg)', backdrop: 'none',
    },
    light: { bg: '#e8f5ff', surface: '#ffffff', fg: '#14213d', muted: '#46557a', border: '#14213d', accent: '#ff5d8f', accentFg: '#14213d', accent2: '#ffcf33' , fx: { accentInk: 'color-mix(in oklab, var(--al-accent) 36%, var(--al-fg))' } },
    dark: { bg: '#101a33', surface: '#18254a', fg: '#fdf6e3', muted: '#b4bfdc', border: '#dcd6c4', accent: '#ff7aa5', accentFg: '#101a33', accent2: '#ffd84d' },
    o: {
      btn: '.al-btn:hover { transform: translate(-1px, -2px) rotate(-1deg); box-shadow: 5px 6px 0 var(--al-fg); filter: none; } .al-btn:active { transform: translate(2px, 3px); box-shadow: 0 0 0 var(--al-fg); } .al-btn--secondary, .al-btn--ghost { --_bd: var(--al-fg); } .al-btn--ghost { box-shadow: none; }',
      card: '.al-card--interactive:hover { transform: translate(-2px, -3px) rotate(-.5deg); }',
      badge: '.al-badge { border-color: var(--al-fg); } .al-badge--accent { background: var(--al-accent-2); color: var(--al-fg); border-color: var(--al-fg); }',
    },
  },
  {
    id: 'blueprint', name: 'Blueprint', tagline: 'Technical drawing: grids, dashes and mono labels.',
    fonts: { display: 'IBM Plex Mono', body: 'Instrument Sans', mono: 'IBM Plex Mono' },
    shape: { radius: '0px', radiusSm: '0px', radiusBtn: '0px', radiusChip: '0px' },
    type: { hWeight: '600', hTrack: '-0.05em', hLeading: '1.06' },
    fx: {
      shadow: 'none', shadowSm: 'none', shadowLg: '0 0 0 1px var(--al-border), 0 30px 60px -30px rgb(0 10 60 / .5)',
      backdrop: 'linear-gradient(color-mix(in oklab, var(--al-accent) 15%, transparent) 1px, transparent 1px) 0 0 / 32px 32px, linear-gradient(90deg, color-mix(in oklab, var(--al-accent) 15%, transparent) 1px, transparent 1px) 0 0 / 32px 32px',
    },
    light: { bg: '#f5f8ff', surface: '#ffffff', fg: '#0d2149', muted: '#44578a', border: '#b9c8ea', accent: '#1b4ad0', accentFg: '#ffffff', accent2: '#c2610a' },
    dark: { bg: '#0d2a66', surface: '#123488', fg: '#eaf1ff', muted: '#b3c7f3', border: '#4a6ab8', accent: '#ffd166', accentFg: '#0d2a66', accent2: '#8fd3ff' },
    o: {
      card: '.al-card { border-style: dashed; border-color: color-mix(in oklab, var(--al-accent) 40%, var(--al-border)); }',
      badge: '.al-badge { font-family: var(--al-font-mono); font-weight: 500; }',
    },
  },
  {
    id: 'frost', name: 'Frost', tagline: 'Frosted glass over a soft mesh gradient.',
    fonts: { display: 'Red Hat Display', body: 'Red Hat Display', mono: 'Geist Mono' },
    shape: { radius: '24px', radiusSm: '14px', radiusBtn: '14px' },
    type: { hWeight: '800', hTrack: '-0.035em', hLeading: '1.05' },
    fx: {
      shadow: '0 1px 0 rgb(255 255 255 / .5) inset, 0 24px 44px -24px rgb(30 40 110 / .3)',
      shadowLg: '0 1px 0 rgb(255 255 255 / .4) inset, 0 44px 80px -30px rgb(10 20 80 / .45)',
      backdrop: 'radial-gradient(46% 50% at 10% 8%, color-mix(in oklab, var(--al-accent) 30%, transparent), transparent 70%), radial-gradient(40% 45% at 92% 0%, color-mix(in oklab, var(--al-accent-2) 28%, transparent), transparent 70%), radial-gradient(50% 50% at 62% 100%, color-mix(in oklab, var(--al-accent) 16%, transparent), transparent 70%)',
    },
    light: { bg: '#edf1ff', surface: '#ffffff', fg: '#14183a', muted: '#4f557e', border: '#d3daf7', accent: '#2457e0', accentFg: '#ffffff', accent2: '#0f9a8b' },
    dark: { bg: '#0b1126', surface: '#162040', fg: '#eaf0ff', muted: '#a0b1de', border: '#2a3868', accent: '#6b95ff', accentFg: '#06112e', accent2: '#2dd4bf' },
    o: {
      card: '.al-card { background: color-mix(in oklab, var(--al-surface) 62%, transparent); backdrop-filter: blur(18px) saturate(1.4); border-color: color-mix(in oklab, var(--al-surface) 70%, var(--al-border)); }',
      badge: '.al-badge:not([class*="al-badge--"]) { background: color-mix(in oklab, var(--al-surface) 55%, transparent); backdrop-filter: blur(12px); }',
      mock: '.al-mock { background: color-mix(in oklab, var(--al-surface) 70%, transparent); backdrop-filter: blur(18px); }',
    },
  },
  {
    id: 'ember', name: 'Ember', tagline: 'Poster black, big serif display, one hot accent.',
    fonts: { display: 'Instrument Serif', body: 'Instrument Sans', mono: 'DM Mono' },
    shape: { radius: '6px', radiusSm: '4px', radiusBtn: '999px', radiusChip: '999px' },
    type: { hWeight: '400', hTrack: '-0.03em', hLeading: '.98' },
    fx: {
      shadow: 'none', shadowLg: '0 40px 80px -30px rgb(0 0 0 / .6)',
      backdrop: 'radial-gradient(70% 60% at 50% 112%, color-mix(in oklab, var(--al-accent) 36%, transparent), transparent 70%)',
    },
    light: { bg: '#f4f4f2', surface: '#ffffff', fg: '#111010', muted: '#5a5651', border: '#dcdad5', accent: '#d0430c', accentFg: '#ffffff', accent2: '#c77700' },
    dark: { bg: '#0b0a09', surface: '#161412', fg: '#f5f1ea', muted: '#aaa398', border: '#2a2623', accent: '#ff6a2b', accentFg: '#190a03', accent2: '#ffb347' },
    o: {
      type: '.al-h1 { font-size: clamp(3rem, 1.8rem + 6.4vw, 6.75rem); } .al-h2 { font-size: clamp(2.25rem, 1.5rem + 3.6vw, 4.5rem); } .al-h3 { font-size: clamp(1.5rem, 1.2rem + 1vw, 2.125rem); }',
      btn: '.al-btn { font-weight: 600; }',
    },
  },
];
