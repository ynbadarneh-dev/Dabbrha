import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ExternalLink,
  Globe,
  Lock,
  Mail,
  MapPin,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { CONTACT_INFO, ContentBundle, Lang } from '../data/content';
import { PROJECTS_CONTENT, ProjectCategoryId } from '../data/projects';
import { ArchFrameCorners, HeroArchBackdrop } from './ArchMotifs';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';

interface ProjectsPageProps {
  t: ContentBundle;
  lang: Lang;
  isDark: boolean;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onBackHome: () => void;
  onBookDiagnostic: () => void;
}

export function ProjectsPage({
  t,
  lang,
  isDark,
  onToggleLang,
  onToggleTheme,
  onBackHome,
  onBookDiagnostic,
}: ProjectsPageProps) {
  const p = PROJECTS_CONTENT[lang];
  const isRtl = lang === 'ar';
  const [category, setCategory] = useState<ProjectCategoryId>('all');
  const [selectedId, setSelectedId] = useState<string>(p.items[0].id);

  const filteredItems =
    category === 'all' ? p.items : p.items.filter((item) => item.category === category);

  useEffect(() => {
    if (!filteredItems.some((item) => item.id === selectedId) && filteredItems.length > 0) {
      setSelectedId(filteredItems[0].id);
    }
  }, [category, filteredItems, selectedId]);

  const activeIndex = Math.max(
    0,
    filteredItems.findIndex((item) => item.id === selectedId)
  );
  const activeProject = filteredItems[activeIndex] || p.items[0];

  const handlePrev = () => {
    const prevIdx = activeIndex === 0 ? filteredItems.length - 1 : activeIndex - 1;
    setSelectedId(filteredItems[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = activeIndex === filteredItems.length - 1 ? 0 : activeIndex + 1;
    setSelectedId(filteredItems[nextIdx].id);
  };

  return (
    <>
      {/* Projects Hero & NDA Confidentiality Header */}
      <section className="relative overflow-hidden border-b border-[var(--border-hairline)] arch-grid-light dark:arch-grid-dark">
        <HeroArchBackdrop />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-10 sm:pt-7 sm:pb-14">
          {/* Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-[var(--border-hairline)]/60">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--gold)] hover:underline cursor-pointer"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{p.backHomeLabel}</span>
            </button>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                onClick={onToggleLang}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--gold-bright)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[var(--gold)]" />
                <span>{t.langToggle}</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={onToggleTheme}
                whileTap={{ scale: 0.96 }}
                aria-label={isDark ? t.themeLight : t.themeDark}
                className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--gold-bright)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-3.5 h-3.5 text-[var(--gold)]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[var(--gold)]" />
                )}
                <span>{isDark ? t.themeLight : t.themeDark}</span>
              </motion.button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-6 sm:pt-10 max-w-4xl"
          >
            <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2.5">
              {p.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--ink)] ltr:leading-[1.16] rtl:leading-[1.58] mb-4">
              {p.title}
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed mb-6">
              {p.subtitle}
            </p>

            {/* NDA Confidentiality Notice */}
            <div className="relative bg-[var(--surface)] border border-[var(--border-hairline)] p-4 sm:p-5 flex items-start gap-3">
              <ArchFrameCorners />
              <div className="w-9 h-9 flex items-center justify-center border border-[var(--gold-bright)] text-[var(--gold)] shrink-0 mt-0.5">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-[var(--ink)] mb-1">
                  {p.ndaBannerTitle}
                </p>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {p.ndaBannerBody}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Portfolio Grid & Architectural Inspector */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[var(--surface-muted)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label={p.title}
            className="flex flex-wrap gap-2 mb-8"
          >
            {p.categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0F1B2D] dark:border-[#E0BE6A] text-[#F6F1E7] dark:text-[#0F1B2D]'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border-hairline)] hover:border-[var(--gold-bright)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#E0BE6A]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive 6-Project Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-8">
            {filteredItems.map((item, idx) => {
              const active = item.id === activeProject.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className={`relative text-start p-4 sm:p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    active
                      ? 'border-[#0F1B2D] dark:border-[#E0BE6A] text-[#F6F1E7]'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border-hairline)] hover:border-[var(--gold-bright)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-card-active"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                      className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#15243B]"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono-tabular text-xs font-bold ${
                          active ? 'text-[#E0BE6A]' : 'text-[var(--gold)]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`text-[11px] font-mono-tabular px-2 py-0.5 border ${
                          active
                            ? 'border-[#E0BE6A]/50 text-[#E0BE6A]'
                            : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {item.regionLabel}
                      </span>
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-bold ltr:leading-[1.25] rtl:leading-[1.55] mb-1.5">
                      {item.title}
                    </h2>
                    <p
                      className={`text-xs ${
                        active ? 'text-[#CFC6AE]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {item.sectorLabel}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-1.5 pt-2 border-t border-current/10">
                    {item.metrics.slice(0, 2).map((m) => (
                      <span
                        key={m.label}
                        className={`text-[11px] font-mono-tabular ${
                          active ? 'text-[#E0BE6A]' : 'text-[var(--gold)]'
                        }`}
                      >
                        {m.value}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Project Deep-Dive Architectural Inspector */}
          <AnimatePresence mode="wait">
            <motion.article
              key={`${activeProject.id}-${lang}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative bg-[#0F1B2D] dark:bg-[var(--surface)] text-[#F6F1E7] dark:text-[var(--ink)] border border-[#283A56] dark:border-[var(--border-hairline)] p-5 sm:p-8 lg:p-10"
            >
              <ArchFrameCorners />

              {/* Top Inspector Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#283A56]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#E0BE6A]">
                      PROJECT {activeProject.num}
                    </span>
                    <span className="text-[#283A56]">·</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#CFC6AE]">
                      <MapPin className="w-3.5 h-3.5 text-[#E0BE6A]" />
                      {activeProject.regionLabel}
                    </span>
                    <span className="text-[#283A56]">·</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#E0BE6A]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {activeProject.ndaLabel}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F6F1E7] ltr:leading-[1.2] rtl:leading-[1.55]">
                    {activeProject.title}
                  </h2>
                </div>

                {/* Prev / Next Project Controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="w-9 h-9 flex items-center justify-center border border-[#283A56] hover:border-[#E0BE6A] text-[#F6F1E7] cursor-pointer transition-colors"
                  >
                    {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  </button>
                  <span className="font-mono-tabular text-xs text-[#B9B19A] px-1">
                    {activeIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="w-9 h-9 flex items-center justify-center border border-[#283A56] hover:border-[#E0BE6A] text-[#F6F1E7] cursor-pointer transition-colors"
                  >
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Clean Animated Architectural Diagram (No Screenshots / NDA-Safe) */}
              <div className="mb-7">
                <ProjectArchitectureDiagram
                  diagramId={activeProject.diagramId}
                  nodes={activeProject.nodes}
                  lang={lang}
                  replayLabel={p.replayDiagramLabel}
                  hintLabel={p.diagramHint}
                />
              </div>

              {/* 3 KPI Outcome Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-7">
                {activeProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-4 bg-[#15243B] border border-[#283A56]"
                  >
                    <p className="text-xs text-[#B9B19A] mb-1">{metric.label}</p>
                    <p className="font-mono-tabular text-lg sm:text-xl font-bold text-[#E0BE6A]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Challenge, Solution, Impact Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-7">
                <div className="p-4 sm:p-5 bg-[#15243B]/70 border border-[#283A56]">
                  <h3 className="text-xs font-semibold text-[#E0BE6A] mb-2">
                    {p.challengeLabel}
                  </h3>
                  <p className="text-sm text-[#EDE7D6] leading-relaxed">
                    {activeProject.challenge}
                  </p>
                </div>

                <div className="p-4 sm:p-5 bg-[#15243B]/70 border border-[#283A56]">
                  <h3 className="text-xs font-semibold text-[#E0BE6A] mb-2">
                    {p.solutionLabel}
                  </h3>
                  <p className="text-sm text-[#EDE7D6] leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>

                <div className="p-4 sm:p-5 bg-[#15243B] border border-[#E0BE6A]/50">
                  <h3 className="text-xs font-semibold text-[#E0BE6A] mb-2">
                    {p.impactLabel}
                  </h3>
                  <p className="text-sm text-[#F6F1E7] leading-relaxed">
                    {activeProject.impact}
                  </p>
                </div>
              </div>

              {/* Tech Stack + Optional Zenodo Link */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#283A56]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#B9B19A] me-1">
                    {p.stackLabel}:
                  </span>
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      dir="ltr"
                      className="font-mono-tabular text-xs px-2.5 py-1 bg-[#15243B] border border-[#283A56] text-[#EDE7D6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {activeProject.externalUrl && (
                  <a
                    href={activeProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold bg-[#E0BE6A] text-[#0F1B2D] hover:bg-[#ECD084] transition-colors"
                  >
                    <span>{activeProject.externalLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom Conversion Band */}
      <section className="py-14 sm:py-20 bg-[#0F1B2D] dark:bg-[var(--canvas)] text-[#F6F1E7] dark:text-[var(--ink)] text-center border-b border-[#283A56] dark:border-[var(--border-hairline)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <p className="text-xs sm:text-sm font-semibold text-[#E0BE6A] mb-2.5">
            {p.ctaKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F6F1E7] ltr:leading-[1.18] rtl:leading-[1.58] mb-4">
            {p.ctaTitle}
          </h2>
          <p className="text-sm sm:text-lg text-[#CFC6AE] max-w-2xl mx-auto mb-8 leading-relaxed">
            {p.ctaSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={onBookDiagnostic}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#E0BE6A] text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#ECD084] transition-colors cursor-pointer"
            >
              <span>{p.ctaPrimary}</span>
              {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </motion.button>

            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 border border-[#283A56] text-[#EDE7D6] hover:border-[#E0BE6A] transition-colors text-sm sm:text-base font-medium"
            >
              {t.finalCta.secondary}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#0B1422] text-[#B9B19A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-display text-lg font-bold text-[#EDE7D6]">
              {t.footer.brandLine}
            </p>
            <p className="text-xs text-[#B9B19A] mt-0.5">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a
              href={CONTACT_INFO.telHref}
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-[#EDE7D6] hover:text-[#E0BE6A] transition-colors font-mono-tabular"
            >
              <Phone className="w-3.5 h-3.5 text-[#E0BE6A]" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={CONTACT_INFO.mailtoHref}
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-[#EDE7D6] hover:text-[#E0BE6A] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E0BE6A]" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onBookDiagnostic}
              className="text-[#E0BE6A] hover:underline cursor-pointer"
            >
              {t.footer.contactLabel}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
