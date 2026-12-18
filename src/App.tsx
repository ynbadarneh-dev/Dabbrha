import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CONTENT, Lang, SectorId } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LeakageSection } from './components/LeakageSection';
import { SectorsSection } from './components/SectorsSection';
import { MethodologySection } from './components/MethodologySection';
import { FAQSection } from './components/FAQSection';
import { InitiativeSection } from './components/InitiativeSection';
import { BookingModal, BookingMode } from './components/BookingModal';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('dab_lang_v2');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('dab_theme_v2');
      return saved === 'light' ? false : true;
    } catch {
      return true;
    }
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<BookingMode>('business');
  const [modalSector, setModalSector] = useState<SectorId>('clinics');
  const [modalNote, setModalNote] = useState('');

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const pageTitle =
      lang === 'ar'
        ? 'dabbrha | هندسة الأنظمة التشغيلية المخصصة والأتمتة وتحليل البيانات في عمّان'
        : 'dabbrha | Custom Operational Systems, AI Automation & Analytics in Jordan';
    const pageDesc =
      lang === 'ar'
        ? 'وكالة dabbrha تبني أنظمة تشغيلية مخصصة بالكامل (100% Custom) تجمع الأتمتة، ووكلاء الذكاء الاصطناعي، وتحليلات البيانات اللحظية للشركات والعيادات في الأردن لإيقاف الاستنزاف الصامت.'
        : 'dabbrha engineers 100% custom-built operational systems combining workflow automation, AI agents, and real-time analytics for SMEs and clinics in Amman to stop silent revenue leakage.';

    document.title = pageTitle;

    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta('meta[name="description"]', 'name', 'description', pageDesc);
    setMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', pageDesc);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', pageDesc);

    try {
      localStorage.setItem('dab_lang_v2', lang);
    } catch {
      // ignore storage failure
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('dab_theme_v2', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [isDark]);

  const openBusinessBooking = (sector: SectorId = 'clinics', note = '') => {
    setModalMode('business');
    setModalSector(sector);
    setModalNote(note);
    setModalOpen(true);
  };

  const openWorkshopRegistration = () => {
    setModalMode('workshop');
    setModalNote('');
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] selection:bg-[var(--gold-bright)]/30">
        <Navbar t={t} onBookClick={() => openBusinessBooking()} />

        <main>
          <HeroSection
            t={t}
            lang={lang}
            isDark={isDark}
            onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onBookClick={() => openBusinessBooking()}
          />

          <LeakageSection
            t={t}
            lang={lang}
            onBookWithContext={(sector, summary) => openBusinessBooking(sector, summary)}
          />

          <SectorsSection
            t={t}
            lang={lang}
            onSelectSectorForBooking={(sector) => openBusinessBooking(sector)}
          />

          <MethodologySection t={t} lang={lang} onBookDirect={() => openBusinessBooking()} />

          <FAQSection t={t} />

          <InitiativeSection
            t={t}
            lang={lang}
            onRegisterWorkshop={openWorkshopRegistration}
            onBookDiagnostic={() => openBusinessBooking()}
          />
        </main>

        <BookingModal
          isOpen={modalOpen}
          mode={modalMode}
          initialSector={modalSector}
          initialNote={modalNote}
          t={t}
          lang={lang}
          onClose={() => setModalOpen(false)}
          onModeChange={setModalMode}
        />
      </div>
    </MotionConfig>
  );
}
