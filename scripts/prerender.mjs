// Injects the server-rendered app into dist/index.html, then removes the temporary SSR bundle.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ssrEntry = resolve('dist-ssr/entry-server.js');
const { render } = await import(pathToFileURL(ssrEntry).href);

const file = resolve('dist/index.html');
const html = await readFile(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html');

const app = render();

// Preload the two Latin font files the hero paints with, so the headline doesn't swap fonts late.
const assets = await readdir(resolve('dist/assets'));
const critical = assets.filter((f) => /^(inter-latin-wght-normal|instrument-serif-latin-400-normal)-.*\.woff2$/.test(f));
const preloads = critical
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');

let out = html.replace(marker, `<div id="root">${app}</div>`);
if (preloads) out = out.replace('</title>', `</title>\n    ${preloads}`);
await writeFile(file, out);
console.log(`prerender: preloaded ${critical.length} font file(s)`);
await rm(resolve('dist-ssr'), { recursive: true, force: true });
console.log(`prerender: injected ${(app.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
