// Writes the English markup of each page into the built HTML, so the site reads without JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/prerender.js')).href);

for (const [page, file] of [
  ['home', 'index.html'],
  ['privacy', 'privacy/index.html'],
  ['not-found', '404.html'],
]) {
  const path = resolve(root, 'dist', file);
  const html = await readFile(path, 'utf8');
  const empty = `<div id="root" data-page="${page}"></div>`;
  if (!html.includes(empty)) throw new Error(`No empty root for ${page} in ${file}`);
  const filled = `<div id="root" data-page="${page}">${render(page)}</div>`;
  await writeFile(
    path,
    html.replace(empty, () => filled)
  );
}

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
