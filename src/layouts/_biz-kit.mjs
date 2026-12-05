// Shared parts for the business kit layouts (barbershops, salons, cafes, clinics, studios...).
// Layout files in this folder write local classes as "bz-*"; _biz-flavors.mjs renames them to the family prefix
// and adds the flavor (motif, photo themes, which designs the industry gets).
import { PLACE } from '../engine/placeholders.mjs';
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';

export const brandName = () => (T.brand && T.brand !== 'Brand' ? T.brand : (D.brands[0] || 'Brand'));
export const firstName = (name) => String(name).split(' ').filter((w) => !/^(dr|mr|mrs|miss|ms|prof)\.?$/i.test(w))[0] || name;
export const money = (n) => (n ? `${D.cur}${Number(n).toLocaleString('en-US')}` : '');
export const mins = (m) => (!m ? '' : m >= 120 && m % 60 === 0 ? `${m / 60} hr` : `${m} min`);
export const bookBtn = (i = 0, cls = '') => h(`a.al-btn.al-btn--primary${cls}`, { href: '#book' }, D.cta(i), icon('arrow-right'));
export const linkBtn = (text, href, cls = '') => h(`a.al-btn.al-btn--secondary${cls}`, { href }, text);

/** Headline split into words so each can rise on its own. Explicit spaces keep React and Leptos output identical. */
export function words(text) {
  const out = [];
  String(text).split(' ').forEach((w, i, all) => { out.push(h('span.bz-w', {}, h('span', {}, w))); if (i < all.length - 1) out.push(' '); });
  return out;
}
/** nth-child delays for staggering a group. */
export const stagger = (sel, n = 8, step = 0.07, from = 0) =>
  Array.from({ length: n }, (_, i) => `${sel}:nth-child(${i + 1}) { animation-delay: ${(from + i * step).toFixed(2)}s; }`).join('\n  ') + `\n  ${sel}:nth-child(n + ${n + 1}) { animation-delay: ${(from + n * step).toFixed(2)}s; }`;

/** The pattern of each flavor: tokens only, so every style and colorway re-colors it. `step` is one seamless period, used to slide the pattern. */
export const MOTIFS = {
  pole: { bg: 'repeating-linear-gradient(-45deg, var(--al-accent) 0 .9rem, var(--al-surface) .9rem 1.8rem, var(--al-fg) 1.8rem 2.7rem, var(--al-surface) 2.7rem 3.6rem)', size: '5.0912rem 5.0912rem', step: '5.0912rem 0' },
  awning: { bg: 'repeating-linear-gradient(90deg, var(--al-accent) 0 2.25rem, var(--al-surface) 2.25rem 4.5rem)', size: '4.5rem 100%', step: '4.5rem 0' },
  check: { bg: 'conic-gradient(var(--al-fg) 25%, var(--al-surface) 0 50%, var(--al-fg) 0 75%, var(--al-surface) 0)', size: '3.2rem 3.2rem', step: '3.2rem 0' },
  dots: { bg: 'radial-gradient(circle at center, var(--al-accent) 0 .2rem, transparent .22rem)', size: '1.35rem 1.35rem', step: '1.35rem 0' },
  halftone: { bg: 'radial-gradient(circle at center, var(--al-fg) 0 .26rem, transparent .3rem)', size: '.9rem .9rem', step: '.9rem 0' },
  ripple: { bg: 'repeating-radial-gradient(circle at 50% 130%, transparent 0 1.1rem, color-mix(in oklab, var(--al-accent) 34%, transparent) 1.1rem 1.2rem)', size: 'auto', step: null },
  grid: { bg: 'linear-gradient(var(--al-border) 1px, transparent 1px), linear-gradient(90deg, var(--al-border) 1px, transparent 1px)', size: '2.5rem 2.5rem', step: '2.5rem 2.5rem' },
  hazard: { bg: 'repeating-linear-gradient(135deg, var(--al-accent) 0 1rem, var(--al-fg) 1rem 2rem)', size: '2.8284rem 2.8284rem', step: '2.8284rem 0' },
  rays: { bg: 'repeating-conic-gradient(from 0deg at 50% 100%, color-mix(in oklab, var(--al-accent) 24%, transparent) 0 6deg, transparent 6deg 12deg)', size: 'auto', step: null },
  lines: { bg: 'repeating-linear-gradient(90deg, var(--al-border-strong) 0 1px, transparent 1px 1.6rem)', size: '1.6rem 100%', step: '1.6rem 0' },
  scallop: { bg: 'radial-gradient(circle at 50% 0, var(--al-accent) 0 .9rem, transparent .95rem)', size: '1.9rem 1.9rem', step: '1.9rem 0' },
  waves: { bg: 'repeating-linear-gradient(180deg, color-mix(in oklab, var(--al-accent) 30%, transparent) 0 2px, transparent 2px .7rem)', size: '100% .7rem', step: '0 .7rem' },
};
const M = (kind) => MOTIFS[kind] || MOTIFS.lines;
export const motifRule = (kind) => `.bz-motif { background: ${M(kind).bg}; background-size: ${M(kind).size}; }`;
/** Motion for a band of the pattern: it slides one period per loop. */
export const motifMove = (kind, secs = 4) => (M(kind).step ? `@keyframes pat-move { to { background-position: ${M(kind).step}; } }\n  .bz-motif { animation: pat-move ${secs}s linear infinite; }` : '');
export const motif = () => h('div.bz-motif', { 'aria-hidden': 'true' });

/** Section heading used by most layouts. */
export const head = (kicker, title, lead, o = {}) => h('header', { class: ['bz-head', o.center && 'bz-head--center'] },
  kicker ? h('p.al-kicker', {}, kicker) : null,
  h('h2.al-h2', {}, title),
  lead ? h('p.al-lead', {}, lead) : null);
export const HEAD_CSS = `
  .bz-head { display: grid; gap: .85rem; max-width: 42rem; margin-bottom: clamp(2rem, 5vw, 3.25rem); }`;
/** Add next to HEAD_CSS for a heading made with { center: true }. */
export const HEAD_CENTER_CSS = `
  .bz-head--center { justify-items: center; margin-inline: auto; text-align: center; }`;

/** A ticker of the industry's words that scrolls in the animated copy and wraps as a row in the static one. */
export const ticker = (n = 6, sep = 'asterisk') => {
  const set = (hidden) => Array.from({ length: n }, (_, i) => h('span.bz-tick', hidden ? { 'aria-hidden': 'true' } : {}, D.word(i), icon(sep, { size: 18 })));
  return h('div.bz-ticker', {}, h('div.bz-ticker__in', {}, set(false), set(true)));
};
export const TICKER_CSS = `
  .bz-ticker { padding-block: 1rem; border-block: var(--al-hair) solid var(--al-border-strong); }
  .bz-ticker__in { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem 2rem; font: 600 clamp(1.1rem, .9rem + 1vw, 1.75rem)/1.2 var(--al-font-display); text-transform: uppercase; letter-spacing: .04em; }
  .bz-tick { display: inline-flex; align-items: center; gap: 2rem; white-space: nowrap; }
  .bz-tick .al-icon { color: var(--al-accent-ink); flex: none; }
  .bz-tick[aria-hidden] { display: none; }`;
export const TICKER_MOTION = `
  .bz-ticker { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
  .bz-ticker__in { flex-wrap: nowrap; justify-content: flex-start; gap: 2rem; width: max-content; animation: marquee 38s linear infinite; }
  .bz-tick[aria-hidden] { display: inline-flex; }`;

/** The two lines of a rating: the number, five stars and the review count. */
export const ratingLine = () => { const s = D.rating(); return h('p.bz-rating', {}, h('span.al-stars', { role: 'img', 'aria-label': '5 out of 5 stars' }, Array.from({ length: 5 }, () => icon('star', { size: 16 }))), h('b', {}, s.v), ' ', h('span.al-muted', {}, s.l)); };
export const RATING_CSS = `
  .bz-rating { display: inline-flex; flex-wrap: wrap; align-items: center; gap: .4rem .6rem; font-size: .9375rem; }
  .bz-rating .al-stars { color: var(--al-accent-ink); display: inline-flex; gap: .1rem; }`;

/** "Open now" chip: static copy of the first line of hours. */
export const openChip = () => h('span.bz-open', {}, h('span.bz-open__dot'), D.open.chip, h('span.al-muted', {}, D.open.chipTime));
export const OPEN_CSS = `
  .bz-open { display: inline-flex; align-items: center; gap: .55rem; padding: .4rem .85rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; font-size: .875rem; font-weight: 600; background: var(--al-surface); }
  .bz-open__dot { width: .55rem; height: .55rem; border-radius: 50%; background: var(--al-success); flex: none; }`;

export const ADDRESS = { line: PLACE.street, city: PLACE.city };
export const PHONE = { href: PLACE.phoneHref, text: PLACE.phoneText };
export const SLOTS = ['9:30', '10:15', '11:00', '1:45', '3:30', '4:15'];
/** Times that make sense for the trade: a dinner service does not take bookings at 9:30 in the morning. */
const SLOT_SETS = {
  restaurant: ['5:30', '6:15', '7:00', '7:45', '8:30', '9:15'], bar: ['6:00', '7:00', '8:00', '9:00', '10:00', '11:00'], cafe: ['8:00', '9:30', '11:00', '12:30', '2:00', '3:30'],
  winery: ['11:00', '12:30', '2:00', '3:30', '4:30', '5:30'], bakery: ['7:30', '8:30', '10:00', '12:00', '2:00', '4:00'], farm: ['9:00', '10:00', '11:00', '1:00', '2:00', '3:00'],
  fitness: ['6:00', '7:00', '9:30', '12:15', '5:30', '6:30'], yoga: ['7:00', '9:30', '12:00', '5:30', '6:30', '8:00'],
  music: ['6:30', '7:00', '7:30', '8:00', '9:00', '10:30'], bookstore: ['10:30', '12:00', '1:30', '3:00', '5:00', '6:30'], florist: ['9:00', '10:30', '12:00', '1:30', '3:00', '4:30'],
  gallery: ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'], safari: ['6:00', '6:30', '9:00', '11:00', '3:30', '4:30'], hotel: ['12:00', '1:00', '2:00', '3:00', '4:00', '6:00'],
  trades: ['8:00', '9:00', '10:30', '12:00', '2:00', '4:00'], cleaning: ['8:00', '9:00', '10:30', '12:00', '1:30', '3:00'], auto: ['7:30', '8:00', '9:00', '10:00', '12:00', '2:00'],
  school: ['9:00', '10:00', '11:00', '1:00', '2:00', '3:30'], nonprofit: ['9:00', '10:00', '12:00', '2:00', '5:30', '6:30'], wedding: ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'],
  photography: ['7:00', '9:00', '11:00', '2:00', '4:30', '6:00'], tattoo: ['11:00', '12:30', '2:00', '3:30', '5:00', '6:30'], craft: ['10:00', '11:30', '1:00', '2:30', '4:00', '6:00'],
  realestate: ['9:30', '11:00', '12:30', '2:00', '4:00', '6:00'], architecture: ['9:30', '11:00', '1:00', '2:30', '4:00', '5:30'], insurance: ['9:00', '10:30', '12:00', '1:30', '3:00', '4:30'],
  tutoring: ['3:30', '4:30', '5:30', '6:30', '7:30', '8:30'], pharmacy: ['9:00', '10:00', '11:30', '1:00', '3:00', '5:00'], seniors: ['10:00', '11:00', '12:00', '2:00', '3:00', '4:00'],
  sports: ['6:00', '6:30', '7:00', '7:30', '9:00', '10:00'], club: ['7:00', '7:30', '8:00', '10:00', '12:00', '2:00'], venue: ['9:00', '10:30', '12:00', '1:30', '3:00', '4:30'],
  conference: ['Both days', 'Thursday', 'Friday', 'Workshop day', 'Online'],
  logistics: ['8:00', '10:00', '12:00', '2:00', '4:00', '5:30'], solar: ['9:00', '10:30', '12:00', '1:30', '3:00', '4:30'], university: ['10:00', '11:00', '12:00', '1:00', '2:00', '3:00'],
};
export const slotsFor = (F) => SLOT_SETS[F.industry] || SLOTS;

/** What a trade calls the booking moments the shared templates mention: a restaurant has no "appointments", a bakery's bakers are not "free at 7:30".
 *  [ticket label, first card flag, card link, roster status, roster link, form kicker, form time label, form button]
 *  {t} is a time and {f} a first name; a null status reads "In today". */
const BOOKING = ['Next free times today', 'Most booked', 'Book this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred time', 'Send request'];
const VOCAB = {
  tattoo: ['Next free sessions', 'Most asked for', 'Ask about this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred time', 'Send request'],
  clinic: ['Next free appointments', 'Most booked', 'Book this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred time', 'Send request'],
  dental: ['Next free appointments', 'Most booked', 'Book this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred time', 'Send request'],
  vet: ['Next free appointments', 'Most booked', 'Book this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred time', 'Send request'],
  law: ['Next free calls today', 'Most asked about', 'Ask about this', 'Next free call {t}', 'Book a call with {f}', 'Free call', 'Preferred call time', 'Request a call'],
  accounting: ['Next free calls today', 'Most asked about', 'Ask about this', 'Next free call {t}', 'Book a call with {f}', 'Free call', 'Preferred call time', 'Request a call'],
  photography: ['Next free sessions', 'Most booked', 'Book this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred time', 'Send request'],
  auto: ['Drop-off times today', 'Most booked', 'Book this', 'Next free {t}', 'Book with {f}', 'Book', 'Preferred drop-off', 'Send request'],
  trades: ['Next free visits today', 'Most booked', 'Get a quote', 'Next free {t}', 'Book {f}', 'Book a visit', 'Preferred visit time', 'Request a visit'],
  cleaning: ['Next free visits today', 'Most booked', 'Get a quote', 'Next free {t}', 'Book {f}', 'Book a visit', 'Preferred visit time', 'Request a visit'],
  agency: ['Next free intro calls', 'Most chosen', 'Ask about this', 'Free to talk from {t}', 'Talk to {f}', 'Start', 'Preferred call time', 'Send request'],
  fitness: ['Next classes today', 'Most popular', 'Join a class', 'Teaches at {t}', 'See {f}’s classes', 'Book a class', 'Preferred class time', 'Book my place'],
  yoga: ['Next classes today', 'Most popular', 'Join a class', 'Teaches at {t}', 'See {f}’s classes', 'Book a class', 'Preferred class time', 'Book my place'],
  restaurant: ['Tables free tonight', 'House favourite', 'Reserve a table', null, 'Meet {f}', 'Reserve', 'Preferred time', 'Request a table'],
  bar: ['Tables free tonight', 'House favourite', 'Reserve a table', null, 'Meet {f}', 'Reserve', 'Preferred time', 'Request a table'],
  cafe: ['Tables free today', 'House favourite', 'Reserve a table', null, 'Meet {f}', 'Reserve', 'Preferred time', 'Request a table'],
  bakery: ['Pick-up times today', 'Most loved', 'Pre-order this', null, 'Meet {f}', 'Pre-order', 'Preferred pick-up time', 'Send my order'],
  winery: ['Tastings today', 'Most booked', 'Book a tasting', 'Pouring from {t}', 'Taste with {f}', 'Book a tasting', 'Preferred tasting time', 'Book my tasting'],
  farm: ['Farm visits today', 'Most loved', 'Order this', null, 'Meet {f}', 'Visit or order', 'Preferred visit time', 'Send my order'],
  florist: ['Collection times today', 'Most loved', 'Order this', null, 'Meet {f}', 'Order', 'Preferred collection time', 'Send my order'],
  jewelry: ['Next free viewings', 'Most loved', 'Ask about this', null, 'Meet {f}', 'Visit', 'Preferred viewing time', 'Request a viewing'],
  gallery: ['Tours today', 'Most visited', 'Plan a visit', 'Next tour {t}', 'Meet {f}', 'Visit', 'Preferred tour time', 'Book my visit'],
  craft: ['Workshops today', 'Most popular', 'Book a workshop', 'Teaches at {t}', 'Learn with {f}', 'Book a workshop', 'Preferred workshop time', 'Book my place'],
  bookstore: ['Events today', 'Staff pick', 'Ask about this', null, 'Ask {f}', 'Visit', 'Preferred time', 'Send message'],
  safari: ['Departures today', 'Most booked', 'Book this trip', 'Next out {t}', 'Go out with {f}', 'Book a trip', 'Preferred departure', 'Request a trip'],
  travel: ['Next free planning calls', 'Most booked', 'Plan this trip', 'Free to plan {t}', 'Plan with {f}', 'Plan a trip', 'Preferred call time', 'Request a plan'],
  hotel: ['Check-in times today', 'Most booked', 'Book this room', null, 'Meet {f}', 'Stay', 'Preferred arrival', 'Request a stay'],
  school: ['Tours today', 'Most popular', 'Ask about this', null, 'Meet {f}', 'Visit', 'Preferred tour time', 'Book a tour'],
  nonprofit: ['Volunteer sessions today', 'Most needed', 'Get involved', null, 'Meet {f}', 'Get involved', 'Preferred time', 'Send message'],
  wedding: ['Free consultation times', 'Most chosen', 'Ask about this', 'Free to meet {t}', 'Meet {f}', 'Enquire', 'Preferred consultation time', 'Send enquiry'],
  music: ['Sets tonight', 'Crowd favourite', 'Get tickets', 'Plays at {t}', 'Meet {f}', 'Tickets', 'Preferred time', 'Request tickets'],
  realestate: ['Viewings today', 'Most viewed', 'Book a viewing', 'Free to show {t}', 'Book a viewing with {f}', 'Viewing', 'Preferred viewing time', 'Request a viewing'],
  architecture: ['Next free meetings', 'Most asked about', 'Ask about this', 'Free to meet {t}', 'Meet {f}', 'First meeting', 'Preferred meeting time', 'Request a meeting'],
  consulting: ['Next free calls', 'Most asked about', 'Ask about this', 'Free to talk from {t}', 'Talk to {f}', 'Free call', 'Preferred call time', 'Request a call'],
  insurance: ['Next free calls today', 'Most asked about', 'Get a quote', 'Free to talk {t}', 'Talk to {f}', 'Quote', 'Preferred call time', 'Request a quote'],
  tutoring: ['Trial lessons today', 'Most popular', 'Book a trial', 'Teaches at {t}', 'Meet {f}', 'Free trial', 'Preferred lesson time', 'Book my trial'],
  pharmacy: ['Appointments today', 'Most booked', 'Book this', null, 'Ask {f}', 'Book', 'Preferred time', 'Send request'],
  seniors: ['Visiting times today', 'Most asked about', 'Ask about this', null, 'Meet {f}', 'Visit', 'Preferred visit time', 'Book a visit'],
  sports: ['Sessions today', 'Most popular', 'Join this', 'Coaches at {t}', 'Meet {f}', 'Join', 'Preferred session', 'Book a taster'],
  club: ['Meetings this week', 'Most popular', 'Come along', null, 'Meet {f}', 'Visit', 'Preferred evening', 'Send message'],
  venue: ['Tours today', 'Most booked', 'Book this space', null, 'Meet {f}', 'Book', 'Preferred tour time', 'Book a tour'],
  film: ['Next free intro calls', 'Most chosen', 'Ask about this', 'Free to talk {t}', 'Talk to {f}', 'Start', 'Preferred call time', 'Send request'],
  logistics: ['Collections today', 'Most booked', 'Get a price', null, 'Ask {f}', 'Book a collection', 'Preferred collection time', 'Request a collection'],
  solar: ['Survey slots this week', 'Most chosen', 'Get a quote', 'Free to survey {t}', 'Talk to {f}', 'Survey', 'Preferred survey time', 'Book my survey'],
  festival: ['Tickets left today', 'Best value', 'Get tickets', null, 'Meet {f}', 'Tickets', 'Preferred day', 'Request tickets'],
  conference: ['Choose your days', 'Most popular', 'Get tickets', null, 'Meet {f}', 'Tickets', 'Days you will attend', 'Request tickets'],
  university: ['Open day tours', 'Most visited', 'Ask about this', null, 'Meet {f}', 'Visit', 'Preferred open day', 'Book my place'],
};
/** Trades that show finished jobs say "Recent work"; a kitchen or a studio just has a gallery. */
const WORKY = new Set(['barber', 'salon', 'tattoo', 'auto', 'trades', 'cleaning', 'photography', 'wedding', 'florist', 'craft', 'agency', 'jewelry', 'architecture', 'film', 'solar']);
export function vocab(F) {
  const v = VOCAB[F.industry] || BOOKING;
  return { work: WORKY.has(F.industry) ? 'Recent work' : 'Gallery', slots: v[0], flag: v[1], go: v[2], next: (t) => (v[3] ? v[3].replace('{t}', t) : 'In today'), meet: (f) => v[4].replace('{f}', f), kick: v[5], pref: v[6], send: v[7], subject: v[7] === 'Send request' ? 'Booking request' : v[7] };
}

/** Word by word entrance for a headline built with words(). Lives in the motion string, so the static copy keeps plain inline words. */
export const wordMotion = (sel, step = 0.06, from = 0.05) => `
  ${sel} .bz-w { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .12em; margin-bottom: -.12em; }
  ${sel} .bz-w > span { display: inline-block; animation: word-up .85s cubic-bezier(.2, .75, .2, 1) both; }
  @keyframes word-up { from { translate: 0 110%; } }
  ${Array.from({ length: 12 }, (_, i) => `${sel} .bz-w:nth-child(${i + 1}) > span { animation-delay: ${(from + i * step).toFixed(2)}s; }`).join('\n  ')}
  ${sel} .bz-w:nth-child(n + 13) > span { animation-delay: ${(from + 12 * step).toFixed(2)}s; }`;

// ---- people: portraits that match the name's gender (the portrait pool alternates woman, man, woman, man...)
import { avatar } from '../engine/parts.mjs';
import { photo, photosOf } from '../engine/photos.mjs';
const FEM = new Set(('Amara Elise Zainab Mila Maya Neema Chloe Hannah Amelia Anika Imani Grace Hana Rosa Rina Wanjiru Fatima Aisha Lucia Elena Faith Emma Olivia Sophie Beth Catherine Sarah Amina Lena Lydia Fatuma Poppy Gwen Priya Nadia Amy Naomi Joyce Lucy Beatrice Rebecca Nora Ruth Linh Sasha Jess Joy Anita Esther Julia Alice Rachel Mercy Wendy Nia Pauline Marta Janet Mia Ayesha Zara Tamsin Odette Yara Susan Helen Kate Diana Carla Monica Irene Sabine Judith Margaret Vera Hilda Tara Dina Miriam Sofia Clara Nina Eva Lily Ada Maria Florence Jane Ann Anne Gloria Stella Mary Linda Betty Karen Zuri Asha Mrs Miss Ms').split(' '));
export const isFemale = (name) => { const w = String(name).split(' ').filter((x) => !/^(dr|mr|nurse|prof)\.?$/i.test(x)); return FEM.has(w[0]); };
const portraitIndex = (i) => { const f = isFemale(D.team(i).name); return (f ? 0 : 1) + 2 * Math.floor(i); };
/** Small round portrait of team member i, with their initials as the offline fallback. */
export function face(i, size = 'xl') { const t = D.team(i); const node = avatar(portraitIndex(i), size); node.c[0] = t.initials; return node; }
/** A large portrait photograph of team member i (a real person of the same gender as the name). */
export function portrait(i, o = {}) { const pool = photosOf('portrait'); const p = pool[portraitIndex(i) % pool.length]; return photo({ id: p.id, ...o }); }
