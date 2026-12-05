// Colour helpers: hex <-> OKLCH, WCAG contrast, and a palette generator for the "brand colour" picker.

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export function parseHex(hex) {
  let s = String(hex).trim().replace(/^#/, '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
}
export const toHex = ([r, g, b]) => '#' + [r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
export const isHex = (s) => parseHex(s) !== null;
export const normHex = (s) => { const p = parseHex(s); return p ? toHex(p) : null; };

const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const delin = (c) => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function luminance(hex) {
  const [r, g, b] = parseHex(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
/** Black or white text, whichever reads better on the given background. */
export const readableOn = (bg) => (contrast(bg, '#ffffff') >= contrast(bg, '#0b0b0f') ? '#ffffff' : '#0b0b0f');

export function hexToOklch(hex) {
  const [r, g, b] = parseHex(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: L, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}

export function oklchToHex({ l, c, h }) {
  // Reduce chroma until the colour fits inside sRGB (gamut mapping by chroma search).
  const conv = (cc) => {
    const a = cc * Math.cos((h * Math.PI) / 180), b = cc * Math.sin((h * Math.PI) / 180);
    const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = l - 0.0894841775 * a - 1.291485548 * b;
    const L3 = l_ ** 3, M3 = m_ ** 3, S3 = s_ ** 3;
    return [4.0767416621 * L3 - 3.3077115913 * M3 + 0.2309699292 * S3, -1.2684380046 * L3 + 2.6097574011 * M3 - 0.3413193965 * S3, -0.0041960863 * L3 - 0.7034186147 * M3 + 1.707614701 * S3];
  };
  let cc = c, rgb = conv(cc);
  const ok = (v) => v.every((x) => x >= -0.0005 && x <= 1.0005);
  for (let i = 0; i < 24 && !ok(rgb); i++) { cc *= 0.92; rgb = conv(cc); }
  return toHex(rgb.map((x) => delin(clamp(x, 0, 1))));
}

export function mixHex(a, b, t) {
  const A = parseHex(a), B = parseHex(b);
  return toHex(A.map((v, i) => v + (B[i] - v) * t));
}

/** Nudge lightness of `hex` until it reaches `min` contrast against `against`. */
export function ensureContrast(hex, against, min) {
  if (contrast(hex, against) >= min) return hex;
  const { l, c, h } = hexToOklch(hex);
  const darkBg = luminance(against) < 0.4;
  let L = l;
  for (let i = 0; i < 60; i++) {
    L = clamp(L + (darkBg ? 0.01 : -0.01), 0, 1);
    const next = oklchToHex({ l: L, c, h });
    if (contrast(next, against) >= min) return next;
  }
  return darkBg ? '#ffffff' : '#000000';
}

export const HARMONIES = {
  analogous: 32, complementary: 180, triadic: 120, split: 150, mono: 0,
};

/**
 * Build a full palette from one brand colour. `base` is the current palette (to keep neutrals
 * from the chosen style); `tint` pulls neutrals slightly toward the brand hue.
 */
export function paletteFromBrand(brand, base, { harmony = 'analogous', tint = false, dark = false } = {}) {
  const b = hexToOklch(brand);
  const out = { ...base, accent: normHex(brand) };
  out.accentFg = readableOn(out.accent);
  const shift = HARMONIES[harmony] ?? 32;
  out.accent2 = harmony === 'mono'
    ? oklchToHex({ l: clamp(b.l + (dark ? -0.12 : 0.14), 0.2, 0.92), c: b.c * 0.8, h: b.h })
    : oklchToHex({ l: clamp(b.l, 0.45, 0.8), c: Math.max(b.c, 0.12), h: (b.h + shift) % 360 });
  if (tint) {
    const t = (hex, k) => { const o = hexToOklch(hex); return oklchToHex({ l: o.l, c: Math.min(0.03, Math.max(o.c, 0.012)) * k, h: b.h }); };
    out.bg = t(base.bg, 1); out.surface = t(base.surface, 1); out.border = t(base.border, 1.1); out.muted = ensureContrast(t(base.muted, 1), out.bg, 4.5); out.fg = t(base.fg, 0.5);
  }
  return out;
}
