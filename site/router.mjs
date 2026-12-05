// Router with two modes, chosen automatically:
//   path mode  (http/https):  real URLs such as /library/ and /c/nav-simple/  (crawlable; every route is also prerendered, see tools/seo.mjs)
//   hash mode  (file://):     #/library, #/c/nav-simple                     (so the unzipped folder works by double clicking index.html)
// Pages never build URLs by hand: use href(path, params) for links, navigate(path, params), setQuery(patch).
//
// A page module's default export is function(ctx) -> Node | { el: Node, title?: string, description?: string, destroy?: fn } (may be async),
// where ctx = { params, query: URLSearchParams, path }.   path is always the app path without a trailing slash: '/', '/library', '/c/nav-simple'.
let table = [];
let current = null;
let renderFn = null;

export const routerMode = location.protocol === 'file:' ? 'hash' : 'path';

const compile = (pattern) => {
  const keys = [];
  const src = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }).replace(/\*/g, '.*');
  return { re: new RegExp(`^${src}/?$`), keys };
};

export function defineRoutes(routes) { table = Object.entries(routes).map(([pattern, load]) => ({ pattern, load, ...compile(pattern) })); }

/** Directory the site is served from, always ending in "/" (a <base href> keeps relative URLs working at any depth). */
let baseDir = '/';
function initBase() {
  if (routerMode !== 'path') return;
  let base = document.querySelector('base');
  if (!base) { base = document.createElement('base'); base.href = new URL('./', location.href).href; document.head.prepend(base); }
  else base.setAttribute('href', base.href); // freeze a relative <base href="../../"> as an absolute URL
  baseDir = new URL(base.href).pathname;
}

export function parseLocation() {
  if (routerMode === 'hash') {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, q = ''] = raw.split('?');
    return { path: ('/' + (path || '').replace(/^\/+/, '')).replace(/(.)\/+$/, '$1'), query: new URLSearchParams(q) };
  }
  let p = decodeURIComponent(location.pathname);
  if (p.startsWith(baseDir)) p = '/' + p.slice(baseDir.length);
  p = p.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  return { path: p, query: new URLSearchParams(location.search) };
}
export const parseHash = parseLocation; // older name
export const query = () => parseLocation().query;

const qs = (params) => (params ? new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== false)).toString() : '');

/** Link target for an app path: href('/library', { q: 'hero' }) -> '#/library?q=hero' (file://) or 'library/?q=hero' (http, relative to <base>). */
export function href(path, params) {
  const q = qs(params);
  if (routerMode === 'hash') return '#' + path + (q ? '?' + q : '');
  const rel = path === '/' ? './' : path.replace(/^\//, '').replace(/\/+$/, '') + '/';
  return rel + (q ? '?' + q : '');
}

export function navigate(path, params, { replace = false } = {}) {
  if (routerMode === 'hash') {
    const h = href(path, params);
    if (replace) { history.replaceState(null, '', h); window.dispatchEvent(new HashChangeEvent('hashchange')); } else location.hash = h;
    return;
  }
  const url = new URL(href(path, params), document.baseURI);
  history.replaceState({ ...(history.state || {}), y: window.scrollY }, '');
  if (replace) history.replaceState({}, '', url); else history.pushState({}, '', url);
  if (renderFn) renderFn(false);
}

/** Update the query string without re-rendering the page (filters, selected look...). */
export function setQuery(patch) {
  const { path, query: q } = parseLocation();
  for (const [k, v] of Object.entries(patch)) (v === undefined || v === null || v === '' || v === false) ? q.delete(k) : q.set(k, String(v));
  const s = q.toString();
  if (routerMode === 'hash') history.replaceState(null, '', '#' + path + (s ? '?' + s : ''));
  else history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
}

export async function start(outlet, { onRoute } = {}) {
  initBase();
  let token = 0;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const render = async (restore = false) => {
    const my = ++token;
    const { path, query: q } = parseLocation();
    const hit = table.find((r) => r.re.test(path));
    const m = hit.re.exec(path);
    const params = Object.fromEntries(hit.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    try {
      const mod = await hit.load();
      const page = await mod.default({ params, query: q, path });
      if (my !== token) return;
      const res = page instanceof Node ? { el: page } : page;
      if (current && current.destroy) { try { current.destroy(); } catch { /* ignore */ } }
      current = res;
      outlet.replaceChildren(res.el);
      window.scrollTo(0, restore && history.state && history.state.y ? history.state.y : 0);
      if (onRoute) onRoute(path, { title: res.title, description: res.description, query: q, notFound: hit.pattern === '*' });
    } catch (e) {
      console.error(e);
      outlet.replaceChildren(Object.assign(document.createElement('pre'), { className: 'page-error', textContent: `This page failed to load.\n\n${e && e.stack || e}` }));
    }
  };
  renderFn = render;
  if (routerMode === 'hash') window.addEventListener('hashchange', () => render(false));
  else {
    window.addEventListener('popstate', () => render(true));
    // links inside the site navigate without a page load
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.getAttribute('rel') === 'external') return;
      const url = new URL(a.href, document.baseURI);
      if (url.origin !== location.origin || !url.pathname.startsWith(baseDir)) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return; // in-page anchor
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname) && !/\.html$/.test(url.pathname)) return; // a file (sitemap.xml, a zip...)
      e.preventDefault();
      history.replaceState({ ...(history.state || {}), y: window.scrollY }, '');
      history.pushState({}, '', url);
      render(false);
    });
  }
  await render(false);
}
