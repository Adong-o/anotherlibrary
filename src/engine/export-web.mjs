// Web project exporters: one page of sections -> a runnable project folder for each target.
// Called by makeProject() in project.mjs with a context { spec, name, desc, folder, secs: [{ b, P, id }], page, fontsUrl, extras, motion, mode }.
// Every exporter returns [{ path, content }] relative to the project folder (project.mjs prefixes the folder name).
import { emit, cssOf, fontsLink } from './emit.mjs';
import { toHtml } from './emit-markup.mjs';
import { snake } from './emit.mjs';
import { slug } from './slug.mjs';
import { detailsOf } from './wire.mjs';
import { walk } from './tree.mjs';
import { PLACE } from './placeholders.mjs';

const J = (o) => JSON.stringify(o, null, 2) + '\n';
const ind = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const pkgName = (c) => slug(c.name);
const sectionCss = (c) => c.secs.map((s) => cssOf(s.b, { motion: c.motion })).join('\n');
const extraFiles = (c, dir) => [...c.extras.values()].map((f) => ({ path: `${dir}${f.name}`, content: f.code }));
const head = (c, extra = '') => `  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${esc(c.name)}</title>\n  <meta name="description" content="${esc(c.desc)}">\n${ind(fontsLink(c.fontsUrl), 2)}\n${extra}`;
const GITIGNORE = 'node_modules\ndist\n.next\ntarget\n.DS_Store\n';

export const LICENSE = (year = new Date().getFullYear()) => `MIT License\n\nCopyright (c) ${year} anotherlibrary contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n`;

const RUN = {
  html: { title: 'HTML, CSS and JavaScript', run: '```\n# open index.html in your browser, or serve the folder:\nnpx serve .\n```', build: 'There is no build step. Upload the folder to any static host (Netlify, Vercel, GitHub Pages, S3, your own server).', where: 'Markup is in `index.html`. All styles are in `css/styles.css` (each section starts with its own block of `--al-*` custom properties). `js/` holds the small scripts the page needs.' },
  react: { title: 'React (Vite)', run: '```\nnpm install\nnpm run dev      # http://localhost:5173\n```', build: '`npm run build` writes the site to `dist/`. Upload that folder to any static host.', where: 'Each section is a component in `src/components/` next to its CSS file. `src/App.jsx` lists them in page order; reorder or remove lines there.' },
  nextjs: { title: 'Next.js (App Router)', run: '```\nnpm install\nnpm run dev      # http://localhost:3000\n```', build: '`npm run build` then `npm start`, or deploy to Vercel or any Node host.', where: 'Each section is a component in `components/` next to its CSS file. `app/page.js` lists them in page order; `app/layout.js` has the title, fonts and scripts.' },
  svelte: { title: 'Svelte 5 (Vite)', run: '```\nnpm install\nnpm run dev      # http://localhost:5173\n```', build: '`npm run build` writes the site to `dist/`. Upload that folder to any static host.', where: 'Each section is a component in `src/lib/` with its own scoped `<style>`. `src/App.svelte` lists them in page order.' },
  php: { title: 'PHP', run: '```\nphp -S localhost:8000\n```\nThen open http://localhost:8000. PHP 8 or newer.', build: 'Copy the folder to any PHP host. There is nothing to compile.', where: 'Each section is a partial in `partials/`. `index.php` includes them in page order. All styles are in `css/styles.css`.' },
  rust: { title: 'Rust (Leptos 0.7, client side)', run: '```\nrustup target add wasm32-unknown-unknown\ncargo install trunk\ntrunk serve --open\n```', build: '`trunk build --release` writes the site to `dist/`. Upload that folder to any static host.', where: 'Each section is a Leptos component in `src/` (one file per section). `src/app.rs` lists them in page order. All styles are in `style.css`.' },
  wc: { title: 'Web Components (native)', run: '```\n# open index.html in your browser, or serve the folder:\nnpx serve .\n```', build: 'There is no build step and no dependency. Upload the folder to any static host.', where: 'Each section is one file in `js/` that registers a custom element (for example `<al-hero-centered>`). `index.html` places the elements in page order. Styles live inside each element\'s Shadow DOM.' },
};

/** The checklist of what to change before the site goes live; it names only the placeholders the person did not fill in. */
function beforePublish(c) {
  const d = detailsOf(c.spec);
  const left = [];
  let stand = 0; // buttons that point at https://example.com/... until the person puts in their own page (a link-in-bio list, say)
  for (const s of c.secs) walk(s.b.tree, (n) => { if (typeof n.a.href === 'string' && /^https?:\/\/example\.com(\/|$)/.test(n.a.href)) stand++; });
  if (!d.email) left.push(`the email \`${PLACE.email}\``);
  if (!d.phone) left.push(`the phone number \`${PLACE.phoneText}\``);
  if (!d.street || !d.city) left.push(`the address \`${PLACE.street}, ${PLACE.city}\``);
  return ['## Before you publish', '',
    left.length ? `- **Your contact details:** the page uses placeholders for ${left.join(', ')}. Search the project for each one and replace it with your own. (The generator has a "Contact details" box that does this for you.)` : '- **Your contact details** are already in the page.',
    '- **Buttons and forms:** links go to sections of the page. Buttons that have nowhere to go on a one page site, and the booking and contact forms, open your visitor\'s email app. To take bookings or messages on the site itself, point the form to a form service or to your own backend.',
    ...(stand ? [`- **Links to your own pages:** ${stand} ${stand === 1 ? 'link points' : 'links point'} at \`https://example.com/...\` as a stand-in. Search the project for \`example.com\` and replace each one with your own page or profile.`] : []),
    '- **Photos:** photographs are hotlinked from Unsplash and credited on the page (`CREDITS.md` lists them). Replace them with your own pictures, or download and host them yourself.', ''];
}

function readme(c, target) {
  const r = RUN[target], both = c.mode === 'both';
  return [`# ${c.name}`, '', `${c.desc}`, '', `Built with [anotherlibrary](https://library.adongo.me), an open source component library and website generator (MIT). Target: **${r.title}**.`, '',
    '## Run it', '', r.run, '', '## Build and deploy', '', r.build, '', ...beforePublish(c), '## What is where', '', r.where, '',
    `Sections, in order: ${c.secs.map((s, i) => `${i + 1}. ${s.b.layout.name}`).join(', ')}.`, '',
    '## Make it yours', '',
    '- **Colors, radius, spacing:** every section starts with a block of custom properties (`--al-bg`, `--al-accent`, `--al-radius` and so on). Change the values there.',
    '- **Fonts:** the page loads its fonts from Google Fonts (see the link in the page head). To self-host them, download the font files and replace that link with your own `@font-face` rules.',
    '- **Text and links:** the copy is placeholder text. Edit it directly in the markup.',
    ...(c.extras.has('forms.js') ? ['- **Forms:** each form sends an email to the address in its `action="mailto:..."`. `forms.js` writes the answers into that email and shows a thank-you message. To collect answers on a server instead (Formspree, Netlify Forms, your own API), change the form\'s `action` and `method` and delete `forms.js`.'] : []),
    both ? '- **Light and dark:** the page follows the visitor\'s system setting and remembers a choice made with the theme button (`theme.js` sets `data-theme` on `<html>`).' : c.extras.has('theme.js') ? '- **Light and dark:** a section has a theme button; `theme.js` sets `data-theme` on `<html>` and remembers the choice.' : `- **Color mode:** this site is ${c.mode}. Regenerate it with "both" to add a light and dark switch.`,
    c.motion ? '- **Animation:** animated sections keep their motion in one block at the end of their CSS (marked "Animation"). Delete that block for the static version. Everything stops under `prefers-reduced-motion`.' : '- **Animation:** generated static. Regenerate with animation on to get the moving versions.', '',
    '## Rebuild it with AI', '', '`PROMPT.md` describes this site and each section (tokens, structure, responsive rules, checklist). `PROMPT.exact.md` adds the reference code for every section. Paste either into an AI coding tool. A prompt gets an AI very close; models can still vary in small details, and the exact file lets the result match.', '',
    '## License', '', 'MIT (see LICENSE). The designs are original implementations of common patterns, compiled with Claude, and are not affiliated with any other library or brand.', ''].join('\n');
}

function html(c) {
  const links = [...c.extras.keys()].map((n) => `  <script src="js/${n}"></script>`).join('\n');
  const page = `<!doctype html>\n<html lang="en">\n<head>\n${head(c, '  <link rel="stylesheet" href="css/styles.css">')}\n</head>\n<body>\n${c.secs.map((s) => toHtml(s.b.tree, 1)).join('\n')}\n${links}\n</body>\n</html>\n`;
  return [{ path: 'index.html', content: page }, { path: 'css/styles.css', content: c.pageCss + '\n' + sectionCss(c) }, ...extraFiles(c, 'js/')];
}

function react(c) {
  const comps = c.secs.flatMap((s) => emit(s.b, 'react', { motion: c.motion, extras: false }).map((f) => ({ path: `src/components/${f.name}`, content: f.code })));
  const scripts = [...c.extras.keys()].map((n) => `    <script src="/${n}"></script>`).join('\n');
  return [
    { path: 'package.json', content: J({ name: pkgName(c), private: true, version: '0.1.0', type: 'module', scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' }, dependencies: { react: '^18.3.1', 'react-dom': '^18.3.1' }, devDependencies: { '@vitejs/plugin-react': '^4.3.3', vite: '^5.4.10' } }) },
    { path: 'vite.config.js', content: 'import { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\n\nexport default defineConfig({ base: "./", plugins: [react()] });\n' },
    { path: 'index.html', content: `<!doctype html>\n<html lang="en">\n<head>\n${head(c)}</head>\n<body>\n  <div id="root"></div>\n  <script type="module" src="/src/main.jsx"></script>\n${scripts}\n</body>\n</html>\n` },
    { path: 'src/main.jsx', content: 'import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport "./index.css";\nimport App from "./App.jsx";\n\ncreateRoot(document.getElementById("root")).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);\n' },
    { path: 'src/App.jsx', content: `${c.secs.map((s) => `import ${s.P} from "./components/${s.P}.jsx";`).join('\n')}\n\nexport default function App() {\n  return (\n    <>\n${c.secs.map((s) => `      <${s.P} />`).join('\n')}\n    </>\n  );\n}\n` },
    { path: 'src/index.css', content: c.pageCss + '\n' }, ...comps, ...extraFiles(c, 'public/'), { path: '.gitignore', content: GITIGNORE },
  ];
}

function nextjs(c) {
  const comps = c.secs.flatMap((s) => emit(s.b, 'nextjs', { motion: c.motion, extras: false }).slice(0, 2).map((f) => ({ path: `components/${f.name}`, content: f.code })));
  const scripts = [...c.extras.keys()].map((n) => `        <Script src="/${n}" strategy="afterInteractive" />`).join('\n');
  const font = (c.fontsUrl);
  return [
    { path: 'package.json', content: J({ name: pkgName(c), private: true, version: '0.1.0', scripts: { dev: 'next dev', build: 'next build', start: 'next start' }, dependencies: { next: '^14.2.18', react: '^18.3.1', 'react-dom': '^18.3.1' } }) },
    { path: 'next.config.mjs', content: '/** @type {import("next").NextConfig} */\nconst nextConfig = {};\n\nexport default nextConfig;\n' },
    { path: 'app/layout.js', content: `import Script from "next/script";\nimport "./globals.css";\n\nexport const metadata = {\n  title: ${JSON.stringify(c.name)},\n  description: ${JSON.stringify(c.desc)},\n};\n\nexport default function RootLayout({ children }) {\n  return (\n    <html lang="en">\n      <head>\n        <link rel="preconnect" href="https://fonts.googleapis.com" />\n        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />\n        <link rel="stylesheet" href="${font}" />\n      </head>\n      <body>\n        {children}\n${scripts}\n      </body>\n    </html>\n  );\n}\n`.replace('\n\n      </body>', '\n      </body>') },
    { path: 'app/page.js', content: `${c.secs.map((s) => `import ${s.P} from "../components/${s.P}";`).join('\n')}\n\nexport default function Page() {\n  return (\n    <>\n${c.secs.map((s) => `      <${s.P} />`).join('\n')}\n    </>\n  );\n}\n` },
    { path: 'app/globals.css', content: c.pageCss + '\n' }, ...comps, ...extraFiles(c, 'public/'), { path: '.gitignore', content: GITIGNORE },
  ];
}

function svelte(c) {
  const comps = c.secs.flatMap((s) => emit(s.b, 'svelte', { motion: c.motion, extras: false }).map((f) => ({ path: `src/lib/${f.name}`, content: f.code })));
  const scripts = [...c.extras.keys()].map((n) => `    <script src="/${n}"></script>`).join('\n');
  return [
    { path: 'package.json', content: J({ name: pkgName(c), private: true, version: '0.1.0', type: 'module', scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' }, devDependencies: { '@sveltejs/vite-plugin-svelte': '^4.0.0', svelte: '^5.1.0', vite: '^5.4.10' } }) },
    { path: 'vite.config.js', content: 'import { defineConfig } from "vite";\nimport { svelte } from "@sveltejs/vite-plugin-svelte";\n\nexport default defineConfig({ base: "./", plugins: [svelte()] });\n' },
    { path: 'index.html', content: `<!doctype html>\n<html lang="en">\n<head>\n${head(c)}</head>\n<body>\n  <div id="app"></div>\n  <script type="module" src="/src/main.js"></script>\n${scripts}\n</body>\n</html>\n` },
    { path: 'src/main.js', content: 'import { mount } from "svelte";\nimport "./app.css";\nimport App from "./App.svelte";\n\nconst app = mount(App, { target: document.getElementById("app") });\n\nexport default app;\n' },
    { path: 'src/App.svelte', content: `<script>\n${c.secs.map((s) => `  import ${s.P} from "./lib/${s.P}.svelte";`).join('\n')}\n</script>\n\n${c.secs.map((s) => `<${s.P} />`).join('\n')}\n` },
    { path: 'src/app.css', content: c.pageCss + '\n' }, ...comps, ...extraFiles(c, 'public/'), { path: '.gitignore', content: GITIGNORE },
  ];
}

function php(c) {
  const parts = c.secs.map((s) => ({ path: `partials/${s.id}.php`, content: toHtml(s.b.tree, 0) + '\n' }));
  const links = [...c.extras.keys()].map((n) => `  <script src="js/${n}"></script>`).join('\n');
  const page = `<?php\n$title = ${JSON.stringify(c.name)};\n$description = ${JSON.stringify(c.desc)};\n?>\n<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title><?= htmlspecialchars($title) ?></title>\n  <meta name="description" content="<?= htmlspecialchars($description) ?>">\n${ind(fontsLink(c.fontsUrl), 2)}\n  <link rel="stylesheet" href="css/styles.css">\n</head>\n<body>\n${c.secs.map((s) => `<?php include __DIR__ . '/partials/${s.id}.php'; ?>`).join('\n')}\n${links}\n</body>\n</html>\n`;
  return [{ path: 'index.php', content: page }, ...parts, { path: 'css/styles.css', content: c.pageCss + '\n' + sectionCss(c) }, ...extraFiles(c, 'js/')];
}

function rust(c) {
  const comps = c.secs.map((s) => { const f = emit(s.b, 'rust', { motion: c.motion, external: true, extras: false }); return { path: `src/${f[0].name}`, content: f[0].code, mod: f[0].name.replace(/\.rs$/, ''), P: s.P }; });
  const scripts = [...c.extras.keys()].map((n) => `  <link data-trunk rel="copy-file" href="${n}" />`).join('\n');
  const tags = [...c.extras.keys()].map((n) => `  <script src="${n}"></script>`).join('\n');
  return [
    { path: 'Cargo.toml', content: `[package]\nname = "${pkgName(c).replace(/-/g, '_')}"\nversion = "0.1.0"\nedition = "2021"\n\n[dependencies]\nleptos = { version = "0.7", features = ["csr"] }\nconsole_error_panic_hook = "0.1"\n\n[profile.release]\nopt-level = "z"\nlto = true\ncodegen-units = 1\npanic = "abort"\n` },
    { path: 'index.html', content: `<!doctype html>\n<html lang="en">\n<head>\n${head(c, '  <link data-trunk rel="css" href="style.css" />\n' + scripts + '\n')}</head>\n<body>\n${tags}\n</body>\n</html>\n` },
    { path: 'src/main.rs', content: `mod app;\n${comps.map((x) => `mod ${x.mod};`).join('\n')}\n\nuse app::App;\n\nfn main() {\n    console_error_panic_hook::set_once();\n    leptos::mount::mount_to_body(App);\n}\n` },
    { path: 'src/app.rs', content: `use leptos::prelude::*;\n\n${comps.map((x) => `use crate::${x.mod}::${x.P};`).join('\n')}\n\n#[component]\npub fn App() -> impl IntoView {\n    view! {\n${comps.map((x) => `        <${x.P} />`).join('\n')}\n    }\n}\n` },
    ...comps.map((x) => ({ path: x.path, content: x.content })),
    { path: 'style.css', content: c.pageCss + '\n' + sectionCss(c) }, ...extraFiles(c, ''), { path: '.gitignore', content: GITIGNORE },
  ];
}

function wc(c) {
  const comps = c.secs.map((s) => ({ root: s.b.rootClass, path: `js/${s.b.rootClass}.js`, content: emit(s.b, 'wc', { motion: c.motion, extras: false })[0].code }));
  const scripts = [...c.extras.keys(), ...comps.map((x) => x.root + '.js')].map((n) => `  <script src="js/${n}"></script>`).join('\n');
  const page = `<!doctype html>\n<html lang="en">\n<head>\n${head(c, `  <style>\n${ind(c.pageCss, 4)}\n  </style>`)}</head>\n<body>\n${comps.map((x) => `  <${x.root}></${x.root}>`).join('\n')}\n${scripts}\n</body>\n</html>\n`;
  return [{ path: 'index.html', content: page }, ...comps.map(({ path, content }) => ({ path, content })), ...extraFiles(c, 'js/')];
}

export const WEB_EXPORTERS = { html, react, nextjs, svelte, php, rust, wc };
export { readme as projectReadme };
