# Put anotherlibrary on library.adongo.me

The site, the command line (`npx anotherlibrary`), the JavaScript SDK and the JSON files for AI tools all read one address from `site/config.mjs`. It is already set to **https://library.adongo.me**. Nothing in the code needs to change. These are the things only you can do, in order. Each takes a few minutes.

> You do not need a server. The whole site is static files. Cloudflare Pages, Netlify, Vercel and GitHub Pages are free for this.

## 0. Try it on your computer first

```bash
npm install
npm run build:site          # writes the finished site into dist/site (about 5 seconds)
npm run serve               # or open dist/site with any static server
```

`npm run build:site` gives every address its own real page (`/c/hero-centered/`, `/library/hero/`, `/docs/api/` ...) with its own title, description, social card and JSON-LD, writes `sitemap.xml`, `robots.txt`, `404.html`, `llms.txt` and the API files, and checks all of it. Upload that one folder anywhere and it works. No rewrite rules are needed.

## 1. Put the code on GitHub

Create an empty repository named `anotherlibrary` under your account (https://github.com/new), then in this folder:

```bash
git init
git add .
git commit -m "anotherlibrary 1.3.0"
git branch -M main
git remote add origin https://github.com/adong-o/anotherlibrary.git
git push -u origin main
```

If you want the repository somewhere else, change `repo` in `site/config.mjs` and `repository` / `bugs` in `package.json`.

## 2. Choose a host and connect the repository (Cloudflare Pages recommended)

1. Cloudflare dashboard, **Workers & Pages**, **Create**, **Pages**, **Connect to Git**, pick `anotherlibrary`.
2. Build settings: **Build command** `npm ci && npm run build:site`, **Build output directory** `dist/site`.
3. Environment variable: `NODE_VERSION` = `22`.
4. **Save and Deploy.** The first build takes a minute or two.

Why Cloudflare: it is free, fast everywhere, serves `404.html` correctly, reads the `_headers` file the build writes (that is what turns on CORS for the API files), and runs the live API from the `functions/` folder (step 4). For Vercel, the root `vercel.json` selects the `dist/site` production build. Other hosts are fine too: `deploy/netlify.toml`, `deploy/github-pages.yml`, `deploy/nginx.conf` and `deploy/Caddyfile` are ready to copy.

## 3. Point library.adongo.me at it

In the Pages project open **Custom domains**, **Set up a custom domain**, type `library.adongo.me`.

- If the DNS for `adongo.me` is on Cloudflare, it adds the record for you.
- If the DNS is somewhere else (your registrar, Namecheap, GoDaddy ...), add this record where you manage DNS:

  | Type | Name | Target |
  | --- | --- | --- |
  | CNAME | `library` | `<your-project>.pages.dev` |

HTTPS turns on by itself within a few minutes. Your main `adongo.me` site is not touched: only the `library` name moves.

## 4. The live API (optional, already included)

`functions/api/v1/[[path]].js` runs the whole HTTP API (search, code for any language, prompts, site zips) on Cloudflare Pages with no extra setup. Without it the static JSON files under `/api/v1/` still answer, and the website, the CLI and npm do not need it at all, because they generate everything themselves. There is no rate limit built in; if the API gets busy, add Cloudflare's rate limiting to `/api/v1/sites*`.

## 5. Publish to npm (so `npx anotherlibrary` works for everyone)

The name `anotherlibrary` was free when this was written. If npm says it is taken, change `name` in `package.json` (a scope such as `@adongo/anotherlibrary` always works) and `npm` in `site/config.mjs`.

```bash
npm login                    # your npm account; turn on two-factor authentication
npm run smoke:pack           # installs the package in an empty folder and runs it, to be sure it works
npm publish --access public  # prepublishOnly runs the tests and the smoke check first
```

After that, anybody can run:

```bash
npx anotherlibrary add hero-centered          # drops the design into their project (finds React, Next.js, Svelte, PHP, Leptos by itself)
npx anotherlibrary list --q pricing
npx anotherlibrary site --preset saas --out ./my-site
npx anotherlibrary doctor                     # checks the install and whether library.adongo.me answers
```

To publish new versions from GitHub: create an npm *Automation* token (npmjs.com, Access Tokens), add it to the repository as the secret `NPM_TOKEN` (Settings, Secrets and variables, Actions), bump `version` in `package.json`, and publish a GitHub release. `.github/workflows/release.yml` does the rest, with provenance.

## 6. Get found (search engines, social, AI tools)

- **Google Search Console**: add `https://library.adongo.me` as a property, verify it (the DNS TXT option is easiest), then **Sitemaps**, submit `sitemap.xml`. Do the same in Bing Webmaster Tools (it can import from Google).
- **Social cards**: every page already carries its own preview image. Paste a design link into https://cards-dev.x.com/validator or LinkedIn's Post Inspector once to warm the cache.
- **AI tools**: `https://library.adongo.me/llms.txt` and `/llms-full.txt` describe every design, and each design has a ready prompt at `/api/v1/prompts/<id>.md`.
- Link to it from `adongo.me` and your GitHub profile. Links from real pages are the strongest signal there is.

## 7. Check everything

```bash
npm run domain -- --check
```

It looks at the live site and lists what is fine and what to fix, in plain words: DNS, HTTPS, a design page, the 404, the sitemap, robots.txt, the social card, the API files and CORS, and whether the package is on npm.

## How the pieces use the address

| Piece | What it does | Reads the address from |
| --- | --- | --- |
| Website | Real pages, canonical links, sitemap, social cards | `site/config.mjs` at build time |
| `npx anotherlibrary` | Works offline (the engine is inside the package). `--remote` asks the hosted API instead, `open` and `url` print the page of a design | `site/config.mjs`, or `ANOTHERLIBRARY_URL` |
| JavaScript SDK | `createClient()` is local; `createClient({ remote: true })` is the hosted API | same |
| HTTP API and static JSON | `/api/v1/...` with CORS open | the host |
| `llms.txt`, OpenAPI | Absolute links to the files above | `site/config.mjs` at build time |

## Later

- **New domain**: `npm run domain -- other.example.com`, then `npm run build:site` and deploy.
- **Update the site**: push to `main`; the host rebuilds. Social cards for new designs: `node tools/seo.mjs dist/site --og all` once (needs Chrome), then commit `assets/og`.
- **Something is wrong**: `npm run domain -- --check` first. A 404 on a design page means the upload is missing the folder for it (upload all of `dist/site`). Missing CORS means `_headers` was not uploaded or your host ignores it (use the file in `deploy/`).
- **A release that has to fit an upload limit**: `npm run dist -- --split` writes two zips, `anotherlibrary-<version>.zip` (the site, sources and tools) and `anotherlibrary-<version>-prompts.zip` (the 2 x N pre-built AI prompt files). Unzip the first, then move the `prompts` folder from the second to `api/v1/prompts` (replacing the small README there). The site and the CLI do not need the prompts (they build them); a static host needs them for `/api/v1/prompts/<id>.md`. `npm run build:api` writes them again.
