// The browser bundle (assets/sdk.js, global `anotherlibrary`). It talks to an API; the design engine is not inside.
//
//   <script src="assets/sdk.js"></script>
//   const al = anotherlibrary.createClient();                                        // static JSON next to this page: api/v1/*.json
//   const al = anotherlibrary.createClient({ baseUrl: 'https://your-domain.com/api/v1' });   // the HTTP API
//   const heroes = await al.layouts({ family: 'hero' });
//   const prompt = await al.prompt('hero-centered');
//   const site = await al.site({ name: 'Lumen', sections: [{ layout: 'hero-centered' }] });   // HTTP API only
//   al.download(site);                                                                // saves lumen.zip
import { createRemote, zip, ApiError } from './remote.mjs';

export { ApiError, zip };

/** Without options: the static JSON files next to the page. With baseUrl: the HTTP API (add static: true for static JSON elsewhere). */
export function createClient(opts = {}) {
  const here = typeof document !== 'undefined' && document.baseURI ? document.baseURI : (typeof location !== 'undefined' ? location.href : 'http://localhost/');
  const baseUrl = opts.baseUrl || new URL('api/v1/', here).href;
  const client = createRemote({ ...opts, baseUrl, static: opts.baseUrl ? !!opts.static : true });
  client.download = (site, filename) => {
    const blob = new Blob([zip(site)], { type: 'application/zip' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename || `${site.folder}.zip`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  return client;
}
