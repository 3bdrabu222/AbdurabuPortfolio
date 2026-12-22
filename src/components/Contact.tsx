import { useState } from 'react';
import { profile } from '../content';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [copy, setCopy] = useState<'copied' | 'copyFailed' | null>(null);

  const body = [c.greeting(c.topics[topic], name.trim()), message.trim()].filter(Boolean).join('\n\n');
  const whatsapp = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(body)}`;
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(c.topics[topic])}&body=${encodeURIComponent(body)}`;

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopy('copied'); } catch { setCopy('copyFailed'); }
    window.setTimeout(() => setCopy(null), 2500);
  };

  return (
    <section id="contact" className="border-t border-line bg-panel">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="h-section">{c.title}</h2>
          <p className="mt-5 max-w-md text-lg text-mute">{c.text}</p>
          <div className="mt-9 space-y-2">
            <p className="flex flex-wrap items-center gap-x-4"><a href={`mailto:${profile.email}`} className="link break-all py-1 text-lg" dir="ltr">{profile.email}</a>
              <button type="button" onClick={copyEmail} className="min-h-[2.75rem] text-sm text-mute hover:text-ink" aria-live="polite">{copy ? c[copy] : c.copy}</button></p>
            <p><a href={`tel:+${profile.whatsapp}`} className="link py-1 text-lg" dir="ltr">{profile.phone}</a></p>
            <p className="flex gap-6 pt-3"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link py-1">LinkedIn</a><a href={profile.github} target="_blank" rel="noopener noreferrer" className="link py-1">GitHub</a><a href={profile.cv} download className="link py-1">{t.hero.cv}</a></p>
          </div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); window.open(whatsapp, '_blank', 'noopener'); }}>
          <fieldset>
            <legend className="font-medium">{c.about}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {c.topics.map((label, i) => (
                <label key={label} className={`flex min-h-[2.75rem] cursor-pointer items-center rounded-md border px-4 font-medium has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${topic === i ? 'border-mark bg-mark text-[#0b0a09]' : 'border-quiet hover:border-ink'}`}>
                  <input type="radio" name="topic" className="sr-only" checked={topic === i} onChange={() => setTopic(i)} />{label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 block font-medium" htmlFor="name">{c.name}</label>
          <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field mt-2 !bg-bg" />
          <label className="mt-5 block font-medium" htmlFor="message">{c.message}</label>
          <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={c.placeholder} className="field mt-2 !bg-bg" />
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="btn-main">{c.whatsapp}</button>
            <a href={mail} className="btn-line">{c.email}</a>
          </div>
          <p className="mt-4 text-sm text-mute">{c.note}</p>
        </form>
      </div>
    </section>
  );
}
