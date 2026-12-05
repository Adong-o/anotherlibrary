// Business kit registry: one set of designs per trade, each with its own pattern, icons, photographs and copy.
//
// The shared templates (_biz-hero, _biz-menu, _biz-people, _biz-show, _biz-visit, _biz-sig) write their classes as "bz-*".
// bizLayouts('barber') returns the designs of one family: classes and CSS are renamed to the family prefix, ids become
// "<family>-<template>", and the flavor decides the motif (a token-only pattern), the service icons, the brand mark,
// the photo themes and the copy (through the family's `industry`, see engine/copy-industry.mjs).
//
// To give a trade one more design of its own, add a template to _biz-sig.mjs and list its key in `sig` below.
import { FAMILIES } from './families.mjs';
import { walk } from '../engine/tree.mjs';
import hero from './_biz-hero.mjs';
import menu from './_biz-menu.mjs';
import people from './_biz-people.mjs';
import show from './_biz-show.mjs';
import visit from './_biz-visit.mjs';
import sig from './_biz-sig.mjs';
import estate from './_biz-estate.mjs';
import events from './_biz-events.mjs';

export const TEMPLATES = { ...hero, ...menu, ...people, ...show, ...visit, ...sig, ...estate, ...events };

import { FLAVORS, ROLE_ANCHOR, CORE, NO_GIFT_FAMILIES, GIFT_LINE } from '../engine/kit-flavors.mjs';

export { FLAVORS, ROLE_ANCHOR, CORE };

const CAPS = `
  .al-h1, .al-h2, .al-h3, .al-h4 { text-transform: uppercase; letter-spacing: .01em; }
  .al-btn { text-transform: uppercase; letter-spacing: .06em; }`;

const ren = (s, p) => String(s).replace(/\bbz-/g, `${p}-`);

/** The designs of one family (a key of FLAVORS). */
export function bizLayouts(fid) {
  const flavor = FLAVORS[fid];
  const fam = FAMILIES.find((f) => f.id === fid);
  if (!flavor || !fam) return [];
  const p = fam.prefix;
  const F = { p, fid, industry: flavor.industry, motif: flavor.motif, mark: flavor.mark, icons: flavor.icons, caps: !!flavor.caps, gift: GIFT_LINE[fid] || 'Give a gift card' };
  const keys = [...CORE.filter((k) => k !== 'cta-gift' || !NO_GIFT_FAMILIES.has(fid)), ...(flavor.sig || [])];
  const out = [];
  for (const key of keys) {
    const make = TEMPLATES[key];
    if (!make) continue;
    const lay = make(F);
    const role = key.split('-')[0];
    const suffix = ` Made for ${fam.name.toLowerCase()}.`;
    out.push({
      ...lay,
      id: `${fid}-${key}`,
      skeleton: key,
      blurb: lay.blurb.length + suffix.length <= 240 ? lay.blurb + suffix : lay.blurb,
      tags: [...new Set([...(lay.tags || []), fid])],
      anchor: ROLE_ANCHOR[role],
      industry: flavor.industry,
      build: (c) => { const t = lay.build(c); walk(t, (n) => { if (n.a && n.a.class) n.a.class = ren(n.a.class, p); }); return t; },
      css: ren(lay.css, p) + (flavor.caps ? ren(CAPS, p) : ''),
      ...(lay.motion ? { motion: ren(lay.motion, p) } : {}),
      ...(lay.optional ? { optional: lay.optional.map((x) => ren(x, p)) } : {}),
    });
  }
  return out;
}
