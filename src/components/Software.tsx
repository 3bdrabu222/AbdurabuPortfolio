import { useLanguage } from '../contexts/LanguageContext';
import Gallery from './Gallery';

export default function Software() {
  const { t } = useLanguage();
  const m = t.more;
  const links = (p: { name: string; live?: string; code?: string }) => (
    <>
      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="link py-1" aria-label={`${m.live}: ${p.name}`}>{m.live}</a>}
      {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="link py-1" aria-label={`${m.code}: ${p.name}`}>{m.code}</a>}
    </>
  );
  return (
    <section id="software" className="wrap py-20 lg:py-28">
      <h2 className="h-section">{m.title}</h2>
      <p className="mt-4 max-w-2xl text-lg text-mute">{m.intro}</p>

      <div className="mt-14 grid gap-x-16 gap-y-16 lg:grid-cols-2">
        {m.featured.map((p, i) => (
          <article key={p.id} id={p.id} className={`border-t border-line pt-10 ${i === 0 ? 'grid gap-10 lg:col-span-2 lg:grid-cols-[2fr_3fr] lg:gap-16' : 'flex flex-col gap-8'}`}>
            <div>
              <p className="text-sm text-mute">{p.kind}</p>
              <h3 className="mt-1 text-2xl leading-tight rtl:leading-snug sm:text-3xl">{p.name}</h3>
              <p className="mt-4 text-mute">{p.text}</p>
              <ul className="mt-5 list-disc space-y-2 ps-5 marker:text-hi">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="mt-5 text-sm text-mute">{p.tools}</p>
              {(p.live || p.code) && <p className="mt-3 flex gap-6">{links(p)}</p>}
            </div>
            <Gallery lead label={p.caption} width={1600} height={1075} shots={p.shots.map((alt, k) => ({ alt, src: `/work/${p.id}-${k + 1}.webp` }))} />
          </article>
        ))}
      </div>

      <h3 className="mt-20 text-xl">{m.others}</h3>
      <ul className="mt-5 border-t border-line">
        {m.items.map((p) => (
          <li key={p.name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 lg:grid-cols-[4rem_16rem_1fr_9rem]">
            <span className="num text-mute">{p.year}</span>
            <span className="font-semibold">{p.name}</span>
            <span><span className="block text-mute">{p.text}</span><span className="mt-1 block text-sm">{p.tools}</span></span>
            <span className="flex gap-5 lg:justify-end">{links(p)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
