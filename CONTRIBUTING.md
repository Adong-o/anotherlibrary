# Contributing to anotherlibrary

Thank you for helping. The project is MIT licensed and every kind of help is welcome: a new design, a better one, a whole new trade, copy, photographs, a fix, a translation of the docs, a bug report.

## How it works (read this first)

There is no database and there are no accounts. The library is plain files in this repository.

* **A design is one file** in `src/layouts/contrib/`. It registers itself, so two pull requests never edit the same file.
* **Your name goes in that file**, in an `author` line. From there it is read by the design's page on the website, the Credits page, the API and `CONTRIBUTORS.md`. There is no list to edit and nothing to ask us for.
* **Checks decide the basics.** Lint, the code for every target, four screen widths and a similarity check run on your machine and in CI. Review is then about taste and originality, which no script can judge.

## Set up

```bash
npm install          # development tools only; the built website needs nothing
npm run build        # builds assets/app.js and assets/site.css
npm run serve        # http://127.0.0.1:4173
```

Node 22 or newer. Chrome or Chromium is needed for the browser checks (`CHROME=/path/to/chrome` if it is not in the usual place). Open `index.html` straight from the folder or use the server; both work.

## 1. Add a design

1. **Pick a category and see where we are thin.** `npm run new:design -- --list` shows every category. The contribute page (<https://library.adongo.me/contribute/>) lists the ones with three designs or fewer.
2. **Scaffold it.** `npm run new:design -- hero-ticker "Hero with a ticker"` writes `src/layouts/contrib/hero-ticker.mjs`, ready to edit. The id starts with its category.
3. **Build it.** Read `src/layouts/AUTHORING.md`. It is short and it is the contract: one tree per design, tokens only, responsive from 320px, motion with a reason, real photographs from the catalog, an honest `blurb` and `tags`.
   Prefer an AI assistant? `npm run new:design -- --brief hero-ticker "a slow ticker of customer names"` prints a complete brief (the rules, the file format and every design already in the category). Paste it into your assistant, then paste its answer into the file.
4. **Add your name.** One line in the file:

   ```js
   author: { name: 'Jane Doe', url: 'https://github.com/jane' },   // url is optional and must be https
   ```

   Use the same name and url on every design you add, and you are counted once with all your designs listed.
5. **Check it.**

   ```bash
   npm run check -- --layouts hero-ticker          # lint, every code target, four screen widths, light and dark
   npm run similar -- --id hero-ticker             # is it too close to a design we already have?
   npm run motion -- --layouts hero-ticker         # does it move when it appears, and does it keep moving?
   node tools/shots.mjs --layouts hero-ticker --out sheet.png    # a contact sheet to look at
   ```

   Ready means: 0 lint errors and warnings, nothing overflows at 320px, it looks different from its neighbours in every style, and it moves.
6. **Compare it with your own eyes.** Paste the HTML and CSS into the design checker (<https://library.adongo.me/check/>) or run `npx anotherlibrary similar --file my-design.html --css my-design.css`. The closest designs appear beside yours. At 85% alike or more the library already has it: improve that one instead, or make the difference clear. Between 68% and 85% is close: say what is different in the pull request.
7. **Open a pull request** with the similarity result and the contact sheet. CI runs the lint, the tests and the same similarity check.

No clone? Paste your code into the design checker, press "Open an issue" and we will take it from there.

## 2. Make a trade set better

A **trade set** is the group of designs made for one trade (barbershop, bakery, law firm...). Each trade gets the same set of shared structures (`src/layouts/_biz-hero.mjs`, `_biz-menu.mjs`, `_biz-people.mjs`, `_biz-show.mjs`, `_biz-visit.mjs`), dressed with that trade's pattern, icons, photographs and words, plus **signature designs**: designs that only make sense for that trade (a chair picker for barbers, a class timetable for yoga, a quote calculator for cleaners, a day by day itinerary for travel).

To add a signature design:

1. Write the template in `src/layouts/_biz-sig.mjs`. Copy one of the existing ones (`book-chairs`, `timetable-week`, `quote-calc`, `itinerary-days`) and keep its shape: a function of the trade's flavor `F` that returns a design. Classes start with `bz-`; the trade's prefix replaces it for each trade.
2. Use `D` from `src/engine/copy.mjs` for words (`D.svc(i)`, `D.team(i)`, `D.proj(i)`, `D.hours(i)`, `D.rating()`), so every trade says its own things.
3. Add its key to the trade's `sig` list in `src/engine/kit-flavors.mjs`. If a design only suits some trades, list it only there.
4. `npm run check -- --family barber` and `npm run motion -- --family barber`, then `npm run site:preview -- --preset kit-barber` to see it inside a whole site.

## 3. Add a new trade

Four places:

1. `src/layouts/families.mjs`: one entry in the industries group, `['id', 'Name', 'icon', 'what it has', { industry: 'id' }]`.
2. `src/engine/ind-personal.mjs`, `ind-food.mjs`, `ind-places.mjs` or `ind-pro.mjs`: the trade's copy bank. Fields are listed at the top of each file: name, photo themes, kicker, ticker words, headlines, services with prices and minutes, team, projects or dishes, reviews, stats, opening hours, questions, calls to action, areas, steps and sample business names. Write what a real shop would say, with real prices, not placeholders.
3. `src/engine/kit-flavors.mjs`: a `FLAVORS` entry (industry, motif, mark icon, eight icons, optional `caps` for an uppercase voice, optional `sig`, and the `look` it opens with), and a line in `GIFT_LINE` (or add the trade to `NO_GIFT` if gift cards make no sense).
4. `src/layouts/<id>.mjs`: two lines, `import { bizLayouts } from './_biz-flavors.mjs';` and `export default bizLayouts('<id>');`.

Then:

```bash
npm run check -- --family <id>
npm run motion -- --family <id>
npm run site:preview -- --preset kit-<id> --width 1280      # the whole site, then again with --width 390
```

Look at the site on a phone width before you send it. The kit shows up in the generator automatically.

## 4. Other ways to help

* **Photographs.** Add to the catalog in `src/engine/photos.data.mjs` under the right theme. They must be under the Unsplash License or another free license, and are always credited.
* **Copy.** Better words for a trade are as valuable as a new layout: services, prices, FAQs, reviews. Small pull requests are fine.
* **Styles and colorways.** `src/styles/` (`set-a.mjs` to `set-d.mjs` for styles, `colorways.mjs` for colorways). Check contrast with `npm run audit`.
* **Docs and translations**, **bug reports**, **ideas**: open an issue.

## Rules that keep the library good

* **Original work only.** Do not copy markup, text, images or icon art from another library, template or site.
* **A structure of its own.** A design that is another design with different colors, a different grid count or different words is not a new design. The similarity check measures this; a human reads it too.
* **Peak, not slop.** The library is for designs people would be glad to ship. If you would not put it on your own site, do not send it.
* **Motion with a reason.** An entrance that fits the idea, and a loop only where it adds something. Everything must stop under `prefers-reduced-motion` (the engine does this globally; do not fight it).
* **No brand names, real people, logos or emoji in previews.**
* **Images** are real photographs from the catalog (`photo()`), always with their credit.
* **Icons** come from Lucide through `icon('name')`.
* **Responsive is not optional.** If it breaks at 320px, it is not done. Test the phone first.
* **Accessible by default:** landmarks, labels, focus styles, contrast from the token pairs, keyboard use.

## Review

A maintainer looks at: the contact sheet, the similarity result, a phone width and a desktop width, and the code for the rules above. We will say what to change, or why not. A design that is close to an existing one is not rejected for it; it needs to say clearly what is different.

## Bugs and ideas

Open an issue on GitHub (<https://github.com/adong-o>) or write to adongoabc@proton.me. Include the design id, the style, the language tab and the screen width.

By contributing you agree that your work is released under the MIT license.
