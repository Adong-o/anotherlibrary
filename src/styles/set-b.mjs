// Styles 7-12.

export default [
  {
    id: 'terminal', name: 'Terminal', tagline: 'Monospace, prompts and scan lines.',
    fonts: { display: 'JetBrains Mono', body: 'JetBrains Mono', mono: 'JetBrains Mono' },
    shape: { radius: '4px', radiusSm: '2px', radiusBtn: '4px', radiusChip: '4px' },
    type: { hWeight: '700', hTrack: '-0.04em', hLeading: '1.1' },
    fx: {
      shadow: 'none', shadowSm: 'none', shadowLg: '0 0 0 1px var(--al-border), 0 28px 60px -24px rgb(0 0 0 / .6)',
      backdrop: 'repeating-linear-gradient(0deg, color-mix(in oklab, var(--al-accent) 7%, transparent) 0 1px, transparent 1px 4px)',
    },
    light: { bg: '#f3f6f1', surface: '#ffffff', fg: '#14201a', muted: '#4b6054', border: '#cbd5cd', accent: '#0a7a38', accentFg: '#ffffff', accent2: '#9a5400' },
    dark: { bg: '#080d0a', surface: '#0e1511', fg: '#d3f2de', muted: '#86a995', border: '#1c2b22', accent: '#3df58a', accentFg: '#04120a', accent2: '#ffb454' },
    o: {
      type: '.al-h1::after { content: "_"; color: var(--al-accent); margin-inline-start: .05em; animation: blink 1.1s steps(1) infinite; } @keyframes blink { 50% { opacity: 0; } }',
      btn: '.al-btn { font-weight: 600; letter-spacing: -.01em; }',
      badge: '.al-badge { font-family: var(--al-font-mono); font-weight: 500; }',
    },
  },
  {
    id: 'soft', name: 'Soft', tagline: 'Pastel, pillowy and friendly.',
    fonts: { display: 'Outfit', body: 'Figtree', mono: 'DM Mono' },
    shape: { radius: '28px', radiusSm: '16px', radiusBtn: '999px', radiusChip: '999px' },
    type: { hWeight: '600', hTrack: '-0.025em', hLeading: '1.08' },
    fx: {
      shadow: '0 2px 0 color-mix(in oklab, var(--al-fg) 4%, transparent), 0 22px 40px -22px color-mix(in oklab, var(--al-accent) 38%, transparent)',
      shadowLg: '0 40px 70px -30px color-mix(in oklab, var(--al-accent) 45%, rgb(0 0 0 / .4))',
      btnShadow: '0 4px 0 color-mix(in oklab, var(--al-accent) 62%, black)',
      backdrop: 'radial-gradient(40% 42% at 8% 8%, color-mix(in oklab, var(--al-accent) 16%, transparent), transparent 70%), radial-gradient(36% 42% at 94% 24%, color-mix(in oklab, var(--al-accent-2) 18%, transparent), transparent 70%)',
    },
    light: { bg: '#fff6f1', surface: '#ffffff', fg: '#2a1f2d', muted: '#6a5a6e', border: '#f1dfe0', accent: '#d03a60', accentFg: '#ffffff', accent2: '#6f5ee6' },
    dark: { bg: '#1a1320', surface: '#241a2c', fg: '#fff0f4', muted: '#c9b3c8', border: '#3a2a43', accent: '#ff8aa6', accentFg: '#2a0f1a', accent2: '#a99bff' },
    o: {
      btn: '.al-btn--primary:active { transform: translateY(3px); box-shadow: 0 1px 0 color-mix(in oklab, var(--al-accent) 62%, black); } .al-btn--secondary { box-shadow: 0 3px 0 var(--al-border); }',
      card: '.al-card { box-shadow: var(--al-shadow); }',
    },
  },
  {
    id: 'neon', name: 'Neon', tagline: 'Cyber glow on a midnight grid.',
    fonts: { display: 'Unbounded', body: 'Geist', mono: 'Geist Mono' },
    shape: { radius: '14px', radiusSm: '8px', radiusBtn: '10px' },
    type: { hWeight: '600', hTrack: '-0.05em', hLeading: '1.08' },
    fx: {
      btnBg: 'linear-gradient(90deg, var(--al-accent), var(--al-accent-2))',
      btnShadow: '0 0 28px -4px color-mix(in oklab, var(--al-accent) 65%, transparent)',
      shadow: '0 0 0 1px color-mix(in oklab, var(--al-accent) 32%, transparent), 0 0 34px -12px color-mix(in oklab, var(--al-accent) 55%, transparent)',
      backdrop: 'radial-gradient(50% 40% at 50% 0%, color-mix(in oklab, var(--al-accent) 32%, transparent), transparent 70%), linear-gradient(color-mix(in oklab, var(--al-fg) 6%, transparent) 1px, transparent 1px) 0 0 / 48px 48px, linear-gradient(90deg, color-mix(in oklab, var(--al-fg) 6%, transparent) 1px, transparent 1px) 0 0 / 48px 48px',
    },
    light: { bg: '#fbf6ff', surface: '#ffffff', fg: '#1a0b2e', muted: '#5a4a78', border: '#e7d9fb', accent: '#b61fc8', accentFg: '#ffffff', accent2: '#0284c7' },
    dark: { bg: '#080512', surface: '#110c22', fg: '#f6eeff', muted: '#ac9ed2', border: '#2a1f4d', accent: '#e044ff', accentFg: '#12051c', accent2: '#22e3ff' },
    o: {
      btn: '.al-btn--primary:hover { box-shadow: 0 0 38px -2px color-mix(in oklab, var(--al-accent) 75%, transparent); }',
      badge: '.al-badge--accent { box-shadow: 0 0 18px -6px var(--al-accent); }',
    },
  },
  {
    id: 'bento', name: 'Bento', tagline: 'Big rounded tiles on a soft canvas.',
    fonts: { display: 'Geist', body: 'Geist', mono: 'Geist Mono' },
    shape: { radius: '28px', radiusSm: '14px', radiusBtn: '999px', radiusChip: '999px' },
    type: { hWeight: '600', hTrack: '-0.04em', hLeading: '1.03' },
    fx: {
      shadow: '0 1px 1px rgb(0 0 0 / .04), 0 2px 4px rgb(0 0 0 / .04), 0 14px 28px -14px rgb(0 0 0 / .12)',
      shadowLg: '0 2px 4px rgb(0 0 0 / .05), 0 40px 80px -30px rgb(0 0 0 / .35)',
      backdrop: 'none',
    },
    light: { bg: '#f1f1f3', surface: '#ffffff', fg: '#0b0b0f', muted: '#5b5b66', border: '#e3e3e8', accent: '#111113', accentFg: '#ffffff', accent2: '#2f63f0' },
    dark: { bg: '#09090b', surface: '#151518', fg: '#f4f4f6', muted: '#9a9aa6', border: '#25252a', accent: '#f4f4f6', accentFg: '#09090b', accent2: '#7399ff' },
    o: {
      card: '.al-card { padding: clamp(1.25rem, 1rem + 1.4vw, 2.25rem); } .al-card--interactive:hover { transform: translateY(-2px) scale(1.005); }',
      badge: '.al-badge--accent { background: var(--al-surface-2); color: var(--al-fg); border-color: transparent; }',
    },
  },
  {
    id: 'sunset', name: 'Sunset', tagline: 'Warm color blocks and heavy rounded type.',
    fonts: { display: 'Bricolage Grotesque', body: 'Schibsted Grotesk', mono: 'Geist Mono' },
    shape: { radius: '22px', radiusSm: '12px', radiusBtn: '999px', radiusChip: '999px' },
    type: { hWeight: '800', hTrack: '-0.045em', hLeading: '.98' },
    fx: {
      shadow: '0 0 0 1px color-mix(in oklab, var(--al-fg) 8%, transparent), 0 18px 36px -22px color-mix(in oklab, var(--al-accent) 45%, transparent)',
      backdrop: 'radial-gradient(80% 60% at 82% -6%, color-mix(in oklab, var(--al-accent-2) 38%, transparent), transparent 65%), radial-gradient(60% 50% at 0% 24%, color-mix(in oklab, var(--al-accent) 26%, transparent), transparent 65%)',
    },
    light: { bg: '#fff4ef', surface: '#ffffff', fg: '#2b1210', muted: '#7a4a44', border: '#f6d9cf', accent: '#f0521f', accentFg: '#2b1210', accent2: '#e0237a' , fx: { accentInk: 'color-mix(in oklab, var(--al-accent) 36%, var(--al-fg))' } },
    dark: { bg: '#1d0d12', surface: '#2a1219', fg: '#fff0e8', muted: '#d6a99e', border: '#46222b', accent: '#ff7a45', accentFg: '#220d06', accent2: '#ff4f9a' },
    o: { badge: '.al-badge--accent { background: var(--al-accent); color: var(--al-accent-fg); border-color: transparent; }' },
  },
  {
    id: 'grove', name: 'Grove', tagline: 'Organic greens with a friendly serif.',
    fonts: { display: 'Young Serif', body: 'Figtree', mono: 'DM Mono' },
    shape: { radius: '26px', radiusSm: '14px', radiusBtn: '999px', radiusChip: '999px' },
    type: { hWeight: '400', hTrack: '-0.015em', hLeading: '1.08' },
    fx: {
      shadow: '0 1px 0 color-mix(in oklab, var(--al-fg) 6%, transparent), 0 20px 36px -24px color-mix(in oklab, var(--al-accent) 45%, transparent)',
      backdrop: 'radial-gradient(60% 50% at 100% 0%, color-mix(in oklab, var(--al-accent) 16%, transparent), transparent 70%), radial-gradient(40% 40% at 0% 100%, color-mix(in oklab, var(--al-accent-2) 14%, transparent), transparent 70%)',
    },
    light: { bg: '#f4f8f1', surface: '#ffffff', fg: '#14291d', muted: '#4a6655', border: '#d9e6d8', accent: '#2a7449', accentFg: '#ffffff', accent2: '#b97709' },
    dark: { bg: '#0e1a13', surface: '#14241a', fg: '#e8f4e8', muted: '#9ab8a2', border: '#223a2a', accent: '#6fdc9c', accentFg: '#06180d', accent2: '#f2c26b' },
    o: { card: '.al-card { border-radius: var(--al-radius) var(--al-radius-sm) var(--al-radius) var(--al-radius-sm); }' },
  },
];
