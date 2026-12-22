import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import RetailDashboard from './components/RetailDashboard';
import SqlConsole from './components/SqlConsole';
import Software from './components/Software';
import Certificates from './components/Certificates';
import About from './components/About';
import Contact from './components/Contact';

function Page() {
  const { t } = useLanguage();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <section id="lab" className="border-y border-line">
          <div className="wrap py-20 lg:py-28">
            <h2 className="h-section">{t.lab.title}</h2>
            <p className="mb-10 mt-4 max-w-2xl text-lg text-mute">{t.lab.intro}</p>
            <RetailDashboard />
            <SqlConsole />
          </div>
        </section>
        <Software />
        <Certificates />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line bg-panel">
        <div className="wrap flex flex-wrap justify-between gap-4 py-6 text-sm text-mute">
          <p>© {new Date().getFullYear()} {t.hero.name}. {t.footer}</p>
          <a href="#top" className="link py-1">{t.top}</a>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Page />
      </LanguageProvider>
    </ThemeProvider>
  );
}
