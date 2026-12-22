import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <section id="about" className="wrap py-20 lg:py-28">
      <h2 className="h-section">{a.title}</h2>
      <p className="mt-5 max-w-3xl text-xl leading-relaxed rtl:leading-loose">{a.text}</p>

      <div className="mt-16 grid gap-16 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div>
          <h3 className="text-xl">{a.skillsTitle}</h3>
          <ul className="mt-5 border-t border-line">
            {a.skills.map((s) => (
              <li key={s.name} className="border-b border-line">
                <a href={s.href} className="grid gap-x-6 py-4 hover:text-hi sm:grid-cols-[13rem_1fr]">
                  <span className="font-semibold">{s.name}</span>
                  <span className="text-mute">{s.use}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl">{a.pathTitle}</h3>
          <ol className="mt-5 space-y-8 border-t border-line pt-5">
            {a.path.map((p) => (
              <li key={p.what}>
                <p className="text-sm text-mute">{p.when}</p>
                <p className="font-semibold">{p.what}</p>
                <p>{p.where}</p>
                <p className="mt-1 text-mute">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
