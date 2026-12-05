// Development index: each family file is imported on its own, so a syntax error in one file
// is reported and skipped instead of breaking every tool. The website bundle uses index.static.mjs.
import { FAMILIES, GROUPS } from './families.mjs';
import { collect, mergeContrib } from './registry.mjs';
import contrib from './contrib/index.mjs';

export { FAMILIES, GROUPS };
const files = {};
for (const f of FAMILIES) {
  try { files[f.id] = (await import(`./${f.id}.mjs`)).default || []; }
  catch (e) { if (!(e && e.code === 'ERR_MODULE_NOT_FOUND' && String(e.message).includes(`/${f.id}.mjs`))) console.error(`[layouts] ${f.id}.mjs failed to load: ${String(e.message).split('\n')[0]}`); files[f.id] = []; }
}
export const LAYOUTS = collect(mergeContrib(files, contrib, (m) => console.error(`[layouts] ${m}`)), (m) => console.error(`[layouts] ${m}`));
