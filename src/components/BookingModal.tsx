import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { CONTACT_INFO, ContentBundle, Lang, SectorId } from '../data/content';
import { ArchFrameCorners } from './ArchMotifs';

export type BookingMode = 'business' | 'workshop';

interface BookingModalProps {
  isOpen: boolean;
  mode: BookingMode;
  initialSector: SectorId;
  initialNote: string;
  t: ContentBundle;
  lang: Lang;
  onClose: () => void;
  onModeChange: (mode: BookingMode) => void;
}

const DEFAULT_LEADS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyBQHqPo3CCRobcgTWcn1bJ9ZfJx3SlTeUVsAF7t3sX_belC9WCQ-i-yszCgllWgLY/exec';
const LEADS_WEBHOOK_URL =
  (import.meta.env.VITE_LEADS_WEBHOOK_URL as string | undefined)?.trim() ||
  DEFAULT_LEADS_WEBHOOK_URL;

export function BookingModal({
  isOpen,
  mode,
  initialSector,
  initialNote,
  t,
  lang,
  onClose,
  onModeChange,
}: BookingModalProps) {
  const [sector, setSector] = useState<SectorId>(initialSector);
  const [details, setDetails] = useState(initialNote);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSector(initialSector);
      setDetails(initialNote);
      setErrorMsg('');
      setIsSubmitting(false);
      setSubmitted(false);
    }
  }, [isOpen, initialSector, initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const whatsappText = encodeURIComponent(
    `${mode === 'business' ? t.modal.modeBusiness : t.modal.modeWorkshop} (${sector}) | ${details.trim()} | ${phone.trim()} | ${email.trim()}`
  );
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappText}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot || isSubmitting) return;

    const cleanDetails = details.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    const validPhone = /^[+()\d\s-]{7,20}$/.test(cleanPhone);
    const validEmail = /^\S+@\S+\.\S+$/.test(cleanEmail);

    if (!cleanDetails || !validPhone || !validEmail) {
      setErrorMsg(t.modal.validationError);
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      if (LEADS_WEBHOOK_URL) {
        const isAppsScript = LEADS_WEBHOOK_URL.includes('script.google.com');
        const res = await fetch(LEADS_WEBHOOK_URL, {
          method: 'POST',
          mode: isAppsScript ? 'no-cors' : 'cors',
          body: new URLSearchParams({
            mode,
            sector: mode === 'business' ? sector : 'workshop',
            problem: cleanDetails,
            phone: cleanPhone,
            email: cleanEmail,
            lang,
            source: 'dabbrha-site',
            sent: new Date().toISOString(),
          }),
        });
        if (!isAppsScript && !res.ok) {
          throw new Error('Request rejected by backend');
        }
      }
      setSubmitted(true);
    } catch {
      setErrorMsg(t.modal.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-[#08101C]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-[var(--surface)] text-[var(--ink)] border border-[var(--gold-bright)] p-5 sm:p-8 my-auto"
          >
            <ArchFrameCorners />

            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.close}
              className="absolute top-3.5 end-3.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Mode Switcher */}
            <div className="inline-flex p-1 bg-[var(--surface-muted)] border border-[var(--border-hairline)] mb-5">
              <button
                type="button"
                onClick={() => {
                  onModeChange('business');
                  setSubmitted(false);
                }}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'business'
                    ? 'bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {t.modal.modeBusiness}
              </button>
              <button
                type="button"
                onClick={() => {
                  onModeChange('workshop');
                  setSubmitted(false);
                }}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'workshop'
                    ? 'bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {t.modal.modeWorkshop}
              </button>
            </div>

            {submitted ? (
              <div className="py-3 space-y-5">
                <div className="flex items-center gap-3 text-[var(--gold)]">
                  <CheckCircle2 className="w-7 h-7 shrink-0" />
                  <h3 id="booking-modal-title" className="font-display text-2xl font-bold text-[var(--ink)]">
                    {t.modal.successTitle}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                  {t.modal.successBody}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center px-5 py-3 bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D] font-semibold text-sm"
                  >
                    {t.modal.whatsappDirect}
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[46px] px-5 py-3 border border-[var(--border-hairline)] text-sm font-medium text-[var(--ink)] cursor-pointer"
                  >
                    {t.modal.close}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3
                    id="booking-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] ltr:leading-[1.2] rtl:leading-[1.55] mb-1.5"
                  >
                    {mode === 'business' ? t.modal.titleBusiness : t.modal.titleWorkshop}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {mode === 'business' ? t.modal.subtitleBusiness : t.modal.subtitleWorkshop}
                  </p>
                </div>

                {mode === 'business' && (
                  <div>
                    <label
                      htmlFor="bk-sector"
                      className="block text-xs font-semibold text-[var(--ink)] mb-1.5"
                    >
                      {t.modal.sectorLabel}
                    </label>
                    <select
                      id="bk-sector"
                      value={sector}
                      onChange={(e) => setSector(e.target.value as SectorId)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--canvas)] border border-[var(--border-hairline)] text-[var(--ink)] focus:outline-2 focus:outline-[var(--gold-bright)]"
                    >
                      {t.sectors.items.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.tabLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="bk-details"
                    className="block text-xs font-semibold text-[var(--ink)] mb-1.5"
                  >
                    {t.modal.problemLabel}
                  </label>
                  <textarea
                    id="bk-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      mode === 'business'
                        ? t.modal.problemPlaceholderBusiness
                        : t.modal.problemPlaceholderWorkshop
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--canvas)] border border-[var(--border-hairline)] text-[var(--ink)] focus:outline-2 focus:outline-[var(--gold-bright)]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="bk-phone"
                      className="block text-xs font-semibold text-[var(--ink)] mb-1.5"
                    >
                      {t.modal.phoneLabel}
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+962 78 ..."
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--canvas)] border border-[var(--border-hairline)] text-[var(--ink)] focus:outline-2 focus:outline-[var(--gold-bright)] ${
                        lang === 'ar' ? 'text-right' : 'text-left'
                      }`}
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-email"
                      className="block text-xs font-semibold text-[var(--ink)] mb-1.5"
                    >
                      {t.modal.emailLabel}
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.agency"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[var(--canvas)] border border-[var(--border-hairline)] text-[var(--ink)] focus:outline-2 focus:outline-[var(--gold-bright)] ${
                        lang === 'ar' ? 'text-right' : 'text-left'
                      }`}
                      required
                    />
                  </div>
                </div>

                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />

                {errorMsg && (
                  <div role="alert" className="p-3 text-xs font-medium border border-red-600/60 bg-red-500/10 text-red-700 dark:text-red-300 space-y-2">
                    <p>{errorMsg}</p>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block underline font-semibold"
                    >
                      {t.modal.whatsappDirect}
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 bg-[#0F1B2D] text-[#F6F1E7] dark:bg-[#E0BE6A] dark:text-[#0F1B2D] font-semibold text-sm sm:text-base hover:bg-[#1A2D49] dark:hover:bg-[#E9CC82] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting
                    ? t.modal.submitting
                    : mode === 'business'
                    ? t.modal.submitBusiness
                    : t.modal.submitWorkshop}
                </button>

                <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed text-center pt-1">
                  {t.modal.privacyNote}
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
