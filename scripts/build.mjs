import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, '_site');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const asset of ['index.html', 'app.js', 'style.css', 'favicon.svg', 'vendor']) {
  await cp(path.join(root, asset), path.join(out, asset), { recursive: true });
}
await writeFile(path.join(out, '.nojekyll'), '');
console.log('Static site built at _site/ — compatible with /aqua-lab/ on GitHub Pages.');
