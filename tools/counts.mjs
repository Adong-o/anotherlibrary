#!/usr/bin/env node
// The honest numbers: layouts, combinations, and designs with a structure of their own.
//   node tools/counts.mjs           print them
//   node tools/counts.mjs --write   also update the paragraph in README.md
// A trade set is one shared structure re-themed for a trade (its own pattern, icons, copy and photographs), so it is counted once.
import fs from 'node:fs';
import { LAYOUTS } from '../src/layouts/index.mjs';

const PER = 24 * 2; // styles x modes
const trade = LAYOUTS.filter((l) => l.skeleton);
const own = LAYOUTS.length - trade.length + new Set(trade.map((l) => l.skeleton)).size;
const n = {
  layouts: LAYOUTS.length, combos: LAYOUTS.length * PER, tradeLayouts: trade.length,
  trades: new Set(trade.map((l) => l.id.split('-')[0])).size, structures: new Set(trade.map((l) => l.skeleton)).size, own, ownCombos: own * PER,
};
const f = (x) => x.toLocaleString('en-US');
console.log(`${f(n.layouts)} layouts = ${f(n.combos)} combinations; ${f(n.tradeLayouts)} are trade sets (${n.structures} shared structures, ${n.trades} trades); ${f(n.own)} designs with their own structure = ${f(n.ownCombos)} combinations.`);

if (process.argv.includes('--write')) {
  const file = new URL('../README.md', import.meta.url);
  const text = fs.readFileSync(file, 'utf8');
  const re = /The honest count: \*\*[\s\S]*?similarity checker counts a trade set's shared structure once\./;
  if (!re.test(text)) { console.error('README paragraph not found'); process.exit(1); }
  const para = `The honest count: **${f(n.layouts)} layouts, which is ${f(n.combos)} combinations.** Of those layouts, ${f(n.tradeLayouts)} are the trade sets: ${n.structures} shared structures re-themed for ${n.trades} trades (each with its own pattern, icons, copy and photographs), including the signature designs a trade gets for itself. Count each shared structure once, add the layouts that are not part of a trade set, and you get **${f(n.own)} designs with a structure of their own, which is ${f(n.ownCombos)} combinations.** When you add a design, it is that second number you grow, and the similarity checker counts a trade set's shared structure once.`;
  fs.writeFileSync(file, text.replace(re, () => para));
  console.log('README.md updated');
}
