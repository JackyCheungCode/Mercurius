import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const sourceRoot = 'src';
const violations = [];
const allowedCss = new Set(['src/styles.css']);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
}

for (const path of await walk(sourceRoot)) {
  const extension = extname(path);
  const content = await readFile(path, 'utf8');

  if (['.tsx', '.ts', '.jsx', '.js'].includes(extension)) {
    if (/\bstyle\s*=(?!=)/.test(content)) {
      violations.push(`${path}: inline styles are prohibited`);
    }
    if (/from\s+['"](?:styled-components|@emotion\/react|sass)['"]/.test(content)) {
      violations.push(`${path}: alternate styling systems are prohibited`);
    }
  }

  if (extension === '.css') {
    if (!allowedCss.has(path)) {
      violations.push(`${path}: additional CSS files are prohibited`);
      continue;
    }
    const normalized = content.trim();
    const approved = normalized === [
      "@import '@porsche-design-system/components-react';",
      "@import 'tailwindcss';",
      "@import '@porsche-design-system/components-react/tailwindcss';",
      '',
      '/* Official PDS initialization: prevent flash of unregistered custom elements. */',
      ':not(:defined) {',
      '  visibility: hidden;',
      '}',
    ].join('\n');
    if (!approved) violations.push(`${path}: only PDS global styles, the official PDS Tailwind theme, and documented initialization are allowed`);
  }
}

const packageJson = JSON.parse(await readFile('package.json', 'utf8'));
for (const dependency of ['tailwindcss', '@tailwindcss/vite']) {
  if (!packageJson.devDependencies?.[dependency]) {
    violations.push(`package.json: expected approved Tailwind layout dependency ${dependency}`);
  }
}

if (violations.length > 0) {
  console.error('PDS compliance check failed:');
  for (const violation of violations) console.error(`- ${violation}`);
  process.exit(1);
}
console.log('PDS compliance check passed.');
