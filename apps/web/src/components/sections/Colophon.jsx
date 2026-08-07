import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Colophon() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-cream/10 px-6 md:px-10 py-10">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-6 text-[10px] tracking-[0.22em] uppercase text-cream/45">
        <div className="col-span-12 md:col-span-3">
          <p className="text-cream/30 mb-1.5">© 2026</p>
          <p className="text-cream/70">Gabriel Oliveira</p>
          <Link to="/press" className="inline-block mt-3 text-cream/45 hover:text-cream transition-colors normal-case tracking-normal font-serif italic text-xs">
            {t('pressKit.label')}
          </Link>
          <Link to="/story" className="inline-block mt-1.5 text-cream/45 hover:text-cream transition-colors normal-case tracking-normal font-serif italic text-xs">
            {t('story.label')}
          </Link>
        </div>
        <div className="col-span-6 md:col-span-3">
          <p className="text-cream/30 mb-1.5">{t('colophon.setIn')}</p>
          <p className="text-cream/70 normal-case tracking-normal font-serif italic text-sm">Instrument Serif & Inter</p>
        </div>
        <div className="col-span-6 md:col-span-3">
          <p className="text-cream/30 mb-1.5">{t('colophon.siteBy')}</p>
          <p className="text-cream/70 normal-case tracking-normal font-serif italic text-sm">Gabriel Oliveira</p>
        </div>
        <div className="col-span-12 md:col-span-3 md:text-right">
          <p className="text-cream/30 mb-1.5">{t('colophon.madeOn')}</p>
          <p className="text-cream/70 normal-case tracking-normal font-serif italic text-sm">{t('colophon.portugal')}</p>
        </div>
        <div className="col-span-12 mt-4 pt-6 border-t border-cream/10 text-cream/35 normal-case tracking-normal font-serif italic text-xs">
          {t('colophon.rights')}
        </div>
      </div>
    </footer>
  );
}
