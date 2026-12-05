// Pure helpers shared by the core (HTTP, SDK local mode, CLI) and by the SDK's static JSON mode. No engine, no network, no state.
import { ApiError } from './errors.mjs';

export const str = (v) => (v === undefined || v === null ? '' : String(v).trim());
// eslint-disable-next-line no-control-regex
export const clean = (s) => String(s).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
export const clip = (s, n = 60) => (String(s).length > n ? `${String(s).slice(0, n)}...` : String(s));
export const flag = (v) => v === true || /^(1|true|yes|on)$/i.test(str(v));
export const given = (v) => v !== undefined && v !== null && v !== '';
export const intIn = (v, min, max, dflt, name) => {
  if (!given(v)) return dflt;
  const n = Number(v);
  if (!Number.isInteger(n) || n < min) throw new ApiError(400, 'invalid_parameter', `${name} must be a whole number from ${min} up.`);
  return Math.min(n, max);
};

export const words = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

/** How well a design matches the search words. 0 means at least one word is missing everywhere. */
export function score(it, ws) {
  const name = it.name.toLowerCase(), cat = (it.category || '').toLowerCase(), tags = (it.tags || []).join(' ').toLowerCase(), blurb = (it.blurb || '').toLowerCase(), parts = it.id.split('-');
  let total = 0;
  for (const w of ws) {
    let s = 0;
    if (parts.includes(w)) s = 6; else if (it.id.includes(w)) s = 4;
    if (name.includes(w)) s = Math.max(s, 5);
    if (tags.includes(w)) s = Math.max(s, 3);
    if (cat.includes(w)) s = Math.max(s, 2);
    if (blurb.includes(w)) s = Math.max(s, 1);
    if (!s) return 0;
    total += s;
  }
  return total;
}

/**
 * Filter design summaries and cut one page.
 * Filters: family, group, tag, q (every word must match), animated, phone. Page: limit and cursor (an offset, from the previous page's `next`).
 * Returns { total, count, limit, cursor, next, items }.
 */
export function pageOf(list, o = {}, { max = 200, dflt = 50 } = {}) {
  const family = str(o.family), group = str(o.group), tag = str(o.tag).toLowerCase(), ws = words(clip(clean(str(o.q)), 80));
  if (family) list = list.filter((x) => x.family === family);
  if (group) list = list.filter((x) => x.group === group);
  if (tag) list = list.filter((x) => (x.tags || []).includes(tag));
  if (given(o.animated)) list = list.filter((x) => x.animated === flag(o.animated));
  if (given(o.phone)) list = list.filter((x) => x.phone === flag(o.phone));
  if (ws.length) list = list.map((x) => [x, score(x, ws)]).filter((p) => p[1] > 0).sort((a, b) => b[1] - a[1]).map((p) => p[0]);
  const limit = intIn(o.limit, 1, max, dflt, 'limit'), from = intIn(o.cursor, 0, 1e9, 0, 'cursor');
  const items = list.slice(from, from + limit);
  return { total: list.length, count: items.length, limit, cursor: from ? String(from) : '', next: from + items.length < list.length ? String(from + items.length) : null, items };
}
