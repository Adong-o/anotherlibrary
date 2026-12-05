// Curated colorways: accent families that recolor ANY style while the style keeps its own surfaces, type and shape.
// Pages import this API (keep it stable):
//   COLORWAYS                              [{ id, name, mood, light: { accent, accentFg, accent2 }, dark: { accent, accentFg, accent2 } }]
//   colorwayColors(id, mode, styleId?)     -> { accent, accentFg, accent2 }, ready to spread into overrides.colors.
//                                             With a styleId the accent is nudged until it passes the same checks as tools/audit-palettes.mjs against that
//                                             style (accent vs page background >= 3:1, text on accent >= 4.5:1, accent ink on the soft tint and on the page >= 4.5:1).
//   colorwayDefault()                      -> id of the colorway shown as "current" when none is chosen
// Colorways are tasteful on purpose: no neon rainbows, no generic purple-to-pink. The slop style never uses them.
import { STYLES } from './index.mjs';
import { contrast, ensureContrast, readableOn, mixHex } from '../engine/color.mjs';

const cw = (id, name, mood, l, d) => ({ id, name, mood, light: { accent: l[0], accentFg: l[1], accent2: l[2] }, dark: { accent: d[0], accentFg: d[1], accent2: d[2] } });

export const COLORWAYS = [
  cw('cobalt', 'Cobalt', 'cool', ['#2f5df0', '#ffffff', '#0f8f94'], ['#7b9bff', '#0c0e12', '#3dd6c6']),
  cw('ocean', 'Ocean', 'cool', ['#0a6cb0', '#ffffff', '#c25e12'], ['#4cb8ff', '#041420', '#ffb067']),
  cw('teal', 'Teal', 'cool', ['#0f766e', '#ffffff', '#b4531f'], ['#4fd1c5', '#04201d', '#f4a261']),
  cw('indigo', 'Indigo', 'cool', ['#3f4bd1', '#ffffff', '#a86a00'], ['#8c9bff', '#0c1033', '#f2c14e']),
  cw('slate-blue', 'Slate blue', 'cool', ['#344e7a', '#ffffff', '#b04a22'], ['#9db7e6', '#0d1626', '#f0a07a']),
  cw('sky', 'Sky', 'soft', ['#1a6fd1', '#ffffff', '#087a5c'], ['#7cc4ff', '#06182a', '#5ee2b8']),
  cw('cyan', 'Cyan', 'bold', ['#0e7490', '#ffffff', '#b8400a'], ['#22d3ee', '#021a20', '#fdba74']),
  cw('mint', 'Mint', 'soft', ['#0f8b6d', '#ffffff', '#5b4bc2'], ['#6ee7c0', '#032019', '#b9aaff']),
  cw('forest', 'Forest', 'natural', ['#1f7a52', '#ffffff', '#a86d12'], ['#4fd09a', '#06150d', '#e5b85c']),
  cw('emerald', 'Emerald', 'natural', ['#0b7a4b', '#ffffff', '#9a7410'], ['#3fe0a0', '#031a10', '#f2cf6b']),
  cw('moss', 'Moss', 'natural', ['#4b6a1d', '#ffffff', '#a04a18'], ['#b6d96a', '#10190a', '#f1a56e']),
  cw('sage', 'Sage', 'soft', ['#47745c', '#ffffff', '#a85d3e'], ['#a8d5bd', '#0d1a13', '#e9a98c']),
  cw('lime', 'Lime', 'bold', ['#3f7d00', '#ffffff', '#1f2937'], ['#b6f23b', '#0e1500', '#e5e7eb']),
  cw('sunrise', 'Sunrise', 'warm', ['#c2410c', '#ffffff', '#0e7490'], ['#ff8a4c', '#1a0a02', '#67e8f9']),
  cw('vermilion', 'Vermilion', 'warm', ['#d9441f', '#ffffff', '#1f6f5c'], ['#ff7a55', '#1a0d08', '#52c7a6']),
  cw('coral', 'Coral', 'warm', ['#c53d52', '#ffffff', '#1f6f78'], ['#ff8a9a', '#2a0a10', '#7fd6dc']),
  cw('terracotta', 'Terracotta', 'warm', ['#a8472b', '#ffffff', '#3e6b5c'], ['#e8896a', '#241008', '#9ad0bd']),
  cw('copper', 'Copper', 'warm', ['#9a4a1c', '#ffffff', '#2f6b6b'], ['#e49a62', '#1e0e04', '#7ec9c9']),
  cw('saffron', 'Saffron', 'warm', ['#a65f00', '#ffffff', '#1d4e89'], ['#ffbe3d', '#1f1400', '#8ab8f5']),
  cw('amber', 'Amber', 'warm', ['#b45309', '#ffffff', '#1d4ed8'], ['#fbbf24', '#1a1203', '#7dd3fc']),
  cw('gold', 'Gold', 'rich', ['#8a6a14', '#ffffff', '#1f3a5f'], ['#e6c46a', '#1c1604', '#9cb8e0']),
  cw('crimson', 'Crimson', 'bold', ['#b3122a', '#ffffff', '#1f2937'], ['#ff6b7f', '#2a0509', '#e5e7eb']),
  cw('rose', 'Rose', 'rich', ['#be185d', '#ffffff', '#0f766e'], ['#fb7fb0', '#2a0716', '#5eead4']),
  cw('burgundy', 'Burgundy', 'rich', ['#7a1f3d', '#ffffff', '#a8761a'], ['#e58aa8', '#2a0a14', '#f0cb7a']),
  cw('plum', 'Plum', 'rich', ['#7a2e6b', '#ffffff', '#b8501b'], ['#d68bc6', '#1c0a18', '#f0a373']),
  cw('mauve', 'Mauve', 'soft', ['#85467a', '#ffffff', '#38735f'], ['#d9a0cc', '#25101f', '#8fd1ba']),
  cw('lavender', 'Lavender', 'soft', ['#6250c0', '#ffffff', '#b04570'], ['#b6a6ff', '#150f33', '#ff9cbc']),
  cw('peach', 'Peach', 'soft', ['#b95a34', '#ffffff', '#5a5fa8'], ['#ffb08a', '#2a1206', '#b4b8f0']),
  cw('navy-gold', 'Navy and gold', 'rich', ['#1e3a8a', '#ffffff', '#a8761a'], ['#93b4ff', '#0b1330', '#f5d27a']),
  cw('ink', 'Ink', 'neutral', ['#111827', '#ffffff', '#2563eb'], ['#f3f4f6', '#0b0f19', '#93c5fd']),
  cw('stone', 'Stone', 'neutral', ['#44403c', '#ffffff', '#a8480a'], ['#d6d3d1', '#171412', '#fbbf24']),
  cw('graphite', 'Graphite', 'neutral', ['#18181b', '#ffffff', '#52525b'], ['#e4e4e7', '#09090b', '#a1a1aa']),
];

const byId = new Map(COLORWAYS.map((c) => [c.id, c]));
const styleById = new Map(STYLES.map((s) => [s.id, s]));
export const colorwayDefault = () => 'cobalt';

/** The same derived-color checks as tools/audit-palettes.mjs, for one accent against one style palette. */
export function accentChecks(p, accent, accentFg, accent2, gradient) {
  const pct = Number((/(\d+)%/.exec(p.fx?.accentInk || '') || [0, 74])[1]) / 100;
  const ink = mixHex(p.fg, accent, pct);
  const soft = mixHex(p.bg, accent, 0.14);
  const out = [
    ['accent on bg (UI)', contrast(accent, p.bg), 3],
    ['accentFg on accent', contrast(accentFg, accent), 4.5],
    ['accent-ink on accent-soft', contrast(ink, soft), 4.5],
    ['accent-ink on bg', contrast(ink, p.bg), 4.5],
  ];
  if (gradient) out.push(['accentFg on accent2', contrast(accentFg, accent2), 3]);
  return out;
}

export function colorwayColors(id, mode = 'light', styleId) {
  const c = byId.get(id);
  if (!c) return {};
  const m = mode === 'dark' ? 'dark' : 'light';
  const raw = c[m];
  const style = styleId ? styleById.get(styleId) : null;
  if (!style) return { ...raw };
  const p = style[m];
  const gradient = /accent-2/.test(style.fx?.btnBg || '');
  let accent = raw.accent, accentFg = raw.accentFg, accent2 = raw.accent2;
  for (const target of [3, 3.6, 4.2, 5, 6, 7.5, 10, 14]) {
    accent = contrast(raw.accent, p.bg) >= target ? raw.accent : ensureContrast(raw.accent, p.bg, target);
    accentFg = contrast(raw.accentFg, accent) >= 4.5 ? raw.accentFg : readableOn(accent);
    if (accentChecks(p, accent, accentFg, accent2, false).every(([, r, min]) => r + 1e-9 >= min)) break;
  }
  if (contrast(accent2, p.bg) < 3) accent2 = ensureContrast(accent2, p.bg, 3);
  if (gradient && contrast(accentFg, accent2) < 3) accent2 = ensureContrast(accent2, accentFg, 3);
  return { accent, accentFg, accent2 };
}
