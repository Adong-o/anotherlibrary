import { h } from './tree.mjs';
import ICONS from './icons.gen.mjs';

/** Inline Lucide icon. Sized by the .al-icon atom (1.25em) unless size is given in px. */
export function icon(name, opts = {}) {
  const els = ICONS[name];
  if (!els) throw new Error(`icon("${name}") is not in icons.gen.mjs. Run: npm run build (it scans for icon('name') calls).`);
  const size = opts.size || 20;
  return h('svg', {
    class: ['al-icon', opts.class].filter(Boolean).join(' '),
    width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true',
  }, els.map(([tag, attrs]) => h(tag, attrs)));
}
