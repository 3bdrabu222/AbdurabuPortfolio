import { useEffect, useRef, useState } from 'react';

/** Width of the rendered element, so SVG text stays at its real size on every screen. */
export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);
  return [ref, width] as const;
}

const Tip = ({ x, width, children }: { x: number; width: number; children: React.ReactNode }) => (
  <div
    className="pointer-events-none absolute -top-1 z-10 whitespace-nowrap rounded bg-ink px-2 py-1 text-sm text-bg"
    style={{ left: x, transform: `translateX(${x < 70 ? '0' : x > width - 70 ? '-100%' : '-50%'})` }}
  >
    {children}
  </div>
);

export interface Bar { label: string; value: number; tip?: string; hot?: boolean }

export function Columns({ data, format, every = 1, height = 190, showValues, title }: {
  data: Bar[]; format: (v: number) => string; every?: number; height?: number; showValues?: boolean; title: string;
}) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value));
  const top = 26, bottom = 26, step = width / data.length, bar = Math.min(step * 0.72, 56);
  return (
    <div ref={ref} dir="ltr" className="relative" onPointerLeave={() => setActive(null)}>
      <svg width="100%" height={height} role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(', ')}`}>
        {width > 0 && data.map((d, i) => {
          const h = Math.max(1, (d.value / max) * (height - top - bottom)), x = i * step + step / 2;
          return (
            <g key={d.label} onPointerEnter={() => setActive(i)}>
              <rect x={i * step} width={step} height={height} fill="transparent" />
              <rect x={x - bar / 2} y={height - bottom - h} width={bar} height={h} className={d.hot || active === i ? 'fill-mark' : 'fill-quiet'} />
              {showValues && active === null && <text x={x} y={height - bottom - h - 7} textAnchor="middle" className="num fill-ink text-xs">{format(d.value)}</text>}
              {i % every === 0 && <text x={every > 1 && i === 0 ? 0 : x} y={height - 6} textAnchor={every > 1 && i === 0 ? 'start' : 'middle'} className="fill-mute text-xs">{d.label}</text>}
            </g>
          );
        })}
        <line x1="0" x2="100%" y1={height - bottom + 0.5} y2={height - bottom + 0.5} className="stroke-line" />
      </svg>
      {active !== null && <Tip x={active * step + step / 2} width={width}>{data[active].tip ?? data[active].label}: {format(data[active].value)}</Tip>}
    </div>
  );
}

export function Rows({ data, format }: { data: Bar[]; format: (v: number) => string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3">
      {data.map((d) => (
        <div key={d.label} className="contents">
          <dt className={d.hot ? 'font-medium' : 'text-mute'}>{d.label}</dt>
          <dd className="flex items-center gap-3">
            <span className="h-6 min-w-[2px]" style={{ width: `${(d.value / max) * 82}%`, background: `rgb(var(--${d.hot ? 'mark' : 'quiet'}))` }} />
            <span className={`num text-sm ${d.hot ? 'font-semibold' : 'text-mute'}`} dir="ltr">{format(d.value)}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Line({ data, split, splitLabel, format, formatDate, title, height = 240 }: {
  data: [string, number][]; split: string; splitLabel: string; format: (v: number) => string; formatDate: (d: string) => string; title: string; height?: number;
}) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const left = 34, right = 6, top = 30, bottom = 26, max = 140;
  const x = (i: number) => left + (i / (data.length - 1)) * (width - left - right);
  const y = (v: number) => top + (1 - v / max) * (height - top - bottom);
  const at = data.findIndex((d) => d[0] === split);
  const path = (from: number, to: number) => data.slice(from, to + 1).map((d, i) => `${i ? 'L' : 'M'}${x(from + i).toFixed(1)},${y(d[1]).toFixed(1)}`).join('');
  return (
    <div
      ref={ref} dir="ltr" className="relative touch-pan-y"
      onPointerMove={(e) => {
        const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
        setActive(Math.max(0, Math.min(data.length - 1, Math.round(((px - left) / (width - left - right)) * (data.length - 1)))));
      }}
      onPointerLeave={() => setActive(null)}
    >
      <svg width="100%" height={height} role="img" aria-label={title}>
        {width > 0 && (
          <>
            {[0, 50, 100].map((v) => (
              <g key={v}>
                <line x1={left} x2={width - right} y1={y(v)} y2={y(v)} className="stroke-line" />
                <text x={left - 8} y={y(v) + 4} textAnchor="end" className="num fill-mute text-xs">{v}</text>
              </g>
            ))}
            {data.map((d, i) => d[0].endsWith('-01') && <text key={d[0]} x={x(i)} y={height - 6} className="fill-mute text-xs">{formatDate(d[0])}</text>)}
            <path d={path(0, at)} fill="none" strokeWidth="2" className="stroke-quiet" />
            <path d={path(at, data.length - 1)} fill="none" strokeWidth="2.5" className="stroke-mark" />
            <line x1={x(at)} x2={x(at)} y1={top - 6} y2={y(0)} className="stroke-ink" strokeDasharray="2 3" />
            {active === null && <text x={x(at) + 7} y={top + 4} className="fill-ink text-sm font-medium">{splitLabel}</text>}
            {active !== null && <circle cx={x(active)} cy={y(data[active][1])} r="4.5" className="fill-ink" />}
          </>
        )}
      </svg>
      {active !== null && <Tip x={x(active)} width={width}>{formatDate(data[active][0])}: {format(data[active][1])}</Tip>}
    </div>
  );
}

export interface Dot { label: string; x: number; y: number; hot?: boolean; named?: boolean }

export function Scatter({ data, title, height = 330, xLabel, yLabel, hotLabel }: { data: Dot[]; title: string; height?: number; xLabel: string; yLabel: string; hotLabel: string }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<Dot | null>(null);
  const left = 40, right = 14, top = 30, bottom = 44, x0 = 5.8, x1 = 7, max = 125;
  const x = (v: number) => left + ((v - x0) / (x1 - x0)) * (width - left - right);
  const y = (v: number) => top + (1 - v / max) * (height - top - bottom);
  return (
    <div ref={ref} dir="ltr" className="relative" onPointerLeave={() => setActive(null)}>
      <svg width="100%" height={height} role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${d.x}, $${d.y}B`).join('; ')}`}>
        {width > 0 && (
          <>
            {[0, 50, 100].map((v) => (
              <g key={v}>
                <line x1={left} x2={width - right} y1={y(v)} y2={y(v)} className="stroke-line" />
                <text x={left - 8} y={y(v) + 4} textAnchor="end" className="num fill-mute text-xs">{v}</text>
              </g>
            ))}
            {[6, 6.5, 7].map((v) => <text key={v} x={x(v)} y={height - 24} textAnchor={v === 7 ? 'end' : 'middle'} className="num fill-mute text-xs">{v.toFixed(1)}</text>)}
            <text x={left} y={14} className="fill-mute text-xs">{yLabel}</text>
            <text x={width - right} y={height - 5} textAnchor="end" className="fill-mute text-xs">{xLabel}</text>
            {data.map((d) => (
              <g key={d.label} onPointerEnter={() => setActive(d)}>
                <circle cx={x(d.x)} cy={y(d.y)} r="16" fill="transparent" />
                <circle cx={x(d.x)} cy={y(d.y)} r={d.hot ? 7 : 5.5} className={d.hot || active === d ? 'fill-mark' : 'fill-quiet'} />
              </g>
            ))}
            {data.filter((d) => d.named).map((d) => (
              <text key={d.label} x={x(d.x) + 11} y={y(d.y) + 4} className="pointer-events-none fill-mute text-xs">{d.label}</text>
            ))}
            <text x={x(x1)} y={y(17)} textAnchor="end" className="pointer-events-none fill-ink text-xs font-medium">{hotLabel}</text>
          </>
        )}
      </svg>
      {active && <Tip x={x(active.x)} width={width}>{active.label}: {active.x.toFixed(2)}, ${active.y}B</Tip>}
    </div>
  );
}
