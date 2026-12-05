// Wiring: turns separately built sections into one page that works.
//  - every section gets an anchor id ("services", "book", "faq"...), so links and buttons land on something;
//  - a link to a section the page does not have is pointed at the closest one that exists (a "Product" link goes to the features
//    section), or removed from navigation and footers, or sent to the booking/contact section when it is a button;
//  - the person's own email, phone and address replace the placeholders in every form, mailto link and text;
//  - there is no server behind a static page, so a form that posts to /contact, /subscribe or /book sends an email instead (and gets a
//    thank-you from forms.js), and a search or filter form with nowhere to go loses its address instead of landing on a missing page.
// Single designs in the library are not wired: only whole pages are (see buildAll in project.mjs).
import { PLACE } from './placeholders.mjs';

/** Primary anchor of a section when its design does not name one, by library family. */
const FAMILY_ANCHOR = {
  features: 'features', pricing: 'pricing', faq: 'faq', testimonials: 'reviews', reviews: 'reviews', contact: 'contact', team: 'team', about: 'about', gallery: 'gallery',
  blog: 'blog', magazine: 'blog', docs: 'docs', developers: 'docs', steps: 'how-it-works', services: 'services', stats: 'numbers', logos: 'logos', cta: 'start',
  newsletter: 'newsletter', timeline: 'schedule', events: 'events', locations: 'visit', offers: 'offers', bento: 'features', integrations: 'integrations', casestudies: 'work',
  shop: 'shop', 'shop-grid': 'shop', 'shop-collections': 'collections', 'shop-offers': 'offers', 'shop-reviews': 'reviews', 'shop-product': 'product', 'shop-cart': 'cart', 'shop-subscribe': 'subscribe', 'shop-help': 'help', appsite: 'app', 'appsite-features': 'features', 'appsite-screens': 'screens',
  'appsite-reviews': 'reviews', 'appsite-download': 'download', 'appsite-faq': 'faq',
};
/** Names that mean the same place. A link to any of them lands on the first one the page has. */
const SAME = [
  ['features', 'product', 'solutions', 'how-it-works', 'bento', 'app', 'integrations'],
  ['services', 'menu', 'classes', 'schedule', 'work', 'projects', 'roles'],
  ['pricing', 'plans', 'offers', 'bundles', 'sale', 'deals'],
  ['shop', 'collections', 'product', 'products'],
  ['newsletter', 'subscribe', 'join', 'list'],
  ['cart', 'bag', 'basket', 'checkout'],
  ['reviews', 'customers', 'testimonials', 'proof', 'stories', 'story'],
  ['about', 'company', 'team'],
  ['blog', 'news', 'resources', 'whats-new', 'docs'],
  ['visit', 'contact', 'locations', 'find-us'],
  ['faq', 'support', 'help'],
  ['download', 'ios', 'android', 'get-the-app', 'get-app', 'app-store', 'play-store'],
];
/** Buttons that ask for an action go to the first of these the page has. */
const ACTIONS = ['book', 'quote', 'contact', 'pricing', 'visit', 'start', 'download', 'newsletter'];
const ACTION_WORDS = new Set(['start', 'demo', 'sales', 'book', 'quote', 'mail', 'signin', 'trip', 'track', 'play', 'shop', 'site', 'contact', 'ios', 'android', 'download']);

/** What each kind of form says in the email's subject line. */
const FORM_SUBJECT = { contact: 'New message from your website', subscribe: 'Please add me to your list', waitlist: 'Add me to the waitlist', 'early-access': 'Early access request', book: 'Booking request', quote: 'Quote request', feedback: 'Feedback', survey: 'Survey answers', signup: 'Sign up', start: 'Getting started' };

const isEl = (n) => n && typeof n === 'object' && typeof n.t === 'string';
const walkAnc = (n, anc, fn) => { if (!isEl(n)) return; fn(n, anc); const next = anc.concat(n); for (const k of n.c || []) walkAnc(k, next, fn); };

export const validEmail = (e) => typeof e === 'string' && e.length <= 120 && /^[^\s@<>"'`]+@[^\s@<>"'`]+\.[^\s@<>"'`]+$/.test(e.trim());

/** The contact details of a spec that are safe to put into markup. */
export function detailsOf(spec = {}) {
  const t = (v, n) => String(v || '').replace(/[<>"`\u0000-\u001f]/g, '').trim().slice(0, n);
  const out = {};
  if (validEmail(spec.email)) out.email = spec.email.trim();
  if (t(spec.phone, 30)) out.phone = t(spec.phone, 30);
  if (t(spec.street, 60)) out.street = t(spec.street, 60);
  if (t(spec.city, 60)) out.city = t(spec.city, 60);
  return out;
}

function swap(root, d) {
  const pairs = [];
  if (d.email) pairs.push([PLACE.email, d.email]);
  if (d.phone) { const digits = d.phone.replace(/[^\d+]/g, ''); pairs.push([PLACE.phoneHref, 'tel:' + (digits.startsWith('+') ? digits : '+' + digits)], [PLACE.phoneText, d.phone]); }
  if (d.street) pairs.push([PLACE.street, d.street]);
  if (d.city) pairs.push([PLACE.city, d.city]);
  if (!pairs.length) return;
  const apply = (s) => pairs.reduce((acc, [from, to]) => acc.split(from).join(to), s);
  const go = (n) => {
    if (!isEl(n)) return;
    for (const k of ['href', 'action', 'content', 'title', 'aria-label', 'placeholder']) if (typeof n.a[k] === 'string') n.a[k] = apply(n.a[k]);
    n.c = (n.c || []).map((ch) => (typeof ch === 'string' ? apply(ch) : (go(ch), ch)));
  };
  go(root);
}

/** Wire built sections ([{ layout, tree, ... }]) into one page. Mutates the trees and returns the same list. */
export function wire(bs, spec = {}) {
  const anchors = new Set();
  for (const b of bs) {
    const root = b.tree;
    if (!isEl(root)) continue;
    const own = root.a && root.a.id;
    const want = (b.layout && b.layout.anchor) || FAMILY_ANCHOR[b.layout && b.layout.family];
    if (own) anchors.add(own);
    else if (want && !anchors.has(want)) { root.a = { ...root.a, id: want }; anchors.add(want); }
  }
  const resolve = (name) => {
    if (anchors.has(name)) return name;
    const group = SAME.find((g) => g.includes(name));
    const hit = group && group.find((x) => anchors.has(x));
    if (hit) return hit;
    if (ACTION_WORDS.has(name)) return ACTIONS.find((x) => anchors.has(x)) || '';
    return '';
  };
  const d = detailsOf(spec);
  const drop = [];
  for (const b of bs) {
    walkAnc(b.tree, [], (n, anc) => {
      const href = n.a && n.a.href;
      if (n.t !== 'a' || typeof href !== 'string' || href.length < 2 || href[0] !== '#' || href === '#top') return;
      const to = resolve(href.slice(1));
      if (to) { n.a.href = '#' + to; return; }
      const isButton = /(^|\s)al-btn(\s|$)/.test(n.a.class || '');
      const inChrome = anc.some((x) => ['nav', 'header', 'footer'].includes(x.t));
      if (inChrome && !isButton) { const li = anc[anc.length - 1]; drop.push(li && li.t === 'li' && (li.c || []).filter(isEl).length === 1 ? { parent: anc[anc.length - 2], node: li } : { parent: anc[anc.length - 1], node: n }); return; }
      n.a.href = d.email ? `mailto:${d.email}` : '#top';
    });
  }
  for (const { parent, node } of drop) if (parent) parent.c = (parent.c || []).filter((k) => k !== node);
  for (const b of bs) walkAnc(b.tree, [], (n) => {
    if (n.t !== 'form' || !n.a || n.a['data-auth'] || typeof n.a.action !== 'string' || n.a.action[0] !== '/') return;
    const kind = n.a.action.split('/')[1] || '';
    if (String(n.a.method || 'get').toLowerCase() === 'get') { delete n.a.action; return; }
    n.a.action = 'mailto:' + PLACE.email;
    n.a.method = 'post';
    n.a.enctype = 'text/plain';
    n.a['data-subject'] = FORM_SUBJECT[kind] || 'New message from your website';
  });
  for (const b of bs) swap(b.tree, d);
  return bs;
}
