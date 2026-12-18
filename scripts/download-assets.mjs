// Скачивает картинки из Figma в public/images.
// Запуск из корня проекта:  node scripts/download-assets.mjs
// Ссылки временные (живут ~7 дней). Если истекли — скажите, обновлю.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PREFIX = 'https://www.figma.com/api/mcp/asset/2a0b18b5-3320-4c66-aa38-53ebc719f9a7';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');

const assets = {
  'hero-main.png': '926460ce91e2ce7c.png',
  'hero-cooking.png': '1bb1c80d1866c793.png',
  'pizza-float.png': 'd7f4f321028d725b.png',
  'fries-float.png': 'd4def51ce7db2104.png',
  'lightning.svg': 'f1ec4f1593c04112.svg',
  'pizza-1.png': '885cb4e73775467e.png',
  'pizza-2.png': 'f925081137c67d43.png',
  'pizza-3.png': 'e896e5929f52eef4.png',
  'pizza-4.png': '7b57fdbc30d8c45f.png',
  'pizza-5.png': '48c8182fab784f66.png',
  'pizza-6.png': '9fedb8ec9ef7fe18.png',
  'pizza-7.png': 'acfc30db8fc4156c.png',
  'pizza-8.png': '59a00ccdd276c6ca.png',
  'banner-popular.png': 'b0a76d47d72afa2d.png',
  'event-cooking.png': '2d27bee058144540.png',
  'event-blog.png': '58c5507c1c5d4d78.png',
  'event-two-pizza.png': 'eb8bd464f36f0b53.png',
  'event-kitchen.png': '07352738b3f0b239.png',
  'event-coffee.png': '168a07e74075d3c3.png',
  'event-instagram.png': 'b1ac350581d9e4c5.png',
  'event-choose.png': '6e2110d686682eca.png',
  'deco-egg.png': 'b6b7f95531b0d06a.png',
  'deco-burrito.png': '9813331728078b7f.png',
  'deco-coffee.png': '35767b46cf439e16.png',
  'about-1.png': 'a68d6473ced28f89.png',
  'about-2.png': '05028d65c67846d2.png',
  'about-3.png': '8e337aa8cbc370b2.png',
  'about-4.png': '7468b4587fd86f32.png',
  'about-5.png': '6b7bea0d6668757b.png',
  'about-main.png': '00ab00767328d37b.png',
};

await mkdir(OUT, { recursive: true });

let failed = 0;
for (const [name, remote] of Object.entries(assets)) {
  const res = await fetch(`${PREFIX}/${remote}`);
  if (!res.ok) {
    console.error(`✗ ${name} — HTTP ${res.status}`);
    failed++;
    continue;
  }
  await writeFile(join(OUT, name), Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${name}`);
}
console.log(failed ? `\nНе скачано: ${failed}` : '\nГотово: все картинки в public/images');
