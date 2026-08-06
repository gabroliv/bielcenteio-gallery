import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '@/i18n/translations/en';
import pt from '@/i18n/translations/pt';

const STORAGE_KEY = 'go-site-lang';
const translations = { en, pt };

const LanguageContext = createContext(null);

function resolve(obj, path) {
  return path.split('.').reduce((acc, key) => acc?.[key], obj);
}

function interpolate(str, vars = {}) {
  if (typeof str !== 'string') return str;
  return Object.entries(vars).reduce(
    (s, [key, val]) => s.replaceAll(`{${key}}`, String(val)),
    str,
  );
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem(STORAGE_KEY) === 'pt' ? 'pt' : 'en';
  });

  const setLang = (next) => {
    const value = next === 'pt' ? 'pt' : 'en';
    setLangState(value);
    localStorage.setItem(STORAGE_KEY, value);
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt' : 'en';
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t: (key, vars) => {
      const str = resolve(translations[lang], key) ?? resolve(translations.en, key) ?? key;
      return interpolate(str, vars);
    },
    formatDate: (dateStr, options = {}) => {
      if (!dateStr) return null;
      try {
        return new Date(dateStr).toLocaleDateString(
          lang === 'pt' ? 'pt-PT' : 'en-GB',
          { day: 'numeric', month: 'long', year: 'numeric', ...options },
        );
      } catch {
        return null;
      }
    },
  }), [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export default LanguageContext;
