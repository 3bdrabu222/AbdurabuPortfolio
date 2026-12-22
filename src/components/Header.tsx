import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../content';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Header() {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [['#work', t.nav.work], ['#lab', t.nav.lab], ['#software', t.nav.software], ['#certificates', t.nav.certificates], ['#about', t.nav.about], ['#contact', t.nav.contact]];
  const icon = 'grid h-11 w-11 place-items-center rounded-md hover:text-hi';

  // The hero is always dark, so the bar stays dark while it sits on top of it.
  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${open ? '' : 'transition-colors'} ${scrolled || open ? 'border-b border-line bg-bg text-ink' : 'dark border-b border-transparent text-ink'}`}>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:bg-mark focus:p-3 focus:text-[#0b0a09]">{t.nav.skip}</a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="whitespace-nowrap font-display font-semibold" onClick={() => setOpen(false)}>{t.hero.name}</a>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([href, label]) => <a key={href} href={href} className="hover:text-hi">{label}</a>)}
        </nav>
        <div className="flex items-center">
          <a href={profile.cv} download className="me-2 hidden min-h-[2.5rem] items-center rounded-md border border-quiet px-4 font-medium hover:border-ink lg:inline-flex">{t.nav.cv}</a>
          <button type="button" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} lang={language === 'en' ? 'ar' : 'en'} className="h-11 px-3 font-medium hover:text-hi">{t.nav.language}</button>
          <button type="button" onClick={toggleTheme} aria-label={t.nav.theme} className={icon}>{theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}</button>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? t.nav.close : t.nav.menu} className={`${icon} lg:hidden`}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="wrap border-t border-line pb-5 pt-2 lg:hidden">
          {[...links, [profile.cv, t.hero.cv]].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 font-display text-lg">{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
