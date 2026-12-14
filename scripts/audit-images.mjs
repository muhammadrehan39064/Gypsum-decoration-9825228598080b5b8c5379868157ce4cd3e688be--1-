import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

await fs.mkdir('docs/contact-sheets', { recursive: true });
// Client originals are kept outside public so the unprocessed photographs are
// never copied into the production deployment by a build.
const sourceDir = 'client-assets/originals/images';
const files = (await fs.readdir(sourceDir)).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const inventory = [];
const thumbs = [];
for (const [i, name] of files.entries()) {
  const input = await fs.readFile(path.join(sourceDir, name));
  const meta = await sharp(input).metadata();
  const thumb = await sharp(input).rotate().resize(380, 260, { fit: 'contain', background: '#eeeae2' }).jpeg().toBuffer();
  const label = Buffer.from(`<svg width="380" height="30"><rect width="380" height="30" fill="white"/><text x="12" y="21" font-size="18">${i + 1} | ${meta.width} x ${meta.height}</text></svg>`);
  thumbs.push({input: thumb, left: (i % 2) * 380, top: (Math.floor(i / 2) % 4) * 290});
  thumbs.push({input: label, left: (i % 2) * 380, top: (Math.floor(i / 2) % 4) * 290 + 260});
  const raw = await sharp(input).rotate().resize(16, 16, { fit: 'fill' }).greyscale().raw().toBuffer();
  inventory.push({id: i + 1, name, width: meta.width, height: meta.height, sha256: crypto.createHash('sha256').update(input).digest('hex'), sample: [...raw]});
  if (i % 8 === 7 || i === files.length - 1) {
    await sharp({ create: { width: 760, height: 1160, channels: 3, background: 'white' } }).composite(thumbs.splice(0)).jpeg({quality: 90}).toFile(`docs/contact-sheets/sheet-${Math.floor(i / 8) + 1}.jpg`);
  }
}
const similar = [];
for (let i = 0; i < inventory.length; i++) for (let j = i + 1; j < inventory.length; j++) {
  const difference = inventory[i].sample.reduce((s, v, k) => s + Math.abs(v - inventory[j].sample[k]), 0) / 256;
  if (difference < 13) similar.push({a: i + 1, b: j + 1, difference, exact: inventory[i].sha256 === inventory[j].sha256});
}
await fs.writeFile('docs/image-inventory.json', JSON.stringify({images: inventory.map(item => ({id:item.id,name:item.name,width:item.width,height:item.height,sha256:item.sha256})), similar}, null, 2));
console.log(JSON.stringify({count: inventory.length, sourceDir, similar}));
