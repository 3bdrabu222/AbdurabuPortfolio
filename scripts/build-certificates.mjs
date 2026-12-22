// Creates the certificate pictures. Usage: node scripts/build-certificates.mjs "<folder with the certificate scans>"
// The graduation document is left out on purpose: it shows the national ID and may not be altered.
import sharp from 'sharp';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const dir = process.argv[2];
if (!dir) throw new Error('One folder is needed, see the first line of this file.');
await mkdir('public/certificates', { recursive: true });
const files = {
  'cdmp-1': 'شهادة CDMP-page-00001.jpg',
  'athar-1': 'شهادة تفوق معتمدة.jpg',
  'athar-2': 'Abdurabu Saleh Abdurabu-page-00001.jpg',
  'powerbi-1': 'شهادة مركز المسار الاحترافي-page-00001.jpg',
  'tharaa-1': 'شهادة تحليل البيانات وذكاء الأعمال وأدوات الذكاء الاصطناعي-page-00001.jpg',
  'giza-1': 'شهادة اكمال تدريب شركة جيزة العربية-page-00001.jpg',
};
// Areas to cover, on a 1300 px wide picture: the national ID, then the QR code and number that lead to it.
const hide = { 'tharaa-1': [[464, 455, 136, 34, '#cfd8d8'], [950, 738, 285, 86, '#cfd8d8']] };
for (const [name, file] of Object.entries(files)) {
  const base = await sharp(path.join(dir, file)).resize(1300).png().toBuffer();
  const boxes = (hide[name] ?? []).map(([left, top, width, height, background]) => ({ left, top, input: { create: { width, height, channels: 3, background } } }));
  const info = await sharp(base).composite(boxes).webp({ quality: 82 }).toFile(`public/certificates/${name}.webp`);
  console.log(name, info.width, info.height, info.size);
}
