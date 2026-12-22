// Creates optimised images and icons. Usage: node scripts/build-images.mjs ["<US accidents folder>"]
import sharp from 'sharp';
import path from 'node:path';

const photo = '4-3248-Edit.jpg';
for (const w of [720, 1280]) await sharp(photo).resize(w).webp({ quality: 84 }).toFile(`src/assets/portrait-${w}.webp`);

const accidents = process.argv[2];
if (accidents) for (const n of [1, 2, 3, 4]) await sharp(path.join(accidents, `${n}.png`)).webp({ quality: 82 }).toFile(`public/work/accidents-${n}.webp`);

const icon = (s, pad = 0) => sharp('public/favicon.svg', { density: 600 }).resize(s - pad * 2, s - pad * 2).png();
for (const [name, s] of [['favicon-32x32', 32], ['favicon-16x16', 16], ['apple-touch-icon', 180], ['favicon-192x192', 192], ['favicon-512x512', 512]]) await icon(s).toFile(`public/${name}.png`);

// Link preview shown by LinkedIn, WhatsApp and X.
const W = 1200, H = 630;
const person = await sharp(photo).resize(945, 630).composite([{
  input: Buffer.from('<svg width="945" height="630"><defs><linearGradient id="g"><stop offset=".05" stop-opacity="0"/><stop offset=".3"/><stop offset=".75"/><stop offset="1" stop-opacity="0"/></linearGradient></defs><rect width="945" height="630" fill="url(#g)"/></svg>'),
  blend: 'dest-in',
}]).png().toBuffer();
const { default: fs } = await import('node:fs');
const daily = JSON.parse(fs.readFileSync('src/data/daily.json', 'utf8')).map((d) => d[1]);
const smooth = daily.map((_, i) => { const p = daily.slice(Math.max(0, i - 6), i + 1); return p.reduce((a, b) => a + b, 0) / p.length; });
const top = Math.max(...smooth);
const line = smooth.map((v, i) => `${i ? 'L' : 'M'}${((i / (smooth.length - 1)) * W).toFixed(1)},${(H - 14 - (v / top) * 110).toFixed(1)}`).join('');
await sharp({ create: { width: W, height: H, channels: 3, background: '#0b0a09' } }).composite([
  { input: person, left: 330, top: 0 },
  { input: Buffer.from(`<svg width="${W}" height="${H}" font-family="Segoe UI, Arial, sans-serif" fill="#f4f0e8"><text x="70" y="170" font-size="34" fill="#a8a094">Abdurabu Saleh</text><text x="64" y="282" font-size="108" font-weight="800">Data</text><text x="64" y="392" font-size="108" font-weight="800">Analyst</text><text x="70" y="452" font-size="28">Power BI, SQL, Python. Riyadh</text><path d="${line}" fill="none" stroke="#f2c811" stroke-width="4"/></svg>`), left: 0, top: 0 },
]).jpeg({ quality: 86 }).toFile('public/og.jpg');
