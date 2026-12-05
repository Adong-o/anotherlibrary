// Add photos to the catalog:  node tools/photo-add.mjs <theme> "<Theme name>" "<alt text>" < lines.txt
// Each line:  <cdn id after "photo-"> | <photographer> | <last segment of the Unsplash photo page url>
// Duplicates (already in the catalog) and Unsplash+ / museum uploads are skipped. Order matters: slots pick by position.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [theme, name, alt] = process.argv.slice(2);
if (!theme || !name || !alt) { console.error('usage: node tools/photo-add.mjs <theme> "<name>" "<alt>" < lines.txt'); process.exit(1); }
const dataFile = path.join(root, 'src/engine/photos.data.mjs');
const libFile = path.join(root, 'src/engine/photos.mjs');
let data = fs.readFileSync(dataFile, 'utf8');
let lib = fs.readFileSync(libFile, 'utf8');
const have = new Set([...data.matchAll(/^\s*([0-9a-z]+-[0-9a-f]+)\s*\|/gm)].map((m) => m[1]));
const SKIP = /getty images|museum|smithsonian|unsplash\+|national gallery|rijksmuseum/i;
const lines = fs.readFileSync(0, 'utf8').split('\n').map((l) => l.trim()).filter((l) => /^[0-9a-z]+-[0-9a-f]+\|[^|]+\|[^|]+$/.test(l));
const keep = [];
for (const l of lines) { const [cdn, by] = l.split('|'); if (have.has(cdn) || SKIP.test(by)) continue; have.add(cdn); keep.push(l); }
if (!keep.length) { console.log('nothing new'); process.exit(0); }
const esc = (s) => s.replace(/'/g, "\\'");
if (new RegExp(`^  ${theme}: \``, 'm').test(data)) {
  data = data.replace(new RegExp(`(^  ${theme}: \`\\n)([\\s\\S]*?)(\\n  \`,)`, 'm'), (_, a, b, c) => `${a}${b}\n${keep.join('\n')}${c}`);
} else {
  data = data.replace(/\n};\s*$/, `\n  ${theme}: \`\n${keep.join('\n')}\n  \`,\n};\n`);
  data = data.replace(/(export const PHOTO_ALT = \{[\s\S]*?)\n\};/, `$1\n  ${theme}: '${esc(alt)}',\n};`);
  lib = lib.replace(/(export const THEME_NAMES = \{[\s\S]*?)\n\};/, `$1\n  ${theme}: '${esc(name)}',\n};`);
}
fs.writeFileSync(dataFile, data); fs.writeFileSync(libFile, lib);
console.log(`${theme}: added ${keep.length} (${lines.length - keep.length} skipped)`);
