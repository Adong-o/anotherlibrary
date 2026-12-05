// Auth kit: sign-in screens and the code that makes them work (browser script, Node, Next.js, PHP).
import { el, ico } from '../util.mjs';
import { href } from '../router.mjs';
import { LAYOUTS, getFamily } from '../../src/engine/index.mjs';
import RECIPES from '../../src/engine/recipes.gen.mjs';
import { seg } from '../ui/controls.mjs';
import { codeBlock } from '../ui/code.mjs';
import { thumb } from '../ui/preview.mjs';

const R = (k) => RECIPES[k] || '';
const KITS = [
  { id: 'browser', label: 'Browser', note: 'Add one script. Any form with data-auth is validated and sent as JSON to /api/auth/*.', files: [{ name: 'js/auth.js', lang: 'js', code: R('auth/auth.js') }] },
  { id: 'node', label: 'Node', note: 'Zero dependencies, Node 20+. Serves your site and the auth endpoints: node server/server.mjs', files: [{ name: 'server/server.mjs', lang: 'js', code: R('auth/server.mjs') }, { name: 'server/auth-core.mjs', lang: 'js', code: R('auth/auth-core.mjs') }] },
  { id: 'next', label: 'Next.js', note: 'Route handlers for the App Router. Swap the JSON store for your database before deploying to a serverless host.', files: [{ name: 'app/api/auth/[action]/route.js', lang: 'js', code: R('auth/next-route.js') }, { name: 'lib/auth-core.mjs', lang: 'js', code: R('auth/auth-core.mjs') }] },
  { id: 'php', label: 'PHP', note: 'PHP 8.1+, no Composer. php -S localhost:8000 router.php (or use the .htaccess on Apache).', files: [{ name: 'api/auth.php', lang: 'php', code: R('php/auth.php') }, { name: 'router.php', lang: 'php', code: R('php/router.php') }, { name: '.htaccess', lang: 'plain', code: R('php/htaccess.txt') }] },
];
const FORM = `<form data-auth="login" action="/api/auth/login" method="post">
  <label>Email <input name="email" type="email" autocomplete="email" required></label>
  <label>Password <input name="password" type="password" autocomplete="current-password" required minlength="8"></label>
  <p data-auth-error role="alert" hidden></p>
  <button type="submit">Sign in</button>
</form>
<script src="js/auth.js" defer></script>`;
const CHECKS = ['Use HTTPS in production and set SESSION_SECRET.', 'Replace the JSON file store with your database.', 'Add rate limiting on sign-in and password reset.', 'Send the reset link by email (the sample logs it so you can test).', 'Keep the Secure and SameSite cookie flags on.'];

export default function page() {
  const screens = LAYOUTS.filter((l) => l.family === 'auth' || (getFamily(l.family) || {}).group === 'auth').slice(0, 6);
  let kit = KITS[0];
  const box = codeBlock({ files: kit.files });
  const note = el('p.muted.kit__note', kit.note);
  const pick = seg(KITS.map((k) => ({ id: k.id, label: k.label })), kit.id, (id) => { kit = KITS.find((k) => k.id === id); box.set(kit.files, 0); note.textContent = kit.note; }, { label: 'Backend' });
  return {
    title: 'Auth kit: sign-in screens and backend code',
    description: 'Login, sign-up, recovery and two-factor screens plus working authentication code for Node, PHP and Next.js. Free and MIT licensed.',
    el: el('div.container.page',
      el('header.page__head', el('p.eyebrow', 'Auth kit'), el('h1.h1', 'Sign-in screens that actually work.'),
        el('p.lead', 'Pick a screen, add one script and one backend file. Passwords are hashed, sessions are signed HttpOnly cookies, and there are no dependencies.')),
      el('section.page__sec', el('h2.h3', 'Screens'),
        screens.length ? el('div.kit-screens', screens.map((l) => el('a.card.kit-screen', { href: href(`/c/${l.id}`) }, thumb({ id: l.id, key: 'plain-light', brand: 'Brand', copy: 'lorem' }), el('b', l.name), el('span.muted', l.blurb)))) : el('p.muted', 'Screens are on the way.'),
        el('p', el('a.btn.btn--ghost', { href: href('/library/auth') }, 'All authentication screens', ico('arrow-right', 16)))),
      el('section.page__sec', el('h2.h3', 'Wire it up'),
        el('div.kit-steps',
          el('ol.steps', [['Mark the form', 'Any form with data-auth="login|signup|forgot|reset" is validated in the browser and posted as JSON.'], ['Add the script', 'One dependency free file. It works with HTML, React, Svelte, Leptos and Web Components.'], ['Add a backend', 'Choose Node, Next.js or PHP below. The endpoints are /api/auth/signup, login, logout, forgot, reset and me.']].map(([t, d]) => el('li', el('b', t), el('p', d)))),
          codeBlock({ files: [{ name: 'login.html', lang: 'html', code: FORM }] }).el)),
      el('section.page__sec', el('h2.h3', 'The code'), pick, note, box.el),
      el('section.page__sec', el('h2.h3', 'Before production'), el('ul.ticks', CHECKS.map((c) => el('li', ico('shield-check', 16), el('span', c))))))
  };
}
