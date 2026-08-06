import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function SideIndex() {
  const { t } = useLanguage();

  return (
    <aside className="hidden lg:flex fixed top-1/2 right-6 -translate-y-1/2 z-30 flex-col items-end gap-3 text-cream/60 select-none">
      <div className="font-serif text-[11px] tracking-[0.18em] uppercase">
        <span className="text-cream">01</span>
        <span className="opacity-50"> / 04</span>
      </div>
      <nav>
        <ul className="flex flex-col items-end gap-2 mt-3">
          <li>
            <a href="#chapter-portraits" className="group flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase">
              <span className="transition-colors duration-300 opacity-0 group-hover:opacity-100">{t('nav.portraits')}</span>
              <span className="block h-px transition-all duration-300 bg-cream w-3 opacity-40 group-hover:opacity-80" />
            </a>
          </li>
          <li>
            <a href="#chapter-portraits-02" className="group flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase">
              <span className="transition-colors duration-300 opacity-0 group-hover:opacity-100">{t('nav.morePortraits')}</span>
              <span className="block h-px transition-all duration-300 bg-cream w-3 opacity-40 group-hover:opacity-80" />
            </a>
          </li>
          <li>
            <a href="#chapter-studio" className="group flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase">
              <span className="transition-colors duration-300 opacity-0 group-hover:opacity-100">{t('nav.about')}</span>
              <span className="block h-px transition-all duration-300 bg-cream w-3 opacity-40 group-hover:opacity-80" />
            </a>
          </li>
          <li>
            <a href="#chapter-contact" className="group flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase">
              <span className="transition-colors duration-300 opacity-0 group-hover:opacity-100">{t('nav.contact')}</span>
              <span className="block h-px transition-all duration-300 bg-cream w-3 opacity-40 group-hover:opacity-80" />
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
