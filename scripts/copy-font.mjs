import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('node_modules/next/dist/esm/next-devtools/server/font/geist-latin.woff2');
const destDir = path.resolve('app/fonts');
const dest = path.join(destDir, 'geist-sans.woff2');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

fs.copyFileSync(src, dest);
console.log('Font copied to', dest, 'size:', fs.statSync(dest).size);
