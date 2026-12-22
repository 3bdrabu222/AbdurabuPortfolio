import { useRef, useState } from 'react';
import type { Database } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { useLanguage } from '../contexts/LanguageContext';

const queries = [
  `SELECT g.genre,
       COUNT(*) AS films,
       ROUND(AVG(m.revenue - m.budget) / 1e6, 1) AS avg_profit_musd
FROM movies m
JOIN movie_genres g ON g.movie_id = m.id
GROUP BY g.genre
HAVING films >= 30
ORDER BY avg_profit_musd DESC
LIMIT 10;`,
  `SELECT title, year,
       ROUND(budget / 1e6, 1) AS budget_musd,
       ROUND(revenue * 1.0 / budget, 1) AS return_multiple
FROM movies
WHERE budget BETWEEN 1e6 AND 15e6
ORDER BY return_multiple DESC
LIMIT 10;`,
  `SELECT title, year,
       ROUND((revenue - budget) / 1e6, 1) AS profit_musd
FROM movies
ORDER BY profit_musd
LIMIT 10;`,
  `SELECT CASE WHEN runtime < 90 THEN '1. under 90 min'
            WHEN runtime < 120 THEN '2. 90 to 119'
            WHEN runtime < 150 THEN '3. 120 to 149'
            ELSE '4. 150 or more' END AS length,
       COUNT(*) AS films,
       ROUND(AVG(rating), 2) AS avg_rating
FROM movies
WHERE runtime > 0
GROUP BY length
ORDER BY length;`,
];

let ready: Promise<Database> | null = null;
/** The engine and data are about 1 MB, so they load on the first query and not with the page. */
function open() {
  ready ??= (async () => {
    const [{ default: init }, data] = await Promise.all([
      import('sql.js'),
      fetch('/data/movies.json').then((r) => { if (!r.ok) throw new Error('data'); return r.json() as Promise<{ movies: (string | number | null)[][]; genres: (string | number)[][] }>; }),
    ]);
    const db = new (await init({ locateFile: () => wasmUrl })).Database();
    db.run('CREATE TABLE movies (id INTEGER PRIMARY KEY, title TEXT, year INTEGER, language TEXT, budget INTEGER, revenue INTEGER, runtime INTEGER, rating REAL, votes INTEGER); CREATE TABLE movie_genres (movie_id INTEGER, genre TEXT); BEGIN;');
    const movie = db.prepare('INSERT INTO movies VALUES (?,?,?,?,?,?,?,?,?)');
    data.movies.forEach((m) => movie.run(m));
    movie.free();
    const genre = db.prepare('INSERT INTO movie_genres VALUES (?,?)');
    data.genres.forEach((g) => genre.run(g));
    genre.free();
    db.run('COMMIT; CREATE INDEX by_movie ON movie_genres (movie_id); PRAGMA query_only = ON;');
    return db;
  })().catch((e) => { ready = null; throw e; });
  return ready;
}

const LIMIT = 100;
type Result = { columns: string[]; rows: (string | number | null)[][]; total: number };

export default function SqlConsole() {
  const { t } = useLanguage();
  const s = t.lab.sql;
  const [sql, setSql] = useState(queries[0]);
  const [picked, setPicked] = useState(0);
  const [state, setState] = useState<{ busy?: boolean; error?: string; result?: Result | null }>({});
  const latest = useRef(0);

  const run = async (text: string) => {
    const id = ++latest.current;
    setState((v) => ({ ...v, busy: true, error: undefined }));
    let db: Database;
    try { db = await open(); } catch { if (id === latest.current) setState({ error: s.failed }); return; }
    if (id !== latest.current) return;
    try {
      const out = db.exec(text).pop();
      setState({ result: out ? { columns: out.columns, rows: out.values.slice(0, LIMIT) as Result['rows'], total: out.values.length } : null });
    } catch (e) {
      setState({ error: (e as Error).message });
    }
  };

  const r = state.result;
  // Draw a bar behind the last column when it holds only non-negative numbers.
  const last = r ? r.columns.length - 1 : 0;
  const bars = !!r && last > 0 && r.rows.every((x) => typeof x[last] === 'number' && (x[last] as number) >= 0);
  const max = bars ? Math.max(...r!.rows.map((x) => x[last] as number)) : 0;

  return (
    <div className="mt-10 rounded-lg border border-line bg-panel">
      <div className="p-5 sm:p-7">
        <h3 className="text-2xl">{s.title}</h3>
        <p className="mt-1 text-mute">{s.text}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {s.questions.map((q, i) => (
            <button key={q} type="button" aria-pressed={picked === i} onClick={() => { setPicked(i); setSql(queries[i]); void run(queries[i]); }}
              className={`min-h-[2.75rem] rounded-md border px-4 py-2 text-start text-sm font-medium ${picked === i ? 'border-mark' : 'border-quiet hover:border-ink'}`}>{q}</button>
          ))}
        </div>
      </div>
      <div className="grid border-t border-line lg:grid-cols-2">
        <div className="flex flex-col border-line p-5 sm:p-7 lg:border-e">
          <label htmlFor="sql" className="text-sm text-mute">{s.edit}</label>
          <textarea
            id="sql" dir="ltr" value={sql} spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={11}
            onChange={(e) => { setSql(e.target.value); setPicked(-1); }}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); void run(sql); } }}
            className="mt-2 w-full flex-1 resize-y rounded-md border border-quiet bg-bg p-4 font-mono text-base leading-relaxed sm:text-sm"
          />
          <button type="button" onClick={() => void run(sql)} disabled={state.busy} className="btn-main mt-4 self-start disabled:opacity-60">{state.busy ? s.loading : s.run}</button>
          <div className="mt-5 text-sm text-mute">
            <p>{s.tables}</p>
            <p dir="ltr" className="mt-1 break-words text-start font-mono text-[0.8125rem] leading-relaxed">
              <span className="text-ink">movies</span> (id, title, year, language, budget, revenue, runtime, rating, votes)<br />
              <span className="text-ink">movie_genres</span> (movie_id, genre)
            </p>
          </div>
        </div>
        <div className="min-w-0 border-t border-line p-5 sm:p-7 lg:border-t-0" aria-live="polite" aria-busy={state.busy}>
          {state.error ? <p role="alert" dir="auto" className="border-s-4 border-mark ps-4">{state.error}</p>
            : r === undefined ? <p className="text-mute">{state.busy ? s.loading : s.empty}</p>
            : r === null || !r.total ? <p className="text-mute">{s.noRows}</p>
            : (
              <>
                <p className="mb-3 text-sm text-mute">{s.rows(r.total, r.rows.length)}</p>
                <div dir="ltr" tabIndex={0} role="region" aria-label={s.title} className="max-h-[27rem] overflow-auto">
                  <table className="w-full text-start text-sm">
                    <thead className="sticky top-0 bg-panel"><tr>{r.columns.map((c, i) => <th key={i} scope="col" className={`whitespace-nowrap border-b border-quiet py-2 pe-4 font-mono font-medium ${typeof r.rows[0][i] === 'number' ? 'text-right' : 'text-left'}`}>{c}</th>)}</tr></thead>
                    <tbody>
                      {r.rows.map((row, y) => (
                        <tr key={y} className="border-b border-line">
                          {row.map((v, x) => (
                            <td key={x} className={`num relative py-2 pe-4 ${typeof v === 'number' ? 'whitespace-nowrap text-right' : 'text-left'}`}>
                              {bars && x === last && <span aria-hidden className="absolute inset-y-1 right-2 bg-mark/25" style={{ width: `calc(${((v as number) / (max || 1)) * 100}% - 0.5rem)` }} />}
                              <span className="relative">{v === null ? 'NULL' : typeof v === 'number' && Math.abs(v) >= 10000 ? v.toLocaleString('en') : String(v)}</span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
        </div>
      </div>
    </div>
  );
}
