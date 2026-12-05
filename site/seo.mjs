// Search and social metadata for every route. Pure data first (works in Node for the prerenderer and in the browser), DOM only in applyHead().
//   routeMeta(path)  -> { title, description, canonical, image, robots, type, breadcrumbs }
//   allRoutes()      -> every indexable route with sitemap priority (static pages, /library/<family>/, /c/<layout>/, docs topics)
//   applyHead(path)  -> updates <title>, description, canonical, Open Graph, Twitter and JSON-LD after client side navigation
// Initial version. tools/seo.mjs (the prerenderer, sitemap, OG images and audit) builds on these exports.
import { SITE } from './config.mjs';
import { LAYOUTS, FAMILIES, getLayout, getFamily } from '../src/engine/index.mjs';
import { TOPICS, topicBySlug } from './data/docs.mjs';

const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
export const absolute = (path) => SITE.url.replace(/\/$/, '') + (path === '/' ? '/' : path.replace(/\/?$/, '/'));
export const ogImage = (name = 'default') => `${SITE.url.replace(/\/$/, '')}/assets/og/${name}.jpg`;

const STATIC = {
  '/': { title: `${SITE.name} · open source UI components and website generator`, description: SITE.description, priority: 1, changefreq: 'weekly' },
  '/library': { title: `Component library · ${SITE.name}`, description: 'Browse responsive sections, app screens, dashboards, filters and forms. Filter by category, style and mode, then copy code for HTML, React, Svelte, PHP and more.', priority: 0.9, changefreq: 'weekly' },
  '/icons': { title: `Icons: 2,000+ free icons as code · ${SITE.name}`, description: 'Search over two thousand free line icons and copy any of them as HTML, React, React Native, Svelte, Web Components, Leptos, PHP, Flutter or CSS. ISC licensed.', priority: 0.8, changefreq: 'monthly' },
  '/generator': { title: `Website generator · ${SITE.name}`, description: 'Pick a category and sections, preview the site and download a ready-to-run project for HTML, React, Next.js, Svelte, PHP, Rust or Web Components in about 20 seconds.', priority: 0.9, changefreq: 'weekly' },
  '/auth-kit': { title: `Auth kit: sign-in screens and backend code · ${SITE.name}`, description: 'Login, sign-up, recovery and two-factor screens plus a working authentication backend for Node, PHP and Next.js. Copy, run and own it.', priority: 0.7, changefreq: 'monthly' },
  '/docs': { title: `Docs · ${SITE.name}`, description: 'How to copy components, change colors and fonts, use the exported code in your stack and deploy the website generator output.', priority: 0.7, changefreq: 'monthly' },
  '/credits': { title: `Credits and declaration · ${SITE.name}`, description: 'Where the designs come from: compiled patterns re-implemented as original MIT work, who made them, and the fonts and icons we use.', priority: 0.4, changefreq: 'yearly' },
  '/check': { title: `Design checker: do we already have it? · ${SITE.name}`, description: 'Paste a design or pick one and see the closest designs in the library beside it, with the reasons. Built for contributors, and for finding near copies.', priority: 0.5, changefreq: 'monthly' },
  '/contribute': { title: `Contribute · ${SITE.name}`, description: 'Add a component, a style or a target. The authoring guide, the checks that run on every layout and how to send your work.', priority: 0.4, changefreq: 'yearly' },
};

export function routeMeta(path) {
  path = path === '/' ? '/' : path.replace(/\/+$/, '');
  let m = STATIC[path];
  let type = 'website';
  let image = ogImage('default');
  let parent = null;
  if (!m) {
    const c = /^\/c\/([^/]+)$/.exec(path);
    const f = /^\/library\/([^/]+)$/.exec(path);
    const d = /^\/docs\/([^/]+)$/.exec(path);
    if (c && getLayout(c[1])) {
      const l = getLayout(c[1]), fam = getFamily(l.family);
      // The trade sets reuse layout names (every trade has a "Menu picker"), so a title always carries the category: first its full
      // name, else its short id, with the layout name clipped to fit. Two pages never share a title.
      const tail = ` · ${SITE.name}`, label = fam.id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
      const long = `${l.name}: ${fam.name.toLowerCase()}${tail}`, mid = `${l.name} · ${label}${tail}`;
      m = { title: long.length <= 68 ? long : mid.length <= 68 ? mid : `${clip(l.name, 68 - tail.length - 3 - label.length)} · ${label}${tail}`, description: clip(`${l.blurb || l.name} Responsive, copy-ready code for HTML, React, Svelte, PHP and more.`, 160), priority: 0.6, changefreq: 'monthly' };
      image = ogImage(`c-${l.id}`); type = 'article'; parent = `/library/${fam.id}`;
    } else if (f && getFamily(f[1])) {
      const fam = getFamily(f[1]), n = LAYOUTS.filter((l) => l.family === fam.id).length;
      m = { title: `${fam.name}: ${n} free designs · ${SITE.name}`, description: clip(`${fam.blurb} ${n} responsive designs, each with light and dark looks and copy-ready code.`, 160), priority: 0.8, changefreq: 'weekly' };
      image = ogImage(`f-${fam.id}`); parent = '/library';
    } else if (d && topicBySlug(d[1])) {
      const t = topicBySlug(d[1]);
      m = { title: `${t.title} (docs) · ${SITE.name}`, description: clip(t.description, 160), priority: 0.6, changefreq: 'monthly' };
      parent = '/docs';
    } else {
      m = { title: `Page not found · ${SITE.name}`, description: 'This page does not exist.', priority: 0 };
      return { ...m, canonical: absolute(path), image, robots: 'noindex,follow', type, breadcrumbs: [] };
    }
  }
  const crumbs = [{ name: 'Home', path: '/' }];
  if (parent && parent !== '/') crumbs.push({ name: parent === '/library' ? 'Library' : parent === '/docs' ? 'Docs' : getFamily(parent.split('/')[2])?.name || 'Library', path: parent });
  else if (parent === '/library') crumbs.push({ name: 'Library', path: '/library' });
  if (path !== '/') crumbs.push({ name: m.title.split(' · ')[0], path });
  return { ...m, canonical: absolute(path), image, robots: 'index,follow,max-image-preview:large', type, breadcrumbs: crumbs };
}

export function allRoutes() {
  const routes = Object.keys(STATIC).map((p) => ({ path: p, priority: STATIC[p].priority, changefreq: STATIC[p].changefreq }));
  for (const t of TOPICS) routes.push({ path: `/docs/${t.slug}`, priority: 0.6, changefreq: 'monthly' });
  for (const f of FAMILIES) if (LAYOUTS.some((l) => l.family === f.id)) routes.push({ path: `/library/${f.id}`, priority: 0.8, changefreq: 'weekly' });
  for (const l of LAYOUTS) routes.push({ path: `/c/${l.id}`, priority: 0.6, changefreq: 'monthly' });
  return routes;
}

function setMeta(attr, key, content) {
  let n = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!n) { n = document.createElement('meta'); n.setAttribute(attr, key); document.head.append(n); }
  n.setAttribute('content', content);
}

/** Client side: keep the head in step with the current route (Google renders JavaScript, social scrapers read the prerendered head). */
export function applyHead(path, info = {}) {
  const m = routeMeta(path);
  const title = info.title ? `${info.title} · ${SITE.name}` : m.title;
  const description = info.description || m.description;
  document.title = title;
  setMeta('name', 'description', description);
  setMeta('name', 'robots', info.notFound ? 'noindex,follow' : m.robots);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', m.canonical);
  setMeta('property', 'og:image', m.image);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'twitter:image', m.image);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); }
  link.href = m.canonical;
}
