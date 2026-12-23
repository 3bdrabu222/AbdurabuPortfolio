// Prints cv/cv.html to the PDF that visitors download. Usage: node scripts/build-cv.mjs   (needs Microsoft Edge)
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const out = path.resolve('public/Abdurabu_Saleh_Ali_CV.pdf');
execFileSync(edge, ['--headless=new', `--user-data-dir=${mkdtempSync(path.join(tmpdir(), 'cv-'))}`, '--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL('cv/cv.html').href], { timeout: 40000 });
console.log(out);
