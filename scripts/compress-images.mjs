// Makes the small web copies of the Focused theme's project pictures.
// Run `npm run images` after exporting a new *_focused.png into public/images/.
// The original PNGs are never changed; copies go into the "web" folder next to them.
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES = path.join(import.meta.dirname, '..', 'public', 'images');
const OUT = path.join(IMAGES, 'web');

await mkdir(OUT, { recursive: true });
const files = (await readdir(IMAGES)).filter((file) => file.endsWith('_focused.png')).sort();
let before = 0, after = 0;
for (const file of files) {
  const source = path.join(IMAGES, file);
  const info = await sharp(source)
    .webp({ quality: 90, smartSubsample: true, effort: 5 })
    .toFile(path.join(OUT, file.replace(/\.png$/, '.webp')));
  before += (await stat(source)).size;
  after += info.size;
}

const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1) + ' MB';
console.log(`${files.length} images: ${mb(before)} → ${mb(after)}`);
