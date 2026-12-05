// Authentication screens. Every form carries data-auth="login|signup|forgot|reset" and real field names,
// so the shared auth.js (and the matching Node, PHP or Next.js server from the Auth kit) just works.
// Reference file: read this one before authoring auth layouts.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { brand } from '../engine/parts.mjs';

export default [
  {
    id: 'auth-login-card',
    name: 'Login card',
    blurb: 'A centered sign-in card with email and password fields, a password reveal button, SSO and passkey options and wired error messages.',
    tags: ['login', 'card', 'email', 'password', 'sso', 'passkey'],
    build: (c) => h('section', { 'aria-labelledby': c.id('title') },
      h('div.auth-card.al-card', {},
        brand(),
        h('div.auth-head', {},
          h('h1.al-h3', { id: c.id('title') }, 'Welcome back'),
          h('p.al-muted', {}, `Sign in to continue to ${T.brand}.`)),
        h('form.auth-form', { action: '/api/auth/login', method: 'post', 'data-auth': 'login' },
          h('div.al-field', {},
            h('label.al-label', { for: c.id('email') }, 'Email'),
            h('input.al-input', { id: c.id('email'), name: 'email', type: 'email', autocomplete: 'email', placeholder: 'you@example.com', required: true })),
          h('div.al-field', {},
            h('div.auth-row', {},
              h('label.al-label', { for: c.id('password') }, 'Password'),
              h('a.al-link.al-small', { href: '/forgot-password' }, 'Forgot password?')),
            h('div.auth-pw', {},
              h('input.al-input', { id: c.id('password'), name: 'password', type: 'password', autocomplete: 'current-password', minlength: '8', required: true }),
              h('button.auth-reveal', { type: 'button', 'data-auth-reveal': true, 'aria-controls': c.id('password'), 'aria-pressed': 'false', 'aria-label': 'Show password' }, icon('eye', { size: 18 })))),
          h('label.al-check', {}, h('input', { type: 'checkbox', name: 'remember' }), h('span', {}, 'Keep me signed in')),
          h('p.al-help', { 'data-auth-error': true, role: 'alert', hidden: true }),
          h('button.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { type: 'submit' }, 'Sign in')),
        h('div.auth-or', {}, h('span', {}, 'or')),
        h('div.auth-alt', {},
          h('a.al-btn.al-btn--secondary', { href: '/auth/sso' }, icon('key-round'), 'SSO'),
          h('a.al-btn.al-btn--secondary', { href: '/auth/passkey' }, icon('fingerprint'), 'Passkey')),
        h('p.al-small.al-muted.auth-foot', {}, 'New here? ', h('a.al-link', { href: '/signup' }, 'Create an account')))),
    css: `
      display: grid; place-items: center;
      width: min(100%, 32rem);
      padding: clamp(1rem, 4vw, 2rem);
      .auth-card { display: grid; gap: 1.5rem; width: 100%; padding: clamp(1.5rem, 4vw, 2.25rem); }
      .auth-head { display: grid; gap: .35rem; }
      .auth-form { display: grid; gap: 1.1rem; }
      .auth-row { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
      .auth-pw { position: relative; }
      .auth-pw .al-input { padding-inline-end: 3rem; }
      .auth-reveal { position: absolute; inset-block: 0; inset-inline-end: 0; display: grid; place-items: center; width: 2.9rem; padding: 0; color: var(--al-muted); background: none; border: 0; border-radius: var(--al-radius-sm); }
      .auth-reveal:hover, .auth-reveal[aria-pressed="true"] { color: var(--al-accent-ink); }
      .auth-or { display: flex; align-items: center; gap: .8rem; font-size: .8125rem; color: var(--al-muted); }
      .auth-or::before, .auth-or::after { content: ""; flex: 1; height: var(--al-hair); background: var(--al-border); }
      .auth-alt { display: grid; gap: .6rem; }
      .auth-foot { text-align: center; }
      @media (min-width: 40em) { .auth-alt { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    `,
    motion: `
      .auth-card { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      .auth-card > * { animation: fade .6s both; }
      .auth-card > :nth-child(2) { animation-delay: .06s; }
      .auth-card > :nth-child(3) { animation-delay: .12s; }
      .auth-card > :nth-child(4) { animation-delay: .18s; }
    `,
  },
];
