# anotherlibrary

Open source (MIT) website and app designs, icons and a website generator. Pick a design and copy the code for HTML and CSS, React, Next.js, Svelte, PHP, Rust (Leptos) or Web Components. Or generate a whole site for a barbershop, a bakery, a law firm or a SaaS product and download it as a zip.

Live at <https://library.adongo.me>. Made by Adongo, <https://adongo.me>.

* **Library.** Browse designs by category, style and colorway. Every design shows a live preview next to its code. Mobile app screens also export to React Native and Flutter (in progress).
* **Trade sets.** 49 trades (barbershop, salon, tattoo, bakery, restaurant, gym, clinic, law, farm, florist, estate agent, architecture studio, insurance broker, pharmacy, care home, sports club, festival, university, solar installer and more) each have their own set of designs, with the right copy, photographs, icons, patterns and sections for that trade, not a generic template with the words swapped. An estate agent gets a buy, rent or sell search and homes you can filter and save; a club gets a fixture list; a pharmacy gets an "is it a pharmacy job?" guide.
* **Shops and app sites.** Two whole site types with designs made for them, not borrowed from SaaS: an online shop (collections, a product grid you can filter, a product page, offers with live totals, a bag, reviews, shipping help) and a mobile app website (a fan of phones, a code to scan, screenshot galleries, feature tours, store-style reviews, download sections and an iPhone or Android switch). Both work with no script.
* **Motion.** Every design moves: an entrance, and in many a loop that belongs to the trade (a turning barber pole, a timetable that fills in, a price that counts up as you pick services). Motion has an on and off switch and stops for visitors who ask their system for less motion.
* **Generator.** Choose a trade (or roll a random site), reorder sections, swap any section for another design, add your contact details, preview and download a project with a README for the language you picked. Links jump to the right section, buttons and booking forms open an email to you, and the contact details you enter are used everywhere. Personal sites have their own presets (a portfolio with 27 designs to mix, a link in bio page and a one page resume), and the README inside every download lists the few links and details to replace before you publish.
* **Styles and colors.** 24 styles, light and dark, 32 colorways, a color picker per part (background, text, accent, radius, fonts), sample text or lorem ipsum.
* **Icons.** 2,000+ line icons (Lucide), searchable, with code for 10 targets, a sprite and a zip.
* **Editor and prompts.** Change any text, remove icons, swap photos; the code updates as you type. Every design has a prompt that makes an AI rebuild it exactly.
* **API, SDK and CLI.** The same engine as an HTTP API, static JSON, a JavaScript SDK and a command line. See [docs/API.md](docs/API.md).

No build step is needed to use it. Unzip, open `index.html`. It works from a folder (`file://`) and on any static host.

## Contribute

There is no database and there are no accounts. **A design is one file.** You add a file, open a pull request, and your name goes in the file, so it shows up on the design's page, on the Credits page, in the API and in [CONTRIBUTORS.md](CONTRIBUTORS.md). Nothing else has to be edited, so two pull requests never touch the same file.

### Add a design

```bash
npm install
npm run new:design -- --list                                  # every category
npm run new:design -- hero-ticker "Hero with a ticker"        # writes src/layouts/contrib/hero-ticker.mjs
npm run new:design -- --brief hero-ticker "a slow ticker"     # a full brief to paste into an AI assistant, if you prefer
```

Edit the file: one tree of elements and scoped CSS, using the `--al-*` tokens so all 24 styles and both modes work. Then:

```bash
npm run check -- --layouts hero-ticker      # lint, every code target, four screen widths
npm run similar -- --id hero-ticker         # is it too close to a design we already have?
npm run motion -- --layouts hero-ticker      # does it really move?
node tools/shots.mjs --layouts hero-ticker --out sheet.png   # a contact sheet to look at
```

Open a pull request with the similarity result and the contact sheet. CI runs the same lint, tests and similarity check.

No clone? Paste your HTML and CSS into the design checker at <https://library.adongo.me/check/>, press "Open an issue" and we will take it from there.

### Put your name on it

Add one line to your design file:

```js
author: { name: 'Jane Doe', url: 'https://github.com/jane' },   // url is optional and must be https
```

`npm run contributors` rebuilds [CONTRIBUTORS.md](CONTRIBUTORS.md) from those lines (CI does too). Never edit that file by hand.

### Make a trade better, or add a new one

* **A signature design for a trade.** Each trade set is built from shared structures in `src/layouts/_biz-*.mjs`. A signature design is one that only makes sense for that trade: a chair picker for barbers, a class timetable for yoga, a quote calculator for cleaners. Write it in `_biz-sig.mjs` and list its key in the trade's `sig` in `src/engine/kit-flavors.mjs`.
* **A new trade.** Four places: an entry in `src/layouts/families.mjs`; a copy bank in `src/engine/ind-*.mjs` (services with prices, team, hours, FAQ, reviews, sample business names); a flavor in `src/engine/kit-flavors.mjs` (pattern, icons, mark, look); and a one line file `src/layouts/<id>.mjs` with `export default bizLayouts('<id>');`. Then `npm run check -- --family <id>` and `npm run site:preview -- --preset kit-<id>` to see the whole site.
* **Copy, photographs, styles, colorways, docs, bug reports.** All welcome. Photographs must be under the Unsplash License or another free license and are always credited.

The full guide, with the rules and what review looks for, is [CONTRIBUTING.md](CONTRIBUTING.md). The contract for writing a design is [src/layouts/AUTHORING.md](src/layouts/AUTHORING.md).

### What gets merged

A design is welcome when it is original work, has a structure of its own (not another design with different colors), is responsive from 320px, uses tokens only, moves with purpose, is accessible by keyboard, and uses real photographs and real sounding copy for what it is. The library is for designs that are good, not for more designs. Anything that is only an arrangement of the same parts we already have is better as an improvement to the existing design.

## Run it and build it

```bash
npm install
npm run build        # readable bundle with a source map
npm run build:min    # minified
npm run serve        # local server on http://127.0.0.1:4173
npm run dist         # minified site and a zip you can publish (dist/)
npm run dist -- --split   # the same as two smaller zips (site, and the pre-built AI prompt files) for upload limits
npm test             # icons, editor, generator, similarity checker and API
```

Node 22 or newer. Chrome or Chromium is needed only for the checks (`CHROME=/path/to/chrome` if it is not in the usual place).

```
anotherlibrary/
  index.html            the website (open this)
  assets/               built JavaScript, CSS, fonts and icon data
  api/                  v1/ static JSON and prompts, server.mjs (Node), handler.js (Workers, Deno, Bun, Vercel)
  sdk/                  the JavaScript SDK
  bin/                  the anotherlibrary command line
  src/engine/           the engine: tree, styles, emitters, copy, photos, generator, checks
  src/layouts/          every design (one file per category, and contrib/ for single designs)
  site/                 source of the website
  tools/                build, lint, test and screenshot tools
  docs/                 architecture, API and deployment notes
```

## Use it from code

```bash
npm run api                                  # http://127.0.0.1:8787/api/v1/ (and the website at /)
npm run build:api                            # static JSON, prompts, openapi.json, llms.txt, api/handler.js, assets/sdk.js
node bin/anotherlibrary.mjs list --family barber
node bin/anotherlibrary.mjs code hero-centered --target react --style aurora --mode dark --out ./hero
node bin/anotherlibrary.mjs prompt hero-centered > prompt.md
node bin/anotherlibrary.mjs site --preset kit-barber --name "Kingsway Barbers" --target html --out ./kingsway
node bin/anotherlibrary.mjs presets          # every kind of site, and a kit for each trade (kit-barber, kit-bakery, ...)
```

```js
import { createClient } from './sdk/anotherlibrary.mjs';
const al = createClient();                   // local engine, offline. Pass { baseUrl } to use a deployed API.
const files = await al.code('hero-centered', { target: 'react', mode: 'dark' });
const site = await al.site({ name: 'Lumen', target: 'html', sections: [{ layout: 'nav-simple' }, { layout: 'hero-centered' }] });
await al.write(site, './lumen');
```

## Tools

| Command | What it does |
| --- | --- |
| `npm run check -- --layouts <id,id>` or `--family <id>` | Lints and compiles designs for every target, then tests them in Chrome at 320, 768, 1024 and 1280px (`--quick` skips the browser) |
| `npm run similar -- --id <id>` | The closest designs to yours and a score (85% and up: we already have it; 68 to 85%: say what is different) |
| `npm run motion -- --layouts <id>` | Whether a design moves when it appears and keeps moving |
| `npm run counts` | The honest numbers (layouts, combinations, designs with their own structure); add `-- --write` to update this README |
| `node tools/shots.mjs --layouts <id> --out sheet.png` | A contact sheet of a design in several styles and modes |
| `npm run site:preview -- --preset kit-<id> --width 390` | A screenshot of a whole generated site (any width) |
| `npm run new:design` | Scaffolds one design file, or prints a brief for an AI assistant |
| `npm run contributors` | Rebuilds CONTRIBUTORS.md from the `author` lines |
| `npm run build:api`, `npm run seo`, `npm run domain` | API files, sitemap and search metadata, hosting and domain notes |

## How the designs are made

Each design is a small tree of elements plus scoped CSS, written once. The engine applies one of 24 styles (tokens for color, type, radius, borders and shadow) in light or dark, and writes the same markup for every language. The number shown for a design is layouts x 24 styles x 2 modes; colorways, fonts and animation are extra options and are not counted.

The honest count: **2,230 layouts, which is 107,040 combinations.** Of those layouts, 1,638 are the trade sets: 54 shared structures re-themed for 50 trades (each with its own pattern, icons, copy and photographs), including the signature designs a trade gets for itself. Count each shared structure once, add the layouts that are not part of a trade set, and you get **646 designs with a structure of their own, which is 31,008 combinations.** When you add a design, it is that second number you grow, and the similarity checker counts a trade set's shared structure once.

Every design moves: a universal motion layer staggers repeated groups into view, and signature designs add their own motion (a route that draws itself, a ticker, a filter that reshuffles). `npm run motion -- --layouts <id>` proves a design moves, and `npm run motion -- --family <id> --hidden 1` checks that nothing animates while hidden.

## Credits and licenses

MIT. Icons are Lucide (ISC, with Feather MIT portions); fonts are open (SIL OFL 1.1); photos are hotlinked from Unsplash with credits. See [NOTICE.md](NOTICE.md).

Made by Adongo with the help of Claude (Anthropic). <https://adongo.me> · [X @adongoabc](https://x.com/adongoabc) · [GitHub adong-o](https://github.com/adong-o) · adongoabc@proton.me
