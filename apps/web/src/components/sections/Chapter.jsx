import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import PlateFigure from '@/components/cinema/PlateFigure.jsx';
import { volumeI } from '@/data/homePlates.js';

export default function Chapter() {
  const { t } = useLanguage();

  return (
    <section id="chapter-portraits" className="relative px-6 md:px-10 pt-24 md:pt-32 pb-24 md:pb-32">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-16 mb-16 md:mb-24 max-w-[1500px] mx-auto">
        <div className="col-span-12 md:col-span-3">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('chapter.chapter01')}</p>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/40 mt-2">2026</p>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-9">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.05 }}>
            <h2 className="font-serif italic text-cream text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.02em]">{t('chapter.volumeI')}</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}>
            <p className="mt-6 font-mono text-[11px] tracking-[0.22em] uppercase text-cream/55">{t('chapter.locationYear')}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="mt-8 max-w-2xl font-serif text-xl md:text-2xl text-cream/80 leading-snug">{t('chapter.chapterOneLead')}</p>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-x-6 gap-y-16 md:gap-y-24 max-w-[1500px] mx-auto">
        {volumeI.map((plate, i) => (
          <PlateFigure
            key={plate.src}
            {...plate}
            index={i}
            align={i % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
    </section>
  );
}
