import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { HERO_IMAGE } from '@/data/homePlates.js';

export default function Hero() {
  const { t } = useLanguage();
  const specialties = [t('hero.specialtyPortrait'), t('hero.specialtyLive'), t('hero.specialtyLisbon')];

  return (
    <section id="top" className="relative h-[100svh] w-full overflow-hidden bg-black">
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={HERO_IMAGE}
          alt="Gabriel Oliveira — Yasmine Carvalho"
          className="w-full h-full object-cover object-[center_20%] cinema-img"
          loading="eager"
        />
      </motion.div>

      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 32%, rgba(0,0,0,0.25) 58%, rgba(0,0,0,0.88) 100%)' }} />
      <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none bg-gradient-to-b from-black/70 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-between px-6 md:px-10 pt-24 pb-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.4 }} className="self-start w-full max-w-md">
          <div className="flex flex-col gap-1 text-[10px] tracking-[0.22em] uppercase text-cream/55">
            <span className="font-mono tabular-nums">00 — {t('hero.cover')}</span>
            <span className="font-mono text-cream/40">{t('hero.issue')}</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col items-start">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.32em] uppercase text-cream/60 mb-6">
            {specialties.map((label, i) => (
              <React.Fragment key={label}>
                {i > 0 && <span className="text-cream/25">·</span>}
                <span>{label}</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif italic text-cream leading-[0.85] text-[15vw] md:text-[14vw] lg:text-[13vw] tracking-[-0.02em]">Gabriel</h1>
            <h2 className="font-serif text-cream leading-[0.85] text-[15vw] md:text-[14vw] lg:text-[13vw] tracking-[-0.04em]">Oliveira</h2>
          </div>
          <p className="mt-8 max-w-md font-serif text-lg md:text-xl text-cream/80 leading-snug italic">{t('hero.tagline')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 1.2 }} className="flex items-end justify-between w-full">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-cream/40 max-w-xs hidden sm:block">{t('hero.credit')}</p>
          <a href="#chapter-portraits" className="group flex flex-col items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-cream/70 hover:text-cream transition-colors ml-auto">
            <span>{t('hero.begin')}</span>
            <svg className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
