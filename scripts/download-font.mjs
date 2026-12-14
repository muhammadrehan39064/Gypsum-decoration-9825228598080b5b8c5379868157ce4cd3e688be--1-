import fs from 'node:fs/promises';

// Source font used by scripts/subset-font.py. Kept outside public so the
// unsubsetted file is never shipped to browsers.
const fontUrl = 'https://raw.githubusercontent.com/google/fonts/main/ofl/notosansarabic/NotoSansArabic%5Bwdth,wght%5D.ttf';
await fs.mkdir('assets/fonts', { recursive: true });
const font = await fetch(fontUrl);
if (!font.ok) throw new Error(`Font download failed: ${font.status}`);
await fs.writeFile('assets/fonts/NotoSansArabic-Variable.ttf', Buffer.from(await font.arrayBuffer()));
const license = await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/notosansarabic/OFL.txt');
if (!license.ok) throw new Error(`Font license download failed: ${license.status}`);
await fs.writeFile('assets/fonts/OFL.txt', await license.text());
console.log('Downloaded Noto Sans Arabic variable font and OFL license to assets/fonts.');
