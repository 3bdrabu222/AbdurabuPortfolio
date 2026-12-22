import { Plus } from 'lucide-react';
import orders from '../data/orders.json';
import { CaseId } from '../content';
import { useLanguage } from '../contexts/LanguageContext';
import Gallery from './Gallery';
import { Columns, Line, Rows, Scatter } from './charts';

// Severe accidents / all accidents, January to March 2023, from the Power BI report.
const states: [string, string, number, number][] = [
  ['Virginia', 'فرجينيا', 1153, 11426], ['Georgia', 'جورجيا', 749, 8457], ['North Carolina', 'كارولاينا الشمالية', 800, 9133], ['Pennsylvania', 'بنسلفانيا', 681, 10603],
  ['New York', 'نيويورك', 207, 10820], ['Florida', 'فلوريدا', 313, 22241], ['California', 'كاليفورنيا', 234, 74559],
];
// Genre, average rating, total profit in US$ billion (scripts/build-data.mjs prints this table).
const genres: [string, string, number, number][] = [
  ['Adventure', 'مغامرة', 6.24, 112.8], ['Action', 'أكشن', 6.13, 105], ['Comedy', 'كوميديا', 6.08, 80.3], ['Drama', 'دراما', 6.59, 74.9], ['Thriller', 'إثارة', 6.21, 64.7],
  ['Family', 'عائلي', 6.19, 57.5], ['Fantasy', 'خيال', 6.17, 55.6], ['Science fiction', 'خيال علمي', 6.16, 54.3], ['Animation', 'رسوم متحركة', 6.45, 37.2], ['Romance', 'رومانسي', 6.35, 36.9],
  ['Crime', 'جريمة', 6.43, 27.7], ['Mystery', 'غموض', 6.36, 16.8], ['Horror', 'رعب', 5.9, 15.7], ['War', 'حرب', 6.79, 7.2], ['Music', 'موسيقى', 6.53, 6.1], ['History', 'تاريخ', 6.8, 5.8],
  ['Western', 'غرب أمريكي', 6.67, 1.7], ['Documentary', 'وثائقي', 6.84, 0.8],
];
const decades: [string, number][] = [['1950', 984], ['1960', 2096], ['1970', 3805], ['1980', 5767], ['1990', 9648], ['2000', 22616], ['2010', 51162], ['2020', 40692]];

function Chart({ id, title, title2 }: { id: CaseId; title: string; title2?: string }) {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const day = (d: string) => new Date(`${d}T00:00Z`).toLocaleDateString(ar ? 'ar-u-nu-latn-ca-gregory' : 'en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const heading = (s: string) => <p className="mb-4 text-sm text-mute">{s}</p>;

  if (id === 'orders') return (
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
      <div>{heading(title)}<Line data={orders.daily as [string, number][]} split="2026-02-18" splitLabel={ar ? 'بداية رمضان' : 'Ramadan begins'} format={(v) => v.toFixed(0)} formatDate={day} title={title} /></div>
      <div>{heading(title2!)}<Columns title={title2!} height={240} every={6} format={(v) => `${v.toFixed(1)}%`} data={orders.hours.map((v, h) => ({ label: `${h}:00`, value: v, hot: h === 20 || h === 21 }))} /></div>
    </div>
  );
  if (id === 'accidents') return <div>{heading(title)}<Rows format={(v) => `${v.toFixed(1)}%`} data={states.map(([en, arName, s, n]) => ({ label: ar ? arName : en, value: (s / n) * 100, hot: en === 'Virginia' || en === 'California' }))} /></div>;
  if (id === 'movies') return (
    <div>{heading(title)}
      <Scatter title={title} hotLabel={ar ? 'وثائقي وتاريخ وحرب' : 'Documentary, history, war'} xLabel={ar ? 'متوسط التقييم' : 'Average rating'} yLabel={ar ? 'الربح، مليار دولار' : 'Profit, US$ billion'}
        data={genres.map(([en, arName, x, y]) => ({ label: ar ? arName : en, x, y, hot: ['Documentary', 'History', 'War'].includes(en), named: ['Adventure', 'Action', 'Comedy', 'Drama', 'Animation', 'Horror'].includes(en) }))} />
    </div>
  );
  return <div>{heading(title)}<Columns title={title} height={270} showValues format={(v) => (v / 1000).toFixed(v < 10000 ? 1 : 0)} data={decades.map(([label, value]) => ({ label, value, hot: label === '2010' }))} /></div>;
}

export default function Work() {
  const { t } = useLanguage();
  return (
    <section id="work" className="wrap py-20 lg:py-28">
      <h2 className="h-section">{t.work.title}</h2>
      <p className="mt-4 max-w-2xl text-lg text-mute">{t.work.intro}</p>

      {t.cases.map((c, i) => {
        const wide = i === 0;
        return (
          <article key={c.id} id={c.id} className={`mt-16 border-t border-line pt-10 lg:mt-20 ${wide ? '' : 'grid gap-10 lg:grid-cols-2 lg:gap-16'}`}>
            <div>
              <h3 className={`leading-tight rtl:leading-snug ${wide ? 'max-w-4xl text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{c.finding}</h3>
              <p className="mt-4 max-w-[42rem] text-mute">{c.context}</p>
              {!wide && <Facts facts={c.facts} />}
            </div>
            <div className={wide ? 'mt-10' : ''}>
              <Chart id={c.id} title={c.chart} title2={c.chart2} />
              {c.id === 'accidents' && <div className="mt-8"><Gallery label={t.work.screens} width={1303} height={733} shots={[1, 2, 3, 4].map((i) => ({ src: `/work/accidents-${i}.webp`, alt: `${t.work.screens} ${i}` }))} /></div>}
            </div>
            {wide && <Facts facts={c.facts} wide />}
            <div className={wide ? 'mt-8' : 'lg:col-span-2'}>
              <details className="group border-y border-line">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-1 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-2 font-medium"><Plus size={18} aria-hidden className="text-hi transition-transform group-open:rotate-45" />{t.work.notes}</span>
                  <span className="text-sm text-mute">{c.tools}</span>
                </summary>
                <dl className="grid gap-x-10 gap-y-6 pb-7 pt-2 md:grid-cols-3">
                  {c.notes.map((n) => <div key={n.title}><dt className="font-semibold">{n.title}</dt><dd className="mt-1 text-mute">{n.text}</dd></div>)}
                </dl>
              </details>
              {c.link && <a href={c.link.href} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block py-1">{c.link.label}</a>}
            </div>
          </article>
        );
      })}
    </section>
  );
}

function Facts({ facts, wide }: { facts: { value: string; label: string }[]; wide?: boolean }) {
  return (
    <dl className={`mt-8 grid gap-6 ${wide ? 'sm:grid-cols-3 sm:gap-10' : ''}`}>
      {facts.map((f) => (
        <div key={f.label} className={wide ? '' : 'grid grid-cols-[8.5rem_1fr] items-baseline gap-4'}>
          <dt className="num font-display text-2xl font-semibold sm:text-3xl"><bdi>{f.value}</bdi></dt>
          <dd className="text-mute">{f.label}</dd>
        </div>
      ))}
    </dl>
  );
}
