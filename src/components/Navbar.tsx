import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LANGUAGES, type LanguageCode } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash, type PageRoute } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { route, navigate, isContactOpen, openContact } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: t.nav.home, route: 'home' },
    { label: t.nav.services, route: 'services' },
    { label: t.nav.android, route: 'android' },
    { label: t.nav.projects, route: 'projects' },
  ];

  const currentLangObj = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutsideClick = (e: globalThis.MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    window.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [langMenuOpen]);

  const handleRouteClick = (e: MouseEvent<HTMLAnchorElement>, target: PageRoute) => {
    e.preventDefault();
    soundEngine.playTab();
    navigate(target);
    setMobileOpen(false);
  };

  const handleChooseLang = (code: LanguageCode) => {
    soundEngine.playTab();
    setLang(code);
    setLangMenuOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#0D1110]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand icon + clean wordmark */}
        <a
          href={routeToHash('home')}
          onClick={(e) => handleRouteClick(e, 'home')}
          onMouseEnter={() => soundEngine.playHover()}
          className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-[#F3F4F6] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
        >
          <img
            src="/assets/aistudio/Generated_Image_December_22__2026_-_1_08PM_fcd0d21d.png"
            alt="KoraBase logo"
            className="h-7 w-7 sm:h-8 sm:w-8 object-contain shrink-0"
          />
          <span>
            Kora<span className="text-[#10B981]">Base</span>
          </span>
        </a>

        {/* Zone 2: 4 concise single-line page links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#9CA3AF]"
        >
          {navLinks.map((link) => {
            const isActive = route === link.route;
            return (
              <a
                key={link.route}
                href={routeToHash(link.route)}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, link.route)}
                onMouseEnter={() => soundEngine.playHover()}
                className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-[#F3F4F6]' : 'hover:text-[#F3F4F6]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#10B981] transition-transform duration-200 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Language Selector + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Clean Language Switcher Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-label={t.nav.selectLanguage}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              onClick={() => {
                soundEngine.playClick();
                setLangMenuOpen((prev) => !prev);
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#161C1A]/80 px-2.5 py-1.5 sm:py-2 text-xs font-medium text-[#F3F4F6] whitespace-nowrap shrink-0 transition-colors hover:border-[#10B981]/40 hover:bg-[#161C1A]"
            >
              <Globe className="h-3.5 w-3.5 text-[#A7F3D0]" />
              <span className="font-mono-code">{currentLangObj.shortLabel}</span>
              <ChevronDown
                className={`h-3 w-3 text-[#9CA3AF] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  role="listbox"
                  aria-label={t.nav.selectLanguage}
                  className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-white/12 bg-[#161C1A] p-1 shadow-2xl z-50"
                >
                  {LANGUAGES.map((option) => {
                    const active = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => handleChooseLang(option.code)}
                        onMouseEnter={() => soundEngine.playHover()}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-[#10B981]/18 font-semibold text-[#F3F4F6]'
                            : 'text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F3F4F6]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono-code text-[11px] text-[#A7F3D0]">
                            {option.shortLabel}
                          </span>
                          <span>{option.nativeName}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-[#10B981]" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openContact();
            }}
            onMouseEnter={() => soundEngine.playHover()}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] ${
              isContactOpen
                ? 'bg-[#34D399] text-[#0D1110] ring-2 ring-[#A7F3D0]/50'
                : 'bg-[#10B981] text-[#0D1110] hover:bg-[#34D399]'
            }`}
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => {
              soundEngine.playClick();
              setMobileOpen((prev) => !prev);
            }}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#F3F4F6] transition-colors hover:bg-white/5 active:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#161C1A] px-4 py-4"
          >
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = route === link.route;
                return (
                  <a
                    key={link.route}
                    href={routeToHash(link.route)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleRouteClick(e, link.route)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#10B981]/15 text-[#10B981] font-semibold'
                        : 'text-[#F3F4F6] hover:bg-white/5 hover:text-[#A7F3D0]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setMobileOpen(false);
                  openContact();
                }}
                className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#10B981] px-4 py-3 text-sm font-semibold text-[#0D1110] active:scale-[0.98] transition-transform"
              >
                {t.nav.cta}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
