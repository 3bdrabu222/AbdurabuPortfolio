// Rebuilds the small JSON files behind the site's charts from the raw datasets.
// Usage: node scripts/build-data.mjs "<folder that holds the dataset folders>"
import fs from 'node:fs';
import path from 'node:path';

const base = process.argv[2] ?? '..';

function load(file, encoding = 'utf8') {
  const txt = fs.readFileSync(path.join(base, file), encoding);
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (quoted) {
      if (c === '"') { if (txt[i + 1] === '"') { field += '"'; i++; } else quoted = false; }
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const head = rows.shift().map((h) => h.replace(/^(\uFEFF|ï»¿)/, ''));
  return { rows: rows.filter((r) => r.length === head.length), col: (n) => head.indexOf(n) };
}
const save = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data));
  console.log(file, (fs.statSync(file).size / 1024).toFixed(0) + ' KB');
};

function ecommerce() {
  const { rows } = load('E-Commerce Data/data.csv', 'latin1');
  const seen = new Set(), clean = [], returned = new Set(), customers = new Set();
  let duplicates = 0, cancelledLines = 0, invalid = 0, reversed = 0;
  // Bulk orders that were cancelled in full (same customer, product and quantity) never became revenue.
  const reversals = new Map(), lineKey = (r) => `${r[6]}|${r[1]}|${Math.abs(+r[3])}`;
  new Set(rows.filter((r) => r[0].startsWith('C') && r[6]).map((r) => r.join('|') + '\u0000' + lineKey(r)))
    .forEach((k) => { const id = k.split('\u0000')[1]; reversals.set(id, (reversals.get(id) ?? 0) + 1); });
  for (const r of rows) {
    const key = r.join('|');
    if (seen.has(key)) { duplicates++; continue; }
    seen.add(key);
    if (r[0].startsWith('C')) { cancelledLines++; returned.add(r[0]); continue; }
    const qty = +r[3], price = +r[5];
    if (!(qty > 0 && price > 0)) { invalid++; continue; }
    if (r[6] && reversals.get(lineKey(r)) > 0) { reversals.set(lineKey(r), reversals.get(lineKey(r)) - 1); reversed++; continue; }
    const [mo, d, y, h] = r[4].split(/[/ :]/).map(Number);
    if (r[6]) customers.add(r[6]);
    clean.push({ inv: r[0], qty, rev: qty * price, y, mo, d, h, country: r[7] === 'EIRE' ? 'Ireland' : r[7] });
  }
  const byCountry = {};
  clean.forEach((c) => (byCountry[c.country] = (byCountry[c.country] ?? 0) + c.rev));
  const top = Object.entries(byCountry).sort((a, b) => b[1] - a[1]).slice(0, 7).map((x) => x[0]);
  const countries = [...top, 'Other'];
  const months = [...new Set(clean.map((c) => `${c.y}-${String(c.mo).padStart(2, '0')}`))].sort();
  const cells = new Map(), daily = {}, counted = new Set();
  for (const c of clean) {
    const m = months.indexOf(`${c.y}-${String(c.mo).padStart(2, '0')}`);
    const k = Math.max(0, countries.indexOf(c.country) === -1 ? countries.length - 1 : countries.indexOf(c.country));
    const w = new Date(Date.UTC(c.y, c.mo - 1, c.d)).getUTCDay();
    const id = `${m},${k},${w},${c.h}`;
    const cell = cells.get(id) ?? [m, k, w, c.h, 0, 0, 0];
    cell[4] += c.rev; cell[6] += c.qty;
    if (!counted.has(c.inv)) { counted.add(c.inv); cell[5]++; }
    cells.set(id, cell);
    const day = `${c.y}-${String(c.mo).padStart(2, '0')}-${String(c.d).padStart(2, '0')}`;
    daily[day] = (daily[day] ?? 0) + c.rev;
  }
  const quality = { raw: rows.length, duplicates, cancelledLines, invalid, reversed, clean: clean.length,
    orders: counted.size, returnedOrders: returned.size, customers: customers.size, countries: Object.keys(byCountry).length,
    revenue: Math.round(clean.reduce((s, c) => s + c.rev, 0)) };
  console.log(quality, byCountry['United Kingdom'] / quality.revenue);
  save('src/data/retail.json', { months, countries, quality,
    cells: [...cells.values()].map((c) => [c[0], c[1], c[2], c[3], Math.round(c[4]), c[5], c[6]]) });
  save('src/data/daily.json', Object.entries(daily).sort().map(([d, v]) => [d, Math.round(v)]));
  console.log('best day', Object.entries(daily).sort((a, b) => b[1] - a[1]).slice(0, 3));
}

function movies() {
  const { rows, col } = load('TMDB-Movies-Data-Analysis/data/tmdb_movies_cleaned.csv');
  const g = (r, n) => r[col(n)];
  const list = [], genres = [];
  let exploded = 0;
  const profitBy = {}, rateBy = {};
  rows.forEach((r, i) => {
    const id = i + 1, budget = +g(r, 'budget'), revenue = +g(r, 'revenue'), rating = +g(r, 'vote_average');
    list.push([id, g(r, 'title'), +g(r, 'release_year') || null, g(r, 'original_language'), budget, revenue, +g(r, 'runtime') || null, rating, +g(r, 'vote_count')]);
    const names = [...new Set(g(r, 'genres_clean').split(',').map((s) => s.trim()).filter(Boolean))];
    exploded += (revenue - budget) * Math.max(1, names.length);
    names.forEach((n) => { genres.push([id, n]); (profitBy[n] ??= []).push(revenue - budget); (rateBy[n] ??= []).push(rating); });
  });
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  console.log('movies', list.length, 'unique titles', new Set(list.map((m) => m[1])).size,
    'profit once', sum(list.map((m) => m[5] - m[4])) / 1e9, 'profit exploded', exploded / 1e9,
    'avg rating', sum(list.map((m) => m[7])) / list.length, 'losing', list.filter((m) => m[5] < m[4]).length / list.length,
    'years', Math.min(...list.map((m) => m[2] ?? 9999)), Math.max(...list.map((m) => m[2] ?? 0)));
  console.table(Object.keys(profitBy).map((n) => ({ n, films: profitBy[n].length, total: +(sum(profitBy[n]) / 1e9).toFixed(1), median: +(median(profitBy[n]) / 1e6).toFixed(1), rating: +(sum(rateBy[n]) / rateBy[n].length).toFixed(2) })).sort((a, b) => b.total - a.total));
  save('public/data/movies.json', { movies: list, genres });
}

function tv() {
  const { rows, col } = load('TMDb TV Shows Dataset 2024/TMDB_tv_dataset_v3.csv');
  const count = {}, status = {}, lang = {}, decade = {}, score = {};
  let noGenre = 0;
  for (const r of rows) {
    status[r[col('status')]] = (status[r[col('status')]] ?? 0) + 1;
    lang[r[col('original_language')]] = (lang[r[col('original_language')]] ?? 0) + 1;
    const y = +r[col('first_air_date')].match(/\d{4}/)?.[0];
    if (y) decade[Math.floor(y / 10) * 10] = (decade[Math.floor(y / 10) * 10] ?? 0) + 1;
    const gs = r[col('genres')].split(',').map((s) => s.trim()).filter(Boolean);
    if (!gs.length) noGenre++;
    const votes = +r[col('vote_count')];
    gs.forEach((n) => { count[n] = (count[n] ?? 0) + 1; if (votes >= 20) (score[n] ??= []).push(+r[col('vote_average')]); });
  }
  const zero = rows.filter((r) => +r[col('vote_count')] === 0).length;
  console.log('tv', rows.length, { noGenre, zeroVotes: zero, status, decade });
  console.log(Object.entries(lang).sort((a, b) => b[1] - a[1]).slice(0, 5));
  console.table(Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([n, c]) => ({ n, c, rating: score[n] && +(score[n].reduce((a, b) => a + b, 0) / score[n].length).toFixed(2), rated: score[n]?.length })));
}

fs.mkdirSync('public/data', { recursive: true });
ecommerce(); movies(); tv();
