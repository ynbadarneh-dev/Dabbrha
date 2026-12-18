import { motion } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, Check, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, ContentBundle, Lang } from '../data/content';
import { ArchFrameCorners } from './ArchMotifs';

interface InitiativeSectionProps {
  t: ContentBundle;
  lang: Lang;
  onRegisterWorkshop: () => void;
  onBookDiagnostic: () => void;
}

export function InitiativeSection({
  t,
  lang,
  onRegisterWorkshop,
  onBookDiagnostic,
}: InitiativeSectionProps) {
  const isRtl = lang === 'ar';

  return (
    <>
      {/* Community & Non-Profit Arm */}
      <section
        id="initiative"
        className="py-14 sm:py-20 lg:py-24 bg-[var(--surface-muted)] border-b border-[var(--border-hairline)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2.5">
                  {t.initiative.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)] ltr:leading-[1.2] rtl:leading-[1.58] mb-3 sm:mb-4">
                  {t.initiative.title}
                </h2>
                <p className="text-sm sm:text-lg text-[var(--ink-muted)] leading-relaxed mb-6">
                  {t.initiative.subtitle}
                </p>
              </div>

              <ul className="space-y-3">
                {t.initiative.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--ink)]"
                  >
                    <span className="w-5 h-5 flex items-center justify-center border border-[var(--gold-bright)] text-[var(--gold)] shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Flagship Workshop Feature Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6 relative bg-[var(--surface)] border border-[var(--border-hairline)] p-5 sm:p-9 flex flex-col justify-between"
            >
              <ArchFrameCorners />

              <div>
                <p className="text-xs font-semibold text-[var(--gold)] pb-3.5 mb-5 border-b border-[var(--border-hairline)]">
                  {t.initiative.workshopLabel}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--ink)] ltr:leading-[1.24] rtl:leading-[1.6] mb-3">
                  {t.initiative.workshopTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] mb-7">
                  {t.initiative.workshopMeta}
                </p>
              </div>

              <div>
                <motion.button
                  type="button"
                  onClick={onRegisterWorkshop}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#1B2E4B] dark:hover:bg-[#E9CC82] transition-colors cursor-pointer"
                >
                  <span>{t.initiative.cta}</span>
                  {isRtl ? (
                    <ArrowUpLeft className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="py-14 sm:py-20 bg-[#0F1B2D] dark:bg-[var(--canvas)] text-[#F6F1E7] dark:text-[var(--ink)] text-center border-b border-[#283A56] dark:border-[var(--border-hairline)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <p className="text-xs sm:text-sm font-semibold text-[#E0BE6A] mb-2.5">
            {t.finalCta.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F6F1E7] ltr:leading-[1.18] rtl:leading-[1.58] mb-4">
            {t.finalCta.title}
          </h2>
          <p className="text-sm sm:text-lg text-[#CFC6AE] max-w-2xl mx-auto mb-8 leading-relaxed">
            {t.finalCta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={onBookDiagnostic}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 bg-[#E0BE6A] text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#ECD084] transition-colors cursor-pointer"
            >
              {t.finalCta.primary}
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

      {/* Quiet Institutional Footer */}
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
