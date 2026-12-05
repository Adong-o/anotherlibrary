import a from './set-a.mjs';
import b from './set-b.mjs';
import c from './set-c.mjs';
import d from './set-d.mjs';

export const STYLES = [...a, ...b, ...c, ...d];

// sanity: unique ids and complete palettes
const KEYS = ['bg', 'surface', 'fg', 'muted', 'border', 'accent', 'accentFg', 'accent2'];
const seen = new Set();
for (const s of STYLES) {
  if (seen.has(s.id)) throw new Error(`duplicate style id ${s.id}`);
  seen.add(s.id);
  for (const mode of ['light', 'dark']) for (const k of KEYS) if (!/^#[0-9a-f]{6}$/i.test(s[mode]?.[k] || '')) throw new Error(`style ${s.id} ${mode}.${k} must be a 6 digit hex`);
}
