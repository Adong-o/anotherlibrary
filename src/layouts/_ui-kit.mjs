// Shared helpers for the interface-element families (buttons, inputs, toggles, tabs...). Files that start with an underscore are not families.
import { h } from '../engine/tree.mjs';

/** Labeled rows of variants: [label, ...nodes]. `p` is the family class prefix (classes p-row, p-label, p-set). */
export const specRows = (p, list) => list.map(([label, ...kids]) => h(`div.${p}-row`, {}, h(`span.${p}-label`, {}, label), h(`div.${p}-set`, {}, kids)));
export const SPEC_CSS = (p, w = '46rem') => `
  display: grid; gap: clamp(1rem, 3vw, 1.75rem); width: min(100%, ${w});
  .${p}-row { display: grid; gap: .6rem; min-width: 0; }
  .${p}-label { font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--al-muted); }
  .${p}-set { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; min-width: 0; }
  @media (min-width: 40em) { .${p}-row { grid-template-columns: 7.5rem minmax(0, 1fr); align-items: center; gap: 1.25rem; } }
`;
/** Radio-driven panels, no JavaScript: show `panel[data-for=k]` while the radio with value k is checked. */
export const panelRules = (panel, keys) => keys.map((k) => `&:has(input[value="${k}"]:checked) ${panel}[data-for="${k}"] { display: block; }`).join('\n');
/** Visually hidden native control stretched over its label (keeps keyboard and screen reader behavior). */
export const OVERLAY_INPUT = 'position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer;';
