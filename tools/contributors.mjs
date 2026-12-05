// Writes CONTRIBUTORS.md from the `author` line of every design.   npm run contributors
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAYOUTS } from '../src/engine/index.mjs';
import { contributorsMarkdown, contributorsOf } from '../src/engine/contributors.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.writeFileSync(path.join(root, 'CONTRIBUTORS.md'), contributorsMarkdown(LAYOUTS));
if (!process.argv.includes('--quiet')) console.log(`CONTRIBUTORS.md: ${contributorsOf(LAYOUTS).length} contributor(s)`);
