import { useLanguage } from '../contexts/LanguageContext';
import Gallery from './Gallery';

export default function Certificates() {
  const { t } = useLanguage();
  const c = t.certificates;
  const [main, ...rest] = c.items;
  const picture = (p: typeof main) => (
    <Gallery compact label={p.name} width={1300} height={p.height} shots={p.shots.map((alt, k) => ({ alt, src: `/certificates/${p.id}-${k + 1}.webp` }))} />
  );
  const text = (p: typeof main, big?: boolean) => (
    <div>
      <h3 className={big ? 'text-2xl leading-tight rtl:leading-snug sm:text-3xl' : 'text-lg leading-snug'}>{p.name}</h3>
      <p className="mt-1">{p.issuer}</p>
      <p className="text-sm text-mute">{p.when}</p>
      <p className={`text-mute ${big ? 'mt-4' : 'mt-2'}`}>{p.text}</p>
      {p.verify && <a href={p.verify} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block py-1" aria-label={`${c.verify}: ${p.name}`}>{c.verify}</a>}
    </div>
  );
  return (
    <section id="certificates" className="border-t border-line bg-panel">
      <div className="wrap py-20 lg:py-28">
        <h2 className="h-section">{c.title}</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="space-y-6">{picture(main)}{text(main, true)}</div>
          <ul className="border-t border-line">
            {rest.map((p) => (
              <li key={p.id} className="grid gap-x-7 gap-y-4 border-b border-line py-6 sm:grid-cols-[11rem_1fr]">
                <div className="max-w-[11rem]">{picture(p)}</div>
                {text(p)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
