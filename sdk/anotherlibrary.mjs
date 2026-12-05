// The anotherlibrary SDK for Node 22+, Deno and Bun. One client, three ways to run it:
//
//   createClient()                            the local engine: no server, no network, works offline
//   createClient({ baseUrl })                 the HTTP API, for example "https://library.adongo.me/api/v1"
//   createClient({ remote: true })            the hosted API at the address in site/config.mjs (also ANOTHERLIBRARY_URL in the environment)
//   createClient({ baseUrl, static: true })   the static JSON files only (lists, and prompts for the default look)
//
// Every method returns a promise, in every mode:
//   info()  layouts(options)  layoutsPage(options)  layout(id)  families()  groups()  styles()  colorways()  targets()  presets()
//   code(id, options) -> [{ name, lang, code }]     prompt(id, options) -> markdown     preview(id, options) -> html
//   random(options) -> spec                         site(spec) -> { name, folder, target, files: [{ path, content }] }
//   siteZip(spec) -> Uint8Array                     sitePrompt(spec, options) -> markdown     sitePreview(spec) -> html
//   zip(site) -> Uint8Array                         write(site, dir) -> { dir, files }        (Node, Deno, Bun)
import { createRemote, collect, zip, ApiError } from './remote.mjs';
import { SITE, API_URL } from '../site/config.mjs';

export { ApiError, zip };

/** The hosted website and API addresses. ANOTHERLIBRARY_URL (for example a staging site) takes the place of the address in site/config.mjs. */
export function endpoints(env = (typeof process !== 'undefined' && process.env) || {}) {
  const site = String(env.ANOTHERLIBRARY_URL || SITE.url).replace(/\/+$/, '');
  return { site, api: env.ANOTHERLIBRARY_URL ? `${site}/api/v1` : API_URL };
}

async function write(site, dir, o = {}) {
  const fs = await import('node:fs/promises'), path = await import('node:path');
  const root = path.resolve(dir), strip = o.strip === false ? '' : `${site.folder}/`;
  let files = 0;
  for (const f of site.files) {
    const rel = strip && f.path.startsWith(strip) ? f.path.slice(strip.length) : f.path;
    const target = path.resolve(root, rel);
    if (target !== root && !target.startsWith(root + path.sep)) throw new ApiError(400, 'unsafe_path', `Refusing to write outside ${root}: ${f.path}`);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, f.content);
    files++;
  }
  return { dir: root, files };
}

function createLocal() {
  let loaded;
  const core = () => loaded || (loaded = import('../src/api/core.mjs'));
  const run = (fn) => async (...args) => fn(await core(), ...args);
  const api = {
    mode: 'local',
    info: run((c) => c.info()),
    layoutsPage: run((c, o = {}) => c.layouts(o)),
    layouts: (o = {}) => collect(api.layoutsPage, o),
    layout: run((c, id) => c.layout(id)),
    families: run((c, o = {}) => c.families(o)),
    groups: run((c) => c.groups()),
    styles: run((c) => c.styles()),
    colorways: run((c) => c.colorways()),
    targets: run((c) => c.targets()),
    presets: run((c) => c.presets()),
    code: run((c, id, o = {}) => c.code(id, o).files),
    prompt: run((c, id, o = {}) => c.prompt(id, o)),
    preview: run((c, id, o = {}) => c.preview(id, o)),
    random: run((c, o = {}) => c.random(o)),
    site: run((c, spec) => c.site(spec)),
    siteZip: run(async (c, spec) => (await c.siteZip(spec)).bytes),
    sitePrompt: run((c, spec, o = {}) => c.sitePrompt(spec, o)),
    sitePreview: run((c, spec) => c.sitePreview(spec)),
    zip,
  };
  return api;
}

export function createClient(opts = {}) {
  if (opts.remote && !opts.baseUrl) opts = { ...opts, baseUrl: endpoints().api };
  const client = opts.baseUrl ? createRemote(opts) : createLocal();
  client.write = write;
  return client;
}

export default createClient;
