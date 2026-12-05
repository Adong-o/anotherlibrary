// What the generator, the API and the CLI can start from. A preset is a list of FAMILY ids in page order; the generator picks one layout per family
// (the same family twice gives two different layouts, in the family's own order) and skips families that have no layouts yet,
// so presets grow by themselves as the library grows. Slop is never part of any preset or random pick.
import { LAYOUTS, FAMILIES, GROUPS, STYLES } from './build.mjs';
import { COLORWAYS } from '../styles/colorways.mjs';
import { FLAVORS } from './kit-flavors.mjs';
import { IND_COPY } from './copy-industry.mjs';

const pick = (arr, rnd = Math.random) => arr[Math.floor(rnd() * arr.length)];
function shuffle(arr, rnd = Math.random) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const P = (id, name, icon, blurb, sections, brands) => ({ id, name, icon, blurb, sections, brands });

export const WEB_PRESETS = [
  P('saas', 'SaaS product', 'rocket', 'Hero, proof, features, pricing and FAQ for a software product.',
    ['nav', 'hero', 'logos', 'features', 'steps', 'stats', 'pricing', 'testimonials', 'faq', 'cta', 'footer'], ['Lumen', 'Northwind', 'Pathlight', 'Quill', 'Fathom', 'Brightside', 'Tessera', 'Meridian']),
  { ...P('ai', 'AI product', 'sparkles', 'Product-led page with a bento of capabilities, agents and answers with sources.',
    ['nav', 'hero', 'logos', 'bento', 'features', 'steps', 'pricing', 'faq', 'cta', 'footer'], ['Synapse', 'Cortex', 'Nimbus', 'Halcyon', 'Mosaic', 'Relay']), industry: 'ai', copy: 'sample' },
  { ...P('devtool', 'Developer tool', 'terminal', 'Code first: install terminal, request and response, SDKs, changelog and status.',
    ['nav', 'hero', 'logos', 'developers', 'features', 'integrations', 'pricing', 'faq', 'cta', 'footer'], ['Forge', 'Kiln', 'Ledger', 'Packet', 'Rivet', 'Stack']), industry: 'devtool', copy: 'sample' },
  { ...P('fintech', 'Fintech or bank', 'landmark', 'Accounts, cards and payments: figures, pricing, proof and a calm, trustworthy page.',
    ['nav', 'hero', 'logos', 'features', 'stats', 'pricing', 'testimonials', 'faq', 'cta', 'footer'], ['Ledgerly', 'Penny', 'Vault', 'Harbor', 'Keystone', 'Tally']), industry: 'fintech', copy: 'sample' },
  P('shop', 'Online shop', 'shopping-bag', 'Collections, product grid, offers and reviews.',
    ['shop-nav', 'shop', 'shop-collections', 'shop-grid', 'shop-product', 'shop-offers', 'shop-reviews', 'shop-subscribe', 'shop-help', 'shop-cart', 'shop-footer'], ['Hearth & Co', 'Parcel', 'Wren Goods', 'Fieldnote', 'Loom Supply']),
  P('docs', 'Docs and product site', 'book-open', 'Developer docs landing with guides and FAQ.',
    ['nav', 'hero', 'developers', 'docs', 'faq', 'footer'], ['Ledger Docs', 'Kiln Guides', 'Rivet Handbook']),
  P('magazine', 'Blog or magazine', 'newspaper', 'Featured story, post grid and a newsletter.',
    ['nav', 'magazine', 'blog', 'newsletter', 'footer'], ['The Weekly Fold', 'Margin Notes', 'Field Journal']),
  P('appsite', 'Mobile app website', 'tablet-smartphone', 'Screens, features, reviews and download buttons.',
    ['appsite-nav', 'appsite', 'appsite-screens', 'appsite-features', 'appsite-reviews', 'appsite-download', 'appsite-faq', 'appsite-footer'], ['Tempo', 'Orbit', 'Pocketful', 'Nudge']),
  P('blank', 'Blank page', 'plus', 'Start empty and pick every section yourself.', [], ['My site']),
];

export const APP_PRESETS = [
  P('fitness-app', 'Fitness app', 'activity', 'Workouts, running, habits and sleep.', ['mobile-fitness', 'mobile-running', 'mobile-habits', 'mobile-sleep', 'mobile-health'], ['Stride', 'Pulse', 'Kinetic']),
  P('money-app', 'Money app', 'wallet', 'Balances, payments, cards and crypto.', ['mobile-finance', 'mobile-payroll', 'mobile-crypto', 'mobile-insurance'], ['Ledgerly', 'Penny', 'Vault']),
  P('food-app', 'Food and delivery', 'utensils', 'Browse, order and track.', ['mobile-food', 'mobile-recipes', 'mobile-grocery', 'mobile-parcels'], ['Basil', 'Crumb', 'Plated']),
  P('travel-app', 'Travel app', 'plane', 'Trips, flights, stays and transit.', ['mobile-travel', 'mobile-flights', 'mobile-booking', 'mobile-transit'], ['Wayfare', 'Roam', 'Tidewater']),
  P('social-app', 'Social and chat', 'message-circle', 'Feed, chat, dating and events.', ['mobile-social', 'mobile-chat', 'mobile-events', 'mobile-dating'], ['Circle', 'Hello', 'Gather']),
  P('media-app', 'Music and media', 'music', 'Listen, watch, read and play.', ['mobile-music', 'mobile-media', 'mobile-podcast', 'mobile-books'], ['Tempo', 'Reel', 'Marginalia']),
  P('work-app', 'Work and notes', 'briefcase', 'Tasks, notes, files and team.', ['mobile-work', 'mobile-notes', 'mobile-files', 'mobile-team'], ['Plot', 'Foldr', 'Tandem']),
  P('home-app', 'Smart home and cars', 'house', 'Devices, energy, EV charging and security.', ['mobile-smarthome', 'mobile-ev', 'mobile-security', 'mobile-weather'], ['Casa', 'Volt', 'Hearth']),
];

// ---- Kits: a whole site for one trade (a barbershop, a bakery, a law firm...). Each part of the page is filled by one of the trade's own designs.
/** The parts of a business page, in page order, and the design keys that can fill each (see src/layouts/_biz-flavors.mjs). */
export const KIT_ROLES = ['nav', 'hero', 'services', 'team', 'gallery', 'proof', 'book', 'visit', 'faq', 'cta', 'footer'];
export const ROLE_KEYS = {
  nav: ['nav-'], hero: ['hero-'], listings: ['search-'], services: ['menu-', 'index-', 'timetable-', 'itinerary-', 'bouquet-', 'gigs-', 'shelf-', 'triage-', 'day-'], team: ['team-'], gallery: ['gallery-', 'pin-', 'work-'],
  proof: ['proof-'], book: ['book-', 'quote-', 'give-'], visit: ['visit-', 'plan-'], faq: ['faq-'], cta: ['cta-'], footer: ['footer-'],
  // personal sites (the portfolio family): the parts a trade page does not have. Selected work is the "gallery" part (work-...).
  agenda: ['agenda-'],
  about: ['about-'], skills: ['skills-'], process: ['process-'], contact: ['contact-'], bio: ['bio-'], resume: ['resume-'],
};
/** The part of a page a design fills (nav, hero, services...), or '' for a design that stands alone in its family. */
export const roleOf = (layout) => Object.keys(ROLE_KEYS).find((r) => ROLE_KEYS[r].some((k) => layout.id.startsWith(`${layout.family}-${k}`))) || '';
/** The designs that could take this design's place on a page: the same family and the same part. */
export const sameRole = (layout) => { const r = roleOf(layout); return LAYOUTS.filter((l) => l.family === layout.family && roleOf(l) === r); };
const KIT_NAMES = {
  barber: 'Barbershop', salon: 'Hair salon', tattoo: 'Tattoo studio', wellness: 'Spa and wellness', yoga: 'Yoga studio', gym: 'Gym', vet: 'Vet clinic', cafe: 'Cafe', bakery: 'Bakery',
  restaurant: 'Restaurant', bar: 'Bar or brewery', winery: 'Winery', farm: 'Farm shop', clinic: 'Clinic', dental: 'Dentist', law: 'Law firm', accounting: 'Accountant', auto: 'Auto repair',
  cleaning: 'Cleaning service', trades: 'Plumber or electrician', agency: 'Creative agency', photography: 'Photographer', school: 'School or nursery', nonprofit: 'Nonprofit',
  wedding: 'Wedding planner', florist: 'Florist', jewelry: 'Jeweler', museum: 'Museum or gallery', craft: 'Pottery and craft studio', bookshop: 'Bookshop', outdoor: 'Safari and outdoors',
  travel: 'Travel agency', hospitality: 'Hotel', music: 'Band or musician',
  realestate: 'Estate agent', architecture: 'Architecture studio', consulting: 'Consultancy', insurance: 'Insurance broker', tutoring: 'Tutoring academy', pharmacy: 'Pharmacy',
  seniors: 'Care home', sports: 'Sports club', club: 'Community club', venue: 'Venue or coworking space', film: 'Film studio', logistics: 'Freight and delivery',
  energy: 'Solar installer', festival: 'Festival', university: 'University', conference: 'Conference',
};
/** Kits that belong beside the shop and the magazine, not with the local trades. */
const EVENT_KITS = new Set(['conference', 'festival']);
export const KIT_PRESETS = Object.keys(FLAVORS).map((fid) => {
  const fam = FAMILIES.find((f) => f.id === fid), fl = FLAVORS[fid], name = KIT_NAMES[fid] || (fam && fam.name) || fid;
  return {
    id: `kit-${fid}`, name, icon: (fam && fam.icon) || 'store', kit: true, family: fid, industry: fl.industry, look: fl.look, copy: 'sample', group: EVENT_KITS.has(fid) ? 'Shops, writing and events' : 'Local and service business',
    blurb: `A whole ${name.toLowerCase()} site with its own copy, photographs and pattern: hero, services, team, gallery, reviews, booking, map and questions.`,
    sections: (fl.roles || KIT_ROLES).map((role) => ({ family: fid, role })),
    brands: (IND_COPY[fl.industry] && IND_COPY[fl.industry].brands) || [name],
  };
});

// ---- Personal sites: the portfolio family's own designs, one per part of the page. A part with a chance below 1 is sometimes left out, so two
// sites differ in length as well as in design. "Link in bio" and "Online resume" are single designs that make a whole page on their own.
const personal = (id, name, icon, blurb, roles) => ({
  id, name, icon, blurb, kit: true, family: 'portfolio', industry: 'portfolio', copy: 'sample', look: { style: 'plain', mode: 'light' }, group: 'Personal sites',
  sections: roles.map((r) => (Array.isArray(r) ? { family: 'portfolio', role: r[0], chance: r[1] } : { family: 'portfolio', role: r })),
  brands: (IND_COPY.portfolio && IND_COPY.portfolio.brands) || ['Mara Ellis'],
});
export const PERSONAL_PRESETS = [
  personal('portfolio', 'Portfolio', 'folder-open', 'A whole personal site: hero, selected work, about, skills, process, reviews and a contact brief.', ['nav', 'hero', 'gallery', 'about', ['skills', 0.75], ['process', 0.75], 'proof', 'contact', 'footer']),
  personal('bio', 'Link in bio', 'link', 'One page of links for a social profile: photo, name, buttons and a line about booking.', ['bio']),
  personal('resume', 'Online resume', 'file-user', 'A one page resume that prints well: roles, skills, languages and how to reach you.', ['resume']),
];
const GROUP_OF = { saas: 'Software and products', ai: 'Software and products', devtool: 'Software and products', fintech: 'Software and products', docs: 'Software and products', appsite: 'Software and products', shop: 'Shops, writing and events', magazine: 'Shops, writing and events', blank: 'Start empty' };
const GROUP_ORDER = ['Software and products', 'Personal sites', 'Shops, writing and events', 'Local and service business', 'Start empty'];
for (const p of WEB_PRESETS) p.group = GROUP_OF[p.id] || 'Software and products';
WEB_PRESETS.splice(WEB_PRESETS.findIndex((p) => p.id === 'blank'), 0, ...PERSONAL_PRESETS, ...KIT_PRESETS);
WEB_PRESETS.sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group)); // stable: the order inside a group is kept, and the builder shows each heading once


/** Trade designs (barbershops, bakeries, law firms...) show their own words by default; everything else shows lorem ipsum. */
export const defaultCopy = (layout) => {
  const fam = layout && FAMILIES.find((f) => f.id === layout.family);
  return layout && (layout.industry || (fam && fam.industry)) ? 'sample' : 'lorem';
};

export const presetsFor = (kind) => (kind === 'app' ? APP_PRESETS : WEB_PRESETS);
export const getPreset = (id) => [...WEB_PRESETS, ...HIDDEN_PRESETS, ...APP_PRESETS].find((p) => p.id === id);

const order = new Map(LAYOUTS.map((l, i) => [l.id, i]));
export const layoutsOf = (family) => LAYOUTS.filter((l) => l.family === family);

/** One layout per listed family; skips families that have no layouts yet. Returns [{ layout }]. */
const roleLayouts = (family, role) => layoutsOf(family).filter((l) => (ROLE_KEYS[role] || []).some((p) => l.id.startsWith(`${family}-${p}`)));
function resolveKit(preset, rnd) {
  return preset.sections.flatMap(({ family, role, chance }) => {
    if (chance != null && rnd() > chance) return [];
    const pool = roleLayouts(family, role);
    if (!pool.length) return [];
    const sig = pool.filter((l) => ((FLAVORS[family] || {}).sig || []).some((k) => l.id === `${family}-${k}`));
    return [{ layout: (sig.length && rnd() < ((FLAVORS[family] || {}).sigChance ?? 0.34) ? pick(sig, rnd) : pick(pool, rnd)).id }];
  });
}
export function resolveSections(preset, rnd = Math.random) {
  if (preset.kit) return resolveKit(preset, rnd);
  const need = new Map();
  for (const f of preset.sections) need.set(f, (need.get(f) || 0) + 1);
  const chosen = new Map();
  for (const [f, n] of need) chosen.set(f, shuffle(layoutsOf(f), rnd).slice(0, n).sort((a, b) => order.get(a.id) - order.get(b.id)).map((l) => l.id));
  const seen = new Map();
  return preset.sections.flatMap((f) => { const i = seen.get(f) || 0; seen.set(f, i + 1); const id = (chosen.get(f) || [])[i]; return id ? [{ layout: id }] : []; });
}

/** The families a person can add by hand for this kind of project, grouped like the library: [{ group, families: [{ id, name, count }] }] */
export function catalog(kind) {
  return GROUPS.filter((g) => (kind === 'app' ? g.id === 'mobile' : g.id !== 'mobile')).map((g) => ({
    group: g,
    families: FAMILIES.filter((f) => f.group === g.id).map((f) => ({ id: f.id, name: f.name, count: layoutsOf(f.id).length })).filter((f) => f.count),
  })).filter((g) => g.families.length);
}

/** A whole random site: preset, name, sections, style, mode and colorway. Never the slop style (STYLES has none). */
export function randomSite({ kind = 'web', rnd = Math.random, preset: presetId } = {}) {
  const all = presetsFor(kind).filter((p) => p.id !== 'blank');
  const rich = all.filter((p) => resolveSections(p, () => 0.5).length >= 3);
  const preset = (presetId && getPreset(presetId)) || pick(rich.length ? rich : all, rnd);
  const look = preset.look && rnd() < 0.6 ? preset.look : null;
  return {
    preset: preset.id, industry: preset.industry || '', name: pick(preset.brands, rnd), sections: resolveSections(preset, rnd), copy: preset.copy || '',
    style: look ? look.style : pick(STYLES, rnd).id, mode: look ? look.mode : (rnd() < 0.68 ? 'light' : 'dark'), cw: rnd() < 0.6 ? pick(COLORWAYS, rnd).id : '',
  };
}

// ---- Readiness. A kind of site whose parts are not all designed yet would give a half empty page (a docs site with a header, a search hero and a footer).
// Until enough of its families have designs it stays out of the lists and out of "surprise me"; getPreset still finds it, so a direct link and the tests can use it.
export const READY_MIN = 6;
export const HIDDEN_PRESETS = [];
for (let i = WEB_PRESETS.length - 1; i >= 0; i--) {
  const p = WEB_PRESETS[i];
  if (!p.kit && p.id !== 'blank' && resolveSections(p, () => 0.5).length < READY_MIN) HIDDEN_PRESETS.unshift(...WEB_PRESETS.splice(i, 1));
}
