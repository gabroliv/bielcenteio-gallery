import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { featuredClients } from '@/data/homePlates.js';

export default function Clients() {
  const { t } = useLanguage();
  const marqueeItems = [...featuredClients, ...featuredClients];

  return (
    <section id="chapter-clients" className="relative py-24 md:py-36 border-t border-cream/10 overflow-hidden">
      <div className="px-6 md:px-10 max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-24">
        <div className="col-span-12 md:col-span-3">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('clients.label')}</p>
          </motion.div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.05 }}>
            <h2 className="font-serif italic text-cream text-5xl md:text-7xl leading-[0.95] tracking-[-0.02em]">{t('clients.title')}</h2>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.1 }} className="w-full overflow-hidden flex whitespace-nowrap">
        <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 35, ease: 'linear', repeat: Infinity }} className="flex items-center gap-10 md:gap-14 text-2xl md:text-4xl py-4 font-serif text-cream/90">
          {marqueeItems.map((name, i) => (
            <span key={`${name}-${i}`} className="flex items-center gap-10 md:gap-14">
              {name}
              <span className="text-cream/20 text-base">◆</span>
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
