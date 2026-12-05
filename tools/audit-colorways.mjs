// Audits every colorway x style x mode through colorwayColors() with the same checks as audit-palettes.mjs. Exits 1 on any failure.
//   node tools/audit-colorways.mjs [--list]
import { STYLES } from '../src/styles/index.mjs';
import { COLORWAYS, colorwayColors, accentChecks } from '../src/styles/colorways.mjs';

let fails = 0, total = 0;
for (const cw of COLORWAYS) for (const s of STYLES) for (const mode of ['light', 'dark']) {
  total++;
  const p = s[mode], c = colorwayColors(cw.id, mode, s.id);
  const gradient = /accent-2/.test(s.fx?.btnBg || '');
  for (const [name, ratio, min] of accentChecks(p, c.accent, c.accentFg, c.accent2, gradient)) {
    if (ratio + 1e-9 >= min) continue;
    fails++;
    console.log(`FAIL  ${cw.id} on ${s.id}-${mode}  ${name}: ${ratio.toFixed(2)} (< ${min})`);
  }
}
if (process.argv.includes('--list')) for (const cw of COLORWAYS) console.log(cw.id.padEnd(11), cw.mood.padEnd(8), cw.light.accent, cw.dark.accent);
console.log(`${COLORWAYS.length} colorways x ${STYLES.length} styles x 2 modes = ${total} combinations audited: ${fails} failures`);
process.exit(fails ? 1 : 0);
