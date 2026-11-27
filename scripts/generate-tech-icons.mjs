import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { techArsenal } from '../lib/portfolio-data.ts';
import { skillGroups, technologyIconPath } from '../lib/portfolio-skills.ts';

await mkdir(new URL('../public/tech-icons/', import.meta.url), { recursive: true });
const names = new Set(skillGroups.flatMap(group => group.tools));
for (const name of names) {
  const technology = techArsenal.find(tool => tool.name === name);
  assert.ok(technology, `Missing technology: ${name}`);
  const brandColor = technology.color.match(/#[0-9A-Fa-f]+/)?.[0] ?? '#f0eee8';
  const fill = name === 'Prisma' ? '#cbd5e1' : brandColor;
  const svg = renderToStaticMarkup(createElement(technology.icon, { fill, color: fill, size: 24 }));
  assert.match(svg, /viewBox="0 0 24 24"/);
  assert.ok(svg.length < 25_000, `${name} icon exceeds size budget`);
  const destination = new URL(`../public${technologyIconPath(name)}`, import.meta.url);
  await writeFile(destination, svg);
}
console.log(`Generated ${names.size} local technology icons.`);
