import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  TRANSLATIONS,
  type LanguageCode,
  type TranslationContent,
} from './translations';

const STORAGE_KEY = 'korabase_lang';
const VALID_LANGS: LanguageCode[] = ['en', 'es', 'fr', 'pt', 'ja'];

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
        if (stored && VALID_LANGS.includes(stored)) {
          return stored;
        }
      } catch {
        // Ignore storage errors
      }
    }
    return 'en';
  });

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].metaTitle;
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
