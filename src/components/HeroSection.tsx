import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownLeft, ArrowDownRight, Check, Globe, MessageCircle, Moon, Play, ShieldCheck, Sun } from 'lucide-react';
import { CONTACT_INFO, ContentBundle, Lang } from '../data/content';
import { ArchFrameCorners, HeroArchBackdrop } from './ArchMotifs';

interface HeroSectionProps {
  t: ContentBundle;
  lang: Lang;
  isDark: boolean;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onBookClick: () => void;
}

export function HeroSection({
  t,
  lang,
  isDark,
  onToggleLang,
  onToggleTheme,
  onBookClick,
}: HeroSectionProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(3);
  const [runCounter, setRunCounter] = useState(0);

  const activeScenario = t.hero.scenarios[scenarioIdx];
  const isRtl = lang === 'ar';

  useEffect(() => {
    setActiveStep(0);
    const t1 = window.setTimeout(() => setActiveStep(1), 220);
    const t2 = window.setTimeout(() => setActiveStep(2), 560);
    const t3 = window.setTimeout(() => setActiveStep(3), 920);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [scenarioIdx, runCounter, lang]);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] arch-grid-light dark:arch-grid-dark"
    >
      <HeroArchBackdrop />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-12 sm:pt-7 sm:pb-20">
        {/* Utility Controls Bar inside Hero (Language & Theme) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-[var(--border-hairline)]/60">
          <p className="text-xs sm:text-sm font-semibold text-[var(--gold)]">
            {t.hero.kicker}
          </p>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={onToggleLang}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--gold-bright)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>{t.langToggle}</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onToggleTheme}
              whileTap={{ scale: 0.96 }}
              aria-label={isDark ? t.themeLight : t.themeDark}
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--gold-bright)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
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

        {/* Main Hero 2-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-6 sm:pt-10">
          {/* Narrative & Value Proposition Column */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-between gap-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold ltr:leading-[1.15] rtl:leading-[1.62] text-[var(--ink)] mb-4 sm:mb-6">
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-xl text-[var(--ink-muted)] leading-relaxed max-w-2xl mb-6 sm:mb-8">
                {t.hero.subheadline}
              </p>

              {/* Direct-Response CTAs: Primary Audit + Direct WhatsApp + Calculator Anchor */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={onBookClick}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D] hover:bg-[#1B2E4B] dark:hover:bg-[#E9CC82] transition-colors duration-200 whitespace-nowrap cursor-pointer shadow-sm"
                  >
                    {t.hero.primaryCta}
                  </motion.button>

                  <motion.a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold border border-[var(--gold-bright)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--gold-bright)]/10 transition-colors duration-200 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[var(--gold)]" />
                    <span>{t.hero.whatsappCta}</span>
                  </motion.a>

                  <a
                    href="#leakage"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-2 py-2 text-xs sm:text-sm font-semibold text-[var(--gold)] hover:underline whitespace-nowrap"
                  >
                    <span>{t.hero.secondaryCta}</span>
                    {isRtl ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                  </a>
                </div>

                {/* Risk-Reversal Reassurance */}
                <p className="flex items-center gap-2 text-xs sm:text-sm text-[var(--ink-muted)] pt-1">
                  <ShieldCheck className="w-4 h-4 text-[var(--gold)] shrink-0" />
                  <span>{t.hero.primaryReassurance}</span>
                </p>

                {/* Direct-Response Quick Facts Strip */}
                <div className="grid grid-cols-3 gap-2.5 pt-3">
                  {t.hero.quickStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-2.5 sm:p-3 bg-[var(--surface)]/80 border border-[var(--border-hairline)]"
                    >
                      <div className="font-mono-tabular text-sm sm:text-base font-bold text-[var(--gold)]">
                        {stat.value}
                      </div>
                      <div className="text-[11px] sm:text-xs text-[var(--ink-muted)] leading-snug mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trust Pillars */}
            <div className="pt-5 border-t border-[var(--border-hairline)]">
              <p className="text-xs font-semibold text-[var(--gold)] mb-3">
                {t.hero.notListTitle}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-sm text-[var(--ink-muted)]">
                {t.hero.notList.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 + idx * 0.08 }}
                    className="flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-[var(--gold)] shrink-0 mt-1" />
                    <span className="leading-snug">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Interactive Live System Simulator */}
          <motion.div
            className="lg:col-span-5 flex"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full bg-[var(--surface)] border border-[var(--border-hairline)] p-4 sm:p-6 flex flex-col justify-between">
              <ArchFrameCorners />

              {/* Animated Top Pipeline Progress Beam */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-[var(--border-hairline)]/40 overflow-hidden">
                <motion.div
                  className={`h-full bg-[var(--gold-bright)] ${isRtl ? 'origin-right' : 'origin-left'}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: activeStep / 3 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div>
                {/* Simulator Top Header */}
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[var(--border-hairline)]">
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] leading-tight">
                      {t.hero.simulatorHeader}
                    </h2>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] mt-1">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--gold-bright)] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--gold-bright)]" />
                      </span>
                      <span>{t.hero.simulatorStatus}</span>
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => setRunCounter((c) => c + 1)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold border border-[var(--gold-bright)] text-[var(--gold)] hover:bg-[var(--gold-bright)]/10 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3 h-3" />
                    <span>{t.hero.runStepLabel}</span>
                  </motion.button>
                </div>

                {/* Scenario Selector Tabs */}
                <div
                  role="tablist"
                  aria-label={t.hero.simulatorHeader}
                  className="grid grid-cols-3 gap-1 my-3.5 p-1 bg-[var(--surface-muted)] border border-[var(--border-hairline)]"
                >
                  {t.hero.scenarios.map((sc, idx) => {
                    const active = idx === scenarioIdx;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setScenarioIdx(idx)}
                        className={`relative min-h-[40px] px-2 py-2 text-xs font-semibold transition-colors duration-150 truncate cursor-pointer ${
                          active
                            ? 'text-[#F6F1E7] dark:text-[#0F1B2D]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-scenario-tab"
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#E0BE6A]"
                          />
                        )}
                        <span className="relative z-10">{sc.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Pipeline Flow */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeScenario.id}-${runCounter}-${lang}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-2.5"
                  >
                    {/* Trigger Node */}
                    <div className="p-3 bg-[var(--surface-muted)] border border-[var(--border-hairline)]">
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--gold)] font-semibold mb-1">
                        <span>{activeScenario.triggerLabel}</span>
                        <span className="font-mono-tabular">{activeScenario.triggerSource}</span>
                      </div>
                      <p className="text-sm text-[var(--ink)] leading-relaxed">
                        {activeScenario.triggerText}
                      </p>
                    </div>

                    {/* Architectural Signal Connector with Travelling Pulse */}
                    <div className="flex justify-center" aria-hidden="true">
                      <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                        <line
                          x1="10"
                          y1="0"
                          x2="10"
                          y2="22"
                          stroke="var(--border-hairline)"
                          strokeWidth="1.5"
                        />
                        <motion.line
                          x1="10"
                          y1="0"
                          x2="10"
                          y2="22"
                          stroke="var(--gold-bright)"
                          strokeWidth="2"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45 }}
                        />
                        <motion.circle
                          cx="10"
                          r="2.5"
                          fill="var(--gold-bright)"
                          animate={{ cy: [2, 20], opacity: [0, 1, 0] }}
                          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      </svg>
                    </div>

                    {/* Engine Processing Steps (Interactive Click to Step) */}
                    <div className="border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] bg-[var(--canvas)]">
                      {activeScenario.engineSteps.map((step, sIdx) => {
                        const completed = activeStep >= sIdx + 1;
                        return (
                          <motion.button
                            key={step}
                            type="button"
                            onClick={() => setActiveStep(sIdx + 1)}
                            initial={{ opacity: 0.35 }}
                            animate={{ opacity: completed ? 1 : 0.45 }}
                            whileHover={{ x: isRtl ? -3 : 3 }}
                            transition={{ duration: 0.22 }}
                            className="w-full text-start flex items-center gap-2.5 px-3 py-2.5 text-xs sm:text-sm cursor-pointer"
                          >
                            <span
                              className={`w-5 h-5 flex items-center justify-center border text-[11px] font-mono-tabular shrink-0 transition-colors duration-200 ${
                                completed
                                  ? 'bg-[#0F1B2D] border-[#0F1B2D] text-[#E0BE6A] dark:bg-[#E0BE6A] dark:border-[#E0BE6A] dark:text-[#0F1B2D]'
                                  : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                              }`}
                            >
                              {completed ? <Check className="w-3 h-3" /> : `0${sIdx + 1}`}
                            </span>
                            <span className="text-[var(--ink)] leading-snug">{step}</span>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Quantified Outcome & 8:00 AM Brief */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{
                        opacity: activeStep >= 3 ? 1 : 0.35,
                        scale: activeStep >= 3 ? 1 : 0.98,
                      }}
                      transition={{ duration: 0.28 }}
                      className="p-3.5 bg-[#0F1B2D] dark:bg-[var(--surface-muted)] text-[#F6F1E7] dark:text-[var(--ink)] border border-[#283A56] dark:border-[var(--border-hairline)]"
                    >
                      <div className="text-xs font-semibold text-[#E0BE6A] mb-2.5">
                        {activeScenario.outcomeTitle}
                      </div>

                      <div className="grid grid-cols-2 gap-3 pb-2.5 mb-2.5 border-b border-[#283A56]">
                        {activeScenario.outcomeMetrics.map((m) => (
                          <div key={m.label}>
                            <div className="text-[11px] text-[#B9B19A]">{m.label}</div>
                            <div className="text-sm sm:text-base font-bold font-mono-tabular text-[#F6F1E7] mt-0.5">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-[#CFC6AE] leading-relaxed">
                        {activeScenario.briefNote}
                      </p>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
