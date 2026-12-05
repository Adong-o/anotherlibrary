// Real photographs for layouts that carry images.
// The catalog (photos.data.mjs) lists Unsplash photos by theme. Images are hotlinked from the Unsplash CDN, never copied,
// and every photo travels with its credit: a small "Photo: Name / Unsplash" label in the markup, a CREDITS.md in exported
// projects and a credits list in the editor. Users can remove or replace any photo, or paste their own image URL and credit.
import { h, walk } from './tree.mjs';
import { getCopy } from './copy.mjs';
import { SPECS } from './copy-industry.mjs';
import { PHOTO_ALT, PHOTO_DATA } from './photos.data.mjs';

export const UTM = 'utm_source=anotherlibrary&utm_medium=referral';
export const SOURCE = { name: 'Unsplash', url: `https://unsplash.com/?${UTM}`, license: 'Unsplash License', licenseUrl: 'https://unsplash.com/license' };

export const THEME_NAMES = {
  construction: 'Construction sites', architecture: 'Architecture', interior: 'Interiors', office: 'Offices and teams', renovation: 'Renovation', house: 'Houses',
  warehouse: 'Warehouses', roofing: 'Roofing', machinery: 'Heavy machinery', carpentry: 'Carpentry', welding: 'Welding and metalwork', landscaping: 'Landscaping',
  solar: 'Solar and energy', blueprint: 'Plans and drawings', skyline: 'City skylines', handshake: 'Handshakes and deals', coworking: 'Coworking', factory: 'Factories',
  trucks: 'Trucks and freight', restaurant: 'Restaurants', hotel: 'Hotels', gym: 'Gyms', dental: 'Dental and clinics', product: 'Products',
  portrait: 'People (portraits)',
  food: 'Food and dishes',
  cafe: 'Cafes and coffee',
  fashion: 'Fashion and clothing',
  travel: 'Travel and destinations',
  nature: 'Nature and mountains',
  workspace: 'Desks and laptops',
  gadgets: 'Gadgets and headphones',
  beauty: 'Beauty and skincare',
  wellness: 'Wellness and yoga',
  medical: 'Medical and care',
  school: 'Classrooms and learning',
  music: 'Music and live events',
  barber: 'Barbershops', salon: 'Hair salons', tattoo: 'Tattoo studios', spa: 'Spas and massage', bakery: 'Bakeries', bar: 'Bars and cocktails',
  wine: 'Wine and vineyards', vet: 'Pets and vets', wedding: 'Weddings', florist: 'Flowers and florists', photography: 'Photography studios',
  law: 'Law and legal', auto: 'Auto repair', cleaning: 'Cleaning', jewelry: 'Jewellery', gallery: 'Art galleries', kids: 'Kids and childcare',
  community: 'Community and volunteers', safari: 'Safari and wildlife', books: 'Books and bookshops', trades: 'Electricians and plumbers', farm: 'Farming', pottery: 'Pottery and ceramics',
};

/** Industries: which themes a site draws its photos from (the generator sets one; layouts only name a default theme). */
const BASE_INDUSTRIES = {
  construction: { name: 'Construction', themes: ['construction', 'machinery', 'architecture', 'blueprint', 'renovation'] },
  renovation: { name: 'Renovation and remodeling', themes: ['renovation', 'interior', 'carpentry', 'house'] },
  roofing: { name: 'Roofing', themes: ['roofing', 'house', 'construction'] },
  carpentry: { name: 'Carpentry and joinery', themes: ['carpentry', 'renovation', 'interior'] },
  metalwork: { name: 'Welding and fabrication', themes: ['welding', 'factory', 'machinery'] },
  landscaping: { name: 'Landscaping', themes: ['landscaping', 'house'] },
  solar: { name: 'Solar and energy', themes: ['solar', 'roofing', 'house'] },
  architecture: { name: 'Architecture and design', themes: ['architecture', 'interior', 'blueprint', 'skyline'] },
  realestate: { name: 'Real estate', themes: ['house', 'interior', 'architecture', 'skyline'] },
  logistics: { name: 'Logistics and freight', themes: ['trucks', 'warehouse', 'machinery'] },
  industrial: { name: 'Manufacturing', themes: ['factory', 'machinery', 'welding', 'warehouse'] },
  business: { name: 'Business and consulting', themes: ['office', 'coworking', 'handshake', 'skyline'] },
  restaurant: { name: 'Restaurant', themes: ['restaurant'] },
  hotel: { name: 'Hotel', themes: ['hotel', 'interior'] },
  fitness: { name: 'Gym and fitness', themes: ['gym'] },
  clinic: { name: 'Clinic and dental', themes: ['dental'] },
  shop: { name: 'Shop and products', themes: ['product'] },
};
/** Every industry with its own copy (copy-industry.mjs) also names its photo themes there. */
export const INDUSTRIES = { ...BASE_INDUSTRIES };
for (const [id, sp] of Object.entries(SPECS)) INDUSTRIES[id] = { name: sp.n, themes: sp.th };

/** "woodworking-tools-on-workshop-workbench-KKY0GrQPqVo" -> "Woodworking tools on workshop workbench" (falls back for id-only slugs). */
// Screen readers already say "image", so descriptions never repeat it ("photo of a barber" becomes "view of a barber").
const plain = (t) => t.replace(/\b(photo|photograph|picture|image)s? of\b/gi, 'view of').replace(/\s+for an? (photo|picture|photograph|image)s?\b/gi, '').replace(/\b(photo|photograph|picture|image)s?\b/gi, '').replace(/\s{2,}/g, ' ').trim();
function describe(slug, fallback) {
  if (slug.length > 12 && slug[slug.length - 12] === '-') {
    const s = plain(slug.slice(0, -12).replace(/-/g, ' ').trim());
    if (s) return s.charAt(0).toUpperCase() + s.slice(1);
  }
  return fallback;
}

/** Every catalog photo: { id, cdn, theme, by, slug, alt } */
export const PHOTOS = [];
const SEEN = new Set();
for (const [theme, text] of Object.entries(PHOTO_DATA)) {
  for (const line of text.trim().split('\n')) {
    const [cdn, by, slug] = line.split('|').map((s) => s.trim());
    if (!cdn || !by || !slug) continue;
    const id = cdn.split('-')[1] || cdn;
    PHOTOS.push({ id: SEEN.has(id) ? `${id}_${theme}` : id, cdn, theme, by, slug, alt: describe(slug, PHOTO_ALT[theme] || 'Photograph') });
    SEEN.add(id);
  }
}
const BY_ID = new Map(PHOTOS.map((p) => [p.id, p]));
const BY_CDN = new Map(PHOTOS.map((p) => [p.cdn, p]));
const BY_THEME = new Map();
for (const p of PHOTOS) { if (!BY_THEME.has(p.theme)) BY_THEME.set(p.theme, []); BY_THEME.get(p.theme).push(p); }

export const PHOTO_THEMES = [...BY_THEME.keys()].map((id) => ({ id, name: THEME_NAMES[id] || id, count: BY_THEME.get(id).length }));
export const photosOf = (theme) => BY_THEME.get(theme) || [];
export const photoById = (id) => BY_ID.get(id) || null;

/** https://images.unsplash.com/photo-... at width w */
export const photoUrl = (p, w = 1200, q = 70) => `https://images.unsplash.com/photo-${p.cdn}?auto=format&fit=crop&w=${w}&q=${q}`;
/** Square face crop for avatars. */
export const avatarUrl = (p, w = 128) => `https://images.unsplash.com/photo-${p.cdn}?auto=format&fit=crop&crop=faces&w=${w}&h=${w}&q=70`;
export const photoSrcset = (p, widths = [480, 800, 1200, 1800]) => widths.map((w) => `${photoUrl(p, w)} ${w}w`).join(', ');
export const creditOf = (p) => ({ by: p.by, page: `https://unsplash.com/photos/${p.slug}?${UTM}`, source: SOURCE.name, sourceUrl: SOURCE.url });

/**
 * The photos a slot may use. A slot names the theme it was designed for. When the site has an industry and that industry
 * does not include the slot's theme, the slot draws from the industry's photos instead (a roofing site never shows a
 * restaurant). Otherwise the slot's own theme is used.
 */
export function poolFor(theme) {
  const ind = INDUSTRIES[getCopy().industry];
  const themes = ind && !ind.themes.includes(theme) ? ind.themes : [theme];
  const list = themes.flatMap((t) => photosOf(t));
  return list.length ? list : PHOTOS;
}
export function pickPhoto(theme, n = 0) { const pool = poolFor(theme); return pool[((n % pool.length) + pool.length) % pool.length]; }

/** A picture description: where it is, what it shows, who to credit. Built from a catalog photo or from the user's own URL. */
export function picOf(p, { w = 1200 } = {}) {
  return { id: p.id, src: photoUrl(p, w), srcset: photoSrcset(p), alt: p.alt, ...creditOf(p) };
}
export function customPic({ url, alt = '', by = '', page = '', source = '', sourceUrl = '' }) {
  return { src: url, alt, by, page, source, sourceUrl };
}
/** Resolve an edit entry ({ id } for a catalog photo, or { url, alt, by, page, source, sourceUrl }) to a picture description. */
export function resolvePic(spec, w) {
  if (!spec) return null;
  if (spec.id) { const p = photoById(spec.id); if (p) return { ...picOf(p, { w }), ...(spec.alt ? { alt: spec.alt } : {}) }; }
  if (spec.url) return customPic(spec);
  return null;
}

const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
function creditKids(pic) {
  const src = pic.source ? h('span.al-photo__src', {}, ' / ', pic.sourceUrl ? link(pic.sourceUrl, pic.source) : pic.source) : null;
  if (pic.by) return ['Photo: ', pic.page ? link(pic.page, pic.by) : pic.by, src];
  if (pic.source) return ['Photo: ', pic.sourceUrl ? link(pic.sourceUrl, pic.source) : pic.source];
  return [];
}

/**
 * The <figure> every photo slot uses.
 * opts: ratio ('16 / 10'), sizes (img sizes attribute), cls (extra classes: al-photo--bg, --fill, --round), eager (above the fold).
 */
export function figure(pic, { ratio, sizes = '(min-width: 64rem) 50vw, 100vw', cls = '', eager = false } = {}) {
  const kids = creditKids(pic);
  return h(`figure.al-photo${cls ? '.' + cls.split(/\s+/).join('.') : ''}`, { style: ratio ? `--al-ratio: ${ratio}` : null },
    h('img', { src: pic.src, srcset: pic.srcset || null, sizes: pic.srcset ? sizes : null, alt: pic.alt || '', loading: eager ? 'eager' : 'lazy', decoding: 'async', fetchpriority: eager ? 'high' : null }),
    kids.length ? h('figcaption.al-photo__credit', {}, kids) : null);
}

/**
 * Put a photo in a layout. Pick by theme and position (n), or pass a catalog photo id.
 *   photo({ theme: 'construction', n: 0, ratio: '16 / 10' })
 */
export function photo({ theme = 'construction', n = 0, id, ...o } = {}) {
  const p = (id && photoById(id)) || pickPhoto(theme, n);
  return figure(picOf(p, { w: o.w || 1200 }), o);
}

/** Give an existing <figure.al-photo> a different picture (used by the editor). Returns a new node. */
export function swapFigure(fig, pic) {
  const img = fig.c.find((k) => k && k.t === 'img');
  const style = fig.a.style || '';
  const ratio = (/--al-ratio:\s*([^;]+)/.exec(style) || [])[1];
  const sizes = img && img.a.sizes;
  const cls = (fig.a.class || '').split(/\s+/).filter((c) => c && c !== 'al-photo').join(' ');
  const hide = /al-photo__credit--hide/.test(JSON.stringify(fig.c.find((k) => k && k.t === 'figcaption') || ''));
  const out = figure(pic, { ratio: ratio && ratio.trim(), sizes: sizes || undefined, cls, eager: !!(img && img.a.loading === 'eager') });
  if (hide) for (const k of out.c) if (k && k.t === 'figcaption') k.a.class += ' al-photo__credit--hide';
  return out;
}

/** The credit list for a tree: one row per photo. Works for catalog photos, pasted URLs and photos whose label was removed. */
export function creditsOf(tree) {
  const rows = []; const seen = new Set();
  walk(tree, (n) => {
    // avatars: a real portrait over the initials
    if (n.t === 'span' && /(^|[\s,])al-avatar([\s,]|$)/.test(String(n.a.class || ''))) {
      const im = n.c.find((k) => k && k.t === 'img'); if (!im) return;
      const cdn = (/images\.unsplash\.com\/photo-([\w-]+)/.exec(im.a.src || '') || [])[1];
      const cat = cdn && BY_CDN.get(cdn);
      if (cat && !seen.has(cdn)) { seen.add(cdn); rows.push({ src: photoUrl(cat, 400), alt: 'Portrait', ...creditOf(cat), catalog: true, avatar: true }); }
      return;
    }
    if (n.t !== 'figure' || !/(^|\s)al-photo(\s|$)/.test(n.a.class || '')) return;
    const img = n.c.find((k) => k && k.t === 'img'); if (!img) return;
    const src = img.a.src || '';
    if (seen.has(src)) return; seen.add(src);
    const cdn = (/images\.unsplash\.com\/photo-([\w-]+)/.exec(src) || [])[1];
    const cat = cdn && BY_CDN.get(cdn);
    if (cat) { rows.push({ src, alt: img.a.alt || cat.alt, ...creditOf(cat), catalog: true }); return; }
    const cap = n.c.find((k) => k && k.t === 'figcaption');
    const links = []; if (cap) walk(cap, (x) => { if (x.t === 'a') links.push({ href: x.a.href, text: (x.c[0] || '') + '' }); });
    rows.push({ src, alt: img.a.alt || '', by: (links[0] || {}).text || '', page: (links[0] || {}).href || '', source: (links[1] || {}).text || '', sourceUrl: (links[1] || {}).href || '', catalog: false });
  });
  return rows;
}

/** CREDITS.md for an exported project. */
export function creditsMarkdown(rows, { name = 'This project' } = {}) {
  if (!rows.length) return '';
  const lines = [`# Image credits`, '', `${name} uses photographs from Unsplash, hotlinked from their CDN. They are free to use under the [Unsplash License](${SOURCE.licenseUrl}). Credit the photographers where you can, and replace any photo with your own.`, ''];
  rows.forEach((r, i) => {
    const who = r.by ? (r.page ? `[${r.by}](${r.page})` : r.by) : 'Unknown';
    const from = r.source ? (r.sourceUrl ? `[${r.source}](${r.sourceUrl})` : r.source) : '';
    lines.push(`${i + 1}. ${r.alt ? r.alt + ' — ' : ''}${who}${from ? ' on ' + from : ''}  `, `   ${r.src}`);
  });
  return lines.join('\n') + '\n';
}
