import { motion, useScroll, useSpring } from 'motion/react';
import { Layers } from 'lucide-react';
import { ContentBundle, Lang } from '../data/content';
import { BrandArchMark } from './ArchMotifs';

interface NavbarProps {
  t: ContentBundle;
  lang: Lang;
  currentRoute: 'home' | 'projects';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProjects: () => void;
  onBookClick: () => void;
}

export function Navbar({
  t,
  lang,
  currentRoute,
  onNavigateHome,
  onNavigateProjects,
  onBookClick,
}: NavbarProps) {
  const prefix = lang === 'en' ? '/en' : '';
  const homeHref = `${prefix}/`;
  const projectsHref = `${prefix}/projects/`;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 bg-[var(--canvas)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] bg-[var(--gold-bright)] origin-left"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="flex items-center gap-2 text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--gold-bright)] rounded-sm"
        >
          <BrandArchMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="font-display text-xl sm:text-2xl font-bold leading-none">
            {t.brand}
          </span>
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-[15px] font-medium text-[var(--ink-muted)]"
        >
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`${homeHref}#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome(item.id);
              }}
              className="relative py-1 hover:text-[var(--ink)] transition-colors duration-200 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[var(--gold-bright)]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--gold-bright)] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center"
              />
            </a>
          ))}

          <a
            href={projectsHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateProjects();
            }}
            className={`relative py-1 inline-flex items-center gap-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[var(--gold-bright)] ${
              currentRoute === 'projects'
                ? 'text-[var(--gold)] font-semibold'
                : 'hover:text-[var(--ink)]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[var(--gold)]" />
            <span>{t.projectsNavLabel}</span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--gold-bright)] transition-transform duration-200 origin-center ${
                currentRoute === 'projects' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: Mobile Projects Link + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={projectsHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigateProjects();
            }}
            className={`md:hidden inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              currentRoute === 'projects'
                ? 'border-[var(--gold-bright)] bg-[var(--gold-bright)]/15 text-[var(--gold)]'
                : 'border-[var(--border-hairline)] text-[var(--ink)] hover:border-[var(--gold-bright)]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[var(--gold)]" />
            <span>{t.projectsNavLabel}</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="min-h-[38px] sm:min-h-[40px] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-semibold bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D] hover:bg-[#1A2D49] dark:hover:bg-[#E9CC82] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-bright)]"
          >
            {t.navCta}
          </button>
        </div>
      </div>
    </header>
  );
}
