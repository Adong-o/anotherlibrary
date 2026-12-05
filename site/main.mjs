// Entry point of the website bundle (tools/build.mjs bundles this into assets/app.js).
import { defineRoutes, start } from './router.mjs';
import { buildShell } from './ui/shell.mjs';
import { applyHead } from './seo.mjs';

defineRoutes({
  '/': () => import('./pages/home.mjs'),
  '/library': () => import('./pages/library.mjs'),
  '/library/:family': () => import('./pages/library.mjs'),
  '/c/:id': () => import('./pages/detail.mjs'),
  '/icons': () => import('./pages/icons.mjs'),
  '/generator': () => import('./pages/builder.mjs'),
  '/auth-kit': () => import('./pages/authkit.mjs'),
  '/docs': () => import('./pages/docs.mjs'),
  '/docs/:topic': () => import('./pages/docs.mjs'),
  '/credits': () => import('./pages/credits.mjs'),
  '/check': () => import('./pages/check.mjs'),
  '/contribute': () => import('./pages/contribute.mjs'),
  '*': () => import('./pages/notfound.mjs'),
});

const app = document.getElementById('app');
const shell = buildShell();
app.replaceChildren(...shell.nodes);
start(shell.outlet, { onRoute: (path, info) => { shell.setActive(path); applyHead(path, info); } });
