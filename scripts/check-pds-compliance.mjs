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
    if (entry.isDirectory()) {
      files.push(...await walk(path));
    } else {
      files.push(path);
    }
  }

  return files;
}

for (const path of await walk(sourceRoot)) {
  const extension = extname(path);
  const content = await readFile(path, 'utf8');

  if (['.tsx', '.ts', '.jsx', '.js'].includes(extension)) {
    // Ignore equality operators such as product.style === selectedStyle.
    if (/\b(className|class|style)\s*=(?!=)/.test(content)) {
      violations.push(`${path}: custom class/style attributes are prohibited`);
    }
    if (/from\s+['"](?:tailwindcss|@tailwindcss\/vite)['"]|@import\s+['"]tailwindcss/.test(content)) {
      violations.push(`${path}: Tailwind styling is not permitted`);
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
      '',
      '/* Official PDS initialization: prevent flash of unregistered custom elements. */',
      ':not(:defined) {',
      '  visibility: hidden;',
      '}',
    ].join('\n');

    if (!approved) {
      violations.push(`${path}: only the official PDS stylesheet import and documented :not(:defined) initialization rule are allowed`);
    }
  }
}

const packageJson = JSON.parse(await readFile('package.json', 'utf8'));
for (const dependency of ['tailwindcss', '@tailwindcss/vite']) {
  if (packageJson.dependencies?.[dependency] || packageJson.devDependencies?.[dependency]) {
    violations.push(`package.json: remove prohibited styling dependency ${dependency}`);
  }
}

if (violations.length > 0) {
  console.error('PDS compliance check failed:');
  for (const violation of violations) console.error(`- ${violation}`);
  process.exit(1);
}

console.log('PDS compliance check passed.');
