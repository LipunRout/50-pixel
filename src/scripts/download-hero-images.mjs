// Run from the project root: node scripts/download-hero-images.mjs
// Downloads random temporary placeholders. Existing files are never overwritten.
import { access, mkdir, writeFile } from 'node:fs/promises';

const COUNT = 24; // keep in sync with IMAGE_COUNT in the Hero

await mkdir('public/images/hero', { recursive: true });

for (let i = 1; i <= COUNT; i++) {
  const id = String(i).padStart(2, '0');
  const file = `public/images/hero/50pixel-${id}.jpg`;

  if (await access(file).then(() => true, () => false)) {
    console.log(`kept   ${file}`);
    continue;
  }

  const size = i % 3 === 0 ? '700/950' : '1000/700';
  try {
    const res = await fetch(`https://picsum.photos/seed/50pixel-${id}/${size}`);
    if (!res.ok) throw new Error(String(res.status));
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log(`saved  ${file}`);
  } catch (error) {
    console.error(`FAILED ${file}: ${error.message}`);
  }
}