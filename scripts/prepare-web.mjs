import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const wwwDir = path.join(rootDir, 'www');
const indexHtml = path.join(rootDir, 'index.html');

if (!fs.existsSync(indexHtml)) {
  console.error(`[prepare-web] Error: index.html not found at ${indexHtml}`);
  process.exit(1);
}

// Safety guard before recreating www/
if (path.basename(wwwDir) !== 'www' || path.dirname(wwwDir) !== rootDir) {
  console.error(`[prepare-web] Refusing to clear unexpected directory: ${wwwDir}`);
  process.exit(1);
}

const EXCLUDED_NAMES = new Set([
  'node_modules',
  'android',
  'ios',
  'www',
  'scripts',
  'release-apk',
  'package.json',
  'package-lock.json',
  'capacitor.config.json',
  'capacitor.config.ts',
  'capacitor.config.mjs',
  'README.md',
  'LICENSE',
]);

fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(wwwDir, { recursive: true });

const entries = fs.readdirSync(rootDir, { withFileTypes: true });
const copied = [];

for (const entry of entries) {
  const name = entry.name;
  if (name.startsWith('.')) continue;
  if (EXCLUDED_NAMES.has(name)) continue;

  const src = path.join(rootDir, name);
  const dest = path.join(wwwDir, name);
  fs.cpSync(src, dest, { recursive: true });
  copied.push(entry.isDirectory() ? `${name}/` : name);
}

if (!copied.includes('index.html')) {
  console.error('[prepare-web] Error: index.html was not copied into www/');
  process.exit(1);
}

console.log(`[prepare-web] Packaged ${copied.length} root entry(ies) into www/:`);
for (const item of copied.sort()) {
  console.log(`  - ${item}`);
}
