// The data behind the business kits: which designs each trade gets, and how it looks. Plain data, no layout code,
// so the generator, the API and the CLI can read it without loading every design.

/** Anchor a template gives its section when a site is assembled, so "#book" and "#services" links land somewhere. */
export const ROLE_ANCHOR = { search: 'listings', menu: 'services', index: 'services', timetable: 'services', itinerary: 'services', bouquet: 'services', gigs: 'services', shelf: 'services', triage: 'services', day: 'services', give: 'book', agenda: 'gallery', pin: 'gallery', work: 'gallery', plan: 'visit', team: 'team', proof: 'reviews', gallery: 'gallery', visit: 'visit', book: 'book', quote: 'book', faq: 'faq' };

/** The shared set every trade gets, in the order of a page. */
export const CORE = [
  'nav-bar', 'nav-center',
  'hero-marquee', 'hero-stamp', 'hero-ticket', 'hero-curtain', 'hero-collage', 'hero-status', 'hero-stripes',
  'menu-ledger', 'menu-picker', 'menu-cards', 'menu-board', 'menu-flash', 'index-list',
  'team-roster', 'team-lineup', 'team-spotlight',
  'proof-wall', 'proof-marquee', 'proof-stats',
  'gallery-strip', 'gallery-mosaic', 'gallery-reel',
  'visit-hours', 'visit-strip', 'book-form', 'faq-two',
  'cta-marquee', 'cta-gift',
  'footer-wordmark', 'footer-cols',
];
export const NO_GIFT = new Set(['law', 'accounting', 'clinic', 'dental', 'vet', 'school', 'nonprofit', 'auto', 'trades', 'agency', 'cleaning',
  'realestate', 'architecture', 'consulting', 'insurance', 'pharmacy', 'seniors', 'club', 'venue', 'film', 'logistics', 'energy', 'university', 'conference']);

export const NO_GIFT_FAMILIES = NO_GIFT;

/** The headline of the gift card design, per trade. */
export const GIFT_LINE = {
  barber: 'Give someone a proper shave', salon: 'Give someone a morning in the chair', tattoo: 'Give someone their first piece', wellness: 'Give an hour of quiet',
  yoga: 'Give a month of classes', gym: 'Give a month of training', cafe: 'Give someone a round of coffee', bakery: 'Give a box of the good stuff',
  restaurant: 'Give a table for two', bar: 'Give someone a night out', winery: 'Give a tasting for two', farm: 'Give a season of vegetables',
  photography: 'Give a portrait session', wedding: 'Give a day of planning', florist: 'Give flowers that last the week', jewelry: 'Give something that lasts',
  museum: 'Give a year of visits', craft: 'Give a seat at the bench', bookshop: 'Give a stack of books', outdoor: 'Give a day in the wild',
  travel: 'Give a journey', hospitality: 'Give a night away', music: 'Give a night of live music',
  tutoring: 'Give a term of lessons', sports: 'Give a season of home matches', festival: 'Give a festival weekend',
};
const fl = (industry, motif, mark, icons, o = {}) => ({ industry, motif, mark, icons, ...o });

/** family id -> flavor. industry: copy and photo set. motif: pattern (see MOTIFS in _biz-kit). caps: uppercase headings and buttons.
 *  sig: extra designs only this trade gets. look: what the "kit" (a whole site) starts from. */
export const FLAVORS = {
  barber: fl('barber', 'pole', 'scissors', ['scissors', 'spray-can', 'flame', 'droplets', 'crown', 'user-round', 'sparkles', 'brush'], { caps: true, sig: ['hero-pole', 'book-chairs'], look: { style: 'noir', mode: 'dark' } }),
  salon: fl('salon', 'dots', 'sparkles', ['scissors', 'palette', 'sparkles', 'droplets', 'brush', 'flower-2', 'heart', 'gem'], { sig: ['book-treatments'], look: { style: 'soft', mode: 'light' } }),
  tattoo: fl('tattoo', 'halftone', 'pen-tool', ['pen-tool', 'flame', 'skull', 'eye', 'droplets', 'star', 'shield-check', 'sparkles'], { caps: true, sig: ['pin-wall'], look: { style: 'brutal', mode: 'dark' } }),
  wellness: fl('spa', 'ripple', 'flower-2', ['flower-2', 'droplets', 'leaf', 'sparkles', 'waves', 'sun', 'heart', 'moon'], { sig: ['book-treatments'], look: { style: 'soft', mode: 'light' } }),
  yoga: fl('yoga', 'ripple', 'flower-2', ['flower-2', 'sun', 'moon', 'leaf', 'wind', 'heart', 'waves', 'mountain'], { sig: ['timetable-week'], look: { style: 'sand', mode: 'light' } }),
  gym: fl('fitness', 'hazard', 'dumbbell', ['dumbbell', 'flame', 'timer', 'heart-pulse', 'trophy', 'zap', 'activity', 'users'], { caps: true, sig: ['timetable-week'], look: { style: 'carbon', mode: 'dark' } }),
  vet: fl('vet', 'dots', 'paw-print', ['paw-print', 'stethoscope', 'syringe', 'heart-pulse', 'bone', 'shield-check', 'scissors', 'pill'], { sig: ['triage-picker'], look: { style: 'clay', mode: 'light' } }),
  cafe: fl('cafe', 'check', 'coffee', ['coffee', 'croissant', 'cake-slice', 'milk', 'sandwich', 'leaf', 'cup-soda', 'wheat'], { sig: ['book-table', 'day-board'], look: { style: 'paper', mode: 'light' } }),
  bakery: fl('bakery', 'scallop', 'croissant', ['croissant', 'wheat', 'cake', 'cookie', 'cake-slice', 'sandwich', 'flame', 'heart'], { sig: ['day-board'], look: { style: 'clay', mode: 'light' } }),
  restaurant: fl('restaurant', 'awning', 'utensils', ['utensils', 'chef-hat', 'flame', 'wine', 'fish', 'salad', 'soup', 'cake-slice'], { sig: ['book-table'], look: { style: 'editorial', mode: 'light' } }),
  bar: fl('bar', 'check', 'beer', ['beer', 'wine', 'martini', 'glass-water', 'music', 'flame', 'star', 'users'], { sig: ['book-table'], caps: true, look: { style: 'neon', mode: 'dark' } }),
  winery: fl('winery', 'lines', 'wine', ['wine', 'grape', 'sun', 'leaf', 'map', 'utensils', 'star', 'mountain'], { sig: ['book-table', 'plan-rooms'], look: { style: 'editorial', mode: 'dark' } }),
  farm: fl('farm', 'lines', 'wheat', ['wheat', 'carrot', 'egg', 'apple', 'tractor', 'sun', 'leaf', 'shopping-basket'], { sig: ['day-board'], look: { style: 'grove', mode: 'light' } }),
  clinic: fl('clinic', 'grid', 'stethoscope', ['stethoscope', 'heart-pulse', 'pill', 'syringe', 'activity', 'baby', 'eye', 'shield-check'], { sig: ['triage-picker'], look: { style: 'swiss', mode: 'light' } }),
  dental: fl('dental', 'dots', 'smile', ['smile', 'sparkles', 'shield-check', 'heart-pulse', 'star', 'baby', 'clock', 'syringe'], { sig: ['triage-picker'], look: { style: 'frost', mode: 'light' } }),
  law: fl('law', 'lines', 'scale', ['scale', 'gavel', 'briefcase', 'file-text', 'shield-check', 'users', 'landmark', 'handshake'], { sig: ['triage-picker'], look: { style: 'editorial', mode: 'light' } }),
  accounting: fl('accounting', 'grid', 'calculator', ['calculator', 'piggy-bank', 'file-text', 'chart-line', 'receipt', 'shield-check', 'briefcase', 'landmark'], { sig: ['triage-picker'], look: { style: 'swiss', mode: 'light' } }),
  auto: fl('auto', 'hazard', 'car', ['car', 'wrench', 'gauge', 'battery-charging', 'fuel', 'settings', 'shield-check', 'key-round'], { caps: true, sig: ['quote-calc', 'triage-picker'], look: { style: 'carbon', mode: 'dark' } }),
  cleaning: fl('cleaning', 'dots', 'sparkles', ['sparkles', 'spray-can', 'house', 'bath', 'shirt', 'trash-2', 'droplets', 'leaf'], { sig: ['quote-calc'], look: { style: 'frost', mode: 'light' } }),
  trades: fl('trades', 'hazard', 'wrench', ['wrench', 'hammer', 'zap', 'droplets', 'flame', 'drill', 'plug', 'paint-roller'], { caps: true, sig: ['quote-calc', 'triage-picker'], look: { style: 'bevel', mode: 'light' } }),
  agency: fl('agency', 'grid', 'palette', ['palette', 'pen-tool', 'megaphone', 'chart-line', 'code-xml', 'video', 'layers', 'target'], { sig: ['work-stack'], look: { style: 'brutal', mode: 'light' } }),
  photography: fl('photography', 'lines', 'camera', ['camera', 'image', 'aperture', 'sun', 'heart', 'users', 'film', 'sparkles'], { sig: ['work-stack'], look: { style: 'noir', mode: 'dark' } }),
  school: fl('school', 'dots', 'school', ['school', 'book-open', 'pencil', 'music', 'palette', 'trophy', 'users', 'sun'], { sig: ['timetable-week'], look: { style: 'sticker', mode: 'light' } }),
  nonprofit: fl('nonprofit', 'rays', 'heart', ['heart', 'hand-heart', 'users', 'sprout', 'globe', 'book-open', 'house', 'sun'], { sig: ['give-ladder'], look: { style: 'grove', mode: 'light' } }),
  wedding: fl('wedding', 'scallop', 'heart', ['heart', 'flower', 'camera', 'cake-slice', 'music', 'gem', 'sparkles', 'map-pin'], { sig: ['bouquet-builder', 'work-stack'], look: { style: 'editorial', mode: 'light' } }),
  florist: fl('florist', 'scallop', 'flower', ['flower', 'flower-2', 'leaf', 'gift', 'sparkles', 'heart', 'truck', 'sun'], { sig: ['bouquet-builder'], look: { style: 'soft', mode: 'light' } }),
  jewelry: fl('jewelry', 'rays', 'gem', ['gem', 'sparkles', 'crown', 'heart', 'star', 'gift', 'ruler', 'shield-check'], { sig: ['pin-wall'], look: { style: 'noir', mode: 'dark' } }),
  museum: fl('gallery', 'grid', 'landmark', ['landmark', 'image', 'palette', 'ticket', 'users', 'book-open', 'music', 'star'], { sig: ['plan-rooms'], look: { style: 'swiss', mode: 'light' } }),
  craft: fl('craft', 'dots', 'brush', ['brush', 'palette', 'sparkles', 'gift', 'heart', 'package', 'users', 'ruler'], { sig: ['pin-wall'], look: { style: 'paper', mode: 'light' } }),
  bookshop: fl('bookstore', 'lines', 'book-open', ['book-open', 'library-big', 'coffee', 'pen-line', 'users', 'star', 'bookmark', 'sparkles'], { sig: ['shelf-spines'], look: { style: 'paper', mode: 'light' } }),
  outdoor: fl('safari', 'rays', 'mountain', ['mountain', 'compass', 'tent', 'sun', 'binoculars', 'map', 'backpack', 'trees'], { sig: ['itinerary-days'], look: { style: 'sunset', mode: 'light' } }),
  travel: fl('travel', 'rays', 'compass', ['compass', 'plane', 'map', 'hotel', 'camera', 'sun', 'ticket', 'globe'], { sig: ['itinerary-days'], look: { style: 'marine', mode: 'light' } }),
  hospitality: fl('hotel', 'lines', 'bed-double', ['bed-double', 'utensils', 'waves', 'wifi', 'coffee', 'car', 'map-pin', 'key-round'], { sig: ['plan-rooms'], look: { style: 'editorial', mode: 'light' } }),
  music: fl('music', 'halftone', 'music', ['music', 'mic', 'guitar', 'headphones', 'ticket', 'disc-3', 'calendar', 'users'], { sig: ['gigs-list'], caps: true, look: { style: 'neon', mode: 'dark' } }),
  realestate: fl('realestate', 'lines', 'house', ['house', 'key-round', 'map-pin', 'ruler', 'handshake', 'sofa', 'shield-check', 'chart-line'], { sig: ['hero-search', 'search-listings'], sigChance: 0.6, roles: ['nav', 'hero', 'listings', 'services', 'team', 'proof', 'gallery', 'book', 'visit', 'faq', 'cta', 'footer'], look: { style: 'marine', mode: 'light' } }),
  architecture: fl('architecture', 'grid', 'ruler', ['ruler', 'pen-tool', 'house', 'layers', 'sun', 'landmark', 'hammer', 'leaf'], { sig: ['work-stack'], look: { style: 'swiss', mode: 'light' } }),
  consulting: fl('consulting', 'grid', 'presentation', ['presentation', 'chart-line', 'target', 'users', 'briefcase', 'lightbulb', 'handshake', 'calculator'], { sig: ['triage-picker', 'work-stack'], look: { style: 'editorial', mode: 'light' } }),
  insurance: fl('insurance', 'dots', 'umbrella', ['umbrella', 'house', 'car', 'briefcase', 'plane', 'heart-pulse', 'shield-check', 'file-text'], { sig: ['triage-picker'], look: { style: 'frost', mode: 'light' } }),
  tutoring: fl('tutoring', 'dots', 'book-open-check', ['book-open-check', 'calculator', 'pencil', 'languages', 'lightbulb', 'trophy', 'users', 'book-open'], { sig: ['timetable-week'], look: { style: 'sticker', mode: 'light' } }),
  pharmacy: fl('pharmacy', 'grid', 'pill', ['pill', 'syringe', 'heart-pulse', 'stethoscope', 'truck', 'shield-check', 'baby', 'clock'], { sig: ['triage-picker'], look: { style: 'soft', mode: 'light' } }),
  seniors: fl('seniors', 'ripple', 'heart-handshake', ['heart-handshake', 'hand-heart', 'flower-2', 'utensils', 'coffee', 'house', 'users', 'sun'], { sig: ['plan-rooms'], look: { style: 'clay', mode: 'light' } }),
  sports: fl('sports', 'hazard', 'trophy', ['trophy', 'medal', 'goal', 'flag', 'footprints', 'users', 'ticket', 'dumbbell'], { caps: true, sig: ['gigs-list'], look: { style: 'carbon', mode: 'dark' } }),
  club: fl('club', 'dots', 'users', ['users', 'calendar-days', 'coffee', 'ticket', 'music', 'handshake', 'book-open', 'star'], { sig: ['gigs-list'], look: { style: 'grove', mode: 'light' } }),
  venue: fl('venue', 'lines', 'building', ['building', 'door-open', 'wifi', 'coffee', 'calendar-days', 'mic', 'users', 'sparkles'], { sig: ['plan-rooms'], look: { style: 'sand', mode: 'light' } }),
  film: fl('film', 'halftone', 'clapperboard', ['clapperboard', 'film', 'camera', 'aperture', 'video', 'headphones', 'play', 'music'], { sig: ['work-stack'], look: { style: 'noir', mode: 'dark' } }),
  logistics: fl('logistics', 'hazard', 'truck', ['truck', 'package', 'warehouse', 'map', 'route', 'globe', 'clock', 'shield-check'], { caps: true, sig: ['quote-calc'], look: { style: 'bevel', mode: 'light' } }),
  energy: fl('solar', 'rays', 'sun', ['sun', 'zap', 'battery-charging', 'plug', 'house', 'wind', 'leaf', 'wrench'], { sig: ['quote-calc'], look: { style: 'sunset', mode: 'light' } }),
  conference: fl('conference', 'grid', 'presentation', ['presentation', 'mic', 'users', 'calendar-days', 'ticket', 'coffee', 'languages', 'laptop'], { sig: ['agenda-days', 'agenda-tracks', 'menu-stubs', 'team-wall', 'plan-rooms'], sigChance: 0.55, roles: ['nav', 'hero', 'team', 'agenda', 'services', 'proof', 'book', 'visit', 'faq', 'cta', 'footer'], look: { style: 'swiss', mode: 'light' } }),
  festival: fl('festival', 'rays', 'tickets', ['tickets', 'music', 'tent', 'guitar', 'utensils', 'sun', 'users', 'mic'], { caps: true, sig: ['gigs-list'], look: { style: 'sunset', mode: 'dark' } }),
  university: fl('university', 'lines', 'graduation-cap', ['graduation-cap', 'book-open', 'library-big', 'school', 'users', 'landmark', 'globe', 'award'], { sig: ['triage-picker'], look: { style: 'editorial', mode: 'light' } }),
};

