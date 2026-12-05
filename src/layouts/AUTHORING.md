# Authoring layouts for anotherlibrary

A **layout** is one responsive section (a hero, a pricing table, a modal...). It is written once as a small
tree + scoped CSS. The engine then restyles it with 24 styles x light/dark (48 looks), recolors it from
the user's pickers, and emits identical code for HTML+CSS, React, Svelte, Rust (Leptos) and Web Components.
**You write structure and composition. The style supplies color, type, radius, borders, shadows.**

Quality bar: top-notch, researched, minimal, not "AI slop". Think Linear, Vercel, Stripe, Raycast, Framer templates.
One clear focal point per layout, confident hierarchy, generous rhythm, real-looking content, restraint.

## 1. Anatomy (read `hero.mjs`, `pricing.mjs`, `modal.mjs`, `faq.mjs` first)

```js
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { mock, brand, avatar, avatars, stars, logo, logos, marquee, ph, chart, checkList } from '../engine/parts.mjs';

export default [{
  id: 'hero-split-mock',            // '<family>-<slug>', kebab-case, unique. Root class becomes .al-hero-split-mock
  name: 'Split with product preview',// shown in the library, sentence case, 2-5 words
  tags: ['split', 'product', 'cta'], // 2-5 lowercase search tags
  // optional: stage: 'full' | 'center' (default from family), h: 900 (thumbnail height px at 1280 wide)
  build: (c) => h('section', {}, ... ),   // c.id('name') -> unique id string "al-hero-split-mock-name"
  css: `
    padding-block: var(--al-section-y);   /* declarations that style the ROOT go first */
    .hero-title { max-width: 14ch; }       /* then nested rules; everything is auto-scoped under the root */
    @media (min-width: 48em) { .hero-inner { grid-template-columns: 1.1fr .9fr; } }
  `,
}];
```

* `h('div.a.b#id', { attr: 'x', 'aria-label': 'y' }, child, [children], null, 'text')`. Falsy children are dropped.
  Boolean attrs: `{ checked: true }`. Text is always escaped for you.
* **Root**: exactly one element (`section|header|footer|div|nav|aside|main|article|form`). The engine adds the root class.
  Do NOT put local classes on the root; style it with top-level declarations in `css`.
* **Where it goes.** A single design is its own file, `src/layouts/contrib/<id>.mjs`, with `export default { id, name, ... }` (one layout object; `npm run new:design -- <id> "Name"` writes it). Designs for a whole family can also be an array in `src/layouts/<family>.mjs`. Add an `author: { name, url }` line to be credited (section 22). Do not edit other files.

## 2. Class naming

* Local classes use the family prefix + part: `hero-title`, `price-card`, `nav-links`, `foot-col`. Prefixes:
  nav, hero, logos, feat, stat, step, price, cmp, testi, cta, faq, foot, blog, team, contact, auth, news,
  modal, banner, card, app, empty, el.
* Shared atoms start with `al-` (below). Never invent `al-*` classes.
* No empty wrapper divs. Few, meaningful elements: the code is read and copied by developers.

## 3. Atoms you can use (already styled by the active style)

| Group | Classes |
|---|---|
| Layout | `al-container` (+`--narrow`, `--wide`), `al-section` |
| Type | `al-h1` `al-h2` `al-h3` `al-h4` (sizes; weight/tracking/font come from the style), `al-lead`, `al-muted`, `al-small`, `al-mono`, `al-kicker`, `al-grad-text` (use sparingly) |
| Buttons | `al-btn` + `--primary` `--secondary` `--ghost` `--soft` `--inverse` `--danger` + `--lg` `--sm` `--block` `--icon` |
| Badges | `al-badge` + `--accent` `--solid` `--quiet` `--success` `--warning` `--danger`; `al-dot` |
| Cards | `al-card` + `--flat` `--outline` `--accent` `--interactive` |
| Forms | `al-field` `al-label` `al-help` `al-input` `al-textarea` `al-select` `al-check` (label wrapping an input) `al-inline-form` `al-seg` (segmented radio toggle) |
| Misc | `al-link` (+`--plain`), `al-divider` (an `<hr>`), `al-kbd`, `al-check-list`, `al-sr` (screen-reader only), `al-icon`, `al-ico` (icon tile; `--solid --round --lg --success --warning --danger`) |
| Parts | `al-brand`, `al-avatar`, `al-avatars`, `al-stars`, `al-logo`, `al-ph`, `al-mock*`, `al-sk` (skeleton bar), `al-marquee*` |
| Overlays | `al-pop` (+`--wide` `--top` `--bottom` `--drawer` `--drawer-left`), `al-dd` + `__panel` `__item` (details dropdown) |
| Decor | `<div class="al-backdrop" aria-hidden="true">` as first child of a section paints the style's backdrop (glow, grid, dots). `al-backdrop--fade` fades it out. |

Parts (functions, from `engine/parts.mjs`): `brand()`, `avatar(i,size)`, `avatars(n,start)`, `stars(n)`, `logo(i)`, `logos(n,start)`,
`marquee(items)`, `ph(ratio,{accent,icon,label})`, `chart(seed)`, `checkList(items)`,
`mock(kind,{title,bare,seed,label})` with kind `dashboard|chart|list|code|chat|board|calendar|settings|phone`.
Use `mock()` for product UI shots. Pictures of the real world (people, places, food, products, buildings) are real photographs through `photo()` and `avatar()` (section 19). `ph()` is only for deliberately abstract blocks.

## 4. Tokens (CSS variables; the ONLY allowed source of color, radius, shadow, font)

Colors: `--al-bg --al-surface --al-surface-2 --al-fg --al-muted --al-border --al-border-strong --al-accent --al-accent-fg
--al-accent-soft --al-accent-ink --al-accent-2 --al-ring --al-danger --al-success --al-warning` (+ `-ink` for text versions).
Type: `--al-font-display --al-font-body --al-font-mono --al-h-weight --al-h-track --al-h-leading`.
Shape: `--al-radius --al-radius-sm --al-radius-btn --al-radius-chip --al-border-w --al-hair`.
Effects: `--al-shadow --al-shadow-sm --al-shadow-lg --al-btn-bg --al-btn-shadow --al-backdrop`.
Layout: `--al-gutter --al-max --al-section-y`.
Tint with `color-mix(in oklab, var(--al-accent) 14%, var(--al-bg))`. Never a hex, `rgb()`, `hsl()` or named color
(the only exception is `#000` inside `mask-image`). Never `!important`, never `px` font sizes, never a literal `border-radius: 12px`
(use `var(--al-radius)`, `var(--al-radius-sm)`, `50%` or `999px`).

## 5. Hard rules (`node tools/check.mjs` enforces these)

1. Mobile first: base CSS is the phone layout; add `@media (min-width: 40em | 48em | 64em)`. No `max-width` queries.
   Layouts must have **zero horizontal overflow from 320px to 1920px** and be usable at 320px.
2. No JavaScript, no `<script>`, no inline event handlers, no external URLs written by hand, no fonts of your own. `<img>` appears only inside `photo()` and `avatar()` (section 19); the linter rejects any other `<img>`.
3. Interactivity is native HTML/CSS only:
   * Disclosure/accordion: `<details name={c.id('group')}>` + `<summary>`.
   * Dropdown/mega menu: `.al-dd` (`<details class="al-dd">`, `<summary>`, `.al-dd__panel`).
   * Modal/drawer/popup: `<button popovertarget={c.id('x')}>` + `<div class="al-pop" popover="auto" id={c.id('x')} role="dialog" aria-labelledby=...>`;
     close with `popovertarget` + `popovertargetaction="hide"`. The preview auto-opens the first popover for the `modal` family.
   * Tabs / toggles: radio inputs (`name={c.id('tabs')}`) + `:has(input[value="x"]:checked)` or `input:checked ~ ...`. Keep inputs inside labels.
   * Carousels: `overflow-x: auto; scroll-snap-type: x mandatory`. Marquees: `marquee()` part.
   * Ids and radio group names MUST come from `c.id('name')`.
4. Accessibility: landmarks (`header nav main section footer aside`), `aria-label` on every `<nav>`, one `<h1>` only in page-level layouts
   (hero/empty/auth), headings do not skip levels, every control has an accessible name (wrapping `<label>`, `label[for]` or `aria-label`),
   `<button type="button">`, links have real hrefs (`#pricing`, `/signup`; never `#`), icons are decorative by default, interactive targets >= 44px
   (atoms handle this), keep text contrast by only using token pairs: `--al-fg/--al-muted` on `--al-bg/--al-surface`, `--al-accent-fg` on `--al-accent`.
5. Valid nesting (the check catches `<p>` containing blocks, `<li>` outside lists, `<tr>` outside tbody/thead, button inside a, ...). Use `<table><thead><tbody>` for tables.
6. Do not rely on whitespace between inline elements (React/Leptos drop it). Use flex/grid with `gap`, or put an explicit `' '` string between inline children.
7. Do not use `position: fixed` except for deliberately fixed UI like a cookie notice (and then prefer `position: sticky` or a popover).
8. Copy comes from `T.*` (lorem by default, realistic with the "sample" switch): `T.h1(i) T.h2(i) T.h3(i) T.lead(i) T.p(i) T.long(i) T.q(i) T.a(i)
   T.quote(i) T.feat(i)->{title,body} T.nav(i) T.cta(i) T.person(i)->{name,role,initials} T.stat(i)->{v,l} T.tier(i) T.brand T.email`.
   For a trade or any design that should speak like a business, use `D.*` instead (section 21).
   Pass different indexes so neighbours differ. UI words (button labels like "Sign in", "Copy", "Monthly") are plain English strings.
   Never use real brands, real people, real logos or emoji. For OAuth buttons use "Continue with SSO" / "Continue with passkey".
   **Headings must match their section.** Do not write `T.h2(2)` over a pricing table and hope: the shared heading bank is ordered (0 features, 1 about,
   2 pricing, 3 proof, 4 features again, 5 how it grows, 6 FAQ, 7 closing), and a section that picks a heading by position will say the wrong thing under
   the wrong design. Use `T.sec(kind, i)` for the heading and `T.secLead(kind, i)` for the line under it. `kind` is one of features, services, about, team,
   pricing, proof, stats, faq, contact (they reuse the right shared heading) or blog, careers, timeline, newsletter, waitlist, integrations, press,
   casestudies, compare, gallery, video, download, steps, api, changelog, observe, status (they have lines of their own). `i` only varies which of the
   fitting lines is used, so two designs in one page can differ. Item titles (a blog post, a case study) are not section headings; those can stay `T.h2(i)`.

## 6. Design guidance (this is what separates a good library from a template dump)

* **Vary structure across a family.** 8 heroes must not be one hero with different padding. Change alignment (center / left / asymmetric),
  column ratios (5/7, 7/5, 1/1), media treatment (bleeding off-edge, cropped, floating cards, full-width), density and focal element.
* **Composition over decoration.** Let hierarchy do the work: scale contrast, whitespace, alignment, a single accent moment. Avoid gradient text everywhere,
  stacks of identical rounded cards with the same shadow, confetti blobs, and centered-everything.
* **The style owns looks.** Do not hardcode shadows, accent colors or radii. Use `al-card`, `al-btn`, `al-badge` and tokens. Do not use shadows alone to separate
  things (Swiss/Editorial/Blueprint have none): combine spacing, borders (`var(--al-hair) solid var(--al-border)`) and surfaces.
* **Real-looking content.** Prefer `mock()`, `avatars()`, `logos()`, stats, checklists, small UI fragments over empty boxes.
* **Responsive by construction**: `grid` with `minmax(0, 1fr)`, `clamp()` spacing, `min-width: 0` on grid/flex children, `text-wrap: balance` on headings (already base),
  `overflow-wrap: anywhere` for long unbreakable text. Use rem, not px.
* **Small and readable code**: semantic class names, grouped CSS, no dead selectors (the check warns), <= ~80 lines of CSS typical.
* Tiny, purposeful motion only (hover, open/close); one orchestrated moment at most. Reduced motion is handled globally.

## 7. Workflow

```bash
node tools/check.mjs --family hero --quick      # fast: lint + compiles React/Svelte/WebComponent for each layout
node tools/check.mjs --family hero              # + Chrome at 320/768/1280 in 3 styles: overflow, errors, popovers
node tools/shots.mjs --family hero --out /tmp/hero.png
node tools/shots.mjs --layouts hero-a,hero-b --width 390 --scale 0.8 --cols 6 --full --out <png>   # phone view, whole component
```
`shots.mjs` writes ONE contact-sheet PNG (layout x six very different styles). **Open it with the Read tool and critique it honestly**:
hierarchy, spacing, alignment, awkward wraps, empty areas, anything that looks generic or broken in any style. Fix, re-render. Check desktop AND phone.
Other styles worth trying: `--styles editorial-dark,swiss-light,blueprint-dark,sticker-dark,noir-light,neon-dark,bento-light,grove-dark`.
If someone else's file fails to load, the tools report it and carry on; fix only your own.
Two more checks before a pull request: `npm run similar -- --id <id>` (are we past 85% alike to a design we already have?) and `npm run motion -- --layouts <id>` (does it move?).

---

## 8. Animation: every layout may ship two copies (static and animated)

Add an optional `motion` string next to `css`. It is plain nested CSS, scoped like `css`, and it is the ONLY place for
entrance, ambient and decorative animation. The markup must not change between the two copies: never add classes for motion.
The library shows a "Animation on/off" switch and exports both copies, so keep `css` fully usable without it.

```js
motion: `
  .hero-title, .hero-lead, .hero-actions { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }
  .hero-lead { animation-delay: .08s; }
  .hero-actions { animation-delay: .16s; }
  .hero-media { animation: float 7s ease-in-out infinite; }
  @supports (animation-timeline: view()) {                 /* scroll reveal for sections below the fold */
    .feat-card { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }
  }
`,
```
* Shared keyframes you can name directly: `rise drop fade pop slide-in slide-in-end float drift pulse ping shimmer spin grow-x grow-y blink wiggle draw sheen tick`.
  Write your own `@keyframes` inside `motion` if you need something special (they are renamed per component automatically).
* Stagger with `animation-delay` or `:nth-child`. One orchestrated entrance per layout; calm ambient loops (float, pulse) only on small things.
* Do not animate layout properties (width, height, top, left). Use `transform`, `opacity`, `filter`, `background-position`, `clip-path`.
* The engine adds `overflow-x: clip` to the root and disables animation under `prefers-reduced-motion` for you.
* Aim for `motion` on at least two thirds of your layouts. A layout with nothing worth animating can skip it.
* Hover and focus transitions (`transition: ...`) belong in `css`, they are UI feedback and stay in the static copy.
* `node tools/check.mjs` renders the animated copy; `node tools/shots.mjs ... --motion` shows it (the sheet is a still, so expect elements mid-fade).

## 9. Light/dark switch

`import { themeToggle } from '../engine/parts.mjs'` and place `themeToggle()` in headers, footers, app shells, docs shells and
settings screens (about one in three of those layouts). It is a `button[data-theme-toggle]`; the library ships `theme.js` next to
the code and the engine adds the other color mode's tokens, so the switch works in every export. Do not write JavaScript yourself.
Add the tag `theme-toggle` to such layouts.

## 10. Authentication forms (auth family and anything with a sign-in form)

```js
h('form.auth-form', { action: '/api/auth/login', method: 'post', 'data-auth': 'login' }, ...)
```
* `data-auth` is one of `login | signup | forgot | reset`. Field `name`s: `name`, `email`, `password`, `confirm` (repeat password), `token` (hidden, reset), `remember`, `code` (OTP).
* Each field has a real `<label>`, correct `type`, `autocomplete` (`email`, `current-password`, `new-password`, `one-time-code`, `name`), `required`, `minlength="8"` on new passwords.
* Include `h('p.al-help', { 'data-auth-error': true, role: 'alert', hidden: true })` inside the form: errors and notices appear there.
* Password reveal: `button[type=button][data-auth-reveal][aria-controls=<input id>][aria-pressed=false]` next to the input (see `auth-login-card`).
* Social buttons say "SSO", "Passkey", "Magic link" (no brands). Keep them as links or buttons without behavior.
* Screens without a form to wire (OTP, passkey prompts, verify email, success) still use proper controls; give OTP inputs `inputmode="numeric"`, `autocomplete="one-time-code"`, `maxlength="1"` per box with `aria-label="Digit 1"`.
* Variety matters in this family: centered card, split screen with product art, full-bleed brand panel, modal sign-in, compact inline, stepper onboarding, passkey-first, magic link, 2FA, OTP, forgot, reset, verify email, account chooser, sign-up with plan picker, enterprise SSO.

## 11. Families added (prefixes in brackets)

* `mobile` [mob]: ONE app screen inside the phone frame. Build with `device([...])`, `appbar`, `tabbar`, `cell`, `chip`, `.al-list`, `.al-sheet`, `.al-fab` from the mobile kit (`engine/parts.mjs`), wrapped in a `section` root with
  `display: grid; place-items: center; padding: clamp(1rem, 4vw, 2.5rem); background: var(--al-surface-2);` (see `mobile-home-feed`). Design real apps: onboarding, sign in, feed, search, product detail, cart, checkout, order tracking, profile, settings,
  chat, inbox, player, podcast, map and ride, wallet, transactions, fitness, workout, calendar, habit tracker, meditation, recipes, travel, banking card, notifications, empty state, paywall.
  Variety of density and layout, not one screen with different words. Fixed pixel sizes are fine only inside hardware chrome.
* `appsite` [apx]: sections of a MOBILE APP's marketing website: hero with phone mockups (use `device()` or `mock('phone')`), screenshot carousel (scroll-snap), feature tour with phones, download band with `storeButtons()` and `qr()`, ratings and press strip, "how it works in the app", app + web split. No store trademarks.
* `business` [biz]: sections of real small-business sites. Headings and paragraphs use `T.*` (lorem) but names of dishes, services, rooms, classes, listings, courses are concrete plain strings so the layout reads right.
  Cover: restaurant (menu board, reservation), cafe, bakery, clinic or dental (services, booking, doctors), law or finance firm, real estate (listing grid, listing detail), agency (case studies), photography studio, architecture, gym or yoga (class schedule table), hotel or resort (rooms, booking bar), school or course (curriculum, enrolment), nonprofit (donate, impact), church or community, salon or spa, construction or trades (quote form, services), events (schedule, speakers, tickets), wedding, travel agency, car dealership, pet care, local news.
  Use `photo()` for imagery (section 19) and `mock()` for product UI. Booking and quote forms use real field names but no `data-auth`.
* `portfolio` [port]: personal and creative sites: intro with big type, project grid, case study header, timeline, skills, testimonials strip, contact CTA, link-in-bio, resume.
* `shop` [shop]: product grid, product card variants, product detail with gallery and options, cart drawer (popover), checkout summary, category tiles, promo strip, reviews. Prices are plain strings. No payment brand marks.
* `docs` [doc]: documentation shell (sidebar, content, on-this-page), API reference with request/response panes, changelog, status page, search results, quickstart tabs. Use `.al-mono` for code, `mock('code')` for snippets.
* `app` [app] (dashboards): these must look like products people pay for: analytics overview, CRM pipeline, finance/transactions, project board, inbox, calendar, file manager, billing and plans, team admin table, AI chat workspace, settings, onboarding checklist, command palette, activity feed, order management, support desk, devops monitoring.
  Use real-looking data (tables with 6 to 8 rows, delta chips, sparklines via `chart()`), sidebars that collapse to a top bar on phones, sticky headers, density and hierarchy of a real product. Not four identical cards with big numbers.

## 12. Center stage and widths

Layouts with `stage: 'center'` (modals, cards, auth, mobile) are shown inside `.al-stage`, a grid whose single column is as wide as the viewport minus padding.
Give the root `width: min(100%, 32rem)` (or similar) instead of viewport units, and use `repeat(n, minmax(0, 1fr))` for grids so wide fonts (Terminal, Sticker) cannot push it open.
`node tools/check.mjs` tests plain, aurora, brutal, terminal and sticker at 320, 768 and 1280. All of them must pass; wide mono fonts are the usual culprit.

## 13. Naming and honesty

* Quality first: cut a design that is generic after two honest attempts rather than shipping filler. Do not ship near duplicates.
* ids are globally unique: always `<family>-<slug>`; the slug names the idea (`hero-split-mock`), never a number.
* Realistic structure, lorem content: headings and paragraphs from `T.*`; concrete nouns only where the domain needs them. No real brands, logos, emoji or hand-written external URLs; photographs only through `photo()`/`avatar()`.
* Origin: every layout is a compiled pattern re-implemented for the library. Do not copy any specific site's markup or text.
* Put `// icons: a, b, c` comments if you build icon names dynamically.

---

# v2 rules (these win over anything above)

## 14. What changed
- **Prefix is `al-`** (atoms `al-btn`, tokens `--al-accent`, roots `al-<layout-id>`). Never type `ad-`: content blockers hide it.
- **`blurb` is required** on every layout: one sentence, 40 to 240 characters, describing *this* design (layout, density, what is distinctive). It is the search text, the SEO description and the card subtitle. Make each one different; no lorem ipsum, no "A nice hero".
- **`tags`**: 2 to 5 lowercase words (`centered`, `split`, `bento`, `dark-friendly`, `form`, `table`, `kanban`, `playlist`...). The library facets on them; the generator uses them to pick compatible sections. Do not repeat the family id as a tag.
- **Blocker-safe names.** Lint rejects class names, ids and layout ids containing the words `ad ads advert sponsor promo popup cookie consent gdpr`. Use `strip` (not banner), `dialog`/`sheet` (not popup), `notice` (not cookie), `offer` (not promo). The `banner` family uses the class prefix `strip-`.
- **Theme switch** layouts (`themeToggle()` part) are encouraged in nav, footer and settings families: people pick light or dark for the thing they copy.
- **Motion**: give about a third of the layouts a `motion` string (section 8). Static must be complete and beautiful on its own.

## 15. App screens (families with `native: true`: `mobile` and every `mobile-*` family)
These are phone screens. They are exported as HTML, React, Svelte and so on like everything else, **and** converted to React Native and Flutter by reading
the rendered result, so they follow a stricter subset:
1. Root is a `section` that wraps `device(screen)` from `parts.mjs`. The wrapper rules (grid, centering, padding, background) may use anything; they are not exported to native. The screen content is `.al-device__body` and below.
2. Inside the screen: **flexbox only** (`display:flex`, `flex-direction`, `gap`, `flex`, `align-*`, `justify-*`, `flex-wrap`). `position:absolute` for badges, FABs and overlays inside a `position:relative` parent is fine.
   Not allowed (lint errors): `display:grid` or any `grid-*`/`column*`/`float`, `::before`/`::after`/`::marker`, `content`, `backdrop-filter`, `filter`, `clip-path`, `mask`, `mix-blend-mode`, `position:sticky|fixed`, `<details>`, `popover`, `<table>`, `<select>`, `<dialog>`. Allowed tags: section header footer nav main article aside div ul ol li h1-h6 p span a button label input textarea small b strong em time form and svg (icons).
3. Sizes in `px`, `rem`, `%`, `flex` and `aspect-ratio`. No `vh`, `vw`, `clamp()`, `min()`, `max()` inside the screen. Colors, radii and shadows come from tokens (`var(--al-*)`) or atoms, as everywhere.
4. Text lives in text elements (`span p h1-h6 a button label small strong em time`). Do not mix bare text and elements as siblings.
5. Draw the screen in its final, most interesting state: the right tab selected, a sheet open (drawn inline, not a popover), inputs filled, a progress at 62%.
6. One `box-shadow` layer, one `border` per side, gradients with 2 or 3 stops (`linear-gradient(<deg>, a, b)`). Pictures are `photo()`/`avatar()` or `mock()`; gradients are for surfaces, never a stand-in for a photo. Icons only through `icon()`.
7. Interactions are not exported; buttons and links just need to look right. Keep `button`/`a` for anything tappable (they become pressables).
8. Authoring size: one screen is 40 to 90 lines. Reuse parts (`appbar`, `tabbar`, `cell`, `chip`, `sheet`, `fab`) and the mobile atoms; do not invent a new frame.
9. **Quality bar**: it must look like a screen from an app people pay for. 8pt rhythm, a clear first read, 44px touch targets, one accent used with restraint, real UI labels ("Now playing", "Add to queue", "Start workout") but no brand names, no real artists, songs, restaurants, banks or people. Use the copy helpers for names and lorem for long text.

## 16. What to build (ideas, not a checklist; pick the strongest, avoid near duplicates)
- `mobile` onboarding and system: splash with brand, welcome carousel, permission prompt, paywall with plans, profile, settings list, notifications, search with recents, empty state, error and offline.
- `mobile-music`: now playing (big art, scrubber, controls), library with filter chips, playlist, album, artist page, queue sheet, lyrics, radio/live room, search genres grid.
- `mobile-fitness`: today summary with rings, workout in progress (timer + set list), plan week view, class browse, run map and splits, nutrition log, progress charts, streaks.
- `mobile-health`: meditation player, sleep score, habit tracker, cycle calendar, medication reminders, appointment booking, vitals dashboard, breathing exercise.
- `mobile-food`: restaurant discovery, restaurant menu, dish detail with options, cart and checkout, live order tracking, recipe detail with steps, grocery list.
- `mobile-finance`: account overview, card details, send money, transaction list with filters, budget categories, savings goals, investing portfolio, crypto-neutral "assets" chart (no coin brands).
- `mobile-travel`: search form, flight results, stay detail, booking summary, itinerary timeline, boarding pass, map with pins, trip packing list.
- `mobile-social`: feed, story viewer, profile, create post, group page, event page, comments sheet, creator stats.
- `mobile-chat`: inbox, conversation with bubbles, voice message, group info, call screen (voice and video), contacts, channels.
- `mobile-shopping`: discovery home, category grid, product page with gallery and sizes, cart, checkout, order tracking, wishlist, seller dashboard.
- `mobile-media`: streaming home with rails, title detail, player controls, downloads, podcast episode list, news reader article, e-book reader.
- `mobile-learn`: course home, lesson with video, quiz question, language practice card, daily streak, certificate, kids activity picker, reading level.
- `mobile-work`: task list with groups, task detail, note editor with toolbar, calendar day view, inbox, focus timer, kanban column, document list.
- `mobile-utility`: weather (hourly + week), smart home rooms and device controls, scanner result, VPN connect, alarm list, file manager, battery and storage.
- `mobile-mobility`: ride request with map and fare options, live ride tracking, delivery tracking, transit route planner, parking session, EV charging stations.
- `mobile-games`: lobby, leaderboard, quest list, collection grid, reward chest, match result, profile and stats.
- `mobile-lifestyle`: event discovery, ticket with QR, venue seat picker, listing detail for real estate, pet profile and care schedule, plant care, dating discovery card stack, astrology daily.
- `filters` (web components, `stage: center`): horizontal filter bar with dropdown chips, faceted sidebar with checkbox groups and counts, price range slider with histogram, chip rows (single and multi select), segmented sort control, search input with filter popover, active filters bar with clear, color and size swatch pickers, date range, tag cloud, rating filter, mobile filter sheet, toolbar with view toggles (grid/list), command-style search with scopes. Use real `<input type=checkbox|radio|range>`, `<details>` and the popover API so they work without JavaScript.
- `forms`: multi-step wizard with progress, settings form sections, address and payment fields, file upload dropzone, OTP code input, survey with scales, date and time pickers, inline-edit profile card, newsletter preferences, feedback form, onboarding checklist.
- `data`: sortable data table with row actions, table with selection and bulk bar, list with avatars and statuses, timeline/activity feed, comment thread, notification panel, pagination styles, kanban-free "board" cards, key-value definition list, tree/file list, calendar agenda.
- `workspace`: kanban board, calendar month, calendar week, inbox 3-pane, chat workspace, file manager grid, settings shell with sections, billing page, command palette, editor with toolbar, roadmap/timeline, team directory, notifications center.
- `app` (dashboards, section 11): analytics, finance, CRM pipeline, devops/uptime, e-commerce admin, project overview, support desk, learning admin, fitness-coach admin.
- Business clusters (`restaurant`, `wellness`, `hospitality`, `property`, `pro`, `edu`, `portfolio`) are page sections that carry the industry: menus with prices, class timetables with booking, room cards with rates, listing grids with filters, service lists, practitioner cards, case study grids, curriculum accordions, donation tiers, impact numbers, opening hours + map placeholder, reservation form, quote form.
- `auth`: sign in variants (card, split with art, minimal, passkey first, magic link, SSO list), sign up (single step, multi step, with plan), forgot, reset, verify email, 2FA code, device approval, account locked, welcome back, org picker. Follow the auth contract in section 10; all must work with `auth.js`.

## 17. Before you open a pull request
- `node tools/check.mjs --family <id>` or `--layouts <id>`: lint with 0 errors and 0 warnings, every code target, 320, 768, 1024 and 1280px.
- A contact sheet with `node tools/shots.mjs --layouts <id> --styles plain-light,aurora-dark,terminal-dark,sticker-light --out sheet.png`; look at it and at a 390px render.
- A design is done when it looks distinct from its siblings, the `blurb` and `tags` are written, it has real content, it moves with a reason, and the similarity check shows nothing at 85% or more.
- The whole process, with the pull request checklist, is in `CONTRIBUTING.md`.

## 18. Responsive, variants and prompts (newest rules; they win)
- **Responsive is a hard requirement.** Fluid by default: `clamp()` for type and spacing, `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` or `repeat(n, minmax(0, 1fr))` for grids,
  no fixed widths wider than the container, wrap rows (`flex-wrap`), wide tables scroll inside their own wrapper, 44px touch targets, text never clipped. Check: 320, 768, 1024 and
  1280 wide (`node tools/check.mjs` tests them); also look at 390 in a contact sheet (`--width 390`). Mobile first: write the narrow layout, then `@media (min-width: ...)`.
- **Prompts are generated** from your layout (`promptFor` in src/engine/prompt.mjs reads the blurb, the tree and the CSS), so a precise `blurb` pays off twice. You may add an optional
  `brief` (at most 45 words): design intent a person would give an AI ("two columns on desktop, summary stays sticky, collapses to one column under 48em; the CTA is the only filled button").
- **Variants are welcome when they are real.** A template function that returns several layouts is fine (`const variants = (make, list) => list.map(make)`), but each variant must differ in
  structure or arrangement (image left or right, two or three columns, stacked or inline, cards or rows, centered or split), with its own id, name, blurb and tags. A color, radius or font
  difference is NOT a variant (styles already do that). Never ship two layouts a person would call the same design.
- **Count honestly.** The library shows layouts x 24 styles x 2 modes. A variant that only recolors, regrids or rewords another design adds nothing to that number; make it a different structure or leave it out.

# v3 rules (newest; they win over everything above)

## 19. Real photographs, avatars and icons
The library does not use gray boxes or gradient blobs where a picture belongs. A hero, a card, a gallery, a team member, a product, a dish or a room is a **real photograph**.
- `import { photo } from '../engine/photos.mjs'` then `photo({ theme, n, ratio, sizes, cls, eager, w })` returns a `<figure class="al-photo">` with a responsive `<img>`, an alt text from the catalog and a visible, credited
  caption ("Photo: Name / Unsplash"; the editor can hide, replace or remove it). Never write an `<img>` yourself.
  - `theme`: a catalog theme (listed below). The site's industry may remap the pool, so one layout serves a gym, a clinic or a hotel; pick the theme that fits the layout's default story.
  - `n`: which photo of the theme (wraps around). Use a different `n` for every picture inside one layout so no photo repeats on screen, and start at different numbers in sibling layouts.
  - `ratio`: a CSS ratio such as `'4 / 3'`, `'16 / 9'`, `'1 / 1'`, `'3 / 4'`. Set it, or give the figure a sized container with `cls: 'al-photo--fill'` so it fills a grid cell.
  - `sizes`: the real rendered width, for example `'(min-width: 64rem) 33vw, 100vw'`. `eager: true` only for the first image above the fold. `w`: the largest width to request (default 1200).
  - `cls`: `al-photo--bg` (absolute background inside `.al-onphoto`, add `.al-scrim` for text contrast), `al-photo--fill`, `al-photo--round`, `al-photo--flat` (square corners).
  - Text on a photo always sits on `.al-scrim` or a solid surface; check contrast at 320px where the text covers more of the picture.
- Themes today: construction, architecture, interior, office, renovation, house, warehouse, roofing, machinery, carpentry, welding, landscaping, solar, blueprint, skyline, handshake, coworking, factory,
  trucks, restaurant, hotel, gym, dental, product, portrait, food, cafe, fashion, travel, nature, workspace, gadgets, beauty, wellness, medical, school, music. If the story needs a theme that is missing, use the nearest one and
  say so in your report; do not edit the catalog.
- **People**: `avatar(i, size)` and `avatars(n, start)` already show real portraits with an initials fallback. For a large portrait (team cards, testimonials with a photo) use `photo({ theme: 'portrait', n, ratio: '3 / 4' })`.
- `mock()` (a drawn product screen) is right for software UI. `ph()` stays only for abstract blocks (a map, a video poster you want to keep neutral); prefer `photo()` whenever the content is a picture.
- Photo layouts must look right while images load (the figure paints a surface color) and when a user removes the photo in the editor (the figure collapses cleanly; do not rely on its height for the rest of the layout).
- Icons: only `icon('lucide-name', { size })`. The name must exist in Lucide (2,000+ icons; see `assets/icons-data.js` or the Icons page); a wrong name fails the build.
- Copy: use `T` for lorem and `D` (src/engine/copy.mjs, import { D }) when the layout is about a business or the words should follow the site's industry. Everything is a function of an index (the same index gives the same text): `D.h1(i)`, `D.h2(i)`, `D.lead(i)`, `D.p(i)`, `D.q(i)`, `D.a(i)`, `D.cta(i)`, `D.area(i)` return strings; `D.svc(i)` -> { title, body }; `D.proj(i)` -> { title, place, kind }; `D.step(i)` -> { title, body }; `D.quote(i)` -> { text, name, role, initials }; `D.stat(i)` -> { v, l }. With the lorem text bank on they return lorem; with "sample" they return believable copy for the industry.

## 20. Quality bar (what to look at in the contact sheet)
- Each layout answers one real job ("let a visitor compare three plans", "pick a time slot") and has a clear hierarchy: one primary action, quiet secondary text, deliberate spacing on a 4/8 rhythm.
- Siblings in a family differ in structure, not only in decoration. Prefer 5 distinct layouts over 8 near duplicates.
- Check in at least five styles (plain, editorial, terminal, sticker, aurora) light and dark; a layout that only works in one style is not finished. Use tokens, never fixed colors.
- Real content density: three to six items, believable sample text, no empty states unless that is the design. Numbers and names are fictional, never real brands or people.
- Responsive from 320px: stack, wrap, `min-width: 0` on grid and flex children, no horizontal scroll, controls at least 44px tall.
- Keep each file under about 60 KB and write compact CSS; share repeated CSS inside the file through constants.

# v4 rules (trade sets, motion and credit; newest)

## 21. Trade sets and signature designs
A **trade set** is the group of designs made for one trade (barbershop, bakery, law firm...). 50 trades share 54 structures that live in `_biz-hero.mjs`, `_biz-menu.mjs`, `_biz-people.mjs`, `_biz-show.mjs`, `_biz-visit.mjs`, `_biz-sig.mjs`, `_biz-estate.mjs` and `_biz-events.mjs`. A template is `'key': (F) => ({ name, blurb, tags, build, css, motion })`; its classes start with `bz-` and `bizLayouts(trade)` (in `_biz-flavors.mjs`) renames them to the trade's prefix and fills in the trade's pattern (`F.motif`), icons (`F.icons`), brand mark (`F.mark`), uppercase voice (`F.caps`) and gift line (`F.gift`).
- **Words come from `D`, not `T`.** `D.svc(i)` (title, body, price, minutes), `D.team(i)`, `D.hours(i)`, `D.proj(i)`, `D.step(i)`, `D.q(i)` and `D.a(i)`, `D.h1(i)`, `D.h2(i)`, `D.cta(i)`, `D.area(i)`, `D.rating()` (always a real star rating), `D.stat(i)`. A trade's own words are in `src/engine/ind-*.mjs`.
- **A signature design** only makes sense for its trade (a chair picker, a class timetable, a quote calculator, a day by day itinerary). Write it in `_biz-sig.mjs` and list its key in the trade's `sig` in `src/engine/kit-flavors.mjs`.
- **Anchors and links.** A section's anchor comes from its role (`ROLE_ANCHOR` in `kit-flavors.mjs`: menu, index, timetable and itinerary are `services`; `team`; `proof` is `reviews`; `gallery`; `visit`; `book`; `faq`). Do not write section ids yourself (the linter rejects them). Link to them with `#services`, `#team`, `#reviews`, `#gallery`, `#visit`, `#book` and `#faq`. When a whole site is assembled the generator checks every anchor: a nav or footer link to a section the site does not have is dropped, and a dead button becomes a `mailto:`.
- **Content that only some trades have.** If an element appears only when the trade's copy has the data (a duration, say), list its class in `optional: ['bz-row__time']` on the design so the linter does not warn that the CSS targets a missing element.
- **No page chrome of its own.** A design never invents a phone number, street or address; use `PLACE` from `src/engine/placeholders.mjs` (the generator replaces them with the person's own details).
- **Trade words beyond the basics.** A trade's copy file can also give `sells` (what it sells), `h2` (the five section headings), `step` (four steps), `labels` (navigation words, then the footer's "Hours" and the venue heading), `open` (the "open today" chip and fact: a conference has doors, not hours) and `nav`/`close`. A conference is the worked example: `src/engine/ind-events.mjs`.
- **A trade can rearrange its page.** `roles` in `kit-flavors.mjs` lists the parts of the site in order (the conference puts speakers before the programme and the tickets). A new part needs a key in `ROLE_KEYS` (`presets.mjs`) and an anchor in `ROLE_ANCHOR`. The conference's own designs (day tabs, an agenda grid, ticket stubs, a speaker wall) are in `_biz-events.mjs`: copy that file to see how a tab switch, a saved-sessions counter and a perforated stub work with no script.
- **Phone first.** Test a trade set at 390px with `npm run site:preview -- --preset kit-<trade> --width 390`. Figures, quotes and lists have no browser margins (the base resets them) but photo credits are real elements: keep captions as direct children (`.x > figcaption`) so they never catch the credit chip.

## 22. Credit
Add one line to the design so your name is shown with it:

```js
author: { name: 'Jane Doe', url: 'https://github.com/jane' },   // url is optional and must be https
```

It appears on the design's page ("Designed by"), on the Credits page, in the API (`/api/v1/layouts/<id>`) and in `CONTRIBUTORS.md`, which `npm run contributors` rebuilds. Names and links are escaped everywhere. Use the same name on every design you add.

## 23. Motion checklist
- Scroll reveals (`animation-timeline: view()`) are only visible once the visitor has scrolled to them, and they sit under `@supports`, so a browser without the feature shows everything. A full-height screenshot never scrolls: use `npm run site:preview`, which makes the viewport as tall as the page.
- Printing stops every animation (the base styles do it), so nothing stays hidden on paper.
- `npm run motion -- --layouts <id>` reports whether the design moves when it appears and whether it keeps moving.
