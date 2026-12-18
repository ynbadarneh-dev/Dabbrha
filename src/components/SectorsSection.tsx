import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, AlertCircle } from 'lucide-react';
import { ContentBundle, Lang, SectorId } from '../data/content';
import { ArchFrameCorners } from './ArchMotifs';

interface SectorsSectionProps {
  t: ContentBundle;
  lang: Lang;
  onSelectSectorForBooking: (sector: SectorId) => void;
}

export function SectorsSection({
  t,
  lang,
  onSelectSectorForBooking,
}: SectorsSectionProps) {
  const [activeSectorId, setActiveSectorId] = useState<SectorId>('clinics');
  const [viewTab, setViewTab] = useState<'brief' | 'compare'>('brief');

  const activeSector =
    t.sectors.items.find((s) => s.id === activeSectorId) || t.sectors.items[0];

  return (
    <section
      id="sectors"
      className="py-14 sm:py-20 lg:py-24 bg-[#0F1B2D] dark:bg-[var(--canvas)] text-[#F6F1E7] dark:text-[var(--ink)] border-b border-[#283A56] dark:border-[var(--border-hairline)] arch-grid-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#E0BE6A] mb-2.5">
            {t.sectors.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F6F1E7] ltr:leading-[1.18] rtl:leading-[1.58] mb-3 sm:mb-4">
            {t.sectors.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#CFC6AE] leading-relaxed">
            {t.sectors.subtitle}
          </p>
        </motion.div>

        {/* Sector Switcher Tabs */}
        <div
          role="tablist"
          aria-label={t.sectors.title}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6 sm:mb-8"
        >
          {t.sectors.items.map((sector) => {
            const active = sector.id === activeSectorId;
            return (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSectorId(sector.id)}
                className={`relative min-h-[46px] px-3 sm:px-4 py-2.5 text-start text-xs sm:text-sm font-semibold border transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'border-[#E0BE6A] text-[#0F1B2D]'
                    : 'border-[#283A56] bg-[#15243B]/60 text-[#CFC6AE] hover:border-[#E0BE6A]/60 hover:text-[#F6F1E7]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sector-active-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-[#E0BE6A]"
                  />
                )}
                <span className="relative z-10">{sector.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Sector Architectural Blueprint */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSector.id}-${lang}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          >
            {/* Left/Start: Sector Narrative & Capabilities */}
            <div className="lg:col-span-6 bg-[#15243B] dark:bg-[var(--surface)] border border-[#283A56] dark:border-[var(--border-hairline)] p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F6F1E7] mb-2.5 ltr:leading-[1.2] rtl:leading-[1.55]">
                  {activeSector.title}
                </h3>
                <p className="text-sm sm:text-base text-[#CFC6AE] leading-relaxed mb-5 sm:mb-6">
                  {activeSector.summary}
                </p>

                <ul className="space-y-3 mb-7">
                  {activeSector.capabilities.map((cap, idx) => (
                    <motion.li
                      key={cap}
                      initial={{ opacity: 0, x: lang === 'ar' ? 8 : -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.05 }}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#EDE7D6]"
                    >
                      <span className="w-5 h-5 flex items-center justify-center border border-[#E0BE6A] text-[#E0BE6A] shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{cap}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#283A56]">
                <motion.button
                  type="button"
                  onClick={() => onSelectSectorForBooking(activeSector.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-[#E0BE6A] text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#ECD084] transition-colors duration-150 cursor-pointer"
                >
                  {t.sectors.ctaLabel}
                </motion.button>
              </div>
            </div>

            {/* Right/End: Interactive Executive Brief & Before/After Artifact */}
            <div className="lg:col-span-6 relative bg-[#0B1422] dark:bg-[var(--surface-muted)] border border-[#283A56] dark:border-[var(--border-hairline)] p-5 sm:p-8 flex flex-col justify-between">
              <ArchFrameCorners />

              <div>
                {/* Header + Sub-mode Switch */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#283A56]">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#F6F1E7]">
                      {activeSector.artifactTitle}
                    </h4>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#B9B19A] mt-1">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E0BE6A] opacity-70" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E0BE6A]" />
                      </span>
                      <span>{activeSector.artifactSubtitle}</span>
                    </p>
                  </div>

                  <div className="inline-flex p-1 bg-[#15243B] border border-[#283A56]">
                    <button
                      type="button"
                      onClick={() => setViewTab('brief')}
                      className={`relative min-h-[36px] px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        viewTab === 'brief'
                          ? 'text-[#0F1B2D]'
                          : 'text-[#CFC6AE] hover:text-[#F6F1E7]'
                      }`}
                    >
                      {viewTab === 'brief' && (
                        <motion.span
                          layoutId="sector-view-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[#E0BE6A]"
                        />
                      )}
                      <span className="relative z-10">{t.sectors.briefLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewTab('compare')}
                      className={`relative min-h-[36px] px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        viewTab === 'compare'
                          ? 'text-[#0F1B2D]'
                          : 'text-[#CFC6AE] hover:text-[#F6F1E7]'
                      }`}
                    >
                      {viewTab === 'compare' && (
                        <motion.span
                          layoutId="sector-view-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[#E0BE6A]"
                        />
                      )}
                      <span className="relative z-10">
                        {t.sectors.beforeLabel} / {t.sectors.afterLabel}
                      </span>
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {viewTab === 'brief' ? (
                    <motion.div
                      key="brief-view"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4 sm:space-y-5"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#E0BE6A] font-semibold">
                        <Clock className="w-4 h-4" />
                        <span className="font-mono-tabular">{activeSector.briefTime}</span>
                      </div>

                      {/* 3 KPI Metrics */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {activeSector.briefMetrics.map((metric, mIdx) => (
                          <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.24, delay: mIdx * 0.06 }}
                            className="p-3.5 sm:p-4 bg-[#15243B] border border-[#283A56] hover:border-[#E0BE6A]/60 transition-colors flex sm:block items-center justify-between gap-2"
                          >
                            <div>
                              <div className="text-xs text-[#B9B19A] sm:mb-1.5">
                                {metric.label}
                              </div>
                              <div className="font-mono-tabular text-lg sm:text-xl font-bold text-[#F6F1E7]">
                                {metric.value}
                              </div>
                            </div>
                            <div className="font-mono-tabular text-xs font-semibold text-[#E0BE6A] sm:mt-1 shrink-0">
                              {metric.delta}
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Actionable Alert */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.15 }}
                        className="p-3.5 sm:p-4 bg-[#15243B] border border-[#E0BE6A]/50 flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-5 h-5 text-[#E0BE6A] shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-[#EDE7D6] leading-relaxed">
                          {activeSector.briefAlert}
                        </p>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="compare-view"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                    >
                      <div className="p-4 bg-[#15243B]/60 border border-[#283A56]">
                        <p className="text-xs font-semibold text-[#B9B19A] pb-2 mb-3 border-b border-[#283A56]">
                          {t.sectors.beforeLabel}
                        </p>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#CFC6AE]">
                          {activeSector.beforeItems.map((item) => (
                            <li key={item} className="leading-relaxed">
                              · {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 bg-[#15243B] border border-[#E0BE6A]/60">
                        <p className="text-xs font-semibold text-[#E0BE6A] pb-2 mb-3 border-b border-[#283A56]">
                          {t.sectors.afterLabel}
                        </p>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#F6F1E7]">
                          {activeSector.afterItems.map((item) => (
                            <li key={item} className="leading-relaxed">
                              · {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
