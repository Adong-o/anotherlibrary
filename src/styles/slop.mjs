// "Slop": what generic machine-made UI looks like, drawn on purpose as a view-only comparison. It is NOT part of STYLES, so it is never counted,
// never shown in the library, never used in a thumbnail, preview, preset or example, and every exporter, prompt and the API refuse it.
// This file is the look: purple to pink gradients, glass cards, glow, gradient headlines, emoji. The words and the markup tells are in
// src/engine/slop.mjs, and the website lists which tells a design shows. Tagline below is what the website prints.
export const SLOP_ID = 'slop';

export default {
  id: SLOP_ID, name: 'Slop', tagline: 'Gradients, glow, emoji and buzzwords. Look, learn, do not ship.', slop: true,
  fonts: { display: 'Inter', body: 'Inter', mono: 'Geist Mono' },
  shape: { radius: '28px', radiusSm: '16px', radiusBtn: '999px', radiusChip: '999px' },
  type: { hWeight: '800', hTrack: '-0.03em', hLeading: '1.08' },
  fx: {
    btnBg: 'linear-gradient(90deg, #7c3aed 0%, #ec4899 50%, #3b82f6 100%)',
    btnShadow: '0 0 36px rgb(168 85 247 / .65), 0 12px 30px -8px rgb(236 72 153 / .75)',
    shadow: '0 0 0 1px rgb(255 255 255 / .55), 0 0 64px -8px rgb(168 85 247 / .6)',
    shadowSm: '0 0 24px rgb(168 85 247 / .35)',
    shadowLg: '0 0 0 1px rgb(255 255 255 / .6), 0 0 120px -10px rgb(236 72 153 / .65)',
    backdrop: 'radial-gradient(50% 50% at 14% 8%, rgb(168 85 247 / .6), transparent 70%), radial-gradient(45% 45% at 88% 4%, rgb(236 72 153 / .55), transparent 70%), radial-gradient(60% 60% at 50% 100%, rgb(59 130 246 / .45), transparent 70%)',
  },
  light: { bg: '#f4eeff', surface: '#ffffff', fg: '#1b1038', muted: '#5b4f86', border: '#dccfff', accent: '#7c3aed', accentFg: '#ffffff', accent2: '#ec4899' },
  dark: { bg: '#0a0618', surface: '#150d33', fg: '#f6f1ff', muted: '#b6aae3', border: '#35266f', accent: '#a855f7', accentFg: '#ffffff', accent2: '#f472b6' },
  o: {
    '*': `
      & { position: relative; isolation: isolate; overflow-x: clip; }
      &::before { content: ""; position: absolute; z-index: -1; top: -12%; right: -10%; width: 55%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(closest-side, rgb(236 72 153 / .5), transparent); filter: blur(50px); pointer-events: none; animation: slop-float 9s ease-in-out infinite alternate; }
      & ::selection { background: #ec4899; color: #fff; }
      h1, h2, h3 { background: linear-gradient(90deg, #a855f7, #ec4899 50%, #38bdf8); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; text-wrap: balance; }
      h1::before, h2::before { content: "\\2728  "; -webkit-text-fill-color: initial; }
      .al-slop-emoji { font-size: 1.6rem; line-height: 1; font-style: normal; filter: drop-shadow(0 2px 6px rgb(0 0 0 / .3)); }
      @keyframes slop-float { to { transform: translate(-6%, 10%) scale(1.15); } }
    `,
    icon: '.al-ico { width: 3.25rem; height: 3.25rem; border: 0; border-radius: 1.15rem; background: linear-gradient(135deg, #8b5cf6, #ec4899); color: #fff; box-shadow: 0 12px 30px -8px rgb(168 85 247 / .9), 0 0 0 1px rgb(255 255 255 / .35) inset; transition: transform .3s; } .al-ico:hover { transform: rotate(-8deg) scale(1.14); }',
    card: '.al-card { background: color-mix(in oklab, var(--al-surface) 55%, transparent); -webkit-backdrop-filter: blur(22px) saturate(1.8); backdrop-filter: blur(22px) saturate(1.8); border: 1px solid rgb(255 255 255 / .45); transition: transform .35s, box-shadow .35s; } .al-card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 0 0 1px rgb(255 255 255 / .6), 0 0 90px -10px rgb(236 72 153 / .75); }',
    badge: '.al-badge { background: linear-gradient(90deg, rgb(168 85 247 / .2), rgb(236 72 153 / .2)); color: var(--al-fg); border: 1px solid rgb(168 85 247 / .5); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); font-weight: 650; box-shadow: 0 0 26px rgb(168 85 247 / .4); }',
    btn: '.al-btn--primary { background-size: 220% 100%; animation: slop-shift 3.5s ease-in-out infinite alternate; } .al-btn--primary:not(:has(svg))::after { content: "\\2192"; margin-left: .25em; } .al-btn--primary:hover { transform: scale(1.08) rotate(-1deg); } .al-btn:not(.al-btn--primary) { -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border-color: rgb(168 85 247 / .55); box-shadow: 0 0 24px rgb(168 85 247 / .3); } @keyframes slop-shift { to { background-position: 100% 0; } }',
    stars: '.al-stars { color: #fbbf24; filter: drop-shadow(0 0 6px rgb(251 191 36 / .7)); }',
    avatar: '.al-avatar { box-shadow: 0 0 0 2px var(--al-bg), 0 0 0 4px #a855f7, 0 0 22px rgb(236 72 153 / .6); }',
  },
};
