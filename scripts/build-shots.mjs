// Creates the software screenshots. Usage: node scripts/build-shots.mjs "<rawasi-almatn folder>" "<folder with pos-*.png and s-*.png>"
import sharp from 'sharp';
import path from 'node:path';

const [, , rawasi, shots] = process.argv;
if (!rawasi || !shots) throw new Error('Two folders are needed, see the first line of this file.');
const guide = path.join(rawasi, 'src/renderer/src/help/content/images');
const sets = {
  rawasi: ['project-schedule/04-current', 'financial-statements/03-statement', 'project-dashboard/01-dashboard', 'vat-return/02-boxes', 'payroll-runs/04-lines'].map((f) => path.join(guide, `${f}.png`)),
  pos: ['pos-pos', 'pos-dashboard'].map((f) => path.join(shots, `${f}.png`)),
  serielat: ['s-best', 's-details', 's-home'].map((f) => path.join(shots, `${f}.png`)),
};
await Promise.all(Object.entries(sets).flatMap(([id, files]) => files.map((f, i) => sharp(f).resize(1600, 1075, { fit: 'cover', position: 'top' }).webp({ quality: 80 }).toFile(`public/work/${id}-${i + 1}.webp`))));
