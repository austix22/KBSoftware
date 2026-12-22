import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LANGUAGES } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash, type PageRoute } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

const CONTACT_EMAIL = 'KoraBase.dev@gmail.com';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const { t } = useLanguage();
  const topics = t.contact.topics;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedTopic = topics[topicIndex] ?? topics[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    soundEngine.playCopy();
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Ignore clipboard restriction
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      soundEngine.playClick();
      setError(t.contact.errors.name);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      soundEngine.playClick();
      setError(t.contact.errors.email);
      return;
    }

    if (trimmedMessage.length < 10) {
      soundEngine.playClick();
      setError(t.contact.errors.message);
      return;
    }

    soundEngine.playBuildSuccess();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `${t.contact.success.mailSubjectPrefix} ${selectedTopic}`
  )}&body=${encodeURIComponent(
    `${t.contact.success.mailGreeting}\n\n${name.trim() || t.contact.success.mailFallbackSender} (${email.trim() || ''})\n${t.contact.success.mailInterestLabel} ${selectedTopic}\n\n${message.trim()}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="korabase-contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/12 bg-[#161C1A] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)]"
          >
            {/* Modal Header Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#111614]/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/Generated_Image_December_22__2026_-_1_08PM_fcd0d21d.png"
                  alt="KoraBase logo"
                  className="h-7 w-7 object-contain shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold text-[#10B981]">
                    {t.contact.eyebrow}
                  </p>
                  <p className="font-mono-code text-[11px] text-[#9CA3AF]">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeModalLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#161C1A] text-[#9CA3AF] transition-colors hover:border-[#10B981]/40 hover:text-[#F3F4F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
              {/* Left info column */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h2
                    id="korabase-contact-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl"
                  >
                    {t.contact.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    {t.contact.description}
                  </p>

                  {/* Direct email action box */}
                  <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0D1110] p-5">
                    <p className="text-[11px] font-medium text-[#9CA3AF]">
                      {t.contact.officialEmailLabel}
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      onClick={() => soundEngine.playClick()}
                      onMouseEnter={() => soundEngine.playHover()}
                      className="mt-1.5 inline-flex items-center gap-2 font-mono-code text-sm font-semibold text-[#F3F4F6] transition-colors hover:text-[#10B981] break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{CONTACT_EMAIL}</span>
                    </a>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        onMouseEnter={() => soundEngine.playHover()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#161C1A] px-3 py-1.5 text-xs font-semibold text-[#F3F4F6] whitespace-nowrap transition-colors hover:border-[#10B981]/45"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#10B981]" />
                            <span className="text-[#10B981]">{t.contact.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{t.contact.copyBtn}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                          'KoraBase Project Inquiry'
                        )}`}
                        onClick={() => soundEngine.playClick()}
                        onMouseEnter={() => soundEngine.playHover()}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#10B981] whitespace-nowrap transition-colors hover:text-[#A7F3D0]"
                      >
                        <span>{t.contact.writeNowBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <p className="mt-6 border-t border-white/[0.08] pt-4 text-[11px] leading-relaxed text-[#9CA3AF]">
                  {t.contact.capabilitiesLine}
                </p>
              </div>

              {/* Right interactive form column */}
              <div className="lg:col-span-7">
                <div className="rounded-xl border border-white/[0.08] bg-[#111614] p-5 sm:p-6">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-6 text-left"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/18 text-[#10B981]">
                        <Check className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-display text-xl font-bold text-[#F3F4F6]">
                        {t.contact.success.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                        {t.contact.success.thanksPrefix}{' '}
                        <span className="font-semibold text-[#F3F4F6]">{name}</span>.{' '}
                        {t.contact.success.bodyMiddle}{' '}
                        <span className="text-[#A7F3D0]">{selectedTopic}</span>.{' '}
                        {t.contact.success.bodyEnd}{' '}
                        <span className="font-mono-code text-[#F3F4F6]">
                          {CONTACT_EMAIL}
                        </span>
                        .
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          onClick={() => soundEngine.playClick()}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-[#0D1110] whitespace-nowrap transition-colors hover:bg-[#34D399]"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>{t.contact.success.openMailBtn}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setSubmitted(false);
                            setName('');
                            setEmail('');
                            setMessage('');
                          }}
                          className="rounded-lg border border-white/12 px-4 py-2.5 text-xs font-medium text-[#F3F4F6] whitespace-nowrap transition-colors hover:border-[#10B981]/45"
                        >
                          {t.contact.success.resetBtn}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div>
                        <p className="text-xs font-medium text-[#F3F4F6]">
                          {t.contact.topicPrompt}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {topics.map((item, idx) => {
                            const active = topicIndex === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  soundEngine.playTab();
                                  setTopicIndex(idx);
                                }}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                                  active
                                    ? 'border-[#10B981] bg-[#10B981]/16 text-[#F3F4F6]'
                                    : 'border-white/[0.09] bg-[#0D1110] text-[#9CA3AF] hover:border-white/20 hover:text-[#F3F4F6]'
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="kora-modal-name"
                            className="block text-xs font-medium text-[#F3F4F6]"
                          >
                            {t.contact.nameLabel}
                          </label>
                          <input
                            id="kora-modal-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t.contact.namePlaceholder}
                            className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0D1110] px-3 py-2 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="kora-modal-email"
                            className="block text-xs font-medium text-[#F3F4F6]"
                          >
                            {t.contact.emailLabel}
                          </label>
                          <input
                            id="kora-modal-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t.contact.emailPlaceholder}
                            className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0D1110] px-3 py-2 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="kora-modal-message"
                          className="block text-xs font-medium text-[#F3F4F6]"
                        >
                          {t.contact.messageLabel}
                        </label>
                        <textarea
                          id="kora-modal-message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={t.contact.messagePlaceholder}
                          className="mt-1.5 w-full resize-none rounded-lg border border-white/12 bg-[#0D1110] px-3 py-2 text-sm text-[#F3F4F6] placeholder:text-[#9CA3AF]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                        />
                      </div>

                      {error && (
                        <p role="alert" className="text-xs font-medium text-[#A7F3D0]">
                          {error}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono-code text-[11px] text-[#9CA3AF]">
                          {t.contact.destinationLabel} {CONTACT_EMAIL}
                        </span>

                        <button
                          type="submit"
                          onMouseEnter={() => soundEngine.playHover()}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-[#0D1110] whitespace-nowrap transition-all duration-150 hover:bg-[#34D399] active:scale-[0.98]"
                        >
                          <Send className="h-4 w-4" />
                          <span>{t.contact.submitBtn}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SiteFooter() {
  const { lang, setLang, t } = useLanguage();
  const { route, navigate, openContact } = useRouter();

  const handleGo = (e: MouseEvent<HTMLAnchorElement>, target: PageRoute) => {
    e.preventDefault();
    navigate(target);
  };

  const footerLinks: { label: string; route: PageRoute }[] = [
    { label: t.nav.home, route: 'home' },
    { label: t.nav.services, route: 'services' },
    { label: t.nav.android, route: 'android' },
    { label: t.nav.projects, route: 'projects' },
  ];

  return (
    <footer className="bg-[#0A0E0D]/90 backdrop-blur-sm py-12">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.07] pb-8 md:flex-row md:items-center">
          <div>
            <a
              href={routeToHash('home')}
              onClick={(e) => handleGo(e, 'home')}
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#F3F4F6]"
            >
              <img
                src="/assets/aistudio/Generated_Image_December_22__2026_-_1_08PM_fcd0d21d.png"
                alt="KoraBase logo"
                className="h-6 w-6 object-contain shrink-0"
              />
              <span>
                Kora<span className="text-[#10B981]">Base</span>
              </span>
            </a>
            <p className="mt-1.5 text-xs text-[#9CA3AF]">
              {t.contact.footer.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#9CA3AF]"
          >
            {footerLinks.map((link) => {
              const isActive = route === link.route;
              return (
                <a
                  key={link.route}
                  href={routeToHash(link.route)}
                  onClick={(e) => handleGo(e, link.route)}
                  className={`transition-colors ${
                    isActive ? 'text-[#10B981]' : 'hover:text-[#F3F4F6]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={openContact}
              className="transition-colors hover:text-[#F3F4F6]"
            >
              {t.nav.cta}
            </button>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => soundEngine.playClick()}
              className="font-mono-code text-[#A7F3D0] transition-colors hover:text-[#10B981]"
            >
              {CONTACT_EMAIL}
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} KoraBase. {t.contact.footer.copyright}
          </p>

          {/* Quiet inline language mirror */}
          <div className="flex flex-wrap items-center gap-3">
            {LANGUAGES.map((option) => {
              const active = option.code === lang;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => {
                    soundEngine.playTab();
                    setLang(option.code);
                  }}
                  className={`text-xs transition-colors whitespace-nowrap ${
                    active
                      ? 'font-semibold text-[#10B981]'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                  }`}
                >
                  {option.nativeName}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
