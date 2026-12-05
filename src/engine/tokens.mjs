import FONT_META from './fonts.gen.mjs';

export const COLOR_KEYS = ['bg', 'surface', 'fg', 'muted', 'border', 'accent', 'accentFg', 'accent2'];
export const COLOR_LABELS = {
  bg: 'Page background', surface: 'Cards and panels', fg: 'Text', muted: 'Secondary text',
  border: 'Borders', accent: 'Accent', accentFg: 'Text on accent', accent2: 'Second accent',
};

export const DEFAULTS = {
  radius: '14px', radiusSm: '8px', radiusBtn: '10px', radiusChip: '999px', borderW: '1px', hair: '1px',
  shadow: '0 1px 2px rgb(0 0 0 / .06), 0 6px 20px -6px rgb(0 0 0 / .10)',
  shadowSm: '0 1px 2px rgb(0 0 0 / .08)',
  shadowLg: '0 28px 64px -18px rgb(0 0 0 / .30), 0 4px 14px rgb(0 0 0 / .06)',
  btnShadow: 'none', btnBg: 'var(--al-accent)', btnBorder: 'transparent', backdrop: 'none',
  hWeight: '700', hTrack: '-0.025em', hLeading: '1.08', hTransform: 'none',
  gutter: 'clamp(1rem, 4vw, 2rem)', max: '72rem', sectionY: 'clamp(3.5rem, 9vw, 7rem)',
};

const SERIF = new Set(['Fraunces', 'Lora', 'Newsreader', 'Playfair Display', 'DM Serif Display', 'Gloock', 'Instrument Serif', 'Young Serif']);
const MONO = new Set(['Geist Mono', 'JetBrains Mono', 'DM Mono', 'IBM Plex Mono', 'Space Mono']);
export const fontKind = (f) => (SERIF.has(f) ? 'serif' : MONO.has(f) ? 'mono' : 'sans');
export const FONT_FAMILIES = Object.keys(FONT_META);
const FALLBACK = {
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  serif: 'ui-serif, Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};
export const stack = (family) => `"${family}", ${FALLBACK[fontKind(family)]}`;

const kebab = (k) => k.replace(/([A-Z])/g, '-$1').replace(/([a-z])(\d)/g, '$1-$2').toLowerCase();
export const cssVar = (k) => `--al-${kebab(k)}`;

const scalePx = (v, s) => (/^-?[\d.]+px$/.test(v) && parseFloat(v) < 100 ? `${Math.round(parseFloat(v) * s * 10) / 10}px` : v);

/** Resolve a style + mode + user overrides into a flat token object (camelCase keys). */
export function resolveTokens(style, mode, ov = {}) {
  const { fx: modeFx = {}, ...basePal } = style[mode];
  // ov.colors applies to both palettes; ov.byMode = { light: {...}, dark: {...} } lets a colorway keep its own accent in each mode.
  const pal = { ...basePal, ...((ov.byMode && ov.byMode[mode]) || {}), ...(ov.colors || {}) };
  const t = { ...DEFAULTS, ...style.shape, ...style.type, ...style.fx, ...modeFx, ...pal };
  const fonts = { ...style.fonts, ...(ov.fonts || {}) };
  t.fontDisplay = stack(fonts.display);
  t.fontBody = stack(fonts.body);
  t.fontMono = stack(fonts.mono || 'Geist Mono');
  t.fontSerif = FALLBACK.serif;
  const s = ov.radiusScale ?? 1;
  if (s !== 1) for (const k of ['radius', 'radiusSm', 'radiusBtn']) t[k] = scalePx(t[k], s);
  t._fontNames = { display: fonts.display, body: fonts.body, mono: fonts.mono || 'Geist Mono' };
  t._mode = mode;
  return t;
}

export const TOKEN_GROUPS = [
  ['Colors', ['bg', 'surface', 'fg', 'muted', 'border', 'accent', 'accentFg', 'accent2']],
  ['Type', ['fontDisplay', 'fontBody', 'fontMono', 'hWeight', 'hTrack', 'hLeading', 'hTransform']],
  ['Shape', ['radius', 'radiusSm', 'radiusBtn', 'radiusChip', 'borderW', 'hair']],
  ['Effects', ['shadow', 'shadowSm', 'shadowLg', 'btnShadow', 'btnBg', 'btnBorder', 'backdrop']],
  ['Layout', ['gutter', 'max', 'sectionY']],
];

export const DERIVED = {
  surface2: 'color-mix(in oklab, var(--al-fg) 5%, var(--al-bg))',
  borderStrong: 'color-mix(in oklab, var(--al-fg) 20%, var(--al-border))',
  accentSoft: 'color-mix(in oklab, var(--al-accent) 14%, var(--al-bg))',
  accentInk: 'color-mix(in oklab, var(--al-accent) 74%, var(--al-fg))',
  ring: 'color-mix(in oklab, var(--al-accent) 38%, transparent)',
  danger: '#d92d3f', success: '#168a4d', warning: '#b86e00',
  dangerInk: 'color-mix(in oklab, var(--al-danger) 68%, var(--al-fg))',
  successInk: 'color-mix(in oklab, var(--al-success) 68%, var(--al-fg))',
  warningInk: 'color-mix(in oklab, var(--al-warning) 68%, var(--al-fg))',
};

export function googleFontsUrl(families) {
  const parts = [...new Set(families)].map((f) => {
    const m = FONT_META[f];
    const name = encodeURIComponent(f).replace(/%20/g, '+');
    if (!m) return `family=${name}`;
    if (m.kind === 'variable') {
      const [lo, hi] = m.weights.split(' ').map(Number);
      return `family=${name}:wght@${Math.max(lo, 400)}..${Math.min(hi, 800)}`;
    }
    const ws = m.weights.split(',').filter((w) => /^\d+$/.test(w));
    return ws.length > 1 ? `family=${name}:wght@${ws.join(';')}` : `family=${name}`;
  });
  return `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`;
}
