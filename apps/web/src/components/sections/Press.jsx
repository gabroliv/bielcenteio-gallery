import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Press() {
  const { t } = useLanguage();

  return (
    <section id="chapter-press" className="relative px-6 md:px-10 py-32 md:py-48 border-t border-cream/10">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 md:col-span-3">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('press.label')}</p>
          </motion.div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.05 }}>
            <h2 className="font-serif italic text-cream text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em] mb-20">{t('press.title')}</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
            <blockquote className="font-serif italic text-cream/95 text-2xl md:text-[26px] leading-[1.35] tracking-[-0.01em] max-w-2xl">
              <span className="text-cream/40 mr-1">"</span>
              {t('press.quote')}
              <span className="text-cream/40 ml-0.5">"</span>
            </blockquote>
            <div className="mt-6 flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase text-cream/55">
              <span className="block w-6 h-px bg-cream/40" />
              <span>{t('press.reference')}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
