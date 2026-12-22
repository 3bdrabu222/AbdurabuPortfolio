import { useMemo, useState } from 'react';
import raw from '../data/retail.json';
import { useLanguage } from '../contexts/LanguageContext';

type Measure = 'revenue' | 'orders' | 'units';
type Dim = 'month' | 'country' | 'weekday' | 'hour';
const column: Record<Dim, number> = { month: 0, country: 1, weekday: 2, hour: 3 };
const valueAt: Record<Measure, number> = { revenue: 4, orders: 5, units: 6 };
const countryAr: Record<string, string> = { 'United Kingdom': 'بريطانيا', Netherlands: 'هولندا', Ireland: 'أيرلندا', Germany: 'ألمانيا', France: 'فرنسا', Australia: 'أستراليا', Spain: 'إسبانيا', Other: 'أخرى' };
const cells = raw.cells as number[][];
const dims = Object.keys(column) as Dim[];

const short = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(2)}M` : v >= 1e4 ? `${(v / 1e3).toFixed(0)}K` : v >= 1e3 ? `${(v / 1e3).toFixed(1)}K` : `${Math.round(v)}`);

export default function RetailDashboard() {
  const { t, language } = useLanguage();
  const d = t.lab.dash;
  const [measure, setMeasure] = useState<Measure>('revenue');
  const [filters, setFilters] = useState<Partial<Record<Dim, number>>>({});
  const locale = language === 'ar' ? 'ar-u-nu-latn-ca-gregory' : 'en-GB';
  const money = measure === 'revenue' ? '£' : '';

  const labels: Record<Dim, string[]> = useMemo(() => ({
    month: raw.months.map((m) => new Date(`${m}-01T00:00Z`).toLocaleDateString(locale, { month: 'short', timeZone: 'UTC' })),
    country: raw.countries.map((c) => (language === 'ar' ? countryAr[c] : c)),
    weekday: [0, 1, 2, 3, 4, 5, 6].map((w) => new Date(Date.UTC(2023, 0, 1 + w)).toLocaleDateString(locale, { weekday: language === 'ar' ? 'long' : 'short', timeZone: 'UTC' })),
    hour: Array.from({ length: 24 }, (_, h) => `${h}`),
  }), [language, locale]);

  const { totals, sums } = useMemo(() => {
    const totals = { revenue: 0, orders: 0, units: 0 };
    const sums = Object.fromEntries(dims.map((k) => [k, new Array(labels[k].length).fill(0)])) as Record<Dim, number[]>;
    for (const c of cells) {
      const misses = dims.filter((k) => filters[k] !== undefined && filters[k] !== c[column[k]]);
      if (!misses.length) { totals.revenue += c[4]; totals.orders += c[5]; totals.units += c[6]; }
      // Each chart ignores its own filter, so the unselected bars stay visible for comparison.
      for (const k of dims) if (misses.every((m) => m === k)) sums[k][c[column[k]]] += c[valueAt[measure]];
    }
    return { totals, sums };
  }, [filters, measure, labels]);

  const toggle = (k: Dim, i: number) => setFilters((f) => ({ ...f, [k]: f[k] === i ? undefined : i }));
  const applied = dims.filter((k) => filters[k] !== undefined);

  const where = applied.map((k) => ({
    month: `strftime('%Y-%m', invoice_date) = '${raw.months[filters.month ?? 0]}'`,
    country: raw.countries[filters.country ?? 0] === 'Other' ? `country NOT IN (${raw.countries.slice(0, -1).map((c) => `'${c}'`).join(', ')})` : `country = '${raw.countries[filters.country ?? 0]}'`,
    weekday: `strftime('%w', invoice_date) = '${filters.weekday}'`,
    hour: `strftime('%H', invoice_date) = '${String(filters.hour ?? 0).padStart(2, '0')}'`,
  })[k]);
  const sql = `SELECT ROUND(SUM(quantity * unit_price)) AS revenue,\n       COUNT(DISTINCT invoice_no) AS orders,\n       SUM(quantity) AS units\nFROM sales${where.length ? `\nWHERE ${where.join('\n  AND ')}` : ''};`;

  const chart = (k: Dim, title: string, rows?: boolean) => {
    const items = sums[k].map((v, i) => ({ v, i })).filter(({ i }) => (k === 'weekday' ? i !== 6 : k === 'hour' ? i >= 7 && i <= 20 : true));
    const max = Math.max(1, ...items.map((x) => x.v));
    return (
      <div role="group" aria-label={title}>
        <p className="mb-3 text-sm text-mute">{title}</p>
        <div dir={rows ? undefined : 'ltr'} className={rows ? 'grid gap-0.5' : 'flex h-44 items-stretch gap-[3px]'}>
          {items.map(({ v, i }) => {
            const on = filters[k] === i, dim = filters[k] !== undefined && !on;
            const name = k === 'month' ? `${labels.month[i]} ${raw.months[i].slice(0, 4)}` : k === 'hour' ? `${i}:00` : labels[k][i];
            const colour = `rgb(var(--${dim ? 'quiet' : 'mark'}))`;
            return rows ? (
              <button key={i} type="button" aria-pressed={on} onClick={() => toggle(k, i)} className={`group grid min-h-[2rem] grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3 rounded text-start text-sm ${dim ? 'text-mute' : ''}`}>
                <span className="truncate group-hover:text-hi">{name}</span>
                <span className="h-4 min-w-[2px] transition-[width] duration-300" style={{ width: `${(v / max) * 100}%`, background: colour }} />
                <span className="num text-end" dir="ltr">{money}{short(v)}</span>
              </button>
            ) : (
              <button key={i} type="button" aria-pressed={on} aria-label={`${name}: ${money}${short(v)}`} title={`${name}: ${money}${short(v)}`} onClick={() => toggle(k, i)} className="group flex min-w-0 flex-1 flex-col justify-end rounded-sm">
                <span className="w-full transition-[height] duration-300 group-hover:opacity-80" style={{ height: `${(v / max) * 86}%`, minHeight: 2, background: colour }} />
                <span className={`mt-1.5 h-4 overflow-hidden text-center text-[0.6875rem] leading-4 ${on ? 'font-semibold' : 'text-mute'}`}>{k === 'month' && items.length > 8 ? <><span className="hidden sm:inline">{labels.month[i]}</span><span className="sm:hidden">{Number(raw.months[i].slice(5))}</span></> : labels[k][i]}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const kpis: [string, string][] = [
    [d.revenue, `£${short(totals.revenue)}`], [d.orders, totals.orders.toLocaleString('en')], [d.units, short(totals.units)],
    [d.aov, totals.orders ? `£${Math.round(totals.revenue / totals.orders).toLocaleString('en')}` : '–'],
  ];

  return (
    <div className="rounded-lg border border-line bg-panel">
      <div className="flex flex-wrap items-end justify-between gap-5 p-5 sm:p-7">
        <div className="max-w-xl">
          <h3 className="text-2xl">{d.title}</h3>
          <p className="mt-1 text-mute">{d.text}</p>
        </div>
        <div role="group" aria-label={d.measure} className="flex rounded-md border border-quiet p-1">
          {(['revenue', 'orders', 'units'] as Measure[]).map((m) => (
            <button key={m} type="button" aria-pressed={measure === m} onClick={() => setMeasure(m)} className={`min-h-[2.5rem] rounded px-3 text-sm font-medium ${measure === m ? 'bg-mark text-[#0b0a09]' : 'hover:text-hi'}`}>{d[m]}</button>
          ))}
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-y-5 border-y border-line px-5 py-5 sm:px-7 lg:grid-cols-4" aria-live="polite">
        {kpis.map(([label, value]) => (
          <div key={label}><dt className="text-sm text-mute">{label}</dt><dd className="num font-display text-2xl font-semibold sm:text-3xl"><bdi>{value}</bdi></dd></div>
        ))}
      </dl>

      <div className="flex min-h-[3.25rem] flex-wrap items-center gap-x-4 px-5 pt-3 text-sm sm:px-7">
        {applied.length ? (
          <>
            <span>{applied.map((k) => (k === 'month' ? `${labels.month[filters.month!]} ${raw.months[filters.month!].slice(0, 4)}` : k === 'hour' ? `${filters.hour}:00` : labels[k][filters[k]!])).join(language === 'ar' ? '، ' : ', ')}</span>
            <button type="button" onClick={() => setFilters({})} className="link min-h-[2.5rem]">{d.clear}</button>
            {!totals.orders && <span className="text-mute">{d.none}</span>}
          </>
        ) : <span className="text-mute">{d.hint}</span>}
      </div>

      <div className="grid gap-9 px-5 pb-7 pt-3 sm:px-7 lg:grid-cols-2 lg:gap-x-14">
        {chart('month', d.month)}
        {chart('country', d.country, true)}
        {chart('hour', d.hour)}
        {chart('weekday', d.weekday, true)}
      </div>

      <details className="border-t border-line px-5 sm:px-7">
        <summary className="cursor-pointer py-4 font-medium">{d.sql}</summary>
        <pre dir="ltr" className="overflow-x-auto whitespace-pre-wrap break-words pb-5 text-sm leading-relaxed"><code>{sql}</code></pre>
      </details>
      <p className="border-t border-line px-5 py-4 text-sm text-mute sm:px-7">{d.quality}</p>
    </div>
  );
}
