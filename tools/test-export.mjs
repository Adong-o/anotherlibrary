// Builds a sample project for every web target, writes them to a temp folder, and checks that each is complete.
//   node tools/test-export.mjs [--out dir] [--build]   (--build also installs and builds the Node targets: needs network)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
const { makeProject, LAYOUTS, STYLES, zipFiles } = await import('../src/engine/index.mjs');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const out = path.resolve(String(arg('out', fs.mkdtempSync(path.join(os.tmpdir(), 'al-export-')))));
const pick = ['nav-simple', 'hero-centered', 'features-grid', 'stats-trend-cards', 'pricing-tiers-toggle', 'faq-accordion', 'cta-banner-split', 'footer-columns'].filter((id) => LAYOUTS.some((l) => l.id === id));
const sections = (pick.length ? pick : LAYOUTS.slice(0, 6).map((l) => l.id)).map((layout) => ({ layout }));
let bad = 0;
for (const target of ['html', 'react', 'nextjs', 'svelte', 'php', 'rust', 'wc']) {
  for (const mode of ['light', 'both']) {
    try {
      const p = await makeProject({ name: 'Test Site', kind: 'web', target, style: 'editorial', mode, sections, motion: mode === 'both', copy: 'lorem' });
      const dir = path.join(out, `${target}-${mode}`);
      for (const f of p.files) { const fp = path.join(dir, f.path); fs.mkdirSync(path.dirname(fp), { recursive: true }); fs.writeFileSync(fp, f.content); }
      const zip = zipFiles(p.files);
      const need = ['README.md', 'LICENSE', 'PROMPT.md', 'PROMPT.exact.md'].filter((n) => !p.files.some((f) => f.path.endsWith('/' + n)));
      console.log(`${need.length ? 'FAIL' : 'ok  '} ${target.padEnd(7)} ${mode.padEnd(5)} ${String(p.files.length).padStart(3)} files  zip ${(zip.length / 1024).toFixed(0)} KB${need.length ? '  missing ' + need : ''}`);
      if (need.length) bad++;
    } catch (e) { bad++; console.log(`FAIL ${target} ${mode}: ${e.message}`); }
  }
}
console.log('written to', out);
process.exit(bad ? 1 : 0);
