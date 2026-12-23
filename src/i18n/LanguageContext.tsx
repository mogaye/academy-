import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGES, type LanguageCode, type LanguageMeta, type TranslationPack } from './types';
import { LOCALES_A } from './localesA';
import { LOCALES_B } from './localesB';

const STORAGE_KEY = 'ae-language';

const ALL_TRANSLATIONS: Record<LanguageCode, TranslationPack> = {
  ...LOCALES_A,
  ...LOCALES_B,
};

interface LanguageContextValue {
  lang: LanguageCode;
  meta: LanguageMeta;
  t: TranslationPack;
  setLang: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && saved in ALL_TRANSLATIONS) return saved;
  } catch {
    // ignore storage errors
  }
  return 'fr';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(readInitialLanguage);

  const meta = useMemo(
    () => LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0],
    [lang]
  );

  const t = ALL_TRANSLATIONS[lang];

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    document.title = t.seoTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', t.seoDescription);
  }, [meta, t]);

  const value = useMemo(() => ({ lang, meta, t, setLang }), [lang, meta, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
