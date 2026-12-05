// Static contrast audit of every style x mode (sRGB approximation of the derived colors).
// Hard failures exit non-zero. The browser audit in tools/check.mjs uses real computed colors.
import { STYLES } from '../src/styles/index.mjs';
import { contrast, mixHex } from '../src/engine/color.mjs';

let fails = 0, warns = 0;
const out = [];
for (const s of STYLES) {
  for (const mode of ['light', 'dark']) {
    const p = s[mode];
    const gradient = /accent-2/.test(s.fx?.btnBg || '');
    const soft = mixHex(p.bg, p.accent, 0.14);
    const pct = Number((/(\d+)%/.exec(p.fx?.accentInk || '') || [0, 74])[1]) / 100;
    const ink = mixHex(p.fg, p.accent, pct);
    const checks = [
      ['fg on bg', contrast(p.fg, p.bg), 7, 'warn'],
      ['fg on surface', contrast(p.fg, p.surface), 4.5, 'fail'],
      ['muted on bg', contrast(p.muted, p.bg), 4.5, 'fail'],
      ['muted on surface', contrast(p.muted, p.surface), 4.5, 'fail'],
      ['accentFg on accent', contrast(p.accentFg, p.accent), 4.5, 'fail'],
      ['accent on bg (UI)', contrast(p.accent, p.bg), 3, 'warn'],
      ['accent-ink on accent-soft', contrast(ink, soft), 4.5, 'fail'],
      ['accent-ink on bg', contrast(ink, p.bg), 4.5, 'fail'],
      ['border on bg', contrast(p.border, p.bg), 1.12, 'warn'],
    ];
    if (gradient) checks.push(['accentFg on accent2 (gradient end)', contrast(p.accentFg, p.accent2), 3, 'fail']);
    for (const [name, ratio, min, level] of checks) {
      if (ratio + 1e-9 >= min) continue;
      const line = `${level === 'fail' ? 'FAIL' : 'warn'}  ${s.id}-${mode}  ${name}: ${ratio.toFixed(2)} (< ${min})`;
      out.push(line);
      if (level === 'fail') fails++; else warns++;
    }
  }
}
console.log(out.join('\n') || 'all palettes pass');
console.log(`\n${STYLES.length * 2} style-modes audited: ${fails} failures, ${warns} warnings`);
process.exitCode = fails ? 1 : 0;
