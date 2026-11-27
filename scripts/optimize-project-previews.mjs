import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const output = new URL('../public/project-previews/', import.meta.url);
await mkdir(output, { recursive: true });
for (const [slug, image] of [['paw-connect', 'paw-connect.png'], ['job-academy', 'selected-work/ja.png'], ['htwet-toe', 'selected-work/htwat-toe.png']]) {
  const info = await sharp(new URL(`../public/${image}`, import.meta.url).pathname)
    .resize(1280, 720, { fit: 'cover', position: 'top' }).webp({ quality: 85 })
    .toFile(new URL(`${slug}.webp`, output).pathname);
  assert.equal(info.width, 1280);
  assert.equal(info.height, 720);
  assert.ok(info.size < 250_000, `${slug} preview must stay lightweight`);
  console.log(`${slug}: ${Math.round(info.size / 1024)} KB`);
}
