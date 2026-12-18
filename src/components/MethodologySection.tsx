import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Layers, ShieldCheck } from 'lucide-react';
import { ContentBundle, Lang } from '../data/content';
import { ArchFrameCorners } from './ArchMotifs';

interface MethodologySectionProps {
  t: ContentBundle;
  lang: Lang;
  onOpenProjects: () => void;
}

export function MethodologySection({ t, lang, onOpenProjects }: MethodologySectionProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = t.methodology.stages[activeStageIdx];
  const isRtl = lang === 'ar';

  const handlePrev = () => setActiveStageIdx((i) => (i === 0 ? 3 : i - 1));
  const handleNext = () => setActiveStageIdx((i) => (i === 3 ? 0 : i + 1));

  return (
    <section
      id="methodology"
      className="py-14 sm:py-20 lg:py-24 bg-[var(--canvas)] border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2.5">
            {t.methodology.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--ink)] ltr:leading-[1.18] rtl:leading-[1.58] mb-3 sm:mb-4">
            {t.methodology.title}
          </h2>
          <p className="text-sm sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            {t.methodology.subtitle}
          </p>
        </motion.div>

        {/* Interactive 4-Stage Timeline + Deliverable Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-14 sm:mb-20">
          {/* Interactive Stage Selector List */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {t.methodology.stages.map((stage, idx) => {
              const active = idx === activeStageIdx;
              return (
                <motion.button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  whileHover={{ x: isRtl ? -3 : 3 }}
                  transition={{ duration: 0.16 }}
                  className={`relative w-full text-start p-4 sm:p-5 border transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'border-[#0F1B2D] dark:border-[#E0BE6A] text-[#F6F1E7]'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border-hairline)] hover:border-[var(--gold-bright)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="methodology-stage-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#15243B]"
                    />
                  )}
                  <div className="relative z-10 flex items-baseline gap-3.5">
                    <span
                      className={`font-display text-2xl sm:text-3xl font-bold leading-none shrink-0 ${
                        active ? 'text-[#E0BE6A]' : 'text-[var(--gold)]'
                      }`}
                    >
                      {stage.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-2xl font-bold ltr:leading-[1.25] rtl:leading-[1.55]">
                        {stage.title}
                      </h3>
                      <p
                        className={`text-xs mt-1 ${
                          active ? 'text-[#CFC6AE]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {stage.duration}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Stage Architectural Deliverable Blueprint */}
          <div className="lg:col-span-6 relative bg-[var(--surface)] border border-[var(--border-hairline)] p-5 sm:p-8 flex flex-col justify-between">
            <ArchFrameCorners />

            {/* Animated stage progress bar */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-[var(--border-hairline)]/40 overflow-hidden">
              <motion.div
                className={`h-full bg-[var(--gold-bright)] ${isRtl ? 'origin-right' : 'origin-left'}`}
                animate={{ scaleX: (activeStageIdx + 1) / 4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentStage.num}-${lang}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[var(--border-hairline)]">
                    <span className="text-xs font-semibold text-[var(--gold)]">
                      {t.methodology.architectureNote}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous stage"
                        className="w-7 h-7 flex items-center justify-center border border-[var(--border-hairline)] hover:border-[var(--gold-bright)] text-[var(--ink)] cursor-pointer transition-colors"
                      >
                        {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                      </button>
                      <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                        {currentStage.num} / 04
                      </span>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next stage"
                        className="w-7 h-7 flex items-center justify-center border border-[var(--border-hairline)] hover:border-[var(--gold-bright)] text-[var(--ink)] cursor-pointer transition-colors"
                      >
                        {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] ltr:leading-[1.2] rtl:leading-[1.55] mb-2.5">
                    {currentStage.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-6">
                    {currentStage.summary}
                  </p>

                  <p className="text-xs font-semibold text-[var(--gold)] mb-3">
                    {t.methodology.deliverablesTitle}
                  </p>
                  <ul className="space-y-2.5 mb-7">
                    {currentStage.deliverables.map((del, dIdx) => (
                      <motion.li
                        key={del}
                        initial={{ opacity: 0, x: isRtl ? 8 : -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: dIdx * 0.05 }}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--ink)]"
                      >
                        <span className="w-5 h-5 flex items-center justify-center border border-[var(--gold-bright)] text-[var(--gold)] shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{del}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 sm:p-4 bg-[var(--surface-muted)] border border-[var(--border-hairline)] text-xs sm:text-sm font-semibold text-[var(--ink)]">
                  {currentStage.gateLabel}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 5 Trust & Data Privacy Principles */}
        <div className="pt-12 sm:pt-16 border-t border-[var(--border-hairline)] mb-14 sm:mb-20">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2">
                {t.methodology.securityKicker}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] ltr:leading-[1.22] rtl:leading-[1.55]">
                {t.methodology.securityTitle}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
              <ShieldCheck className="w-4 h-4 text-[var(--gold)] shrink-0" />
              <span>{t.methodology.securityLaw}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {t.methodology.securityRules.map((rule, idx) => (
              <motion.div
                key={rule.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="p-4 sm:p-5 bg-[var(--surface)] border border-[var(--border-hairline)] hover:border-[var(--gold-bright)] transition-colors duration-200"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[var(--gold)]">
                  {rule.num}.
                </span>
                <h4 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] mt-1.5 mb-1.5 ltr:leading-[1.25] rtl:leading-[1.55]">
                  {rule.title}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {rule.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* NDA Projects Portfolio Preview Band */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative mb-14 sm:mb-20 p-6 sm:p-9 bg-[#0F1B2D] dark:bg-[var(--surface)] text-[#F6F1E7] dark:text-[var(--ink)] border border-[#283A56] dark:border-[var(--border-hairline)]"
        >
          <ArchFrameCorners />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E0BE6A] mb-2">
                <Layers className="w-4 h-4" />
                <span>{t.methodology.projectsPreview.kicker}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F6F1E7] ltr:leading-[1.2] rtl:leading-[1.55] mb-2.5">
                {t.methodology.projectsPreview.title}
              </h3>
              <p className="text-sm sm:text-base text-[#CFC6AE] leading-relaxed mb-3">
                {t.methodology.projectsPreview.body}
              </p>
              <span className="inline-block font-mono-tabular text-xs text-[#E0BE6A] border border-[#283A56] bg-[#15243B] px-3 py-1">
                {t.methodology.projectsPreview.badge}
              </span>
            </div>

            <motion.a
              href="/projects/"
              onClick={(e) => {
                e.preventDefault();
                onOpenProjects();
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#E0BE6A] text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#ECD084] transition-colors shrink-0 cursor-pointer"
            >
              <span>{t.methodology.projectsPreview.cta}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </motion.a>
          </div>
        </motion.div>

        {/* Transparent Partnership & Cognitive Anchoring */}
        <div className="pt-12 sm:pt-16 border-t border-[var(--border-hairline)]">
          <div className="max-w-3xl mb-7">
            <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2">
              {t.methodology.pricingKicker}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] ltr:leading-[1.22] rtl:leading-[1.55] mb-2">
              {t.methodology.pricingTitle}
            </h3>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              {t.methodology.pricingAnchor}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {t.methodology.pricingTiers.map((tier, idx) => (
              <motion.div
                key={tier.name}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`p-5 sm:p-7 border flex flex-col justify-between ${
                  idx === 1
                    ? 'bg-[#0F1B2D] dark:bg-[var(--surface-muted)] text-[#F6F1E7] dark:text-[var(--ink)] border-[#283A56] dark:border-[var(--gold-bright)]'
                    : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border-hairline)]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold mb-1.5 ${
                      idx === 1 ? 'text-[#E0BE6A]' : 'text-[var(--gold)]'
                    }`}
                  >
                    {tier.cadence}
                  </p>
                  <h4 className="font-display text-xl sm:text-2xl font-bold mb-2.5 ltr:leading-[1.25] rtl:leading-[1.55]">
                    {tier.name}
                  </h4>
                  <div
                    className={`font-mono-tabular text-xl sm:text-2xl font-bold pb-3.5 mb-3.5 border-b ${
                      idx === 1
                        ? 'text-[#E0BE6A] border-[#283A56]'
                        : 'text-[var(--ink)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {tier.figure}
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      idx === 1 ? 'text-[#CFC6AE]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {tier.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
