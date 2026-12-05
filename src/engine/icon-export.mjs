// Turns one icon (its inner SVG markup) into copy-ready code for every target we support.
// Pure functions, no DOM: the website, the CLI and the tests all use this file.
//   iconCode('react', 'arrow-down', markup, { size: 24, stroke: 2 }) -> string
//   ICON_TARGETS -> [{ id, label, lang, file(name) }]
// Icons come from Lucide (ISC). The markup is a string of self-closing children such as '<path d="M12 5v14"/><circle cx="12" cy="12" r="3"/>'.

export const ICON_TARGETS = [
  { id: 'html', label: 'HTML', lang: 'html', file: (n) => `${n}.html` },
  { id: 'svg', label: 'SVG file', lang: 'html', file: (n) => `${n}.svg` },
  { id: 'react', label: 'React / Next.js', lang: 'jsx', file: (n) => `${comp(n)}.jsx` },
  { id: 'react-native', label: 'React Native', lang: 'jsx', file: (n) => `${comp(n)}.native.jsx` },
  { id: 'svelte', label: 'Svelte', lang: 'svelte', file: (n) => `${comp(n)}.svelte` },
  { id: 'web-component', label: 'Web Component', lang: 'js', file: (n) => `icon-${n}.js` },
  { id: 'leptos', label: 'Leptos (Rust)', lang: 'rust', file: (n) => `${n.replace(/-/g, '_')}_icon.rs` },
  { id: 'php', label: 'PHP', lang: 'php', file: (n) => `icon_${n.replace(/-/g, '_')}.php` },
  { id: 'flutter', label: 'Flutter', lang: 'js', file: (n) => `${n.replace(/-/g, '_')}_icon.dart` },
  { id: 'css', label: 'CSS mask', lang: 'css', file: (n) => `icon-${n}.css` },
];

const pascal = (n) => n.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
/** Component name: ArrowDownIcon, or Icon3dRotate for names that start with a digit. */
export const comp = (n) => (/^\d/.test(n) ? `Icon${pascal(n)}` : `${pascal(n)}Icon`);

/** '<path d="M1"/><circle cx="2"/>' -> [['path', { d: 'M1' }], ['circle', { cx: '2' }]] */
export function parseNodes(markup) {
  const out = [];
  for (const m of String(markup).matchAll(/<([a-z]+)((?:\s+[\w-]+="[^"]*")*)\s*\/>/g)) {
    const attrs = {};
    for (const a of m[2].matchAll(/([\w-]+)="([^"]*)"/g)) attrs[a[1]] = a[2];
    out.push([m[1], attrs]);
  }
  return out;
}

const attrText = (attrs, map = (k) => k) => Object.entries(attrs).map(([k, v]) => `${map(k)}="${v}"`).join(' ');
const lines = (nodes, pad, tagMap = (t) => t, attrMap, close = ' />') => nodes.map(([t, a]) => `${pad}<${tagMap(t)} ${attrText(a, attrMap)}${close}`).join('\n');
const RN_TAGS = { path: 'Path', circle: 'Circle', rect: 'Rect', line: 'Line', polyline: 'Polyline', polygon: 'Polygon', ellipse: 'Ellipse', g: 'G' };
const camel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const SVG_ATTRS = (size, stroke) => `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"`;

/** Full standalone <svg> text. Used by the SVG file, the downloads, the sprite and the mask. */
export function svgFile(name, markup, { size = 24, stroke = 2 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" ${SVG_ATTRS(size, stroke)}>\n${lines(parseNodes(markup), '  ')}\n</svg>\n`;
}

export function iconCode(target, name, markup, { size = 24, stroke = 2 } = {}) {
  const nodes = parseNodes(markup);
  const C = comp(name);
  switch (target) {
    case 'svg': return svgFile(name, markup, { size, stroke });
    case 'html':
      return `<svg class="icon icon-${name}" ${SVG_ATTRS(size, stroke)} aria-hidden="true">\n${lines(nodes, '  ')}\n</svg>\n`;
    case 'react':
      return `export function ${C}({ size = ${size}, strokeWidth = ${stroke}, ...props }) {\n  return (\n    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>\n${lines(nodes, '      ', (t) => t, camel)}\n    </svg>\n  );\n}\n`;
    case 'react-native': {
      const used = [...new Set(nodes.map(([t]) => RN_TAGS[t] || 'Path'))].sort();
      return `import Svg, { ${used.join(', ')} } from 'react-native-svg';\n\nexport function ${C}({ size = ${size}, color = '#000000', strokeWidth = ${stroke} }) {\n  return (\n    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">\n${lines(nodes, '      ', (t) => RN_TAGS[t] || 'Path', camel)}\n    </Svg>\n  );\n}\n`;
    }
    case 'svelte':
      return `<script>\n  let { size = ${size}, strokeWidth = ${stroke}, ...rest } = $props();\n</script>\n\n<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" {...rest}>\n${lines(nodes, '  ')}\n</svg>\n`;
    case 'web-component': {
      const body = nodes.map(([t, a]) => `<${t} ${attrText(a)}/>`).join('');
      return `// <icon-${name} size="${size}" stroke-width="${stroke}"></icon-${name}>   (inherits the text color)\nclass ${C} extends HTMLElement {\n  static observedAttributes = ['size', 'stroke-width'];\n  connectedCallback() { this.render(); }\n  attributeChangedCallback() { this.render(); }\n  render() {\n    const size = this.getAttribute('size') || '${size}';\n    const stroke = this.getAttribute('stroke-width') || '${stroke}';\n    this.style.display = 'inline-flex';\n    this.setAttribute('aria-hidden', 'true');\n    this.innerHTML = \`<svg xmlns="http://www.w3.org/2000/svg" width="\${size}" height="\${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\${stroke}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\`;\n  }\n}\ncustomElements.define('icon-${name}', ${C});\n`;
    }
    case 'leptos':
      return `use leptos::prelude::*;\n\n#[component]\npub fn ${C}(\n    #[prop(default = ${size})] size: u32,\n    #[prop(default = ${stroke}.0)] stroke_width: f32,\n) -> impl IntoView {\n    view! {\n        <svg xmlns="http://www.w3.org/2000/svg" width=size height=size viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=stroke_width stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\n${lines(nodes, '            ', (t) => t, undefined, '/>')}\n        </svg>\n    }\n}\n`;
    case 'php': {
      const body = nodes.map(([t, a]) => `<${t} ${attrText(a)}/>`).join('');
      return `<?php\nfunction icon_${name.replace(/-/g, '_')}(int $size = ${size}, float $stroke = ${stroke}): string {\n    return '<svg xmlns="http://www.w3.org/2000/svg" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' . $stroke . '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'\n        . '${body}'\n        . '</svg>';\n}\n\n// In a template:  <?= icon_${name.replace(/-/g, '_')}(20) ?>\n`;
    }
    case 'flutter': {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${lines(nodes, '    ', (t) => t, undefined, '/>')}\n  </svg>`;
      return `import 'package:flutter/widgets.dart';\nimport 'package:flutter_svg/flutter_svg.dart';\n\nclass ${C} extends StatelessWidget {\n  const ${C}({super.key, this.size = ${size}, this.color, this.strokeWidth = ${stroke}});\n\n  final double size;\n  final Color? color;\n  final double strokeWidth;\n\n  @override\n  Widget build(BuildContext context) {\n    return SvgPicture.string(\n      '''\n  ${svg}\n  ''',\n      width: size,\n      height: size,\n      theme: SvgTheme(currentColor: color ?? IconTheme.of(context).color ?? const Color(0xFF000000)),\n    );\n  }\n}\n`;
    }
    case 'css': {
      const inner = nodes.map(([t, a]) => `<${t} ${attrText(a).replace(/"/g, "'")}/>`).join('');
      const uri = `data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='${stroke}' stroke-linecap='round' stroke-linejoin='round'>${inner}</svg>`.replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}`;
      return `.icon-${name} {\n  display: inline-block;\n  width: ${(size / 16).toString()}rem;\n  height: ${(size / 16).toString()}rem;\n  background-color: currentColor; /* takes the text color */\n  -webkit-mask: url("${uri}") center / contain no-repeat;\n  mask: url("${uri}") center / contain no-repeat;\n}\n`;
    }
    default: throw new Error(`Unknown icon target "${target}"`);
  }
}

/** One SVG sprite with a <symbol> per icon: <svg><use href="sprite.svg#arrow-down"/></svg>. */
export function spriteFile(entries, { stroke = 2 } = {}) {
  const symbols = entries.map(({ name, markup }) => `  <symbol id="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">\n${lines(parseNodes(markup), '    ', (t) => t, undefined, '/>')}\n  </symbol>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols}\n</svg>\n`;
}
