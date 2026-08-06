import React, { useEffect, useState } from 'react';
import { useMode } from '@/hooks/use-mode.jsx';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher.jsx';

export default function TopBar() {
  const { mode, toggleMode } = useMode();
  const { t } = useLanguage();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSmoothScroll = (e, targetIds) => {
    e.preventDefault();
    for (const id of targetIds) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${solid ? 'bg-black/70 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="grid grid-cols-3 items-center px-6 md:px-10 h-14">
        <a href="#top" onClick={e => handleSmoothScroll(e, ['top'])} className="flex items-center gap-2 text-left text-[10px] md:text-[11px] tracking-[0.28em] text-cream uppercase font-medium">
          <span>GABRIEL OLIVEIRA</span>
          <span className="hidden md:inline opacity-50">— {t('common.photographer')}</span>
        </a>

        <nav className="hidden md:flex items-center justify-center gap-7 text-[10px] tracking-[0.22em] uppercase">
          <a href="#chapter-portraits" onClick={e => handleSmoothScroll(e, ['chapter-portraits', 'portraits'])} className="transition-colors duration-300 text-cream/45 hover:text-cream">
            <span className="opacity-60 mr-1.5 font-mono">01</span>
            <span>{t('nav.portraits')}</span>
          </a>
          <a href="#studio" onClick={e => handleSmoothScroll(e, ['studio', 'chapter-studio'])} className="transition-colors duration-300 text-cream/45 hover:text-cream">
            <span className="opacity-60 mr-1.5 font-mono">02</span>
            <span>{t('nav.about')}</span>
          </a>
          <a href="#chapter-contact" onClick={e => handleSmoothScroll(e, ['chapter-contact', 'contact'])} className="transition-colors duration-300 text-cream/45 hover:text-cream">
            <span className="opacity-60 mr-1.5 font-mono">03</span>
            <span>{t('nav.contact')}</span>
          </a>
        </nav>

        <div className="flex items-center justify-end gap-4 text-[10px] tracking-[0.22em] uppercase text-cream/70">
          <LanguageSwitcher />
          <button onClick={toggleMode} className="group flex items-center gap-2 hover:text-cream transition-colors" aria-label="Toggle colour / black & white">
            <span className="hidden sm:inline">
              {mode === 'color' ? t('nav.colour') : t('nav.bw')}
            </span>
            <span className="relative inline-flex items-center w-9 h-[18px] rounded-full border border-cream/30 group-hover:border-cream/60 transition-colors">
              <span className={`absolute top-[1.5px] w-[13px] h-[13px] rounded-full bg-cream transition-transform duration-300 ${mode === 'color' ? 'translate-x-[1.5px]' : 'translate-x-[22px] bg-cream/70'}`} />
            </span>
          </button>
          <a href="#chapter-contact" onClick={e => handleSmoothScroll(e, ['chapter-contact', 'contact'])} className="hidden sm:inline-flex items-center gap-2 text-cream/70 hover:text-cream transition-colors">
            <span>{t('nav.getInTouch')}</span>
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
