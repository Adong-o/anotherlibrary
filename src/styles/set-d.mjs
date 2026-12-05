// Styles 19-24. Same format as set-a: tokens + small overlay rules (`o`) keyed by atom id.
const BEVEL_L = { shadow: 'inset -1px -1px 0 #3d3b35, inset 1px 1px 0 #ffffff, inset -2px -2px 0 #8a877d, inset 2px 2px 0 #e9e6dc', shadowSm: 'inset -1px -1px 0 #3d3b35, inset 1px 1px 0 #ffffff', shadowLg: 'inset -1px -1px 0 #3d3b35, inset 1px 1px 0 #ffffff, inset -2px -2px 0 #8a877d, inset 2px 2px 0 #e9e6dc, 6px 6px 0 rgb(0 0 0 / .22)', btnShadow: 'inset -1px -1px 0 #0a1840, inset 1px 1px 0 #6f8fd8, inset -2px -2px 0 #0a2260, inset 2px 2px 0 #3a5fb8' };
const BEVEL_D = { shadow: 'inset -1px -1px 0 #0d0d0b, inset 1px 1px 0 #6a6860, inset -2px -2px 0 #1a1a17, inset 2px 2px 0 #4a4943', shadowSm: 'inset -1px -1px 0 #0d0d0b, inset 1px 1px 0 #6a6860', shadowLg: 'inset -1px -1px 0 #0d0d0b, inset 1px 1px 0 #6a6860, inset -2px -2px 0 #1a1a17, inset 2px 2px 0 #4a4943, 6px 6px 0 rgb(0 0 0 / .5)', btnShadow: 'inset -1px -1px 0 #1b3468, inset 1px 1px 0 #c3d4ff, inset -2px -2px 0 #3a5fb8, inset 2px 2px 0 #9fb8f5' };

export default [
  {
    id: 'clay', name: 'Clay', tagline: 'Warm, tactile surfaces that look pressed from clay.',
    fonts: { display: 'Lexend', body: 'DM Sans', mono: 'DM Mono' },
    shape: { radius: '22px', radiusSm: '14px', radiusBtn: '16px' },
    type: { hWeight: '650', hTrack: '-0.03em', hLeading: '1.08' },
    fx: {
      shadow: 'inset 0 1px 0 rgb(255 255 255 / .75), 0 12px 26px -12px rgb(88 52 28 / .30), 0 2px 5px rgb(88 52 28 / .08)',
      shadowSm: 'inset 0 1px 0 rgb(255 255 255 / .7), 0 3px 8px -3px rgb(88 52 28 / .22)',
      shadowLg: 'inset 0 1px 0 rgb(255 255 255 / .75), 0 34px 60px -24px rgb(88 52 28 / .38), 0 4px 10px rgb(88 52 28 / .08)',
      btnShadow: 'inset 0 1px 0 rgb(255 255 255 / .35), 0 8px 16px -8px color-mix(in oklab, var(--al-accent) 70%, black)',
    },
    light: { bg: '#f3ebe3', surface: '#faf5ef', fg: '#2b2119', muted: '#6b5a4c', border: '#e1d3c5', accent: '#b0442a', accentFg: '#fffaf5', accent2: '#3d6b5e' },
    dark: { bg: '#1d1713', surface: '#272019', fg: '#f6ece2', muted: '#bba998', border: '#3a2f26', accent: '#e9805f', accentFg: '#1d1713', accent2: '#8dc4b0',
      fx: { shadow: 'inset 0 1px 0 rgb(255 255 255 / .06), 0 14px 28px -12px rgb(0 0 0 / .65)', shadowSm: 'inset 0 1px 0 rgb(255 255 255 / .05), 0 4px 10px -4px rgb(0 0 0 / .6)', shadowLg: 'inset 0 1px 0 rgb(255 255 255 / .06), 0 38px 64px -24px rgb(0 0 0 / .75)' } },
    o: { btn: '.al-btn:active { transform: translateY(1px); filter: brightness(.97); }' },
  },
  {
    id: 'paper', name: 'Paper', tagline: 'Newsprint, ink rules and one spot color.',
    fonts: { display: 'Gloock', body: 'Newsreader', mono: 'Space Mono' },
    shape: { radius: '0px', radiusSm: '0px', radiusBtn: '0px', radiusChip: '0px', borderW: '1px', hair: '1px' },
    type: { hWeight: '400', hTrack: '-0.01em', hLeading: '1.02' },
    fx: {
      shadow: '0 0 0 1px var(--al-border)', shadowSm: 'none', shadowLg: '0 0 0 1px var(--al-fg), 8px 8px 0 -1px color-mix(in oklab, var(--al-fg) 14%, transparent)',
      btnBorder: 'var(--al-fg)', btnShadow: 'none',
      backdrop: 'radial-gradient(color-mix(in oklab, var(--al-fg) 6%, transparent) .8px, transparent 1px) 0 0 / 5px 5px',
    },
    light: { bg: '#efe9dc', surface: '#f8f4ea', fg: '#16130f', muted: '#5a5247', border: '#b9ae98', accent: '#b72f14', accentFg: '#fff8ee', accent2: '#1e3a5f' },
    dark: { bg: '#15130f', surface: '#1d1a15', fg: '#f1ead9', muted: '#b4aa97', border: '#4a4338', accent: '#ff7a59', accentFg: '#15130f', accent2: '#8fb4e8' },
    o: { card: '.al-card { border-top: 3px solid var(--al-fg); }' },
  },
  {
    id: 'carbon', name: 'Carbon', tagline: 'Graphite, hairline borders and one signal lime.',
    fonts: { display: 'Hanken Grotesk', body: 'Hanken Grotesk', mono: 'JetBrains Mono' },
    shape: { radius: '8px', radiusSm: '5px', radiusBtn: '6px', radiusChip: '6px', borderW: '1px', hair: '1px' },
    type: { hWeight: '620', hTrack: '-0.045em', hLeading: '1.03' },
    fx: {
      shadow: '0 0 0 1px var(--al-border)', shadowSm: 'none', shadowLg: '0 28px 60px -22px rgb(0 0 0 / .45), 0 0 0 1px var(--al-border)',
      btnShadow: 'inset 0 1px 0 rgb(255 255 255 / .22)',
    },
    light: { bg: '#fafaf9', surface: '#ffffff', fg: '#0c0c0b', muted: '#5c5c57', border: '#e5e5e1', accent: '#3d6b00', accentFg: '#f7ffe8', accent2: '#0c0c0b' },
    dark: { bg: '#0b0b0a', surface: '#121211', fg: '#f2f2ee', muted: '#a3a39b', border: '#242421', accent: '#c6f432', accentFg: '#0b0b0a', accent2: '#f2f2ee' },
    o: {},
  },
  {
    id: 'sand', name: 'Sand', tagline: 'Calm sand tones, deep teal and a serif voice.',
    fonts: { display: 'Lora', body: 'Manrope', mono: 'Geist Mono' },
    shape: { radius: '16px', radiusSm: '10px', radiusBtn: '999px' },
    type: { hWeight: '500', hTrack: '-0.02em', hLeading: '1.1' },
    fx: { shadow: '0 1px 2px rgb(60 45 20 / .06), 0 16px 32px -20px rgb(60 45 20 / .28)', shadowSm: '0 1px 2px rgb(60 45 20 / .08)' },
    light: { bg: '#f6f0e6', surface: '#fcf9f3', fg: '#1f2a2c', muted: '#5b6a6b', border: '#e4d9c6', accent: '#0f5f68', accentFg: '#f6fbfa', accent2: '#c0613a' },
    dark: { bg: '#10191a', surface: '#162223', fg: '#eef3ef', muted: '#a2b4b1', border: '#25393a', accent: '#5fc3c9', accentFg: '#0a1213', accent2: '#e6925f' },
    o: {},
  },
  {
    id: 'bevel', name: 'Bevel', tagline: 'Flat gray desktop chrome with beveled edges.',
    fonts: { display: 'Archivo', body: 'Instrument Sans', mono: 'IBM Plex Mono' },
    shape: { radius: '0px', radiusSm: '0px', radiusBtn: '0px', radiusChip: '0px', borderW: '2px', hair: '1px' },
    type: { hWeight: '700', hTrack: '-0.01em', hLeading: '1.12' },
    fx: { ...BEVEL_L, btnBorder: 'transparent' },
    light: { bg: '#d4d0c4', surface: '#e9e6dc', fg: '#101010', muted: '#4a4a46', border: '#7a7870', accent: '#10307a', accentFg: '#ffffff', accent2: '#0a6a6a', fx: BEVEL_L },
    dark: { bg: '#262622', surface: '#33332e', fg: '#f0efe6', muted: '#b8b6a8', border: '#7c7a70', accent: '#7fa6ff', accentFg: '#0b0f1c', accent2: '#5fd4c4', fx: BEVEL_D },
    o: { btn: '.al-btn:active { transform: translate(1px, 1px); }' },
  },
  {
    id: 'citrus', name: 'Citrus', tagline: 'Sunny lemon canvas, deep green and chunky buttons.',
    fonts: { display: 'Red Hat Display', body: 'Onest', mono: 'DM Mono' },
    shape: { radius: '20px', radiusSm: '12px', radiusBtn: '14px' },
    type: { hWeight: '800', hTrack: '-0.04em', hLeading: '1.03' },
    fx: {
      shadow: '0 1px 0 rgb(29 92 46 / .08), 0 16px 30px -18px rgb(29 92 46 / .38)', shadowSm: '0 1px 0 rgb(29 92 46 / .1)',
      btnShadow: '0 5px 0 -1px color-mix(in oklab, var(--al-accent) 55%, black)',
    },
    light: { bg: '#fff9d6', surface: '#ffffff', fg: '#1b2410', muted: '#5a6240', border: '#ece4a6', accent: '#1d5c2e', accentFg: '#fffbe0', accent2: '#e0a100' },
    dark: { bg: '#14180c', surface: '#1d2314', fg: '#fbf6d9', muted: '#bfc09a', border: '#323a20', accent: '#ffe14d', accentFg: '#14180c', accent2: '#8ddc7a' },
    o: { btn: '.al-btn--primary:active { transform: translateY(3px); box-shadow: none; }' },
  },
];
