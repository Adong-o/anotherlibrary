// Who made which design. A design file may carry  author: { name: 'Jane Doe', url: 'https://github.com/jane' }  (url is optional and must be https).
// There is no database: the names live in the design files, and the Credits page, the API and CONTRIBUTORS.md are all read from them.

/** [{ name, url, designs: [id, ...] }], most designs first. Two files with the same name and url count as one person. */
export function contributorsOf(layouts) {
  const by = new Map();
  for (const l of layouts) {
    const a = l.author;
    if (!a || !a.name) continue;
    const key = `${a.name.toLowerCase()}|${a.url || ''}`;
    if (!by.has(key)) by.set(key, { name: a.name, url: a.url || '', designs: [] });
    by.get(key).designs.push(l.id);
  }
  return [...by.values()].sort((x, y) => y.designs.length - x.designs.length || x.name.localeCompare(y.name));
}

/** The text of CONTRIBUTORS.md. Generated: edit a design file's `author`, not this list. */
export function contributorsMarkdown(layouts, site = 'https://library.adongo.me') {
  const list = contributorsOf(layouts);
  const lines = ['# Contributors', '',
    'Everyone who has added a design to anotherlibrary. This file is generated from the `author` line of each design file (`npm run contributors`), so there is nothing to edit here: add your own `author` to the design you contribute and your name appears here, on the design page and on the Credits page.', ''];
  if (!list.length) lines.push('No contributed designs yet. Yours could be the first: see [CONTRIBUTING.md](CONTRIBUTING.md).', '');
  for (const c of list) {
    const who = c.url ? `[${c.name}](${c.url})` : c.name;
    lines.push(`* **${who}**: ${c.designs.length} design${c.designs.length === 1 ? '' : 's'} (${c.designs.slice(0, 8).map((id) => `[${id}](${site}/c/${id})`).join(', ')}${c.designs.length > 8 ? ', ...' : ''})`);
  }
  lines.push('', 'The library itself was started by Adongo (<https://adongo.me>) with the help of Claude (Anthropic).', '');
  return lines.join('\n');
}
