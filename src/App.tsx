import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CONTENT, Lang, SectorId } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LeakageSection } from './components/LeakageSection';
import { SectorsSection } from './components/SectorsSection';
import { MethodologySection } from './components/MethodologySection';
import { FAQSection } from './components/FAQSection';
import { InitiativeSection } from './components/InitiativeSection';
import { BookingModal, BookingMode } from './components/BookingModal';

const ProjectsPage = lazy(() =>
  import('./components/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);

type AppRoute = 'home' | 'projects';

function resolveRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === '/projects' ||
    normalized === '/en/projects' ||
    normalized === '/ar/projects'
    ? 'projects'
    : 'home';
}

function resolveInitialLang(pathname: string, search: string): Lang {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalized === '/en' || normalized.startsWith('/en/')) {
    return 'en';
  }
  if (normalized === '/ar' || normalized.startsWith('/ar/')) {
    return 'ar';
  }
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'ar') {
    return queryLang;
  }
  try {
    const saved = localStorage.getItem('dab_lang_v2');
    return saved === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function buildPath(route: AppRoute, lang: Lang, sectionId?: string): string {
  const prefix = lang === 'en' ? '/en' : '';
  const base = route === 'projects' ? `${prefix}/projects/` : `${prefix}/`;
  return sectionId && route === 'home' ? `${base}#${sectionId}` : base;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRoute(window.location.pathname));
  const [lang, setLang] = useState<Lang>(() =>
    resolveInitialLang(window.location.pathname, window.location.search)
  );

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
    const onPopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      setRoute(nextRoute);
      const normalized = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      if (normalized === '/en' || normalized.startsWith('/en/')) {
        setLang('en');
      } else {
        setLang('ar');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'ar' ? 'en' : 'ar';
      const nextUrl = buildPath(route, next);
      window.history.replaceState({}, '', nextUrl);
      return next;
    });
  }, [route]);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const targetUrl = buildPath('home', lang, sectionId);
      if (resolveRoute(window.location.pathname) !== 'home') {
        window.history.pushState({}, '', targetUrl);
        setRoute('home');
        if (sectionId) {
          window.setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 180);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [lang]
  );

  const navigateProjects = useCallback(() => {
    const targetUrl = buildPath('projects', lang);
    if (resolveRoute(window.location.pathname) !== 'projects') {
      window.history.pushState({}, '', targetUrl);
      setRoute('projects');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const pageTitle =
      route === 'projects'
        ? lang === 'ar'
          ? 'مشاريعنا | dabbrha — أنظمة تشغيلية وأتمتة ووكلاء ذكاء اصطناعي (NDA)'
          : 'Our Projects | dabbrha — Custom Operational Systems & AI Automation (NDA)'
        : lang === 'ar'
        ? 'dabbrha | هندسة الأنظمة التشغيلية المخصصة والأتمتة وتحليل البيانات في عمّان'
        : 'dabbrha | Custom Operational Systems, AI Automation & Analytics in Jordan';

    const pageDesc =
      route === 'projects'
        ? lang === 'ar'
          ? 'استعرض 6 مشاريع وبنى تحتية حقيقية هندستها dabbrha في الأردن والسعودية: منصات مزادات، وكلاء ذكاء اصطناعي للعيادات والتعليم في تبوك، وأتمتة الاستيراد والتشغيل.'
          : 'Explore 6 production operational architectures engineered by dabbrha across Jordan and Saudi Arabia: multi-vendor auctions, clinic AI triage in Amman, FMCG imports, SME BI, Tabuk EdTech, and published AI reliability research.'
        : lang === 'ar'
        ? 'وكالة dabbrha تبني أنظمة تشغيلية مخصصة بالكامل (100% Custom) تجمع الأتمتة، ووكلاء الذكاء الاصطناعي، وتحليلات البيانات اللحظية للشركات والعيادات في الأردن لإيقاف الاستنزاف الصامت.'
        : 'dabbrha engineers 100% custom-built operational systems combining workflow automation, AI agents, and real-time analytics for SMEs and clinics in Amman to stop silent revenue leakage.';

    document.title = pageTitle;

    const canonicalUrl = `${window.location.origin}${buildPath(route, lang)}`;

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
  }, [lang, route]);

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
        <Navbar
          t={t}
          lang={lang}
          currentRoute={route}
          onNavigateHome={navigateHome}
          onNavigateProjects={navigateProjects}
          onBookClick={() => openBusinessBooking()}
        />

        <AnimatePresence mode="wait">
          {route === 'projects' ? (
            <motion.main
              key="route-projects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <Suspense
                fallback={
                  <div className="min-h-[60vh] flex items-center justify-center text-sm text-[var(--ink-muted)]">
                    {lang === 'ar' ? 'جاري تحميل المشاريع...' : 'Loading projects...'}
                  </div>
                }
              >
                <ProjectsPage
                  t={t}
                  lang={lang}
                  isDark={isDark}
                  onToggleLang={toggleLang}
                  onToggleTheme={() => setIsDark((prev) => !prev)}
                  onBackHome={() => navigateHome()}
                  onBookDiagnostic={() => openBusinessBooking()}
                />
              </Suspense>
            </motion.main>
          ) : (
            <motion.main
              key="route-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <HeroSection
                t={t}
                lang={lang}
                isDark={isDark}
                onToggleLang={toggleLang}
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

              <MethodologySection
                t={t}
                lang={lang}
                onOpenProjects={navigateProjects}
              />

              <FAQSection t={t} />

              <InitiativeSection
                t={t}
                lang={lang}
                onRegisterWorkshop={openWorkshopRegistration}
                onBookDiagnostic={() => openBusinessBooking()}
              />
            </motion.main>
          )}
        </AnimatePresence>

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
