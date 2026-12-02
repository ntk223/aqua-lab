import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const js = await readFile(path.join(root, 'app.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML IDs must be unique');
const referencedIds = new Set([...js.matchAll(/\$\(['"]#([\w-]+)['"]\)/g)].map(match => match[1]));
for (const id of referencedIds) assert(ids.includes(id), `Missing HTML element #${id} required by the app`);
assert(html.includes('viewport-fit=cover'), 'Mobile safe-area viewport is required');
assert(html.includes('aria-labelledby="organName"'), 'Organ sheet needs an accessible name');
const localAssets = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(match => match[1]).filter(value => !/^(https?:|data:|mailto:)/.test(value));
for (const asset of localAssets) {
  assert(!asset.startsWith('/'), `Use relative asset URL for GitHub Pages: ${asset}`);
  await access(path.join(root, asset));
}
for (const [, specifier] of js.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)) {
  assert(specifier.startsWith('./'), `Expected a vendored local module: ${specifier}`);
  await access(path.join(root, specifier));
}
await access(path.join(root, 'vendor/LICENSE'));
console.log(`Site checks passed: ${ids.length} unique IDs, ${referencedIds.size} app bindings and ${localAssets.length} relative assets.`);
