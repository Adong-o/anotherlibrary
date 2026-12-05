// Validates family modules and flattens them into one LAYOUTS list.
import { FAMILIES } from './families.mjs';

const famIds = new Set(FAMILIES.map((f) => f.id));

/** The category of a design id: the longest category id the id starts with ("dash-analytics-x" is dash-analytics, not dash). */
export const familyOf = (id) => [...famIds].filter((f) => id.startsWith(f + '-')).sort((a, b) => b.length - a.length)[0];

/** Adds the one-file-per-design contributions (src/layouts/contrib) to the family lists. */
export function mergeContrib(files, contrib, onError) {
  for (const l of contrib || []) {
    const fam = l && typeof l.id === 'string' ? familyOf(l.id) : null;
    if (!fam) { onError(`layouts/contrib: "${l && l.id}" must start with a category id (hero-, pricing-, ...)`); continue; }
    files[fam] = [...(files[fam] || []), l];
  }
  return files;
}

export function collect(files, onError) {
  const seen = new Set();
  const out = [];
  for (const [fam, list] of Object.entries(files)) {
    if (!famIds.has(fam)) { onError(`layouts/${fam}.mjs: unknown family`); continue; }
    for (const l of list) {
      const where = `layouts/${fam}.mjs "${l && l.id}"`;
      const problem =
        !l || typeof l.id !== 'string' ? 'layout has no id'
        : !/^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(l.id) || !l.id.startsWith(fam + '-') ? `id must be kebab-case and start with "${fam}-"`
        : seen.has(l.id) ? 'duplicate id'
        : typeof l.build !== 'function' || typeof l.css !== 'string' || !l.name ? 'needs name, build() and css'
        : l.motion !== undefined && typeof l.motion !== 'string' ? 'motion must be a CSS string'
        : l.author !== undefined && !(l.author && typeof l.author.name === 'string' && l.author.name.trim().length >= 2 && l.author.name.length <= 60 && (l.author.url === undefined || /^https:\/\/[^\s<>"']{4,200}$/.test(l.author.url))) ? 'author needs a name of 2 to 60 characters and, if given, an https url'
        : null;
      if (problem) { onError(`${where}: ${problem}`); continue; }
      seen.add(l.id);
      out.push({ tags: [], origin: 'compiled', blurb: '', ...l, family: fam });
    }
  }
  return out;
}
