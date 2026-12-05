# API, SDK and CLI

One core (`src/api/core.mjs`) answers four ways: an HTTP API, static JSON files, a JavaScript SDK and a command line. They cannot disagree, because they call the same functions. The route table (`src/api/routes.mjs`) drives the HTTP handler, `openapi.json`, `llms.txt` and the website's docs page.

Read only. No keys. No data is kept. The slop style is never available (`400 slop_not_available`). The same text is on the website under Docs, *HTTP API and static JSON* and *JavaScript SDK and CLI*.

## Static JSON

`npm run build:api` writes these next to the site (releases already contain them). Paths are relative to `api/v1/`.

| File | Contains |
| --- | --- |
| `index.json` | counts, version, every file |
| `layouts.json` | every design: `id, name, family, category, group, blurb, tags, animated, phone` |
| `layouts/{id}.json` | one design with styles, modes, targets, related designs and links |
| `families.json`, `groups.json`, `styles.json`, `colorways.json`, `targets.json`, `presets.json` | reference lists |
| `prompts/{id}.md`, `prompts/{id}.short.md` | exact and short AI prompts for the default look (HTML, plain, light) |
| `openapi.json` | OpenAPI 3.1 |

`/llms.txt` and `/llms-full.txt` are plain-text maps for AI assistants. `_headers` adds CORS on Netlify and Cloudflare Pages.

## HTTP API (`/api/v1`)

| Request | Returns |
| --- | --- |
| `GET /layouts?family=&group=&q=&tag=&animated=&phone=&limit=&cursor=` | `{ total, count, limit, next, items }` |
| `GET /layouts/{id}` | one design |
| `GET /layouts/{id}/code?target=&style=&mode=&colorway=&accent=&radius=&motion=&copy=&brand=&file=` | `{ files: [{ name, lang, code }] }`, or one file as `text/plain` with `file` |
| `GET /layouts/{id}/prompt?level=exact\|short&target=&style=&mode=...` | `text/markdown` |
| `GET /layouts/{id}/preview?style=&mode=...` | a full HTML page (strict CSP), for an iframe |
| `GET /families`, `/groups`, `/styles`, `/colorways`, `/targets`, `/presets` | lists |
| `GET /random?kind=web&preset=&seed=` | a site spec, ready for `POST /sites` |
| `POST /sites` (JSON spec) | a zip; `?format=json` returns `{ name, folder, target, files: [{ path, content }] }` |
| `POST /sites/prompt?level=short\|exact` | the prompt for the whole site |
| `POST /sites/preview` | one HTML page with every section |

Options: `target` is `html react nextjs svelte php rust wc` (`reactnative` and `flutter` answer `501` until released); `accent` is a hex color without `#`; `radius` is 0 to 3; `motion=1` returns the animated copy.

Responses carry an `ETag` and answer `304`; CORS is open; `?pretty=1` indents JSON. Errors are `{ "error": { "code", "message", "valid"? } }`. Limits: 200 designs per page, 60 sections per site, 1 MB request body.

```bash
curl "http://localhost:8787/api/v1/layouts?q=pricing&limit=5"
curl "http://localhost:8787/api/v1/layouts/hero-centered/prompt?level=exact" > prompt.md
curl -X POST "http://localhost:8787/api/v1/sites" -H "content-type: application/json" \
  -d '{"name":"Lumen","target":"react","mode":"both","sections":[{"layout":"nav-simple"},{"layout":"hero-centered"}]}' -o lumen.zip
```

### Run and deploy

```bash
npm run api                               # Node 22+: API under /api/v1, website at /
node api/server.mjs --port 3000 --host 0.0.0.0 --no-site
```

`api/handler.js` is the same handler as one dependency-free file (`npm run build:api`):

```js
// Cloudflare Workers (API_BASE in the environment changes the mount path)   export default handler
import handler from './api/handler.js';
export default handler;
// Deno:  Deno.serve(handler.fetch)      Bun:  Bun.serve({ fetch: handler.fetch })
// Next.js / Vercel, app/api/v1/[...path]/route.js:
export { GET, POST, HEAD, OPTIONS } from '../../../../api/handler.js';
```

There is no built-in rate limit; add your platform's if the API is public. Responses are cacheable, zips are the heaviest request.

## SDK

```js
import { createClient } from './sdk/anotherlibrary.mjs';
const al = createClient();                                   // local engine, offline
const http = createClient({ baseUrl: 'https://host/api/v1' });            // HTTP API
const files = createClient({ baseUrl: 'https://host/api/v1', static: true }); // static JSON only
```

Every method returns a promise: `info layouts layoutsPage layout families groups styles colorways targets presets code prompt preview random site siteZip sitePrompt sitePreview zip write`. `write(site, dir)` puts a project in a folder and refuses paths outside it. The browser bundle `assets/sdk.js` (global `anotherlibrary`) is the client without the engine.

## CLI

```bash
node bin/anotherlibrary.mjs --help
node bin/anotherlibrary.mjs list --family pricing
node bin/anotherlibrary.mjs code hero-centered --target react --out ./hero
node bin/anotherlibrary.mjs prompt hero-centered --level short
node bin/anotherlibrary.mjs site --preset saas --target svelte --name Lumen --out ./lumen
node bin/anotherlibrary.mjs random --seed 7 --zip surprise.zip
```

`--remote` uses the hosted API (https://library.adongo.me/api/v1, or `ANOTHERLIBRARY_URL`), `--static` its JSON files, `--base <url>` any other deployment; `--json` prints machine readable output. Exit codes: 0 success, 1 API error, 2 usage error.

## Tests

`node tests/api.test.mjs` runs the core, the handler, OpenAPI, the Node server, the static build, the SDK in all three modes and the CLI (about 180 checks, 6 seconds).
