import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLanguage();

  return (
    <div className={`inline-flex items-center gap-1 text-[10px] tracking-[0.18em] uppercase ${className}`}>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-1.5 py-0.5 transition-colors ${lang === 'en' ? 'text-cream' : 'text-cream/35 hover:text-cream/60'}`}
        aria-label="English"
        aria-current={lang === 'en' ? 'true' : undefined}
      >
        EN
      </button>
      <span className="text-cream/20">|</span>
      <button
        type="button"
        onClick={() => setLang('pt')}
        className={`px-1.5 py-0.5 transition-colors ${lang === 'pt' ? 'text-cream' : 'text-cream/35 hover:text-cream/60'}`}
        aria-label="Português"
        aria-current={lang === 'pt' ? 'true' : undefined}
      >
        PT
      </button>
    </div>
  );
}

export function GalleryLanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLanguage();

  return (
    <div className={`inline-flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase ${className}`}>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-1.5 py-0.5 transition-colors ${lang === 'en' ? 'text-[#EDE6DA]' : 'text-[#EDE6DA]/35 hover:text-[#EDE6DA]/60'}`}
      >
        EN
      </button>
      <span className="text-[#EDE6DA]/20">|</span>
      <button
        type="button"
        onClick={() => setLang('pt')}
        className={`px-1.5 py-0.5 transition-colors ${lang === 'pt' ? 'text-[#EDE6DA]' : 'text-[#EDE6DA]/35 hover:text-[#EDE6DA]/60'}`}
      >
        PT
      </button>
    </div>
  );
}
