// A small CSS parser and pretty printer for the nested-CSS dialect used by layouts and atoms.
// It lets the engine reorder declarations before nested rules, hoist @keyframes, wrap bare
// declarations inside @media with `&`, and print readable output for the code tabs.

export function parse(src) {
  const items = [];
  let i = 0, buf = '', paren = 0, quote = '';
  const n = src.length;
  const flush = () => { const t = buf.trim(); if (t) items.push({ k: 'decl', text: t }); buf = ''; };
  while (i < n) {
    const ch = src[i];
    if (quote) { buf += ch; if (ch === '\\') { buf += src[++i] || ''; } else if (ch === quote) quote = ''; i++; continue; }
    if (ch === '"' || ch === "'") { quote = ch; buf += ch; i++; continue; }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      const body = src.slice(i + 2, end < 0 ? n : end);
      if (body[0] === '!' && !paren) { flush(); items.push({ k: 'comment', text: body.slice(1).trim() }); }
      i = end < 0 ? n : end + 2; continue;
    }
    if (ch === '(') paren++;
    if (ch === ')') paren = Math.max(0, paren - 1);
    if (!paren && ch === ';') { flush(); i++; continue; }
    if (!paren && ch === '{') {
      let depth = 1, j = i + 1, q = '';
      while (j < n && depth) {
        const c = src[j];
        if (q) { if (c === '\\') j++; else if (c === q) q = ''; }
        else if (c === '"' || c === "'") q = c;
        else if (c === '/' && src[j + 1] === '*') { const e = src.indexOf('*/', j + 2); j = e < 0 ? n : e + 1; }
        else if (c === '{') depth++;
        else if (c === '}') depth--;
        j++;
      }
      const prelude = buf.trim().replace(/\s+/g, ' ');
      const inner = parse(src.slice(i + 1, j - 1));
      buf = '';
      if (prelude.startsWith('@')) {
        const m = /^@([\w-]+)\s*(.*)$/.exec(prelude);
        items.push({ k: 'at', name: m[1], prelude: m[2], items: inner });
      } else items.push({ k: 'rule', sel: prelude, items: inner });
      i = j; continue;
    }
    buf += ch; i++;
  }
  flush();
  return items;
}

const norm = (d) => d.replace(/\s+/g, ' ').replace(/^([^:]+?)\s*:\s*/, '$1: ').replace(/\s*!important/, ' !important');

function printDecl(text) { return norm(text) + ';'; }

function printSel(sel, indent) {
  const s = sel.replace(/\s+/g, ' ').trim();
  if (s.length <= 84 || !s.includes(',')) return s;
  // split on top level commas only
  const out = []; let depth = 0, cur = '';
  for (const c of s) { if (c === '(' || c === '[') depth++; if (c === ')' || c === ']') depth--; if (c === ',' && !depth) { out.push(cur.trim()); cur = ''; } else cur += c; }
  out.push(cur.trim());
  return out.join(',\n' + indent);
}

/** Print items; declarations first, then nested blocks. `inRule` = parent is a style rule. */
export function print(items, depth = 0, inRule = false) {
  const ind = '  '.repeat(depth);
  const lines = [];
  const decls = items.filter((x) => x.k === 'decl' || x.k === 'comment');
  const blocks = items.filter((x) => x.k === 'rule' || x.k === 'at');
  for (const d of decls) lines.push(d.k === 'comment' ? `${ind}/* ${d.text} */` : ind + printDecl(d.text));
  let prevBig = decls.length > 0;
  for (const b of blocks) {
    const inner = b.items;
    const bDecls = inner.filter((x) => x.k === 'decl');
    const hasBlocks = inner.some((x) => x.k === 'rule' || x.k === 'at');
    const head = b.k === 'rule' ? printSel(b.sel, ind) : `@${b.name}${b.prelude ? ' ' + b.prelude : ''}`;
    if (b.k === 'at' && /^(keyframes|-webkit-keyframes)$/.test(b.name)) {
      if (lines.length) lines.push('');
      lines.push(`${ind}${head} {`, print(inner, depth + 1, false), `${ind}}`);
      prevBig = true; continue;
    }
    if (b.k === 'rule' && !hasBlocks && bDecls.length <= 2 && inner.every((x) => x.k === 'decl') && norm(bDecls.map((d) => d.text).join('; ')).length < 64 && !head.includes('\n')) {
      lines.push(`${ind}${head} { ${bDecls.map((d) => printDecl(d.text)).join(' ')} }`);
      prevBig = false; continue;
    }
    let bodyItems = inner, body;
    if (b.k === 'at' && inRule && bDecls.length) {
      // wrap bare declarations in & { } so older nesting parsers (and Svelte) accept them
      const rest = inner.filter((x) => x.k !== 'decl');
      bodyItems = [{ k: 'rule', sel: '&', items: bDecls }, ...rest];
    }
    body = print(bodyItems, depth + 1, b.k === 'rule' || (b.k === 'at' && inRule));
    if (prevBig || b.k === 'at') { if (lines.length) lines.push(''); }
    lines.push(`${ind}${head} {`, body, `${ind}}`);
    prevBig = true;
  }
  return lines.join('\n');
}

/** Pull every @keyframes out of the tree, returning [keyframesItems, restItems]. */
export function hoistKeyframes(items) {
  const frames = [];
  const strip = (list) => list.filter((x) => {
    if (x.k === 'at' && /keyframes$/.test(x.name)) { frames.push(x); return false; }
    if (x.items) x.items = strip(x.items);
    return true;
  });
  const rest = strip(items);
  return [frames, rest];
}

/** Prefix keyframe names and the animation declarations that use them. */
export function renameKeyframes(frames, rest, prefix) {
  const map = new Map(frames.map((f) => [f.prelude.trim(), `${prefix}-${f.prelude.trim()}`]));
  if (!map.size) return;
  for (const f of frames) f.prelude = map.get(f.prelude.trim());
  const visit = (list) => { for (const x of list) {
    if (x.k === 'decl' && /^animation(-name)?\s*:/.test(x.text)) {
      x.text = x.text.replace(/^(animation(?:-name)?\s*:)(.*)$/s, (_, p, v) => p + v.replace(/[\w-]+/g, (w) => map.get(w) || w));
    }
    if (x.items) visit(x.items);
  } };
  visit(rest);
}

/** Flatten helper for linting: yield every declaration with its enclosing selector chain. */
export function* declarations(items, chain = []) {
  for (const x of items) {
    if (x.k === 'decl') yield { text: x.text, chain };
    else if (x.items) yield* declarations(x.items, [...chain, x.sel || `@${x.name} ${x.prelude}`]);
  }
}

// ---------------------------------------------------------------- tree shaking
const stripGroups = (s) => s.replace(/:(not|is|where|has)\((?:[^()]|\([^()]*\))*\)/g, '');
function splitList(sel) {
  const out = []; let depth = 0, cur = '';
  for (const c of sel) { if (c === '(' || c === '[') depth++; if (c === ')' || c === ']') depth--; if (c === ',' && !depth) { out.push(cur.trim()); cur = ''; } else cur += c; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function keepPart(part, classes, tags) {
  const p = stripGroups(part);
  for (const m of p.matchAll(/\.([a-zA-Z_][\w-]*)/g)) if (!classes.has(m[1])) return false;
  for (const m of p.matchAll(/(?:^|[\s>+~])([a-z][a-z0-9]*)(?![\w-])/g)) if (!tags.has(m[1])) return false;
  return true;
}
/** Drop rules (and selector-list parts) that target classes or tags absent from the tree. */
export function shake(items, classes, tags) {
  const out = [];
  for (const x of items) {
    if (x.k === 'decl' || x.k === 'comment') { out.push(x); continue; }
    if (x.k === 'at') {
      if (/keyframes$/.test(x.name)) { out.push(x); continue; }
      const inner = shake(x.items, classes, tags);
      if (inner.some((i) => i.k !== 'comment')) out.push({ ...x, items: inner });
      continue;
    }
    const parts = splitList(x.sel).filter((p) => p.startsWith('&') || keepPart(p, classes, tags));
    if (!parts.length) continue;
    const inner = shake(x.items, classes, tags);
    if (!inner.some((i) => i.k !== 'comment')) continue;
    out.push({ ...x, sel: parts.join(', '), items: inner });
  }
  return out;
}
