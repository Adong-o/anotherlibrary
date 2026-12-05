// Documentation content as pure data (no DOM) so the pages and the SEO prerenderer share it.
//   TOPICS = [{ slug, title, description, group, body }]   body is an HTML string (h2/h3, p, ul, ol, pre><code, table, a, strong, code)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const code = (lang, text) => `<pre><code class="lang-${lang}">${esc(text.replace(/^\n/, '').replace(/\s+$/, ''))}</code></pre>`;
const rows = (head, list) => `<div class="doc-table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${list.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const GROUPS = ['Start', 'Build sites', 'API', 'Project'];

export const TOPICS = [
  {
    slug: 'getting-started', group: 'Start', title: 'Getting started',
    description: 'Run anotherlibrary from the unzipped folder, find a component, copy its code in your language and use it.',
    body: `
<p>anotherlibrary is a free, MIT licensed library of responsive interface designs (website sections, dashboards, authentication screens, app screens and more) plus a generator that turns a list of sections into a whole project. Everything is plain files: no account, no tracking, no build needed to use the site.</p>
<h2>Run it</h2>
<p>Unzip the download and open <code>index.html</code> by double clicking it. The site works from a file, from any static host and from <code>npm run serve</code>.</p>
${code('bash', `
npm run serve        # http://localhost:4173 with clean URLs
npm run build        # rebuild assets/app.js and assets/site.css after you edit anything in site/ or src/
`)}
<h2>Copy a component</h2>
<ol>
<li>Open the <a href="library/">library</a> and pick a category on the left. Search, or filter by style, mode, colorway and animation.</li>
<li>Click a design. The code is on the left, the live preview on the right.</li>
<li>Choose your language with the slider above the code, then press <strong>Copy</strong>. Every file you need is there: markup, CSS and the small script when one is needed.</li>
<li>Change colors, fonts, corner radius, light or dark, animation and placeholder text in the panel under the preview. The code updates as you go.</li>
</ol>
<h2>Build a whole site</h2>
<p>The <a href="generator/">generator</a> picks sections for the kind of site you are making, lets you swap and reorder them, and downloads one project with a README, an MIT license and the AI prompts. See <a href="docs/generator/">the generator guide</a>.</p>
<h2>Use it from code</h2>
<p>There is an <a href="docs/api/">HTTP API and static JSON</a>, a <a href="docs/sdk/">JavaScript SDK and a command line tool</a>. They return the same code and prompts as the website.</p>`,
  },
  {
    slug: 'languages', group: 'Start', title: 'Languages and frameworks',
    description: 'The same design in HTML, CSS and JavaScript, React, Next.js, Svelte, PHP, Rust (Leptos), Web Components, and React Native or Flutter for phone screens.',
    body: `
<p>Every design is described once, as a tree of elements plus modern CSS, and then written out for each target. The markup and class names are identical everywhere, so a design looks the same in every language.</p>
${rows(['Target', 'What you get', 'Run it'], [
      ['HTML, CSS, JS', '<code>index.html</code>, <code>css/styles.css</code>, <code>js/*.js</code> when needed', 'Open index.html'],
      ['React', 'A Vite project, one <code>.jsx</code> component and one CSS file per section', '<code>npm install &amp;&amp; npm run dev</code>'],
      ['Next.js', 'App Router project, server components, CSS next to each component', '<code>npm install &amp;&amp; npm run dev</code>'],
      ['Svelte', 'Svelte 5 and Vite, scoped styles in each component', '<code>npm install &amp;&amp; npm run dev</code>'],
      ['PHP', 'PHP 8 partials included from <code>index.php</code>', '<code>php -S localhost:8000</code>'],
      ['Rust (Leptos)', 'Leptos 0.7, client side rendering with Trunk', '<code>trunk serve --open</code>'],
      ['Web Components', 'Native custom elements with Shadow DOM, no library', 'Open index.html'],
      ['React Native, Flutter', 'Phone screens only (the "Mobile app screens" categories)', 'Expo or <code>flutter run</code>'],
    ])}
<h2>Notes</h2>
<ul>
<li><strong>CSS.</strong> The styles use native nested CSS, custom properties (<code>--al-*</code>), <code>clamp()</code> and container queries. All current browsers support them.</li>
<li><strong>Fonts.</strong> Exported projects load fonts from Google Fonts with a system fallback. To self host, download the families listed in the README.</li>
<li><strong>Icons.</strong> Inline SVG from Lucide (ISC license), so there is no icon font to ship.</li>
<li><strong>Scoping.</strong> Every component's CSS lives under its own class (<code>.al-hero-centered</code>), so two designs on one page never collide.</li>
</ul>`,
  },
  {
    slug: 'customize', group: 'Start', title: 'Colors, fonts, dark mode and animation',
    description: 'Change the style, colorway, fonts, corner radius, light or dark mode, animation and placeholder text of any design.',
    body: `
<h2>Style and colorway</h2>
<p>A <strong>style</strong> sets surfaces, typography, shape and effects (editorial, swiss, terminal, bento and so on). A <strong>colorway</strong> recolors any style with a curated accent family, and checks that text on the accent stays readable. You can also set each color by hand.</p>
<h2>Light and dark</h2>
<p>Every design has a light and a dark look. A few designs carry a theme switch: their code includes both palettes and a small script (<code>theme.js</code>) that follows the visitor's system setting and remembers their choice.</p>
<h2>Animation on or off</h2>
<p>Animated designs include two copies of their CSS: the static design, and the same design with motion. All motion sits in one block at the end of the stylesheet, marked with a comment, so removing it gives the static copy. Motion stops under <code>prefers-reduced-motion</code>.</p>
<h2>Placeholder text</h2>
<p>Choose lorem ipsum or sample text. The words are placeholders: replace them with your own content.</p>
<h2>Need slop?</h2>
<p>A joke switch on the component page and in the generator swaps the preview to a deliberately bad style. It is view only: the slop style is never downloaded, copied, put in a prompt or included in any project.</p>`,
  },
  {
    slug: 'generator', group: 'Build sites', title: 'Website generator',
    description: 'Pick a site type, shape the sections, choose a style and language, and download a complete project with a README and AI prompts.',
    body: `
<p>The <a href="generator/">generator</a> is a small page builder that outputs code you own.</p>
<ol>
<li><strong>What are you making?</strong> Pick a type (SaaS, agency, shop, restaurant, clinic and more), or press <em>Surprise me</em> for a random site. Random picks never use the slop style.</li>
<li><strong>Sections.</strong> Each section is one layout. Swap it for another layout from the same category, move it, remove it, or add one from any category.</li>
<li><strong>Look.</strong> Choose light, dark or both, a style, a colorway, animation and fonts. The preview follows every change.</li>
<li><strong>Get the code.</strong> Pick a language and download the zip, or copy the AI prompt.</li>
</ol>
<h2>What is in the zip</h2>
<ul>
<li>The whole site in your chosen language, ready to run (see <a href="docs/languages/">languages</a>).</li>
<li><code>README.md</code> with run, build and deploy steps for that language, and the fonts to load.</li>
<li><code>LICENSE</code> (MIT) and, in HTML and Web Component projects, the small scripts the sections need.</li>
<li><code>PROMPT.md</code> and <code>PROMPT.exact.md</code>: prompts that let an AI rebuild the site. See <a href="docs/prompts/">AI prompts</a>.</li>
</ul>
<h2>Rules</h2>
<ul>
<li>Each layout can appear once per page (its CSS is scoped to it).</li>
<li>Light and dark both: the page follows the visitor's system setting; sections with a theme switch let them choose.</li>
<li>The generator runs entirely in your browser. Nothing is uploaded.</li>
</ul>`,
  },
  {
    slug: 'prompts', group: 'Build sites', title: 'AI prompts',
    description: 'Every component and every generated site has a prompt you can paste into an AI to rebuild it exactly: short specification or exact reference.',
    body: `
<p>Prompts are generated from the design itself (never written by hand), so they always match the code you see.</p>
<h2>Two levels</h2>
${rows(['Level', 'Contains', 'Use it when'], [
      ['Short', 'Intent, design tokens, structure outline, responsive behavior, interaction and motion, accessibility, acceptance checklist', 'You want an AI to make its own version in your stack'],
      ['Exact', 'Everything in short, plus the reference implementation (markup and CSS)', 'You want the result to match this design'],
    ])}
<h2>What a prompt looks like</h2>
${code('markdown', `
# Build the "Centered with product preview" component (Hero sections)

## Stack
React 18 function component in <Name>.jsx that imports its own <id>.css ...

## Design tokens
| Token | CSS variable | Value |
| accent | --al-accent | #2f5df0 |

## Structure
- section.al-hero-centered
  - div.al-container ...

## Responsive behavior
## Interaction and motion
## Accessibility
## Acceptance checklist
`)}
<h2>Where to get them</h2>
<ul>
<li>On every component page, the <em>Prompt</em> tab, for the language you picked.</li>
<li>In the generator: <em>Copy prompt</em>, or the two files in the zip.</li>
<li>From the <a href="docs/api/">API</a> (<code>/layouts/{id}/prompt</code>) and the <a href="docs/sdk/">CLI</a>.</li>
</ul>`,
  },
  {
    slug: 'deploy', group: 'Build sites', title: 'Deploy and own the site',
    description: 'Host anotherlibrary on any static host, set your domain for canonical links, sitemaps and social cards, and keep it updated.',
    body: `
<h2>Static hosting</h2>
<p>Run <code>npm run build:site</code>. It writes <code>dist/site</code>: the app plus a real page for every address (each design, category and docs topic has its own title, description, social card and structured data), <code>sitemap.xml</code>, <code>robots.txt</code>, <code>404.html</code>, <code>llms.txt</code> and the static API. Upload that folder to Cloudflare Pages, Netlify, Vercel, GitHub Pages, S3 or any web server. No rewrite rules are needed.</p>
<h2>library.adongo.me</h2>
<p>The address lives in <code>site/config.mjs</code> and is already <code>https://library.adongo.me</code>. The website, <code>npx anotherlibrary</code>, the SDK, <code>llms.txt</code> and the OpenAPI file all read it from there. The guide <code>docs/DEPLOY.md</code> lists the few things only you can do: push the repository, connect it to a host, add one DNS record, publish to npm. To use another address:</p>
${code('bash', `
npm run domain -- your-domain.com     # changes it everywhere
npm run build:site
npm run domain -- --check             # looks at the live site and says what to fix
`)}
<h2>Make it yours</h2>
<ul>
<li><code>site/config.mjs</code>: name, description, links and the repository address.</li>
<li><code>site/data/credits.mjs</code>: the credits and declaration page.</li>
<li><code>src/layouts/</code>: add designs. See <a href="contribute/">Contribute</a>.</li>
</ul>`,
  },
  {
    slug: 'api', group: 'API', title: 'HTTP API and static JSON',
    description: 'List designs, get code in every language, get the AI prompt that rebuilds a design, render previews and generate whole sites over HTTP. Also available as static JSON.',
    body: `
<p>One shape, two ways to serve it. <strong>Static JSON</strong> is generated into the site folder and works on any host, with no server. The <strong>HTTP API</strong> computes code, prompts, previews and zips on demand: run it with <code>npm run api</code>, or deploy <code>api/handler.js</code> to anything that speaks the web <code>fetch</code> standard (Node, Deno, Bun, Cloudflare Workers, Vercel). Both are read only, need no key and keep no data.</p>
<p>Every design has an <strong>id</strong>, for example <code>hero-centered</code>. For that id you can get the code in seven languages, the exact or short <a href="docs/prompts/">AI prompt</a> that rebuilds it, and a full HTML preview, in any style, mode and colorway.</p>
<h2>Static JSON (no server)</h2>
<p>Written by <code>npm run build:api</code> and included in every release. Paths are relative to <code>api/v1/</code>.</p>
${rows(['File', 'Contains'], [
      ['<code>index.json</code>', 'Counts, version and every file'],
      ['<code>layouts.json</code>', 'Every design: id, name, category, blurb, tags, animated, phone'],
      ['<code>layouts/{id}.json</code>', 'One design with its styles, modes, targets and links'],
      ['<code>families.json</code>, <code>groups.json</code>, <code>styles.json</code>, <code>colorways.json</code>, <code>targets.json</code>, <code>presets.json</code>', 'Categories, groups, styles, colorways, languages and site presets'],
      ['<code>prompts/{id}.md</code>, <code>prompts/{id}.short.md</code>', 'Exact and short AI prompts for the default look (HTML)'],
      ['<code>openapi.json</code>', 'OpenAPI 3.1 description of the HTTP API'],
      ['<code>/llms.txt</code>, <code>/llms-full.txt</code>', 'A plain-text map for AI assistants: what exists and how to fetch it'],
    ])}
<h2>HTTP API</h2>
<p>Base path <code>/api/v1</code>. Responses are JSON unless noted. CORS is open, GET responses carry an <code>ETag</code> and answer <code>304</code>, and <code>?pretty=1</code> indents the JSON.</p>
${rows(['Request', 'Returns'], [
      ['<code>GET /layouts?family=hero&amp;q=split&amp;limit=20&amp;cursor=</code>', 'A page of designs: <code>{ total, count, next, items }</code>. Also <code>group</code>, <code>tag</code>, <code>animated</code>, <code>phone</code>'],
      ['<code>GET /layouts/{id}</code>', 'One design with its styles, modes, targets, related designs and links'],
      ['<code>GET /layouts/{id}/code?target=react&amp;style=aurora&amp;mode=dark</code>', '<code>{ files: [{ name, lang, code }] }</code>. Add <code>&amp;file=HeroCentered.jsx</code> for one file as plain text'],
      ['<code>GET /layouts/{id}/prompt?level=exact&amp;target=react</code>', 'The AI prompt as <code>text/markdown</code>. <code>level</code> is <code>exact</code> or <code>short</code>'],
      ['<code>GET /layouts/{id}/preview?style=aurora&amp;mode=dark</code>', 'A full HTML page of the design, for an iframe'],
      ['<code>GET /families</code>, <code>/groups</code>, <code>/styles</code>, <code>/colorways</code>, <code>/targets</code>, <code>/presets</code>', 'Reference lists'],
      ['<code>GET /random?kind=web&amp;preset=saas&amp;seed=42</code>', 'A random site spec (never the slop style). The same seed gives the same site'],
      ['<code>POST /sites</code> with a spec', 'A zip of the project. <code>?format=json</code> returns the files as JSON'],
      ['<code>POST /sites/prompt?level=short</code> with a spec', 'The AI prompt for the whole site (<code>text/markdown</code>)'],
      ['<code>POST /sites/preview</code> with a spec', 'One HTML page with every section, for an iframe'],
    ])}
<h3>Look options</h3>
<p>Accepted by <code>code</code>, <code>prompt</code> and <code>preview</code>. Anything unknown is a <code>400</code> that lists the valid values.</p>
${rows(['Option', 'Meaning'], [
      ['<code>target</code>', '<code>html</code> (default), <code>react</code>, <code>nextjs</code>, <code>svelte</code>, <code>php</code>, <code>rust</code>, <code>wc</code>. <code>reactnative</code> and <code>flutter</code> answer <code>501</code> until they are released'],
      ['<code>style</code>, <code>mode</code>', 'A style id from <code>/styles</code>, and <code>light</code> (default) or <code>dark</code>'],
      ['<code>colorway</code>', 'A colorway id from <code>/colorways</code>. Replaces the accent colors in both modes'],
      ['<code>accent</code>', 'A hex accent without the <code>#</code>, for example <code>0f766e</code>. Text on it is chosen for contrast'],
      ['<code>radius</code>', 'Corner scale from 0 to 3 (1 is the style default)'],
      ['<code>motion</code>', '<code>1</code> for the animated copy. The static copy is the default'],
      ['<code>copy</code>, <code>brand</code>', '<code>lorem</code> or <code>sample</code> text, and the brand name used in the text'],
    ])}
<h3>Examples</h3>
${code('bash', `
curl "http://localhost:8787/api/v1/layouts?family=pricing"
curl "http://localhost:8787/api/v1/layouts?q=dashboard+sidebar&limit=5"
curl "http://localhost:8787/api/v1/layouts/hero-centered/code?target=svelte&style=editorial&mode=light"
curl "http://localhost:8787/api/v1/layouts/hero-centered/code?target=react&file=HeroCentered.jsx"
curl "http://localhost:8787/api/v1/layouts/hero-centered/prompt?level=exact" > prompt.md

curl -X POST "http://localhost:8787/api/v1/sites" -H "content-type: application/json" \\
  -d '{"name":"Lumen","target":"react","style":"plain","mode":"both",
       "sections":[{"layout":"nav-simple"},{"layout":"hero-centered"},{"layout":"footer-minimal"}]}' \\
  -o lumen.zip

# a random site, then build exactly that one
curl "http://localhost:8787/api/v1/random?preset=saas&seed=7" > site.json
curl -X POST "http://localhost:8787/api/v1/sites" -H "content-type: application/json" -d @site.json -o site.zip
`)}
<p>A preview in your own page: <code>&lt;iframe src="/api/v1/layouts/pricing-three-plain/preview?style=aurora&amp;mode=dark"&gt;&lt;/iframe&gt;</code>. The page it returns has a strict content security policy (no scripts from elsewhere, no forms).</p>
<h3>The site spec</h3>
${code('json', `
{
  "name": "Lumen",             // site name (used for the folder, title and brand text)
  "kind": "web",               // "web" (mobile apps are not available yet)
  "target": "react",           // html react nextjs svelte php rust wc
  "style": "plain",            // a style id from /styles
  "mode": "light",             // "light", "dark" or "both" (adds a switch)
  "colorway": "teal",          // optional, an id from /colorways
  "sections": [                // page order, each design once
    { "layout": "nav-simple" },
    { "layout": "hero-centered", "style": "editorial" }   // optional style for one section
  ],
  "overrides": { "radiusScale": 1.2, "colors": { "accent": "#0f766e" }, "fonts": { "display": "Fraunces" } },
  "motion": false,             // include the animated copies
  "copy": "lorem",             // "lorem" or "sample"
  "industry": "",              // optional, makes sample text fit a trade
  "auth": false                // add the sign-in pages and the matching backend kit
}
`)}
<p>The zip contains the project for the target, <code>README.md</code>, <code>LICENSE</code>, <code>CREDITS.md</code> (photo credits) and two prompts: <code>PROMPT.md</code> (short) and <code>PROMPT.exact.md</code>.</p>
<h2>Run and deploy</h2>
${code('bash', `
npm run api                              # http://127.0.0.1:8787/api/v1/ and the website at /
node api/server.mjs --port 3000 --host 0.0.0.0 --no-site
`)}
<p><code>api/handler.js</code> is the same handler as one file with no dependencies, built by <code>npm run build:api</code>:</p>
${code('js', `
// Cloudflare Workers (set API_BASE in the environment to mount it somewhere else than /api/v1)
import handler from './api/handler.js';
export default handler;

// Deno
import handler from './api/handler.js';
Deno.serve(handler.fetch);

// Bun
import handler from './api/handler.js';
Bun.serve({ port: 8787, fetch: handler.fetch });

// Next.js or Vercel: app/api/v1/[...path]/route.js
export { GET, POST, HEAD, OPTIONS } from '../../../../api/handler.js';
`)}
<p>On a static host (Netlify, Cloudflare Pages, GitHub Pages, any bucket) the JSON files under <code>api/v1/</code> are served as they are. The build also writes a <code>_headers</code> file so Netlify and Cloudflare Pages add CORS.</p>
<h2>Rules and limits</h2>
<ul>
<li>The slop style is not available through the API, the SDK or the CLI: any request for it returns <code>400 slop_not_available</code>.</li>
<li>Read only. Nothing is stored. There are no keys and no rate limit built in: if you expose it publicly, add your platform's rate limiting. Responses are cacheable, and zips are the heaviest request.</li>
<li>Pages hold at most 200 designs. A site has at most 60 sections and a request body is limited to 1 MB.</li>
<li>Photos in designs hotlink the Unsplash CDN and travel with their credit. Fonts in previews load from Google Fonts.</li>
</ul>
<h2>Errors</h2>
<p>Errors are JSON with a stable code and the matching HTTP status. Where it helps, they list the valid values.</p>
${code('json', `
{ "error": { "code": "unknown_style", "message": "Unknown style \\"nope\\". See GET /styles.", "valid": ["plain", "pulse", "aurora"] } }
`)}
${rows(['Status', 'Codes'], [
      ['<code>400</code>', '<code>slop_not_available</code>, <code>unknown_style</code>, <code>unknown_colorway</code>, <code>unknown_target</code>, <code>unknown_layout</code> (in a spec), <code>duplicate_section</code>, <code>too_many_sections</code>, <code>invalid_mode</code>, <code>invalid_color</code>, <code>invalid_radius</code>, <code>invalid_level</code>, <code>invalid_parameter</code>, <code>invalid_spec</code>, <code>invalid_json</code>'],
      ['<code>404</code>', '<code>unknown_layout</code>, <code>unknown_family</code>, <code>unknown_group</code>, <code>unknown_preset</code>, <code>unknown_file</code>, <code>not_found</code>'],
      ['<code>405</code>, <code>413</code>, <code>415</code>', '<code>method_not_allowed</code>, <code>body_too_large</code>, <code>unsupported_media_type</code>'],
      ['<code>501</code>', '<code>target_not_available</code> (React Native and Flutter, until they are released)'],
      ['<code>500</code>', '<code>internal_error</code>'],
    ])}
<h2>For AI assistants</h2>
<p>Point an assistant at <code>/llms.txt</code> (short map) or <code>/llms-full.txt</code> (every design with its description). To rebuild a design it should fetch <code>api/v1/prompts/{id}.md</code>, or <code>/api/v1/layouts/{id}/prompt</code> to also choose language, style and mode. <code>api/v1/openapi.json</code> describes every endpoint for tool-using agents.</p>`,
  },
  {
    slug: 'sdk', group: 'API', title: 'JavaScript SDK and CLI',
    description: 'Use anotherlibrary from JavaScript or the command line: list designs, get code and prompts, generate sites. Offline, or against a deployed API.',
    body: `
<p>The SDK runs the same engine as the website, so it needs no server and works offline in Node 22+, Deno and Bun. Give it a <code>baseUrl</code> and it talks to a deployed API instead. Every method returns a promise, in every mode.</p>
<h2>SDK</h2>
${code('js', `
import { createClient } from './sdk/anotherlibrary.mjs';

const al = createClient();                                  // the local engine, no network

const heroes = await al.layouts({ family: 'hero' });        // [{ id, name, category, blurb, tags, ... }]
const found = await al.layouts({ q: 'pricing toggle', limit: 5 });

const files = await al.code('hero-centered', { target: 'react', style: 'aurora', mode: 'dark' });
const prompt = await al.prompt('hero-centered', { level: 'exact', target: 'svelte' });

const site = await al.site({
  name: 'Lumen', target: 'nextjs', style: 'plain', mode: 'both',
  sections: [{ layout: 'nav-simple' }, { layout: 'hero-centered' }, { layout: 'footer-minimal' }],
});
await al.write(site, './lumen');                            // the project, ready to run
const zip = al.zip(site);                                   // or a Uint8Array

const surprise = await al.site(await al.random({ preset: 'saas', seed: 7 }));
`)}
<h3>Methods</h3>
${rows(['Method', 'Returns'], [
      ['<code>layouts(options)</code>, <code>layoutsPage(options)</code>', 'An array of designs (all pages, up to <code>limit</code>), or one page <code>{ total, items, next }</code>. Options: <code>family</code>, <code>group</code>, <code>q</code>, <code>tag</code>, <code>animated</code>, <code>phone</code>, <code>limit</code>'],
      ['<code>layout(id)</code>', 'One design with its styles, targets, related designs and links'],
      ['<code>code(id, options)</code>', '<code>[{ name, lang, code }]</code>. Options: <code>target</code>, <code>style</code>, <code>mode</code>, <code>colorway</code>, <code>accent</code>, <code>radius</code>, <code>motion</code>, <code>copy</code>, <code>brand</code>'],
      ['<code>prompt(id, options)</code>, <code>preview(id, options)</code>', 'The AI prompt (markdown, also <code>level</code>) and a full HTML page'],
      ['<code>random(options)</code>', 'A site spec. Options: <code>kind</code>, <code>preset</code>, <code>seed</code>'],
      ['<code>site(spec)</code>, <code>siteZip(spec)</code>, <code>zip(site)</code>', 'The project <code>{ name, folder, target, files: [{ path, content }] }</code>, or a zip as <code>Uint8Array</code>'],
      ['<code>sitePrompt(spec, options)</code>, <code>sitePreview(spec)</code>', 'The prompt and the preview page of a whole site'],
      ['<code>write(site, dir)</code>', 'Writes the project into <code>dir</code> (Node, Deno, Bun). Refuses any path outside it'],
      ['<code>info()</code>, <code>families()</code>, <code>groups()</code>, <code>styles()</code>, <code>colorways()</code>, <code>targets()</code>, <code>presets()</code>', 'Counts and reference lists'],
    ])}
<h3>Three modes, one interface</h3>
${code('js', `
createClient()                                              // local engine: everything, offline
createClient({ remote: true })                              // the hosted API at library.adongo.me (or ANOTHERLIBRARY_URL)
createClient({ baseUrl: 'https://your-domain.com/api/v1' }) // any other deployment of the HTTP API
createClient({ remote: true, static: true })                // static JSON only (no server needed)
`)}
<p>Static mode reads the JSON files: lists, search and the prompts for the default look. Anything that needs the engine (<code>code</code>, <code>site</code>, a custom look) rejects with <code>static_mode</code>. Errors are <code>ApiError</code> with <code>status</code>, <code>code</code> and <code>message</code>.</p>
<h2>In the browser</h2>
<p><code>assets/sdk.js</code> (7 KB, global <code>anotherlibrary</code>) is the client without the engine. With no options it reads the static JSON next to the page.</p>
${code('html', `
<script src="assets/sdk.js"></script>
<script>
  const al = anotherlibrary.createClient({ baseUrl: 'https://library.adongo.me/api/v1', static: true });   // or no options: the JSON next to the page
  al.layouts({ family: 'hero' }).then(console.log);
  al.prompt('hero-centered').then(console.log);
</script>
`)}
<h2>CLI</h2>
<p>Needs Node 22 or newer. Nothing to install: <code>npx anotherlibrary</code> downloads the package once and runs it. It works offline, because the engine is inside the package.</p>
${code('bash', `
npx anotherlibrary add hero-centered                 # puts the design in your project (finds React, Next.js, Svelte, PHP or Leptos by itself)
npx anotherlibrary add pricing-cards --target svelte --style editorial --mode dark
npx anotherlibrary list --family pricing
npx anotherlibrary list --q "split photo" --json
npx anotherlibrary code hero-centered --target react --style aurora --mode dark --out ./hero
npx anotherlibrary code hero-centered --target svelte --file HeroCentered.svelte
npx anotherlibrary prompt hero-centered --level exact > prompt.md
npx anotherlibrary site --preset saas --target svelte --name Lumen --out ./lumen
npx anotherlibrary site --sections nav-simple,hero-centered,footer-minimal --name Lumen --zip lumen.zip
npx anotherlibrary random --seed 7 --out ./surprise
npx anotherlibrary open hero-centered                # the page of a design on library.adongo.me
npx anotherlibrary doctor                            # checks the install and whether library.adongo.me answers
`)}
<p>By default everything is computed on your computer. <code>--remote</code> asks the hosted API at library.adongo.me instead, <code>--static</code> reads its JSON files, <code>--base https://host/api/v1</code> uses any other deployment, and <code>ANOTHERLIBRARY_URL</code> changes the hosted address (a staging site, say). <code>--json</code> gives machine readable output. In a clone of this repository use <code>npm run cli -- list</code>. <code>anotherlibrary --help</code> lists everything.</p>`,
  },
  {
    slug: 'responsive', group: 'Project', title: 'Responsive and accessibility rules',
    description: 'What every design must satisfy: fluid layouts from 320px up, 44px touch targets, visible focus, contrast, reduced motion and no horizontal scroll.',
    body: `
<p>Responsive is a hard requirement, not a feature. Every design passes the same automated checks before it is published.</p>
<ul>
<li><strong>Widths.</strong> No horizontal scroll and no clipped text at 320, 390, 768, 1024 and 1280 pixels.</li>
<li><strong>Fluid first.</strong> <code>clamp()</code> for type and spacing, <code>auto-fit</code> grids with <code>min(100%, ...)</code>, wrapping rows, wide tables scroll inside their own wrapper.</li>
<li><strong>Touch.</strong> Controls are at least 44px tall.</li>
<li><strong>Keyboard.</strong> Every control has a visible <code>:focus-visible</code> style and the tab order follows the visual order.</li>
<li><strong>Contrast.</strong> Text meets 4.5:1 and interface parts 3:1 in every style, light and dark. Colorways are nudged until they pass.</li>
<li><strong>Motion.</strong> Everything stops under <code>prefers-reduced-motion</code>.</li>
<li><strong>Semantics.</strong> Real landmarks and headings, native <code>details</code>, <code>dialog</code> and Popover API instead of script where possible.</li>
</ul>
<p>Run the checks yourself with <code>npm run check</code>.</p>`,
  },
  {
    slug: 'counting', group: 'Project', title: 'How designs are counted',
    description: 'The honest arithmetic behind the number of designs: layouts times styles times light and dark.',
    body: `
<p>A <strong>layout</strong> is a distinct arrangement of elements: a different structure, not just a different color. A <strong>design</strong> is a layout rendered in one <strong>style</strong> and one <strong>mode</strong> (light or dark).</p>
<p>The number shown on the site is <code>layouts &times; styles &times; 2</code>. Colorways, fonts, corner radius, animation and text are further options on top; they are not counted. The slop style is never counted.</p>
<p>Two layouts that a person would call the same design are not both shipped. Variants must differ in structure (image left or right, two or three columns, cards or rows), never only in color.</p>
<h2>Trade sets</h2>
<p>The sets for a barbershop, a bakery, a clinic and the other trades are built from shared structures that are re-themed for each trade: its own pattern, icons, copy, prices, team and photographs, and a few signature designs that only make sense for that trade (a chair picker, a class timetable, a donation ladder). Every trade layout is counted, because each one reads and looks like a different site. The number to grow when you contribute is the count of <em>distinct structures</em>, which counts a shared structure once. The README shows both numbers.</p>`,
  },
  {
    slug: 'faq', group: 'Project', title: 'Questions',
    description: 'License, attribution, commercial use, browser support and where the designs come from.',
    body: `
<h2>Can I use it in a commercial project?</h2>
<p>Yes. MIT license: use, change and sell what you make. Keep the license text with the code you copy in bulk. No attribution is required on your site.</p>
<h2>Where do the designs come from?</h2>
<p>They are original work: patterns that are common on the web (a pricing table, a sidebar dashboard) written from scratch with this project's tokens. No design is copied from a brand or a paid kit. See <a href="credits/">credits and declaration</a>.</p>
<h2>Which browsers are supported?</h2>
<p>Current Chrome, Edge, Safari and Firefox. The CSS uses nesting, <code>color-mix()</code> and container queries.</p>
<h2>Does the site collect data?</h2>
<p>No analytics, cookies or accounts. The language you picked is remembered in your browser's local storage.</p>
<h2>How do I add my own design?</h2>
<p>Read <a href="contribute/">Contribute</a>. A design is one object with a tree of elements and a CSS string.</p>`,
  },
];

export const topicBySlug = (slug) => TOPICS.find((t) => t.slug === slug);
