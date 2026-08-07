import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Studio() {
  const { t } = useLanguage();

  return (
    <section id="chapter-studio" className="relative px-6 md:px-10 py-32 md:py-48 border-t border-cream/10">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 md:col-span-3">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55">{t('studio.label')}</p>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <figure className="relative">
              <div className="aspect-[3/4] overflow-hidden bg-cream/[0.04]">
                <img src="https://horizons-cdn.hostinger.com/e7f72f54-fa92-4da0-96ea-a63a054650c8/bielcenteio-3-RUy1d.jpg" alt="Portrait of the photographer" loading="lazy" className="w-full h-full object-cover cinema-img" />
              </div>
              <figcaption className="mt-3">
                <div className="flex items-end justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-cream/55">
                  <span className="font-mono tabular-nums">{t('studio.caption')}</span>
                  <span className="text-right">{t('contact.lisbon')}</span>
                </div>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <div className="col-span-12 md:col-span-5 md:pt-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.05 }}>
            <h2 className="font-serif italic text-cream text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em] mb-10">{t('studio.title')}</h2>
          </motion.div>
          <div className="space-y-6 font-serif text-[17px] md:text-lg leading-relaxed text-cream/85">
            {[t('studio.bio1'), t('studio.bio2'), t('studio.bio3'), t('studio.bio4')].map((text, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 + i * 0.05 }}>
                <p>{text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.25 }}>
            <Link to="/story" className="inline-block mt-10 font-serif italic text-cream/55 hover:text-cream transition-colors text-base md:text-lg">
              {t('studio.storyLink')} →
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}>
            <div className="mt-12 pt-8 border-t border-cream/10 grid grid-cols-2 gap-y-6 gap-x-8 text-[11px] tracking-[0.18em] uppercase text-cream/60">
              <div>
                <div className="text-cream/40 mb-2">{t('studio.workingSince')}</div>
                <div className="text-cream font-serif normal-case tracking-normal text-base italic">2025</div>
              </div>
              <div>
                <div className="text-cream/40 mb-2">{t('studio.basedIn')}</div>
                <div className="text-cream font-serif normal-case tracking-normal text-base italic">{t('studio.lisbon')}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
