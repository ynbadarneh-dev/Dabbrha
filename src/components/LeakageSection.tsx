import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, animate } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ContentBundle, Lang, LeakagePillarId, SectorId } from '../data/content';
import { ArchFrameCorners } from './ArchMotifs';

interface LeakageSectionProps {
  t: ContentBundle;
  lang: Lang;
  onBookWithContext: (sector: SectorId, summary: string) => void;
}

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const controls = animate(prevRef.current, value, {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
      onComplete: () => {
        prevRef.current = value;
      },
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span className="font-mono-tabular">
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function LeakageSection({ t, lang, onBookWithContext }: LeakageSectionProps) {
  const [selectedPreset, setSelectedPreset] = useState<SectorId>('clinics');
  const [weekly, setWeekly] = useState(120);
  const [mins, setMins] = useState(6);
  const [dealJod, setDealJod] = useState(180);
  const [leakPct, setLeakPct] = useState(20);
  const [closePct, setClosePct] = useState(30);

  const [activePillar, setActivePillar] = useState<LeakagePillarId>('manual');
  const [flowMode, setFlowMode] = useState<'before' | 'after'>('after');

  const monthlyHours = Math.round(((weekly * mins) / 60) * 4.33);
  const monthlyLoss = Math.round(weekly * 4.33 * (leakPct / 100) * (closePct / 100) * dealJod);
  const staffEquivalent = (monthlyHours / 160).toFixed(1);
  const leakBarPct = Math.min(100, Math.max(8, Math.round((leakPct * closePct) / 15)));

  const handlePresetSelect = (presetId: SectorId) => {
    const found = t.leakage.presets.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPreset(presetId);
    setWeekly(found.weekly);
    setMins(found.mins);
    setDealJod(found.dealJod);
    setLeakPct(found.leakPct);
    setClosePct(found.closePct);
  };

  const currentPillar =
    t.leakage.pillars.find((p) => p.id === activePillar) || t.leakage.pillars[0];
  const isRtl = lang === 'ar';

  const handleBookCalculated = () => {
    const summary =
      lang === 'ar'
        ? `تقدير الإيرادات المعرّضة للتسرب: ${monthlyHours} ساعة مهدورة وحوالي ${monthlyLoss.toLocaleString('en-US')} د.أ/شهر (${weekly} معاملة أسبوعياً، تحويل ${closePct}%).`
        : `Estimated monthly revenue at risk: ${monthlyHours} wasted hrs and ~${monthlyLoss.toLocaleString('en-US')} JOD/mo (${weekly} weekly inquiries, ${closePct}% close rate).`;
    onBookWithContext(selectedPreset, summary);
  };

  return (
    <section
      id="leakage"
      className="py-14 sm:py-20 lg:py-24 bg-[var(--surface-muted)] border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2.5">
            {t.leakage.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--ink)] ltr:leading-[1.18] rtl:leading-[1.58] mb-3 sm:mb-4">
            {t.leakage.title}
          </h2>
          <p className="text-sm sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            {t.leakage.subtitle}
          </p>
        </motion.div>

        {/* Interactive Loss Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-14 sm:mb-20">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--border-hairline)] p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[var(--ink)] mb-3">
                {t.leakage.presetLabel}
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-7">
                {t.leakage.presets.map((preset) => {
                  const active = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePresetSelect(preset.id)}
                      className={`relative min-h-[42px] px-3 py-2 text-xs sm:text-sm font-semibold border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-[#0F1B2D] dark:border-[#E0BE6A] text-[#F6F1E7] dark:text-[#0F1B2D]'
                          : 'bg-transparent text-[var(--ink-muted)] border-[var(--border-hairline)] hover:border-[var(--gold-bright)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="leakage-preset-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#E0BE6A]"
                        />
                      )}
                      <span className="relative z-10">{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                {/* Slider 1 */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <label htmlFor="sl-weekly" className="text-xs sm:text-sm font-medium text-[var(--ink)]">
                      {t.leakage.sliders.weekly}
                    </label>
                    <span className="font-mono-tabular text-sm font-bold text-[var(--gold)] shrink-0">
                      {weekly}
                    </span>
                  </div>
                  <input
                    id="sl-weekly"
                    type="range"
                    min={10}
                    max={500}
                    step={10}
                    value={weekly}
                    onChange={(e) => setWeekly(Number(e.target.value))}
                    className="dab-slider"
                  />
                </div>

                {/* Slider 2 */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <label htmlFor="sl-mins" className="text-xs sm:text-sm font-medium text-[var(--ink)]">
                      {t.leakage.sliders.mins}
                    </label>
                    <span className="font-mono-tabular text-sm font-bold text-[var(--gold)] shrink-0">
                      {mins}
                    </span>
                  </div>
                  <input
                    id="sl-mins"
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={mins}
                    onChange={(e) => setMins(Number(e.target.value))}
                    className="dab-slider"
                  />
                </div>

                {/* Slider 3 */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <label htmlFor="sl-deal" className="text-xs sm:text-sm font-medium text-[var(--ink)]">
                      {t.leakage.sliders.dealJod}
                    </label>
                    <span className="font-mono-tabular text-sm font-bold text-[var(--gold)] shrink-0">
                      {dealJod.toLocaleString('en-US')}
                    </span>
                  </div>
                  <input
                    id="sl-deal"
                    type="range"
                    min={20}
                    max={1500}
                    step={20}
                    value={dealJod}
                    onChange={(e) => setDealJod(Number(e.target.value))}
                    className="dab-slider"
                  />
                </div>

                {/* Slider 4 */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <label htmlFor="sl-leak" className="text-xs sm:text-sm font-medium text-[var(--ink)]">
                      {t.leakage.sliders.leakPct}
                    </label>
                    <span className="font-mono-tabular text-sm font-bold text-[var(--gold)] shrink-0">
                      {leakPct}%
                    </span>
                  </div>
                  <input
                    id="sl-leak"
                    type="range"
                    min={5}
                    max={40}
                    step={1}
                    value={leakPct}
                    onChange={(e) => setLeakPct(Number(e.target.value))}
                    className="dab-slider"
                  />
                </div>

                {/* Slider 5: Expected Conversion Rate */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <label htmlFor="sl-close" className="text-xs sm:text-sm font-medium text-[var(--ink)]">
                      {t.leakage.sliders.closePct}
                    </label>
                    <span className="font-mono-tabular text-sm font-bold text-[var(--gold)] shrink-0">
                      {closePct}%
                    </span>
                  </div>
                  <input
                    id="sl-close"
                    type="range"
                    min={5}
                    max={60}
                    step={5}
                    value={closePct}
                    onChange={(e) => setClosePct(Number(e.target.value))}
                    className="dab-slider"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Output Column */}
          <div className="lg:col-span-5 relative bg-[#0F1B2D] dark:bg-[var(--surface)] text-[#F6F1E7] dark:text-[var(--ink)] border border-[#283A56] dark:border-[var(--border-hairline)] p-5 sm:p-8 flex flex-col justify-between">
            <ArchFrameCorners />

            <div className="space-y-5">
              <div className="pb-5 border-b border-[#283A56]">
                <p className="text-xs font-semibold text-[#E0BE6A] mb-1">
                  {t.leakage.metrics.monthlyLoss}
                </p>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#E0BE6A]">
                    <AnimatedCounter value={monthlyLoss} />
                  </span>
                  <span className="text-xs sm:text-sm text-[#CFC6AE]">
                    {t.leakage.metrics.jodUnit}
                  </span>
                </div>

                {/* Real-time animated leakage gauge */}
                <div className="mt-3 h-1.5 w-full bg-[#1B2C45] overflow-hidden" aria-hidden="true">
                  <motion.div
                    className="h-full bg-[#E0BE6A]"
                    animate={{ width: `${leakBarPct}%` }}
                    transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  />
                </div>
                <p className="text-[11px] text-[#B9B19A] mt-2 leading-relaxed">
                  {t.leakage.metrics.disclaimer}
                </p>
              </div>

              <div className="pb-5 border-b border-[#283A56]">
                <p className="text-xs font-semibold text-[#CFC6AE] mb-1">
                  {t.leakage.metrics.hoursLost}
                </p>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#F6F1E7]">
                    <AnimatedCounter value={monthlyHours} />
                  </span>
                  <span className="text-xs sm:text-sm text-[#CFC6AE]">
                    {t.leakage.metrics.hoursUnit}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-[#CFC6AE]">
                    {t.leakage.metrics.effortTitle}
                  </span>
                  <span className="font-mono-tabular text-sm font-bold text-[#E0BE6A]">
                    {staffEquivalent} {t.leakage.metrics.effortValueSuffix}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#B9B19A] leading-relaxed">
                  {t.leakage.metrics.effortDesc}
                </p>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleBookCalculated}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full min-h-[48px] py-3.5 px-4 bg-[#E0BE6A] text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#ECD084] transition-colors duration-150 cursor-pointer"
            >
              {t.leakage.metrics.ctaWithCalc}
            </motion.button>
          </div>
        </div>

        {/* Anatomy of Silent Leakage: Interactive Pipeline Switcher */}
        <div className="pt-8 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] ltr:leading-[1.2] rtl:leading-[1.55]">
              {t.leakage.pillarsTitle}
            </h3>

            {/* Before vs After Flow Mode Switch with Spring Pill */}
            <div className="inline-flex p-1 bg-[var(--surface)] border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setFlowMode('before')}
                className={`relative min-h-[38px] px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  flowMode === 'before'
                    ? 'text-[#F6F1E7] dark:text-[#0F1B2D]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {flowMode === 'before' && (
                  <motion.span
                    layoutId="leakage-mode-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#E0BE6A]"
                  />
                )}
                <span className="relative z-10">{t.leakage.modeBefore}</span>
              </button>
              <button
                type="button"
                onClick={() => setFlowMode('after')}
                className={`relative min-h-[38px] px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  flowMode === 'after'
                    ? 'text-[#F6F1E7] dark:text-[#0F1B2D]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {flowMode === 'after' && (
                  <motion.span
                    layoutId="leakage-mode-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#E0BE6A]"
                  />
                )}
                <span className="relative z-10">{t.leakage.modeAfter}</span>
              </button>
            </div>
          </div>

          {/* 4 Pillar Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
            {t.leakage.pillars.map((p) => {
              const active = p.id === activePillar;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePillar(p.id)}
                  className={`relative min-h-[44px] px-3 py-2.5 text-start text-xs sm:text-sm font-semibold border transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'border-[#0F1B2D] dark:border-[#E0BE6A] text-[#F6F1E7] dark:text-[#0F1B2D]'
                      : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border-hairline)] hover:border-[var(--gold-bright)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="leakage-pillar-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#0F1B2D] dark:bg-[#E0BE6A]"
                    />
                  )}
                  <span className="relative z-10">{p.tab}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Flow Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPillar.id}-${flowMode}-${lang}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="bg-[var(--surface)] border border-[var(--border-hairline)] p-5 sm:p-8"
            >
              <p className="text-sm sm:text-base text-[var(--ink-muted)] mb-5 max-w-3xl">
                {currentPillar.problem}
              </p>

              {/* 3-Node Animated Pipeline */}
              <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-2.5 sm:gap-3 mb-5">
                {(flowMode === 'after' ? currentPillar.flowAfter : currentPillar.flowBefore).map(
                  (nodeText, idx) => (
                    <div key={nodeText} className="contents">
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25, delay: idx * 0.08 }}
                        className={`p-3.5 sm:p-4 border text-center font-medium text-sm ${
                          flowMode === 'after'
                            ? 'border-[var(--gold-bright)] bg-[var(--canvas)] text-[var(--ink)]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                        }`}
                      >
                        <span className="block font-mono-tabular text-[11px] text-[var(--gold)] mb-1">
                          0{idx + 1}
                        </span>
                        {nodeText}
                      </motion.div>

                      {idx < 2 && (
                        <div className="hidden md:flex justify-center text-[var(--gold)]">
                          <motion.div
                            animate={
                              flowMode === 'after'
                                ? { x: isRtl ? [0, -5, 0] : [0, 5, 0], opacity: [0.55, 1, 0.55] }
                                : { opacity: 0.45 }
                            }
                            transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.35 }}
                          >
                            {isRtl ? (
                              <ArrowLeft className="w-5 h-5" />
                            ) : (
                              <ArrowRight className="w-5 h-5" />
                            )}
                          </motion.div>
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-[var(--border-hairline)] text-sm sm:text-base font-semibold text-[var(--ink)]">
                {flowMode === 'after' ? (
                  <CheckCircle2 className="w-5 h-5 text-[var(--gold)] shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-[var(--ink-muted)] shrink-0" />
                )}
                <span>{currentPillar.outcome}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
