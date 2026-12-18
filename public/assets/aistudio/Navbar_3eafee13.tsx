import { motion, useScroll, useSpring } from 'motion/react';
import { ContentBundle } from '../data/content';
import { BrandArchMark } from './ArchMotifs';

interface NavbarProps {
  t: ContentBundle;
  onBookClick: () => void;
}

export function Navbar({ t, onBookClick }: NavbarProps) {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2 text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--gold-bright)] rounded-sm"
        >
          <BrandArchMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="font-display text-xl sm:text-2xl font-bold leading-none">
            {t.brand}
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[var(--ink-muted)]"
        >
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative py-1 hover:text-[var(--ink)] transition-colors duration-200 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[var(--gold-bright)]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--gold-bright)] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="min-h-[40px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D] hover:bg-[#1A2D49] dark:hover:bg-[#E9CC82] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-bright)]"
          >
            {t.navCta}
          </button>
        </div>
      </div>
    </header>
  );
}
