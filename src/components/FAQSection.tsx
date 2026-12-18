import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { ContentBundle } from '../data/content';

interface FAQSectionProps {
  t: ContentBundle;
}

export function FAQSection({ t }: FAQSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 bg-[var(--canvas)] border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold text-[var(--gold)] mb-2.5">
            {t.faq.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)] ltr:leading-[1.2] rtl:leading-[1.58] mb-3">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            {t.faq.subtitle}
          </p>
        </motion.div>

        <div className="border-t border-[var(--border-hairline)]">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="border-b border-[var(--border-hairline)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-start cursor-pointer group"
                >
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors ltr:leading-[1.3] rtl:leading-[1.6]">
                    {item.q}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-[var(--gold)]"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-3xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
