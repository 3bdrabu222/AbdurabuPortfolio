import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { tilt } from '../tilt';

export interface Shot { src: string; alt: string }

/** Thumbnails that open in a full-size viewer. With `lead`, the first picture is shown large; with `compact`, only the first is shown. */
export default function Gallery({ label, shots, width, height, lead, compact }: { label: string; shots: Shot[]; width: number; height: number; lead?: boolean; compact?: boolean }) {
  const { t, isRTL } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [n, setN] = useState(0);
  const move = (by: number) => setN((v) => (v + by + shots.length) % shots.length);
  const open = (i: number) => { setN(i); dialog.current?.showModal(); };
  const thumb = (s: Shot, i: number) => (
    <button key={s.src} type="button" aria-label={`${t.gallery.open}: ${s.alt}`} onClick={() => open(i)} {...tilt} className="tilt relative block w-full overflow-hidden rounded border border-line hover:border-mark">
      <img src={s.src} alt="" loading="lazy" width={width} height={height} className="h-auto w-full" />
    </button>
  );
  const arrow = 'grid h-11 w-11 place-items-center';
  return (
    <div>
      {(lead || compact) && thumb(shots[0], 0)}
      {!compact && <p className={`text-sm text-mute ${lead ? 'my-3' : 'mb-3'}`}>{label}</p>}
      {!compact && <div className="grid grid-cols-4 gap-2 sm:gap-3">{shots.map((s, i) => (lead && i === 0 ? null : thumb(s, i)))}</div>}
      <dialog
        ref={dialog} aria-label={label} className="m-auto w-[min(94vw,80rem)] bg-transparent p-0 backdrop:bg-black/85"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(isRTL ? -1 : 1); if (e.key === 'ArrowLeft') move(isRTL ? 1 : -1); }}
      >
        <img src={shots[n].src} alt={shots[n].alt} loading="lazy" width={width} height={height} className="mx-auto h-auto max-h-[82vh] w-auto max-w-full rounded" />
        <div className="mt-3 flex items-center justify-center gap-4 pb-1.5 text-white">
          {shots.length > 1 && <><button type="button" className={arrow} aria-label={t.gallery.previous} onClick={() => move(-1)}><ChevronLeft className="rtl:rotate-180" /></button>
          <span className="num" dir="ltr">{n + 1} / {shots.length}</span>
          <button type="button" className={arrow} aria-label={t.gallery.next} onClick={() => move(1)}><ChevronRight className="rtl:rotate-180" /></button></>}
          <button type="button" className={arrow} aria-label={t.nav.close} onClick={() => dialog.current?.close()}><X /></button>
        </div>
      </dialog>
    </div>
  );
}
