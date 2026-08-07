import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher.jsx';
import Colophon from '@/components/sections/Colophon.jsx';

const CDN = 'https://horizons-cdn.hostinger.com/e7f72f54-fa92-4da0-96ea-a63a054650c8';
const STORY_IMAGE = `${CDN}/miflisboa-5-oXHJo.jpg`;

const CHAPTER_KEYS = [
  'belief',
  'learning',
  'doors',
  'building',
  'today',
  'remembering',
  'ahead',
];

function StorySection({ id, index }) {
  const { t } = useLanguage();
  const body = t(`story.${id}Body`);
  const paragraphs = body.split('\n\n').filter(Boolean);

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.03 }}
      className="py-16 md:py-20 border-t border-cream/10"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 md:col-span-3">
          <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/45">
            {String(index + 1).padStart(2, '0')}
          </p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2 className="font-serif italic text-cream text-3xl md:text-4xl leading-[1.05] tracking-[-0.02em] mb-8">
            {t(`story.${id}Title`)}
          </h2>
          <div className="space-y-6 font-serif text-base md:text-lg leading-relaxed text-cream/85 max-w-3xl">
            {paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default function StoryPage() {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{t('story.pageTitle')}</title>
        <meta name="description" content={t('story.pageDescription')} />
      </Helmet>

      <div className="bg-ink text-cream min-h-screen relative grain">
        <header className="fixed top-0 left-0 right-0 z-40 bg-black/70 backdrop-blur-md border-b border-cream/10">
          <div className="grid grid-cols-3 items-center px-6 md:px-10 h-14 max-w-[1500px] mx-auto">
            <Link to="/" className="text-[10px] md:text-[11px] tracking-[0.28em] text-cream uppercase font-medium hover:text-cream/80 transition-colors">
              ← {t('story.backToSite')}
            </Link>
            <p className="hidden md:block text-center text-[10px] tracking-[0.28em] uppercase text-cream/45">
              {t('story.label')}
            </p>
            <div className="flex justify-end">
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <main className="pt-14">
          <section className="px-6 md:px-10 py-24 md:py-32 border-b border-cream/10">
            <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-x-6 gap-y-12 items-end">
              <div className="col-span-12 md:col-span-7 lg:col-span-8">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                  <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-cream/55 mb-6">{t('story.label')}</p>
                  <h1 className="font-serif italic text-cream text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.02em] mb-8">
                    {t('story.title')}
                  </h1>
                  <p className="font-serif text-xl md:text-2xl text-cream/75 leading-relaxed max-w-2xl">
                    {t('story.subtitle')}
                  </p>
                </motion.div>
              </div>
              <div className="col-span-12 md:col-span-5 lg:col-span-4">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
                  <figure>
                    <div className="aspect-[4/5] overflow-hidden bg-cream/[0.04]">
                      <img
                        src={STORY_IMAGE}
                        alt={t('story.imageCaption')}
                        loading="eager"
                        className="w-full h-full object-cover cinema-img"
                      />
                    </div>
                    <figcaption className="mt-3 flex items-end justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-cream/45">
                      <span className="font-serif italic normal-case tracking-normal text-sm text-cream/60">{t('story.imageCaption')}</span>
                      <span>{t('story.imageYear')}</span>
                    </figcaption>
                  </figure>
                </motion.div>
              </div>
            </div>
          </section>

          <div className="px-6 md:px-10 pb-24 md:pb-32">
            <div className="max-w-[1500px] mx-auto">
              {CHAPTER_KEYS.map((key, index) => (
                <StorySection key={key} id={key} index={index} />
              ))}

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="pt-20 mt-8 border-t border-cream/10"
              >
                <p className="font-serif italic text-2xl md:text-3xl text-cream/90 leading-relaxed max-w-3xl">
                  {t('story.closing')}
                </p>
                <Link
                  to="/#chapter-contact"
                  className="inline-flex items-center gap-2 mt-12 font-mono text-[10px] tracking-[0.28em] uppercase text-cream/55 hover:text-cream transition-colors"
                >
                  {t('story.contactLink')} <span aria-hidden>↗</span>
                </Link>
              </motion.section>
            </div>
          </div>
        </main>

        <Colophon />
      </div>
    </>
  );
}
