import { useEffect, useMemo, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import daily from '../data/daily.json';
import small from '../assets/portrait-720.webp';
import large from '../assets/portrait-1280.webp';
import { profile } from '../content';
import { useLanguage } from '../contexts/LanguageContext';
import type { SalesField } from '../three/salesField';

const days = daily as [string, number][];

/** The 3D field is an extra: it is skipped for reduced motion, data saving and small-memory devices. */
const wants3d = () => {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return !matchMedia('(prefers-reduced-motion: reduce)').matches && !n.connection?.saveData && (n.deviceMemory ?? 8) >= 4;
};

export default function Hero() {
  const { t, language } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const [mode, setMode] = useState<'flat' | 'loading' | '3d'>('flat');
  const canvas = useRef<HTMLCanvasElement>(null);
  const section = useRef<HTMLElement>(null);
  const field = useRef<SalesField | null>(null);

  // Load the 3D code only once the page has settled, so it never delays the text or the photo.
  useEffect(() => {
    if (!wants3d()) return;
    const start = () => setMode('loading');
    if (document.readyState === 'complete') { const id = setTimeout(start, 200); return () => clearTimeout(id); }
    addEventListener('load', start, { once: true });
    return () => removeEventListener('load', start);
  }, []);

  const on = mode !== 'flat';
  useEffect(() => {
    if (!on) return;
    let gone = false;
    import('../three/salesField')
      .then(({ createSalesField }) => {
        if (gone || !canvas.current) return;
        field.current = createSalesField(canvas.current, days, () => setMode('flat'));
        setMode('3d');
      })
      .catch(() => { if (!gone) setMode('flat'); });
    return () => { gone = true; field.current?.dispose(); field.current = null; setActive(null); };
  }, [on]);

  const lean = (x: number, y: number) => {
    section.current?.style.setProperty('--px', x.toFixed(3));
    section.current?.style.setProperty('--py', y.toFixed(3));
  };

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
    <section
      id="top" ref={section}
      onPointerMove={(e) => e.pointerType === 'mouse' && lean((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)}
      onPointerLeave={() => lean(0, 0)}
      className="dark relative flex min-h-[100svh] flex-col overflow-hidden bg-bg text-ink"
    >
      <div className="float-back relative mt-14 h-[34svh] shrink-0 lg:absolute lg:inset-y-0 lg:end-0 lg:mt-0 lg:h-auto lg:w-[62%]">
        <img
          src={large} srcSet={`${small} 720w, ${large} 1280w`} sizes="(min-width: 1024px) 62vw, 100vw" width="1280" height="853"
          alt={t.hero.alt} {...{ fetchpriority: "high" }} className="portrait h-full w-full object-cover object-[50%_20%]"
        />
      </div>

      <div className="wrap relative flex flex-1 items-center pb-6 lg:pb-8 lg:pt-20">
        <div className="float-front max-w-[34rem]">
          <p className="font-display text-lg text-mute sm:text-xl">{t.hero.name}</p>
          <h1 className="mt-1 text-[clamp(2.75rem,min(8.4vw,13svh),6.5rem)] font-bold leading-[1.02] tracking-tight rtl:leading-[1.25] rtl:tracking-normal">{t.hero.title}</h1>
          <p className="mt-5 max-w-[30rem] text-lg text-ink/85">{t.hero.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="btn-main">{t.hero.work}</a>
            <a href={profile.cv} download className="btn-line bg-bg/60"><Download size={18} aria-hidden />{t.hero.cv}</a>
          </div>
        </div>
      </div>

      <div className="relative shrink-0">
        <div
          dir="ltr" className={`relative touch-pan-y transition-[height] duration-700 ${on ? 'h-[clamp(7rem,23svh,16rem)]' : 'h-20 sm:h-28'}`}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - box.left) / box.width;
            if (field.current) setActive(field.current.point(x, (e.clientY - box.top) / box.height));
            else setActive(Math.max(0, Math.min(points.length - 1, Math.round(x * (points.length - 1)))));
          }}
          onPointerLeave={() => { field.current?.leave(); setActive(null); }}
        >
          {on && <canvas ref={canvas} aria-hidden className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${mode === '3d' ? '' : 'opacity-0'}`} />}
          <div className={`absolute inset-x-0 bottom-0 h-20 transition-opacity duration-500 sm:h-28 ${mode === '3d' ? 'opacity-0' : ''}`}>
            <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="draw h-full w-full" aria-hidden>
              <path d={`${path}L1000,100L0,100Z`} className="fill-mark/10" />
              <path d={path} fill="none" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="stroke-mark" />
            </svg>
            {active !== null && (
              <span className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" style={{ left: `${points[active].x / 10}%`, top: `${points[active].y}%` }} />
            )}
          </div>
        </div>
        <div className="border-t border-line bg-bg">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3 text-sm text-mute">
            <p>{active === null ? (mode === '3d' ? t.hero.chart3d : t.hero.chart) : <span className="num text-ink">{date(days[active][0])}: {money(mode === '3d' ? days[active][1] : points[active].v)}</span>}</p>
            <a href="#lab" className="link py-1 text-ink">{t.hero.explore}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
