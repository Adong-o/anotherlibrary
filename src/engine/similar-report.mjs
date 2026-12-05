// The words of the design checker, shared by the Check page, `anotherlibrary similar` and tools/similar.mjs, so all three say the same thing.
import { THRESHOLDS } from './fingerprint.mjs';

export const pct = (x) => (x === null || x === undefined ? 'n/a' : `${Math.round(x * 100)}%`);

/** { title, body } for a verdict ('duplicate' | 'close' | 'new') and the closest match (may be undefined for an empty library). */
export function verdictText(verdict, top) {
  const n = top ? top.name : 'a design in the library';
  const p = top ? ` (${pct(top.score)})` : '';
  if (verdict === 'duplicate') return { title: 'We already have something like this', body: `It is built almost the same way as ${n}${p}. Look at the two side by side. If yours does something that one cannot, say what in your pull request. If it does not, improve that design instead of adding a twin.` };
  if (verdict === 'close') return { title: 'Close to something we have', body: `The nearest is ${n}${p}. It can still earn a place when the difference is easy to see: another order of parts, another layout, another idea. Colors, fonts and words do not count, because styles already change those. Say what is different in your pull request.` };
  return { title: 'Looks new to us', body: top ? `Nothing in the library is built like this. The nearest is ${n}${p}. Open a pull request and paste the report into it.` : 'Nothing in the library is built like this. Open a pull request.' };
}

/** One line per match for a terminal. */
export function matchLine(m) {
  const tag = m.verdict === 'duplicate' ? '  [we have this]' : m.verdict === 'close' ? '  [close]' : '';
  return `${pct(m.score).padStart(4)}  ${m.id.padEnd(34)} ${m.name.slice(0, 34).padEnd(34)} structure ${pct(m.structure).padStart(4)}  rules ${pct(m.rules).padStart(4)}  parts ${pct(m.content).padStart(4)}${tag}`;
}

/** The report to paste into a pull request or an issue (Markdown). siteUrl: the website address; origin: what produced it. */
export function reportMarkdown({ name = '', verdict, matches, siteUrl, origin = 'the Check page' }) {
  const top = matches[0];
  const L = [`## Design check${name ? `: ${name}` : ''}`, '', `Result: **${verdictText(verdict, top).title}**`, ''];
  L.push('| Closest designs | Match | Structure | Layout rules | Parts |', '|---|---|---|---|---|');
  for (const m of matches.slice(0, 5)) L.push(`| [${m.name}](${siteUrl.replace(/\/$/, '')}/c/${m.id}/) \`${m.id}\` | ${pct(m.score)} | ${pct(m.structure)} | ${pct(m.rules)} | ${pct(m.content)} |`);
  if (top && top.reasons && top.reasons.length) L.push('', `What it shares with ${top.name}:`, ...top.reasons.map((r) => `- ${r}`));
  L.push('', `Matches of ${pct(THRESHOLDS.duplicate)} or more count as the same design, ${pct(THRESHOLDS.close)} to ${pct(THRESHOLDS.duplicate)} as close. Checked with ${origin}.`);
  return L.join('\n');
}
