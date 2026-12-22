import React, { createContext, useContext, useEffect, useState } from 'react';
import { content, Content, Language } from '../content';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Content;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLang] = useState<Language>(() => (document.documentElement.lang === 'ar' ? 'ar' : 'en'));

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = content[language].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content[language].meta.description);
  }, [language]);

  const setLanguage = (lang: Language) => {
    localStorage.setItem('language-choice', lang);
    // Keep the address shareable: a copied link opens in the language it was copied from.
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState(null, '', url);
    setLang(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: content[language], isRTL: language === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
