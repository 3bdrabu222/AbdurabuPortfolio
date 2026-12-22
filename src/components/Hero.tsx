import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import daily from '../data/daily.json';
import small from '../assets/portrait-720.webp';
import large from '../assets/portrait-1280.webp';
import { profile } from '../content';
import { useLanguage } from '../contexts/LanguageContext';

const days = daily as [string, number][];

export default function Hero() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState<number | null>(null);

  const { points, path } = useMemo(() => {
    const smooth = days.map((_, i) => {
      const part = days.slice(Math.max(0, i - 6), i + 1);
      return part.reduce((s, d) => s + d[1], 0) / part.length;
    });
    const max = Math.max(...smooth);
    const pts = smooth.map((v, i) => ({ x: (i / (smooth.length - 1)) * 1000, y: 96 - (v / max) * 92, v }));
    return { points: pts, path: pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join('') };
  }, []);

  const money = (v: number) => `£${Math.round(v).toLocaleString('en')}`;
  const date = (d: string) => new Date(`${d}T00:00Z`).toLocaleDateString(language === 'ar' ? 'ar-u-nu-latn-ca-gregory' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

  return (
    <section id="top" className="dark relative flex min-h-[100svh] flex-col overflow-hidden bg-bg text-ink">
      <div className="relative mt-14 h-[34svh] shrink-0 md:absolute md:inset-y-0 md:end-0 md:mt-0 md:h-auto md:w-[66%] lg:w-[62%]">
        <img
          src={large} srcSet={`${small} 720w, ${large} 1280w`} sizes="(min-width: 768px) 62vw, 100vw" width="1280" height="853"
          alt={t.hero.alt} {...{ fetchpriority: "high" }} className="portrait h-full w-full object-cover object-[50%_20%]"
        />
      </div>

      <div className="wrap relative flex flex-1 items-center pb-6 md:pb-10 md:pt-24">
        <div className="max-w-[34rem]">
          <p className="font-display text-lg text-mute sm:text-xl">{t.hero.name}</p>
          <h1 className="mt-1 text-[clamp(2.75rem,8.4vw,6.5rem)] font-bold leading-[1.02] tracking-tight rtl:leading-[1.25] rtl:tracking-normal">{t.hero.title}</h1>
          <p className="mt-5 max-w-[30rem] text-lg text-ink/85">{t.hero.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="btn-main">{t.hero.work}</a>
            <a href={profile.cv} download className="btn-line bg-bg/60"><Download size={18} aria-hidden />{t.hero.cv}</a>
          </div>
        </div>
      </div>

      <div className="relative shrink-0">
        <div
          dir="ltr" className="relative h-20 touch-pan-y sm:h-28"
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            setActive(Math.max(0, Math.min(points.length - 1, Math.round(((e.clientX - box.left) / box.width) * (points.length - 1)))));
          }}
          onPointerLeave={() => setActive(null)}
        >
          <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="draw h-full w-full" aria-hidden>
            <path d={`${path}L1000,100L0,100Z`} className="fill-mark/10" />
            <path d={path} fill="none" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="stroke-mark" />
          </svg>
          {active !== null && (
            <span className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" style={{ left: `${points[active].x / 10}%`, top: `${points[active].y}%` }} />
          )}
        </div>
        <div className="border-t border-line bg-bg">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3 text-sm text-mute">
            <p>{active === null ? t.hero.chart : <span className="num text-ink">{date(days[active][0])}: {money(points[active].v)}</span>}</p>
            <a href="#lab" className="link py-1 text-ink">{t.hero.explore}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
