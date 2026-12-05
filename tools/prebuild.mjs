// Imported first by every tool so the generated icon and recipe modules are current before the engine loads.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
for (const tool of ['icons.mjs', 'recipes.mjs']) {
  try { execFileSync('node', [path.join(here, tool)], { stdio: ['ignore', 'ignore', 'inherit'] }); } catch (e) { console.error(tool + ' failed:', e.message); process.exitCode = 1; }
}
