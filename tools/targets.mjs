// Compile or execute generated code for each target to prove it works.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { compile } from 'svelte/compiler';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = path.join(root, '.tmp');
fs.mkdirSync(tmp, { recursive: true });
let counter = 0;

const emptyCss = { name: 'empty-css', setup(b) { b.onResolve({ filter: /\.css$/ }, (a) => ({ path: a.path, namespace: 'empty-css' })); b.onLoad({ filter: /.*/, namespace: 'empty-css' }, () => ({ contents: '' })); } };

export const tagCounts = (html) => { const m = {}; for (const x of html.matchAll(/<([a-zA-Z][\w-]*)\b/g)) m[x[1].toLowerCase()] = (m[x[1].toLowerCase()] || 0) + 1; return m; };

export async function checkReact(code) {
  try {
    const r = await esbuild.build({ stdin: { contents: code, loader: 'jsx', resolveDir: root, sourcefile: 'Component.jsx' }, bundle: true, platform: 'node', format: 'esm', write: false, external: ['react', 'react-dom', 'react/jsx-runtime'], jsx: 'automatic', plugins: [emptyCss], logLevel: 'silent' });
    const file = path.join(tmp, `react-${process.pid}-${counter++}.mjs`);
    fs.writeFileSync(file, r.outputFiles[0].text);
    const mod = await import(file + '?v=' + counter);
    fs.unlinkSync(file);
    const errors = [];
    const orig = console.error; console.error = (...a) => errors.push(a.join(' ').slice(0, 200));
    let html;
    try { html = renderToStaticMarkup(React.createElement(mod.default)); } finally { console.error = orig; }
    return { ok: true, html, warnings: errors };
  } catch (e) { return { ok: false, error: String(e.message || e).split('\n').slice(0, 4).join(' | ') }; }
}

export function checkSvelte(code, name = 'Component.svelte') {
  try {
    const r = compile(code, { filename: name, generate: 'client' });
    return { ok: true, warnings: r.warnings.map((w) => `${w.code}: ${w.message.split('\n')[0]}`), js: r.js.code };
  } catch (e) { return { ok: false, error: String(e.message || e).split('\n').slice(0, 3).join(' | ') }; }
}

export function checkWc(code) {
  try { new vm.Script(code); return { ok: true }; } catch (e) { return { ok: false, error: String(e.message) }; }
}

export function stats(files) {
  return files.map((f) => ({ name: f.name, lines: f.code.split('\n').length, bytes: Buffer.byteLength(f.code) }));
}
